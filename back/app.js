const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/database");
const socketIo = require("socket.io");
const http = require("http");

const app = express();
const server = http.createServer(app)
dotenv.config();

const io = new socketIo.Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
})
//on() ecouter evenement 
// emit() declencher evenement
app.set("io", io)

app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(express.json());
app.use(cors());

app.use("/images", express.static("public/images"));

app.use("/event", require("./routes/event.routes"))
app.use("/user", require("./routes/user.routes"))

connectDB().then(() => {
    server.listen(process.env.PORT, () => {
        console.log("Server running " + process.env.PORT)
    })
})