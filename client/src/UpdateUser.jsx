import {useState, useEffect} from "react";
import { Link } from "react-router-dom";
import { useParams,useNavigate } from "react-router-dom";
import axios from "axios";

function UpdateUser() {
    const{id} = useParams();
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [age, setAge] = useState();
  const Navigate = useNavigate();

  useEffect(() => {
      axios.get("http://localhost:3500/getUser/"+id)
      .then(result => {console.log(result)
        setName(result.data.name)
        setEmail(result.data.email)
        setAge(result.data.age)
      })
      .catch(err => console.log(err))
    },[])

    const update = function(e){
        e.preventDefault()
        axios.put("http://localhost:3500/updateuser/"+id, {name, email, age})
            .then((result) => {
        console.log(result);
        Navigate("/");
      })
      .catch((err) => console.log(err))
  }
  
  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center ">
      <div className="w-50 bg-white rounded p-3">
        <Link to="/" className="btn btn-outline-dark mb-2">
          Go back to homepage
        </Link>

        <form onSubmit={update}>
          <h2>Update user</h2>

          <div className="mb-2">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter new name"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-2">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter new email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-2">
            <label>Age</label>
            <input
              type="number"
              placeholder="Enter new age"
              className="form-control"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <button className="btn btn-success"> Update </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateUser;
