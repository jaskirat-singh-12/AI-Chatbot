const express = require("express");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
async function userRegister (req, res) {
  const { username, password } = req.body;

  const existingUser = await userModel.findOne({
    username,
  });

  if (existingUser) {
    return res.status(401).json({ message: "User already exists" ,
      username: username
    });
  }

  const user = await userModel.create({ username, password })

  const token = jwt.sign({ id: user._id }, 
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

  return res.status(201).json({
    message: "User registered successfully",
    user
  });  
}

async function userLogin (req, res) {
  const { username, password } = req.body;

  const user = await userModel.findOne({ username });

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isMatch =  user.password === password;

  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", token);

  return res.status(200).json({
    message: "User logged in successfully",
    user
  });
}

module.exports = {
  userRegister,
  userLogin
};