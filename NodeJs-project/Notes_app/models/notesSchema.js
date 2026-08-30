const mongoose = require("mongoose");

// new mongoose.Schema(schemaDefinition, options)


const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    body: {
        type: String,
        required: true
    },

    
}, {
    timestamps: true
});

// Create Model
const Note = mongoose.model("Note", noteSchema);

// Export Model
module.exports = Note;