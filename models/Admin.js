const mongoose = require("mongoose");

const AdminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    }
});

let threatLevel = "LOW";

if(highRiskAttempts >= 5){
    threatLevel = "HIGH";
}
else if(highRiskAttempts >= 2){
    threatLevel = "MEDIUM";
}

module.exports = mongoose.model("Admin", AdminSchema);