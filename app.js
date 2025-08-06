const express = require("express");
const cors = require("cors");
const connectToDb = require("./DB/db");
const authRoutes = require("./routes/auth");
const questionRoutes = require("./routes/questionroute");
const app = express();


connectToDb(); 

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);


module.exports = app;