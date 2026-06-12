

function analyze(req){

    return {

        networkSpeed: req.query.speed,
        device: req.query.device,
        cacheState: req.query.cache
    };
}

module.exports = analyze;