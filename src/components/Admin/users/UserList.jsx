import React, { useEffect, useState } from 'react'
import Navbar from '../../common/Navbar'
import { Link } from 'react-router-dom'
import '../../../styles/UserList.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import axios from 'axios'
function UserList() {
  const userlist = [{ Fullname: "user1", Email: "user@gmail.com", Phone_Number: "9999999990", Updated_date: "22-07-2025", Created_Date: "21-07-2025" },
  { Fullname: "user2", Email: "user@gmail.com", Phone_Number: "9999999990", Updated_date: "22-07-2025", Created_Date: "21-07-2025" },
  { Fullname: "user3", Email: "user@gmail.com", Phone_Number: "9999999990", Updated_date: "22-07-2025", Created_Date: "21-07-2025" },
  { Fullname: "user4", Email: "user@gmail.com", Phone_Number: "9999999978", Updated_date: "22-07-2025", Created_Date: "21-07-2025" },
  { Fullname: "user5", Email: "user@gmail.com", Phone_Number: "9999999990", Updated_date: "22-07-2025", Created_Date: "21-07-2025" }
  ]
  const [userlists,setuserlists]=useState([])
  useEffect(()=>{
      axios.get('')
      .then(response=>{
        setuserlists(response.data);
      })
      .catch(error=>{
        console.error("The error is",error)
      })
  })

  return (
    <div>
      <Navbar />
      <div className='container d-none d-md-block'>
        <h3 className='user-head'>User Details</h3>
        <table className='table table-hover table-bordered'>
          <thead className='table-info'>
            <tr>
              <th>Full_name</th>
              <th>Email</th>
              <th>Phone Number</th>
              <th>Updated Date</th>
              <th>Created date</th>
              <th>Required Actions</th>
            </tr>
          </thead>
          <tbody>
            {userlist.map((userdetail, idx) =>
              <tr key={idx}>
                <td>{userdetail.Fullname}</td>
                <td>{userdetail.Email}</td>
                <td>{userdetail.Phone_Number}</td>
                <td>{userdetail.Updated_date}</td>
                <td>{userdetail.Created_Date}</td>
                <td>
                  <div className='d-flex justify-content-center align-items-center'>
                    <Link to="/view" className="btn action-view" state={{user:userdetail}}>View</Link>
                    
                  </div>
                </td>
              </tr>
            )}
          </tbody>


        </table>

      </div>

      <div className='d-block d-md-none'>
        <h3 className='user-head'>User Details</h3>
        {userlist.map((userdetail, idx) =>
          <div key={idx} className='card m-4 p-4 mobile-card' style={{border:"none"}}>

            <p><strong>Full Name:</strong>User1</p>
            <p><strong>Email:</strong>user@gmail.com</p>
            <p><strong>Phone Number:</strong>1234567890</p>
            <p><strong>Updated date:</strong>22-07-2025</p>
            <p><strong>Created date:</strong>21-07-2025</p>
            <div className='d-flex justify-content-center align-items-center'>
              <Link to="/view" className='btn action-view' state={{user:userdetail}}>View</Link>
              
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserList