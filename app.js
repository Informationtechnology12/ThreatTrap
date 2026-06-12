const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
require("dotenv").config();

console.log("PORT =", process.env.PORT);
console.log("MONGO_URI =", process.env.MONGO_URI);
console.log("SESSION_SECRET =", process.env.SESSION_SECRET);

const app = express();

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.set("view engine", "ejs");

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false
}));

app.use(express.static("public"));

app.use("/", require("./routes/honeypot"));
app.use("/admin", require("./routes/admin"));


// app.get("/", (req, res) => {
//     res.send("Server Working");
// });
app.listen(process.env.PORT, ()=>{
    console.log(`Server running on ${process.env.PORT}`);
});