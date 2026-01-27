require("dotenv").config();
const express = require("express");
const connectDB = require("./utils/Connect");

const app = express();
connectDB();

app.use(express.json());

module.exports = app;
