const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
    titre: { type: String},
    lieu: { type: String},
    date_debut: { type: String},
    date_fin: { type: String},
    description: { type: String },
    images: {type: String},
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, { timestamps: true })

module.exports = mongoose.model("Event", EventSchema)