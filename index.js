const connectToMongo = require("./db");
const express = require("express");
const errorMiddleware = require("./Middleware/Error");
const dotenv = require("dotenv");
const cors = require("cors");
const fileUpload = require("express-fileupload");
const http = require("http");
const { initSocket } = require("./socket");
const cookieParser = require("cookie-parser");
connectToMongo();

dotenv.config({ path: "backend/Config/config.env" });
const port = process.env.PORT;

const app = express();
const server = http.createServer(app);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const createChannels = async () => {
  const Channel = require("./Model/ChannelModel");
  try {
    const channels = await Channel.find();
    if (channels.length === 0) {
      const channel1 = new Channel({
        societyId: "672a068be3d4740cab8ba073",
        channelName: "event-annoucements",
        description: "Channel for all event announcements",
        members: [],
        channelType: "annoucements",
      });
      const channel2 = new Channel({
        societyId: "672a068be3d4740cab8ba073",
        channelName: "task-annoucements",
        description: "Channel for all task announcements",
        members: [],
        channelType: "annoucements",
      });
      const channel3 = new Channel({
        societyId: "672a068be3d4740cab8ba073",
        channelName: "show-and-tell",
        description: "General channel for all members",
        members: [],
        channelType: "general",
      });
      const channel4 = new Channel({
        societyId: "672a068be3d4740cab8ba073",
        channelName: "design-and-feedback",
        description: "General channel for all members",
        members: [],
        channelType: "general",
      });
     
      await channel1.save();
      await channel2.save();
      await channel3.save();
      await channel4.save();
      
    }
    console.log("Channels created successfully");

  } catch (error) {
    console.log("Error creating channels", error);
  }
};

app.get("/", async (req, res) => {
  res.send("Hello World");
  // await createChannels(); 
});
// CORS Configuration
const allowedOrigins = process.env.FRONTEND_URL; // Split the comma-separated list

app.use(
  fileUpload({
    useTempFiles: true, // Required for Cloudinary
    tempFileDir: "/tmp/", // Temporary directory to store files before uploading to Cloudinary
  })
);
// Allow specific origin or all origins
app.use(cors({
  origin: 'http://localhost:3000', // Change as needed
  methods: ['GET', 'POST', 'PUT', 'DELETE','PATCH'], // Allowed methods
  credentials: true // Allow cookies if needed
}));

// app.use(
//   cors({
//     origin: (origin, callback) => {
//       // Allow requests with no origin (like mobile apps or curl requests)
//       if (!origin) return callback(null, true);

//       if (allowedOrigins.indexOf(origin) !== -1) {
//         // If the origin is in the allowed list, allow it
//         callback(null, true);
//       } else {
//         // Otherwise, block the request
//         callback(new Error("Not allowed by CORS"));
//       }
//     },
//     credentials: true, // Allow credentials (cookies, authorization headers, etc.)
//   })
// );

//Available Routes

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

app.use(errorMiddleware);
// Initialize Socket.IO
initSocket(server);
// server.listen(port,"localhost", () => {
//   console.log(`Server is listening at http://localhost:${port}`);
// })
server.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
