const mongoose = require("mongoose")

const MessageSchema = mongoose.Schema({
     name: {
        type: String,
        required: [true, "Name is required"]
     },

     message: {
        type: String,
        required: [true, "Message is required"]
     }
})

const Message = mongoose.model("Message", MessageSchema )
module.exports = Message