const express = require('express')
const mongoose = require('mongoose')
const Message = require('./modules/message.module.js')
const PORT = process.env.PORT || 8080
const app = express()
const cors = require('cors');
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cors());

mongoose.connect("mongodb+srv://admin:admin@backenddb.svafxdu.mongodb.net/?appName=BackendDB")
    .then(() => {
        console.log("connected to db")
        app.listen(PORT, () => {
            console.log("server running on port 8080 now")
        })
    })
    .catch(() => {
        console.log("connection failed")
    })

app.get('/', (req, res) => {
    res.send("Hello from Node API")
})

app.get('/api/messages', async (req, res) => {
    try {
        const messages = await Message.find({})
        res.status(200).json(messages)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

app.post('/api/messages', async (req, res) => {
    try {
        console.log('Received body:', req.body);
        const message = await Message.create(req.body)
        res.status(200).json(message)
    } catch (error) {
        // res.status(500).json({ message: error.message })
        console.error('Error creating message:', error);  // <-- detailed error
        res.status(500).json({
            message: error.message,
            name: error.name,
            stack: error.stack
        });
    }
})