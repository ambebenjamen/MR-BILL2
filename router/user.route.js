const express = require("express");
const Route = express.Router();


const emailValidtion =require('../src/middleware/user.middelware')

Route.post("/email",emailValidtion);

module.exports = Route