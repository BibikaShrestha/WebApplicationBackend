const express = require("express");
const connectDB = require("./src/config/db");
connectDB();
const cors = require("cors");
const app = express();
app.use(cors());
const TaskRoutes = require("./src/Routes/TaskRoutes");
const AuthRoutes = require("./src/Routes/AuthRoutes");
const VerifyToken = require("./src/Middlewares/VerifyToken");
app.use(express.json());

app.use("/task",VerifyToken, TaskRoutes);
app.use("/auth", AuthRoutes);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
