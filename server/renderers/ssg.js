

module.exports = (req,res)=>{

    const html = `
        <h1>Static Site Generation</h1>
        <p>Prebuilt Content</p>
    `;

    res.send(html);
};