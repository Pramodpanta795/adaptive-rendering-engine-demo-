

module.exports = (req,res)=>{

    res.write("<h1>Streaming SSR</h1>");

    setTimeout(()=>{
        res.write("<p>Chunk 1 Loaded</p>");
    },1000);

    setTimeout(()=>{
        res.write("<p>Chunk 2 Loaded</p>");
        res.end();
    },2000);
};