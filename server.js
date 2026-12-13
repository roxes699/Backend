
var express = require("express");
var cors = require("cors");
var path = require("path");

var app = express();

app.use(cors());
app.use(express.json());

app.use(function(request, response, next) {
    console.log("In comes a request to: " + request.url);
    next();
});

var filePath = path.resolve(__dirname, "publicFile");

app.use("/images", express.static(filePath));

app.use("/images", function(request, response) {
    response.status(404).send("Error: Lesson image not found");
});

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

app.use(function(request, response, next) {
    response.status(404).send("Error: Page unavailable");
});

app.listen(3000, function() {
    console.log("Backend server running");
});
