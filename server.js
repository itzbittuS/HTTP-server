const http = require('http');
const fs = require('fs');
const server = http.createServer( async (req, res) => {

    let fileLoad = async (fileName) => {
        try{
            return fs.readFileSync(`./${fileName}.html`);
        }catch{
            return "file not found";
        }
    }

    if (req.url == '/') {
        const a = await fileLoad('index');
        res.write(a);
        res.end();
    }

    if (req.url == '/about') {
        const b = await fileLoad('about');
        res.write(b);
        res.end();
    }
});

let port = 3000;
server.listen(port, () => {
    console.log(`server run at http://localhost:3000`)
})