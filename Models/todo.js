// 1. Import mongoose
const mongoose = require('mongoose');

// 2. Define the schema (blueprint)
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// 3. Create the model
const Todo = mongoose.model('Todo', todoSchema);

// 4. Export the model
module.exports = Todo;
