const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

// this server.js file is responsible to start the server

const app = require("./src/app") /*we required app.js file using app which
 holds the instance (named express) of server and in this server.js file 
 it is stored inside app named variable*/
const connectDB = require("./src/db/db")

connectDB()

app.listen(3000, () => {
    console.log("Server is running at port 3000")
})

