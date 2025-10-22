import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function CreateUser() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [age, setAge] = useState();
  const Navigate = useNavigate();

  const Submit = function (e) {
    e.preventDefault();
    axios
      .post("http://localhost:3500/createuser", { name, email, age })
      .then((result) => {
        console.log(result);
        Navigate("/");
      })
      .catch((err) => console.log(err));
  };
  
  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center ">
      <div className="w-50 bg-white rounded p-3">
        <Link to="/" className="btn btn-outline-dark mb-2">
          Go back to homepage
        </Link>

        <form onSubmit={Submit}>
          <h2> Add user</h2>

          <div className="mb-2">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter name"
              className="form-control"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-2">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter email"
              className="form-control"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-2">
            <label>Age</label>
            <input
              type="number"
              placeholder="Enter age"
              className="form-control"
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <button className="btn btn-success"> Create </button>
        </form>
      </div>
    </div>
  );
}

export default CreateUser;
