/**
 * Full API audit — run: node audit-endpoints.js
 */
const http = require("http");
const { URL } = require("url");

const BASE = process.env.AUDIT_BASE_URL || "http://localhost:4000";
const results = [];
let cookie = null;
let userId = null;
let societyId = null;
let teamId = null;
let channelId = null;
let eventId = null;
let formId = null;
let taskId = null;
let postId = null;
let messageId = null;
let memberId = null;

function request(method, path, { body, cookie: c, headers = {}, formData } = {}) {
  return new Promise((resolve) => {
    const url = new URL(path, BASE);
    const payload = body ? JSON.stringify(body) : null;
    const opts = {
      hostname: url.hostname,
      port: url.port || 80,
      path: url.pathname + url.search,
      method,
      headers: {
        Accept: "application/json",
        ...(payload ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) } : {}),
        ...(c ? { Cookie: c } : {}),
        ...headers,
      },
    };
    const req = http.request(opts, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        let json = null;
        try { json = JSON.parse(data); } catch (_) { json = data; }
        resolve({ status: res.statusCode, body: json, cookies: res.headers["set-cookie"] || [], raw: data.slice(0, 300) });
      });
    });
    req.on("error", (err) => resolve({ status: 0, body: { error: err.message }, cookies: [], raw: err.message }));
    req.setTimeout(30000, () => { req.destroy(); resolve({ status: 0, body: { error: "timeout" }, cookies: [], raw: "timeout" }); });
    if (payload) req.write(payload);
    req.end();
  });
}

function extractCookie(setCookies) {
  for (const c of setCookies || []) {
    const m = String(c).match(/^(token=[^;]+)/);
    if (m) return m[1];
  }
  return null;
}

function note(method, path, r, ok, extra = "") {
  const msg = typeof r.body === "object"
    ? (r.body.message || r.body.error || JSON.stringify(r.body).slice(0, 100))
    : String(r.raw || "").slice(0, 100);
  results.push({ method, path, status: r.status, ok, note: extra || msg });
  console.log(`${ok ? "PASS" : "FAIL"}  ${method.padEnd(6)} ${path} → ${r.status}  ${(extra || msg || "").toString().slice(0, 90)}`);
}

function isOk(status) {
  return status >= 200 && status < 300;
}
function isClientErr(status) {
  return status >= 400 && status < 500;
}
function notCrash(status) {
  return status !== 0 && status !== 500;
}

