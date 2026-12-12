
var express = require("express");
var app = express();

app.get("/", function(request, response) {
    response.send("Afterschool lessons is working");
});

app.listen(3000, function() {
    console.log("Backend server running");
});
