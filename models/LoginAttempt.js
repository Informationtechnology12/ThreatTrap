const mongoose = require("mongoose");

const LoginAttemptSchema = new mongoose.Schema({
    username: String,
    password: String,
    ip: String,
    userAgent: String,
    risk: {
        type: String,
        default: "LOW"
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model(
    "LoginAttempt",
    LoginAttemptSchema
);