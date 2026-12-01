const express = require('express');

const app = express()

app.get("/", (req, res) => {
    res.send("Hello Server")
})

app.get("/about", (req, res) =>{
    res.send("Just learning new things and diving into backend development.")
})
app.listen(3000)