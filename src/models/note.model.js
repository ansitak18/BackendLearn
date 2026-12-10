const mongoose = require("mongoose");


const noteSchema = new mongoose.Schema({
    title: String,
    description: String,

})

const noteModel = mongoose.model("note", noteSchema)

module.exports = noteModel
/*
To perform any operation on databases we create 
noteModel to avoid repetitve code writing

## CRUD Operations
### C => Create POST
### R => Read   GET
### U => Update PATCH
### D => Delete DELETE

*/