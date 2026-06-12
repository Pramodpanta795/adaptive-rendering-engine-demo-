

module.exports = (req,res)=>{

    const html = `
        <h1>Incremental Static Regeneration</h1>
        <p>Cache Revalidated</p>
    `;

    res.send(html);
};