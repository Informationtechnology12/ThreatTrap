const express = require("express");
const router = express.Router();

const LoginAttempt = require("../models/LoginAttempt");

router.get("/", (req, res) => {
    res.render("landing");
});

router.get("/login", (req, res) => {
    res.render("login");
});

router.post("/login", async (req, res) => {

    let risk = "LOW";

const suspiciousUsers = [
    "admin",
    "root",
    "administrator",
    "test",
    "guest",
    "system"
];

const suspiciousPasswords = [
    "123456",
    "password",
    "admin123",
    "root123",
    "123123",
    "qwerty"
];

if (
    suspiciousUsers.includes(
        req.body.username.toLowerCase()
    ) ||
    suspiciousPasswords.includes(
        req.body.password.toLowerCase()
    )
){
    risk = "HIGH";
}

    await LoginAttempt.create({
        username: req.body.username,
        password: req.body.password,
        ip: req.ip,
        userAgent: req.headers["user-agent"],
        risk: risk
    });

    res.redirect("/");
});     

module.exports = router;