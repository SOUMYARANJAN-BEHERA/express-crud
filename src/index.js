const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const pool = require("./config/db");
const userRoute = require("./routes/userRoutes");
const errorHandling = require("./middlewares/errorHandler");
const createTable = require("./data/createUserTable");

dotenv.config();

const app = express();
const port = process.env.port || 3001;

//middlewares
app.use(express.json());
app.use(cors());

//routes
app.use("/api", userRoute);

//error handling middleware
app.use(errorHandling);

//create table before starting server
createTable();

//testing postgres connection
app.get("/", async (req, res) => {
  const result = await pool.query("SELECT current_database()");
  res.send(`The database name is : ${result.rows[0].current_database}`);
});

//server running
app.listen(port, () => {
  console.log(`server listining at port number ${port}`);
});
