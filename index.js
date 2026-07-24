const connectToMongo = require("./db");
const express = require("express");
const errorMiddleware = require("./Middleware/Error");
const dotenv = require("dotenv");
const cors = require("cors");
const fileUpload = require("express-fileupload");
const http = require("http");
const { initSocket } = require("./socket");
const cookieParser = require("cookie-parser");
const notificationRoute = require("./Routes/NotificationRoute");
const reactionRoutes = require("./Routes/ReactionRoutes");
const postRoutes = require("./Routes/PostRoute");
const path = require("path");
const fs = require("fs");

// Local: load Config/config.env if present. On Render, use dashboard env vars.
const envPath = path.join(__dirname, "Config", "config.env");
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  dotenv.config();
}

const port = process.env.PORT || 4000;

const startServer = async () => {
  await connectToMongo();

  const app = express();
  const server = http.createServer(app);

  // Required on Render so Secure cookies work behind the proxy
  app.set("trust proxy", 1);

  const allowedOrigins = (process.env.FRONTEND_URL || "")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean);

  app.use(express.json({ limit: "20mb" }));
  app.use(express.urlencoded({ extended: true, limit: "20mb" }));
  app.use(cookieParser());

  app.get("/", async (req, res) => {
    res.send("Hello World");
  });

  app.use(
    cors({
      origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error("Not allowed by CORS"));
        }
      },
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
      allowedHeaders: [
        "Origin",
        "X-Requested-With",
        "Content-Type",
        "Accept",
        "Authorization",
      ],
    })
  );

  app.options("*", (req, res) => {
    const origin = req.headers.origin;
    if (allowedOrigins.includes(origin)) {
      res.header("Access-Control-Allow-Origin", origin);
      res.header("Access-Control-Allow-Credentials", "true");
      res.header(
        "Access-Control-Allow-Methods",
        "GET,POST,PUT,DELETE,PATCH,OPTIONS"
      );
      res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization"
      );
      return res.sendStatus(200);
    }
    res.sendStatus(403);
  });

  app.use(
    fileUpload({
      useTempFiles: true,
      tempFileDir: "/tmp/",
    })
  );

  app.use("/api/auth", require("./Routes/UserRoute"));
  app.use("/api/societies", require("./Routes/SocietyRoute"));
  app.use("/api/teams", require("./Routes/TeamRoute"));
  app.use("/api/tasks", require("./Routes/TaskRoute"));
  app.use("/api/events", require("./Routes/EventRoute"));
  app.use("/api/channels", require("./Routes/ChannelRoute"));
  app.use("/api/messages", require("./Routes/MessageRoute"));
  app.use("/api/form", require("./Routes/FormRoute"));
  app.use("/api/member", require("./Routes/MemberRoute"));
  app.use("/api/responses", require("./Routes/FormResponseRoute"));
  app.use("/api/Society", require("./Routes/SocietyReqRoute"));
  app.use("/api", require("./Routes/ChatbotRoute"));
  app.use("/api/mfa", require("./Routes/MfaRoute"));
  app.use("/api/admin", require("./Routes/adminlogs"));
  app.use("/api/notifications", notificationRoute);
  app.use("/api/channelMember", require("./Routes/ChannelMemberRoutes.js"));
  app.use("/api/channelJoinReq", require("./Routes/ChannelJoinRequest.js"));
  app.use("/api", reactionRoutes);
  app.use("/api/posts", postRoutes);

  if (process.env.NODE_ENV === "production") {
    app.use(
      express.static(path.join(__dirname, "../../frontend/Campus-Link/build"))
    );
    app.get("*", (req, res) => {
      res.sendFile(
        path.join(__dirname, "../../frontend/Campus-Link/build", "index.html")
      );
    });
  }

  app.use(errorMiddleware);
  initSocket(server);

  server.listen(port, () => {
    console.log(`Server is listening at http://localhost:${port}`);
  });
};

startServer().catch((err) => {
  console.error("Failed to start server:", err.message);
  process.exit(1);
});
