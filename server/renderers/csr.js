

module.exports = (req,res)=>{

    res.send(`
        <div id="app"></div>

        <script>
            document.getElementById("app").innerHTML =
            "<h1>Client Side Rendering</h1>";
        </script>
    `);
};