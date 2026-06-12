

const express = require("express");
const decisionEngine = require("./decisionEngine");

const app = express();

app.get("/", (req, res) => {

    const context = {
        networkSpeed: req.query.speed || "fast",
        cacheState: req.query.cache || "fresh",
        dynamic: req.query.dynamic === "true"
    };

    const renderer = decisionEngine(context);

    renderer(req, res);
});

app.listen(3000, () => {
    console.log("ARE Running on Port 3000");
});