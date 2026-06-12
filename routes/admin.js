const express = require("express");
const router = express.Router();
const { Parser } = require("json2csv");

const LoginAttempt = require("../models/LoginAttempt");

router.get("/", async (req, res) => {

    const search = req.query.search || "";

    let query = {};

    if(search){
        query = {
            $or: [
                {
                    username: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    ip: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ]
        };
    }

    const todayAttempts = await LoginAttempt.countDocuments({
        timestamp: {
            $gte: new Date(
                new Date().setHours(0,0,0,0)
            )
        }
    });

    const logs = await LoginAttempt
        .find(query)
        .sort({ timestamp: -1 });

    const totalAttempts =
        await LoginAttempt.countDocuments();

    const highRiskAttempts =
        await LoginAttempt.countDocuments({
            risk: "HIGH"
        });

    const uniqueIPs =
        await LoginAttempt.distinct("ip");

    res.render("dashboard", {
        logs,
        totalAttempts,
        highRiskAttempts,
        uniqueIPs: uniqueIPs.length,
        search,
        todayAttempts
    });
});

router.get("/export", async (req, res) => {

    const logs = await LoginAttempt.find();

    const fields = [
        "username",
        "ip",
        "risk",
        "timestamp"
    ];

    const json2csv = new Parser({
        fields
    });

    const csv = json2csv.parse(logs);

    res.header(
        "Content-Type",
        "text/csv"
    );

    res.attachment(
        "honeypot_logs.csv"
    );

    return res.send(csv);
});

module.exports = router;