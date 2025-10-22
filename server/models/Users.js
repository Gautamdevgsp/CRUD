const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/CRUD");

const UserSchema = mongoose.Schema({
    name: String,
    email: String,
    age: Number
})

const userModel = mongoose.model("users", UserSchema);

module.exports = userModel