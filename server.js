
var express = require("express");
var cors = require("cors");
var path = require("path");

require("dotenv").config({ path: "./config.env" });

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_PREFIX +
    encodeURIComponent(process.env.MONGODB_USERNAME) + ":" +
    encodeURIComponent(process.env.MONGODB_PASSWORD) +
    process.env.MONGODB_URL;

const client = new MongoClient(uri);
const db = client.db("AfterschoolLessons");

async function connectToMongoDB() {
    try {
        await client.connect();
        console.log("Afterschool database successfully connected");
    } catch (error) {
        console.log("MongoDB connection failed");
        console.log(error.message);
    }
}

connectToMongoDB();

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

app.get("/lessons", async function(request, response) {
    var lessonCollection = db.collection("lesson");
    var lesson = await lessonCollection.find({}).toArray();

    response.json(lesson);
});

app.use(function(request, response, next) {
    response.status(404).send("Error: Page unavailable");
});

app.listen(3000, function() {
    console.log("Backend server running");
});
