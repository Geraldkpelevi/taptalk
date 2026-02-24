// const express = require('express');
import dotenv from "dotenv";
import express from "express";
import authRoute from "./routes/authRoute.js"
dotenv.config();

const app = express();
const PORT = process.env.PORT;
app.use("/api/auth",authRoute)

app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});
