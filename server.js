const express = require("express");
const connectDB = require("./src/config/db");
connectDB();
const cors = require("cors");
const app = express();
app.use(cors());
const TaskRoutes = require('./src/Routes/TaskRoutes');
app.use(express.json());

app.use('/task', TaskRoutes);


app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
