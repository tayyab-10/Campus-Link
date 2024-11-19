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

app.get("/", (req, res) => {
  res.send("Hello World");
});
// CORS Configuration
const allowedOrigins = process.env.FRONTEND_URL.split(","); // Split the comma-separated list

app.use(
  fileUpload({
    useTempFiles: true, // Required for Cloudinary
    tempFileDir: "/tmp/", // Temporary directory to store files before uploading to Cloudinary
  })
);
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);

      if (allowedOrigins.indexOf(origin) !== -1) {
        // If the origin is in the allowed list, allow it
        callback(null, true);
      } else {
        // Otherwise, block the request
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true, // Allow credentials (cookies, authorization headers, etc.)
  })
);

//Available Routes

app.use("/api/auth", require("./Routes/UserRoute"));

app.use("/api/societies", require("./Routes/SocietyRoute"));

app.use("/api/teams", require("./Routes/TeamRoute"));

app.use("/api/tasks", require("./Routes/TaskRoute"));

app.use("/api/events", require("./Routes/EventRoute"));

app.use("/api/form", require("./Routes/FormRoute"));

app.use("/api/member", require("./Routes/MemberRoute"));

app.use("/api/responses", require("./Routes/FormResponseRoute"));

app.use(errorMiddleware);
// Initialize Socket.IO
initSocket(server);
server.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
