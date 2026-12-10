// main work of app.js file to create the server

const express = require("express");
const { dlopen } = require("process");
const noteModel = require("./models/note.model");

const app = express() //instance of server created and held into variable named app.

app.use(express.json()) //middleware
/**
 * POST /notes => Create a note
 * GET  /notes => Get all notes 
 * DELETE /notes/:id => Delete a note
 * PATCH  /notes/:id => Update a note
 */

app.post("/notes", async (req, res) => {

    const data = req.body // { title, description }
    await noteModel.create({
        title: data.title,
        description: data.description,
    })

    res.status(201).json({
        message: "note created successfully"
    })
})

app.get("/notes", async (req, res) => {
    
    const notes = await noteModel.find() //find always returns an array [] and it reads all the notes created and store it in that array

    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    })
})

app.delete("/notes/:id", async (req, res) => {
    
    const id = req.params.id
    await noteModel.findOneAndDelete({
        _id: id
    })
     
    res.status(200).json({
        message: "Note deleted successfully"
    })
})

app.patch("/notes/:id", async (req, res) => {
    const id = req.params.id
    const description = req.body.description 

    await noteModel.findOneAndUpdate({ _id: id } , 
        { description: description})

    res.status(200).json({
        message: "Note updated successfully"
    })
})


module.exports = app 