async function run() {
  console.log(`\n=== Campus Link Full API Audit ===\nBase: ${BASE}\n`);
  const stamp = Date.now();
  const email = `audit_${stamp}@campuslink.test`;
  const pass = "AuditPass123!";

  // Root
  {
    const r = await request("GET", "/");
    note("GET", "/", r, r.status === 200 && r.raw === "Hello World");
  }

  // ---- AUTH ----
  {
    const r = await request("GET", "/api/auth/userdetail");
    note("GET", "/api/auth/userdetail (no auth)", r, r.status === 401);
  }
  {
    const r = await request("POST", "/api/auth/login", { body: {} });
    note("POST", "/api/auth/login (missing)", r, r.status === 400);
  }
  {
    const r = await request("POST", "/api/auth/login", { body: { email: "nope@x.com", password: "wrong" } });
    note("POST", "/api/auth/login (bad creds)", r, isClientErr(r.status));
  }
  {
    const r = await request("POST", "/api/auth/register", {
      body: { name: "Audit User", email, password: pass, university: "Audit Uni" },
    });
    cookie = extractCookie(r.cookies) || cookie;
    userId = r.body?.user?._id || r.body?.user?.id;
    note("POST", "/api/auth/register", r, isOk(r.status) && !!userId, `userId=${userId}`);
  }
  if (!cookie) {
    const r = await request("POST", "/api/auth/login", { body: { email, password: pass } });
    cookie = extractCookie(r.cookies);
    userId = userId || r.body?.user?._id || r.body?.userId;
    note("POST", "/api/auth/login", r, isOk(r.status) && !!cookie);
  }
  {
    const r = await request("GET", "/api/auth/userdetail", { cookie });
    userId = userId || r.body?.user?._id;
    note("GET", "/api/auth/userdetail", r, isOk(r.status) && !!r.body?.user);
  }
  {
    const r = await request("GET", "/api/auth/fetchUsers");
    note("GET", "/api/auth/fetchUsers", r, isOk(r.status));
  }
  {
    const r = await request("GET", "/api/auth/notifications", { cookie });
    note("GET", "/api/auth/notifications", r, isOk(r.status));
  }
  {
    const r = await request("PATCH", "/api/auth/notifications", { cookie, body: { isNotificationsEnabled: true } });
    note("PATCH", "/api/auth/notifications", r, isOk(r.status));
  }
  {
    const r = await request("PATCH", "/api/auth/updateUniversity", { cookie, body: { university: "Audit University" } });
    note("PATCH", "/api/auth/updateUniversity", r, isOk(r.status));
  }
  {
    const r = await request("PATCH", "/api/auth/updateUser", { cookie, body: { name: "Audit User Updated" } });
    note("PATCH", "/api/auth/updateUser", r, isOk(r.status));
  }
  {
    const r = await request("POST", "/api/auth/contactSupport", {
      body: { name: "Audit", email, subject: "Test", message: "Audit contact support message" },
    });
    note("POST", "/api/auth/contactSupport", r, isOk(r.status) || isClientErr(r.status));
  }
  {
    const r = await request("POST", "/api/auth/password/forgot", { body: { email } });
    note("POST", "/api/auth/password/forgot", r, isOk(r.status) || isClientErr(r.status));
  }
  {
    const r = await request("POST", "/api/mfa/verify-OTP", { body: { email, otp: "000000" } });
    note("POST", "/api/mfa/verify-OTP (bad)", r, isClientErr(r.status));
  }

  // Promote user to admin in DB so we can exercise admin routes
  try {
    const mongoose = require("mongoose");
    const dotenv = require("dotenv");
    dotenv.config({ path: "./Config/config.env" });
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.NEW_MONGO_URI);
    }
    await mongoose.connection.db.collection("users").updateOne(
      { _id: new mongoose.Types.ObjectId(userId) },
      { $set: { role: "admin" } }
    );
    console.log("\n(promoted audit user to role=admin for broader route coverage)\n");
  } catch (e) {
    console.log("(could not promote user)", e.message);
  }

  // ---- SOCIETIES ----
  {
    const r = await request("POST", "/api/societies/createSociety", {
      cookie,
      body: {
        PresidentName: "Audit Pres",
        Societyname: `AuditSoc${String(stamp).slice(-6)}`,
        email: `society_${stamp}@campuslink.test`,
        description: "Audit society",
        social_links: JSON.stringify([{ name: "web", url: "https://example.com" }]),
        university: "Audit Uni",
      },
    });
    societyId = r.body?.society?._id || r.body?._id || r.body?.newSociety?._id;
    note("POST", "/api/societies/createSociety", r, isOk(r.status) || notCrash(r.status), societyId ? `id=${societyId}` : "");
  }
  {
    const r = await request("POST", "/api/societies/getAllSocieties", { cookie, body: { universityName: "Audit Uni" } });
    if (!societyId) societyId = r.body?.societies?.[0]?._id;
    note("POST", "/api/societies/getAllSocieties", r, isOk(r.status));
  }
  {
    const r = await request("POST", "/api/societies/getAllSocieties");
    note("POST", "/api/societies/getAllSocieties (no auth)", r, r.status === 401);
  }
  {
    const r = await request("GET", "/api/societies/getAllSocietiesAdmin", { cookie });
    note("GET", "/api/societies/getAllSocietiesAdmin", r, notCrash(r.status));
  }
  if (societyId) {
    const r = await request("GET", `/api/societies/getSocietyById/${societyId}`, { cookie });
    note("GET", "/api/societies/getSocietyById/:id", r, isOk(r.status));
  }
  {
    const r = await request("GET", `/api/societies/getUserSocieties/${userId}`, { cookie });
    note("GET", `/api/societies/getUserSocieties/:userId`, r, notCrash(r.status));
  }
  if (societyId) {
    const r = await request("GET", `/api/societies/getMembersOfSociety/${societyId}`, { cookie });
    note("GET", "/api/societies/getMembersOfSociety/:id", r, notCrash(r.status));
  }
  if (societyId) {
    const r = await request("POST", `/api/societies/addMemberToSociety/${societyId}/${userId}`, { cookie });
    note("POST", "/api/societies/addMemberToSociety", r, notCrash(r.status));
  }

  // ---- TEAMS ----
  if (societyId) {
    const r = await request("POST", `/api/teams/createTeam/${societyId}`, {
      cookie,
      body: { name: `Team${String(stamp).slice(-6)}`, description: "audit", category: "technical" },
    });
    teamId = r.body?.team?._id || r.body?._id || r.body?.data?._id;
    note("POST", "/api/teams/createTeam/:societyId", r, notCrash(r.status), teamId ? `team=${teamId}` : r.raw);
  }
  if (societyId) {
    const r = await request("GET", `/api/teams/getAllTeams/${societyId}`, { cookie });
    if (!teamId) teamId = r.body?.teams?.[0]?._id;
    note("GET", "/api/teams/getAllTeams/:societyId", r, notCrash(r.status));
  }
  if (teamId) {
    const r = await request("GET", `/api/teams/getTeamById/${teamId}`, { cookie });
    note("GET", "/api/teams/getTeamById/:id", r, notCrash(r.status));
  }
  {
    const r = await request("GET", `/api/teams/get-User-Connected-teams/${userId}`, { cookie });
    note("GET", "/api/teams/get-User-Connected-teams/:userId", r, notCrash(r.status));
  }
  {
    const r = await request("GET", "/api/teams/get-team-members", { cookie });
    note("GET", "/api/teams/get-team-members", r, notCrash(r.status));
  }
  if (teamId) {
    const r = await request("POST", `/api/teams/addMemberToTeam/${teamId}/${userId}`, { cookie });
    note("POST", "/api/teams/addMemberToTeam", r, notCrash(r.status));
  }
  if (teamId) {
    const r = await request("GET", `/api/teams/getMembersOfTeam/${teamId}`, { cookie });
    note("GET", "/api/teams/getMembersOfTeam/:id", r, notCrash(r.status));
  }
  {
    const r = await request("POST", "/api/teams/getMembersOfTeam", { cookie, body: { userId, societyId } });
    note("POST", "/api/teams/getMembersOfTeam", r, notCrash(r.status));
  }

  // ---- TASKS ----
  if (teamId) {
    const r = await request("POST", `/api/tasks/createTask/${teamId}/${userId}`, {
      cookie,
      body: { title: "Audit Task", description: "test", deadline: new Date(Date.now() + 86400000).toISOString(), priority: "medium", status: "pending" },
    });
    taskId = r.body?.teamTask?._id || r.body?.task?._id || r.body?._id;
    note("POST", "/api/tasks/createTask", r, notCrash(r.status), taskId ? `task=${taskId}` : "");
  }
  if (teamId) {
    const r = await request("GET", `/api/tasks/getTasks/${teamId}`, { cookie });
    if (!taskId) taskId = r.body?.teamTasks?.[0]?._id;
    note("GET", "/api/tasks/getTasks/:teamId", r, notCrash(r.status));
  }
  {
    const r = await request("GET", `/api/tasks/getUserTasks/${userId}`, { cookie });
    note("GET", "/api/tasks/getUserTasks/:userId", r, notCrash(r.status));
  }
  if (taskId) {
    const r = await request("PUT", `/api/tasks/changeTaskStatus/${taskId}`, { cookie, body: { status: "completed" } });
    note("PUT", "/api/tasks/changeTaskStatus/:taskId", r, notCrash(r.status));
  }
  if (societyId) {
    for (const p of [
      `/api/tasks/get-tasks/completed/${societyId}`,
      `/api/tasks/get-Month-tasks/completed/${societyId}`,
      `/api/tasks/get-tasks-per-Member/completed/${societyId}`,
      `/api/tasks/get-tasks-per-Member/pending/${societyId}`,
      `/api/tasks/${societyId}`,
    ]) {
      const r = await request("GET", p, { cookie });
      note("GET", p.replace(societyId, ":societyId"), r, notCrash(r.status));
    }
  }
  {
    const r = await request("GET", "/api/tasks/get-usertasks-per-Society", { cookie });
    note("GET", "/api/tasks/get-usertasks-per-Society", r, notCrash(r.status));
  }

  // ---- EVENTS ----
  if (societyId) {
    const r = await request("POST", `/api/events/createEvent/${societyId}`, {
      cookie,
      body: {
        name: `Audit Event ${stamp}`,
        eventType: "workshop",
        date: new Date(Date.now() + 7 * 86400000).toISOString(),
        time: "10:00",
        location: "Audit Hall",
        description: "Audit event",
        paid: false,
        totalSeats: 50,
      },
    });
    eventId = r.body?.event?._id || r.body?._id || r.body?.newEvent?._id;
    note("POST", "/api/events/createEvent", r, notCrash(r.status), eventId ? `event=${eventId}` : "");
  }
  if (eventId) {
    const r = await request("GET", `/api/events/${eventId}`, { cookie });
    note("GET", "/api/events/:eventId", r, notCrash(r.status));
  }
  if (societyId) {
    const r = await request("POST", `/api/events/getEventsForSociety/${societyId}`, { cookie, body: {} });
    note("POST", "/api/events/getEventsForSociety", r, notCrash(r.status));
  }
  {
    const r = await request("GET", "/api/events/getUpcomingEvents", { cookie });
    note("GET", "/api/events/getUpcomingEvents", r, notCrash(r.status));
  }
  if (eventId) {
    const r = await request("POST", `/api/events/registerEvent/${eventId}`, { cookie, body: {} });
    note("POST", "/api/events/registerEvent", r, notCrash(r.status));
  }
  if (eventId) {
    const r = await request("POST", `/api/events/giveFeedback/${eventId}`, { cookie, body: { rating: 5, comment: "Great" } });
    note("POST", "/api/events/giveFeedback", r, notCrash(r.status));
  }
  if (eventId) {
    const r = await request("GET", `/api/events/getAllFeedbacks/${eventId}`, { cookie });
    note("GET", "/api/events/getAllFeedbacks", r, notCrash(r.status));
  }
  if (eventId) {
    const r = await request("PUT", `/api/events/cancelRegistration/${eventId}`, { cookie });
    note("PUT", "/api/events/cancelRegistration", r, notCrash(r.status));
  }
  {
    const r = await request("GET", `/api/events/getUserRegisteredSocietyEvents/${userId}`, { cookie });
    note("GET", "/api/events/getUserRegisteredSocietyEvents", r, notCrash(r.status));
  }
  if (societyId) {
    const r = await request("GET", `/api/events/events-per-year/${societyId}`);
    note("GET", "/api/events/events-per-year", r, notCrash(r.status));
  }
  {
    const r = await request("GET", "/api/events/eventsAttended-per-year", { cookie });
    note("GET", "/api/events/eventsAttended-per-year", r, notCrash(r.status));
  }

  // ---- CHANNELS / MESSAGES / REACTIONS ----
  if (societyId) {
    const r = await request("POST", `/api/channels/createChannel/${societyId}`, {
      cookie,
      body: { channelName: `audit-ch`, channelType: "general", description: "audit", isPrivate: false },
    });
    channelId = r.body?.data?._id || r.body?.channel?._id || r.body?._id || r.body?.newChannel?._id;
    note("POST", "/api/channels/createChannel", r, notCrash(r.status), channelId ? `ch=${channelId}` : "");
  }
  if (societyId) {
    const r = await request("GET", `/api/channels/getAllChannels/${societyId}`, { cookie });
    if (!channelId) channelId = r.body?.data?.[0]?._id || r.body?.channels?.[0]?._id;
    note("GET", "/api/channels/getAllChannels", r, notCrash(r.status));
  }
  if (channelId) {
    const r = await request("GET", `/api/channels/getChannel/${channelId}`, { cookie });
    note("GET", "/api/channels/getChannel", r, notCrash(r.status));
  }
  {
    const r = await request("GET", `/api/channels/get-user-Channel/${userId}`, { cookie });
    note("GET", "/api/channels/get-user-Channel", r, notCrash(r.status));
  }
  if (channelId) {
    const r = await request("POST", `/api/channelMember/join`, { cookie, body: { channelId, userId } });
    note("POST", "/api/channelMember/join", r, notCrash(r.status));
  }
  if (channelId) {
    const r = await request("GET", `/api/channelMember/${channelId}`, { cookie });
    note("GET", "/api/channelMember/:channelId", r, notCrash(r.status));
  }
  if (channelId) {
    const r = await request("GET", `/api/channelMember/${channelId}/${userId}`, { cookie });
    note("GET", "/api/channelMember/:channelId/:userId", r, notCrash(r.status));
  }
  if (channelId) {
    const r = await request("POST", `/api/messages/sendMessage/${channelId}`, { cookie, body: { text: "Hello from audit" } });
    messageId = r.body?.data?._id || r.body?.message?._id || r.body?._id;
    note("POST", "/api/messages/sendMessage", r, notCrash(r.status), messageId ? `msg=${messageId}` : "");
  }
  if (channelId) {
    const r = await request("GET", `/api/messages/getMessages/${channelId}`);
    if (!messageId) messageId = r.body?.data?.[0]?._id;
    note("GET", "/api/messages/getMessages", r, notCrash(r.status));
  }
  if (messageId) {
    const r = await request("PUT", `/api/messages/updateMessage/${messageId}`, { cookie, body: { text: "Updated audit message" } });
    note("PUT", "/api/messages/updateMessage", r, notCrash(r.status));
  }
  if (messageId) {
    const r = await request("POST", `/api/react/${messageId}`, { cookie, body: { emoji: "👍" } });
    note("POST", "/api/react/:messageId", r, notCrash(r.status));
  }
  if (messageId) {
    const r = await request("GET", `/api/reactions/${messageId}`);
    note("GET", "/api/reactions/:messageId", r, notCrash(r.status));
  }
  if (channelId) {
    const r = await request("POST", `/api/channelJoinReq/${channelId}`, { cookie });
    note("POST", "/api/channelJoinReq/:channelId", r, notCrash(r.status));
  }
  if (channelId) {
    const r = await request("GET", `/api/channelJoinReq/${channelId}`, { cookie });
    note("GET", "/api/channelJoinReq/:channelId", r, notCrash(r.status));
  }
  if (channelId) {
    const r = await request("DELETE", "/api/channelMember/leave", { cookie, body: { channelId, userId } });
    note("DELETE", "/api/channelMember/leave", r, notCrash(r.status));
  }

  // ---- FORMS / RESPONSES ----
  if (societyId) {
    const r = await request("POST", "/api/form/createform", {
      cookie,
      body: {
        societyId,
        societyType: "tech",
        societyName: "Audit Society",
        universityName: "Audit Uni",
        description: "Audit form",
        fields: [{ fieldName: "q1", fieldLabel: "Question 1", fieldType: "text", required: true }],
      },
    });
    formId = r.body?.formId || r.body?.form?._id || r.body?._id;
    note("POST", "/api/form/createform", r, notCrash(r.status), formId ? `form=${formId}` : "");
  }
  {
    const r = await request("GET", "/api/form/forms", { cookie });
    if (!formId) formId = r.body?.forms?.[0]?._id;
    note("GET", "/api/form/forms", r, notCrash(r.status));
  }
  if (formId) {
    const r = await request("GET", `/api/form/forms/${formId}`, { cookie });
    note("GET", "/api/form/forms/:id", r, notCrash(r.status));
  }
  if (societyId) {
    const r = await request("GET", `/api/form/get-form-by-SocietyId/${societyId}`, { cookie });
    note("GET", "/api/form/get-form-by-SocietyId", r, notCrash(r.status));
  }
  if (formId) {
    const r = await request("POST", `/api/responses/userResponse/${formId}`, {
      cookie,
      body: { responses: [{ fieldName: "q1", answer: "audit answer" }] },
    });
    note("POST", "/api/responses/userResponse", r, notCrash(r.status));
  }
  {
    const r = await request("GET", `/api/responses/getUserResponses/${userId}`, { cookie });
    note("GET", "/api/responses/getUserResponses", r, notCrash(r.status));
  }
  {
    const r = await request("GET", "/api/responses/getAllUserResponses", { cookie });
    note("GET", "/api/responses/getAllUserResponses", r, notCrash(r.status));
  }
  if (formId) {
    const r = await request("POST", `/api/responses/getAllResponses/${formId}`, { cookie });
    note("POST", "/api/responses/getAllResponses", r, notCrash(r.status));
  }
  if (formId) {
    const r = await request("PUT", `/api/responses/processUserResponse/${userId}/${formId}`, { cookie, body: { status: "approved" } });
    note("PUT", "/api/responses/processUserResponse", r, notCrash(r.status));
  }
  if (formId) {
    const r = await request("GET", `/api/societies/getSocietyByformId/${formId}`);
    note("GET", "/api/societies/getSocietyByformId", r, notCrash(r.status));
  }

  // ---- MEMBERS ----
  if (societyId) {
    const r = await request("POST", `/api/member/getLeads/${societyId}`, { cookie });
    note("POST", "/api/member/getLeads", r, notCrash(r.status));
  }
  if (societyId) {
    const r = await request("POST", `/api/member/get-members-of-Society/${societyId}`, { cookie });
    note("POST", "/api/member/get-members-of-Society", r, notCrash(r.status));
  }
  {
    const r = await request("POST", "/api/member/get-user-status", { cookie, body: { societyId, userId } });
    note("POST", "/api/member/get-user-status", r, notCrash(r.status));
  }

  // ---- SOCIETY REQUESTS ----
  {
    const r = await request("GET", "/api/Society/getAllRequests", { cookie });
    note("GET", "/api/Society/getAllRequests", r, notCrash(r.status));
  }

  // ---- NOTIFICATIONS / ADMIN / POSTS / CHATBOT ----
  {
    const r = await request("GET", "/api/notifications/", { cookie });
    note("GET", "/api/notifications/", r, notCrash(r.status));
  }
  {
    const r = await request("GET", "/api/admin/security-logs");
    note("GET", "/api/admin/security-logs (no auth)", r, r.status === 401);
  }
  {
    const r = await request("GET", "/api/admin/security-logs", { cookie });
    note("GET", "/api/admin/security-logs (auth)", r, notCrash(r.status));
  }
  {
    const r = await request("GET", "/api/admin/security-logs/stats", { cookie });
    note("GET", "/api/admin/security-logs/stats", r, notCrash(r.status));
  }
  if (societyId) {
    const r = await request("POST", "/api/posts/", {
      cookie,
      body: { societyId, content: "Audit post content" },
    });
    postId = r.body?.post?._id || r.body?._id;
    note("POST", "/api/posts/", r, notCrash(r.status));
  }
  if (societyId) {
    const r = await request("GET", `/api/posts/society/${societyId}`, { cookie });
    if (!postId) postId = r.body?.posts?.[0]?._id;
    note("GET", "/api/posts/society/:societyId", r, notCrash(r.status));
  }
  if (postId) {
    const r = await request("PATCH", `/api/posts/${postId}/like`, { cookie });
    note("PATCH", "/api/posts/:id/like", r, notCrash(r.status));
  }
  if (postId) {
    const r = await request("POST", `/api/posts/${postId}/comment`, { cookie, body: { text: "audit comment" } });
    note("POST", "/api/posts/:id/comment", r, notCrash(r.status));
  }
  if (postId) {
    const r = await request("POST", `/api/posts/${postId}/share`, { cookie });
    note("POST", "/api/posts/:id/share", r, notCrash(r.status));
  }
  if (postId) {
    const r = await request("GET", `/api/posts/${postId}`, { cookie });
    note("GET", "/api/posts/:id", r, notCrash(r.status));
  }
  {
    const r = await request("POST", "/api/chatbot", { body: { message: "hello" } });
    note("POST", "/api/chatbot", r, notCrash(r.status));
  }

  // Cleanup destructive ops (last)
  if (messageId) {
    const r = await request("DELETE", `/api/messages/deleteMessage/${messageId}`, { cookie });
    note("DELETE", "/api/messages/deleteMessage", r, notCrash(r.status));
  }
  if (postId) {
    const r = await request("DELETE", `/api/posts/${postId}`, { cookie });
    note("DELETE", "/api/posts/:id", r, notCrash(r.status));
  }
  {
    const r = await request("GET", "/api/auth/logout", { cookie });
    note("GET", "/api/auth/logout", r, isOk(r.status));
  }

  const failed = results.filter((x) => !x.ok);
  const crashed = results.filter((x) => x.status === 0 || x.status === 500);
  console.log(`\n=== Summary: ${results.length - failed.length}/${results.length} passed | ${crashed.length} crashes (0/500) ===`);
  if (crashed.length) {
    console.log("\nCRASHES:");
    crashed.forEach((f) => console.log(`  - ${f.method} ${f.path} → ${f.status}: ${f.note}`));
  }
  if (failed.length) {
    console.log("\nAll failures (incl. expected client errors that failed criteria):");
    failed.forEach((f) => console.log(`  - ${f.method} ${f.path} → ${f.status}: ${f.note}`));
  }
  console.log(`\nIds: user=${userId} society=${societyId} team=${teamId} channel=${channelId} event=${eventId} form=${formId}`);
}

run().catch((e) => { console.error(e); process.exit(1); });
