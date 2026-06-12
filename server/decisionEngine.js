
const SSR = require("./renderers/ssr");
const SSG = require("./renderers/ssg");
const ISR = require("./renderers/isr");
const CSR = require("./renderers/csr");
const STREAM = require("./renderers/streaming");

function decisionEngine(context) {

    if(context.dynamic)
        return SSR;

    if(context.cacheState === "stale")
        return ISR;

    if(context.networkSpeed === "slow")
        return STREAM;

    return SSG;
}

module.exports = decisionEngine;