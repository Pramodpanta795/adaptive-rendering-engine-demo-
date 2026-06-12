

const fs = require("fs");

function log(data){

    fs.appendFileSync(
        "./logs/metrics.json",
        JSON.stringify(data) + "\n"
    );
}

module.exports = log;