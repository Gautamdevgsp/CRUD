import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import CreateUser from "./CreateUser";
import UpdateUser from "./UpdateUser";
import User from "./User";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element ={<User/>}></Route>
        <Route path="/create" element ={<CreateUser/>}></Route>
        <Route path="/update/:id" element ={<UpdateUser/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
