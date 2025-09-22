const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers["authorization"]; 
   // authorization : Bearer zouerroaijeorijzalekrjzalaekjrlzak
    if(!authHeader) return res.status(404).json({ message: "Token introuvable" });

    const token = authHeader.split(" ")[1];
    if(!token) return res.status(404).json({ message: "token is missing" });

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(err){
        return res.status(500).json({ error: err.message });
    }
}

module.exports = authMiddleware