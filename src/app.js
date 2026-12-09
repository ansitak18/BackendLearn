// main work of app.js file to create the server

const express = require("express");

const app = express() //instance of server created and held into variable named app.

app.use(express.json()) //middleware

const notes = []

/* title , description */

/* Method => POST & api name => /notes */
app.post('/notes', (req, res) => {
    notes.push(req.body)

    res.status(201).json({
        message: "note created successfully"
    }) //201 is status code

})

/** Method => GET & api name => /notes */
app.get('/notes', (req,res) => {
    res.status(200).json({
        message: "notes fetched successfully",
        notes: notes
    })
})

/* Method => DELETE & api name => /notes/:index    
 here in api name which is /notes/:index , /notes/ is static 
 which means it will not change and whatever is written after : is 
 dynamic which is index in this api name.
 /notes/1 => this means the note stored in array with index location 
 1 will be deleted and so on.
 and this index(i.e. dynamic data) is called Params in express
*/
app.delete('/notes/:index', (req, res) => {

    const index = req.params.index //to access the value of index which is deleted and stored in index named variable.
    
    delete notes[ index ]

    res.status(200).json({
        message: "note deleted successfully"
    })


})


/** Method => PATCH & api name => /notes/:index */
app.patch('/notes/:index', (req, res) => {

    const index = req.params.index
    const description = req.body.description
    const title = req.body.title

    notes[ index ].description = description 
    notes[ index ].title = title

    res.status(200).json({
        message: "note updated successfully"
    })
})

module.exports = app 