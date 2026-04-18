const mongoose = require("mongoose"); 
const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true }, 
    category: { type: String },
    status: { 
        type: String, 
        enum: ["draft", "pending", "approved"], 
        default: "draft" 
    }, 
    author: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: true 
    } 
}, { timestamps: true }); 
module.exports = mongoose.model("Post", postSchema);