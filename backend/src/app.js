const express = require('express');
const connectDB = require('./db/db');
const Auth = require("./routes/user.route")
const app = express();

app.use(express.json());
app.use('/auth', Auth)


connectDB();



module.exports = app;