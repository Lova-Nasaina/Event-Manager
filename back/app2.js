const express = require("express");

const app = express();

app.get("/accueil", (req, res) => {
    if(req.url === "/"){
        res.send("");
    }else{
        res.send("page product");
    }
})

app.listen(8000, () => {
    console.log("Server running 8000")
})


//expiresIn: "10h"

//oiuoeiuroaizeororlkjlsidfllsjldfkjsldff