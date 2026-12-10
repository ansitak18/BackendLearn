# NOTES OF BACKEND 

### GET => Reads data from the server using the URL. 

### POST => Sends data to the server to create something new. 

### PATCH => Partially updates existing data on the server(Only changing the specific fields sent).

### DELETE => Removes data from the server.


### req ==> any data transfer from frontend to backend can only be accessed with req (request) keyword.

### res ==> any data transfer from backend to frontend can only be done using res (response) keyword. 

/*
app.get("/", (req, res) => {
    res.send("Hello Server")
})

app.get("/about", (req, res) =>{
    res.send("Just learning new things and diving into backend development.")
})

app.listen(3000) //server is started using listen() method 
*/


## CRUD 
### C => Create
### R => Read
### U => Update
### D => Delete

// ani wP1Q9pXQVFABJT2f

// Mongoose package is used to establish connection between server and database 

#### Schema Creation => To tell database how our data will be shown.

#### find() => reads all the data and returns it in an array. Returns an array of object. We can also give condition in this method also. And returns an empty array if there is no such data or query. [] or [{}, {}, {}....]

#### findOne() => reads one particular data we have defined inside this method. Returns single object. And it returns null if we give a certain condition which does not exist. {} or null
