
var express = require("express");
var app = express();

app.get("/", function(request, response) {
    response.send("Afterschool lessons is working");
});



app.get("/lessons", function(request, response) {
    var lesson = [
        {
            id: 1,
            topic: "English",
            location: "Hendon",
            price: 40,
            space: 5
        },
        {
            id: 2,
            topic: "History",
            location: "Reading",
            price: 36,
            space: 5
        }
    ];

    response.json(lesson);
});



app.listen(3000, function() {
    console.log("Backend server running");
});
