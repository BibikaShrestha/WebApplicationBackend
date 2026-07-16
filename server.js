const express = require("express");
const router = express.Router();

const TaskRoutes = require("./routes/TaskRoutes");
app.use("/api/tasks", TaskRoutes);

app.use("/task", TaskRoutes);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
