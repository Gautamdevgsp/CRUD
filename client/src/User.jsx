import axios from 'axios'
import React, { useState } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function User() {

    const[users, setUsers] = useState([])
    
    useEffect(() => {
      axios.get("http://localhost:3500/")
      .then(result => setUsers(result.data))
      .catch(err => console.log(err))
    },[])

    const handledelete = function(id){
      axios.delete("http://localhost:3500/deleteuser/"+id)
      .then(result =>  
        {console.log(result)
          window.location.reload()}
      )
      .catch(err => console.log(err) )
    }

  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
        <div className='w-60% bg-white rounded p-3'>
            <Link to= "/create" className='btn btn-success'>Add +</Link>
         <table className='table'>
            <thead>
             <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Action</th>
             </tr>
            </thead>

            <tbody>
                  {
                    // study it
                    users.map(function(user) {
                       return <tr>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                            <td>
                                <Link to= {`/update/${user._id}`}className='btn btn-success me-2'>Update</Link>
                                <div className='btn btn-danger' onClick={(e) => handledelete(user._id)}>Delete</div>
                            </td>
                        </tr>
                    })
                  }
            </tbody>
         </table>
        </div>
    </div>

  )
}

export default User