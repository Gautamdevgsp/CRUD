const express = require("express");
const cors = require("cors");
const userModel = require("./models/Users");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", function (req, res) {
  userModel
    .find({})
    .then(function (users) {
      res.json(users);
    })
    .catch(function (err) {
      res.json(err);
    });
});

app.post("/createuser", function (req, res) {
  userModel
    .create(req.body)
    .then(function (users) {
      res.json(users);
    })
    .catch(function (err) {
      res.json(err);
    })
});

app.delete("/deleteuser/:id", function(req,res){
     const id = req.params.id;
     userModel.findByIdAndDelete({_id:id})
     .then(function (users) {
      res.json(users);
    })
    .catch(function (err) {
      res.json(err);
    })
})
app.get("/getUser/:id", function (req, res) {
  const id = req.params.id;
  userModel
    .findById({ _id: id })
    .then(function (users) {
      res.json(users);
    })
    .catch(function (err) {
      res.json(err);
    });
});

app.put("/updateuser/:id", function (req, res) {
  const id = req.params.id;
  userModel.findByIdAndUpdate(
    { _id: id },
    { 
        name: req.body.name, 
        email: req.body.email, 
        age: req.body.age })

      .then(function (users) {
        res.json(users);
      })
      .catch(function (err) {
        res.json(err);
      })
  
});


app.listen(3500, function () {
  console.log("Server is running");
});
