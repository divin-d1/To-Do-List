const mongoose = require('mongoose')

const TaskSchema = mongoose.Schema({
    taskTitle: {
        type: String,
        required: true
    },
    taskDescription: {
        type: String,
        required: true
    },
    isDone: {
        type: Boolean,
        default: false
    }
})

const task = mongoose.model("Task",TaskSchema)
module.exports  = task;

