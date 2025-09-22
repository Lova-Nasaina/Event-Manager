const User = require("../model/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const register = async (req, res) => {
    try{
        const { email, password } = req.body
        const exists = await User.findOne({ email })
        if(exists) return res.status(400).json({
            type: "email", 
            message: "Email déjà existe" 
        });

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt);

        const saveUser = await User.create({
            ...req.body,
            password: hashPassword
        })

        const token = jwt.sign({ userId: saveUser.id, username: saveUser.username }, process.env.JWT_SECRET, { expiresIn: "10h" })
        return res.status(201).json({ token });
    }catch(err){
        return res.status(500).json({ error: err.message })
    }
}

const login = async (req, res) => {
    try{
        const { email, password } = req.body
        const user = await User.findOne({ email });
        if(!user) return res.status(403).json({
            type: "email", 
            message: "Adresse email incorrect" 
        });

        const comparedPassword = await bcrypt.compare(password, user.password);
        if(!comparedPassword) return res.status(404).json({
            type: "password", 
            message: "Mot de passe incorrecte"
         });

        const token = jwt.sign({ userId: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "10h" });
        return res.status(201).json({ token })
    }catch(err){
        return res.status(500).json({ error: err.message })
    }
}

module.exports = {register, login}

