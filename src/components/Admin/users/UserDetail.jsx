import React, { useState } from 'react'
import Navbar from '../../common/Navbar'
import { Link } from 'react-router-dom'
import '../../../styles/ViewUser.css'
import { useLocation,useNavigate } from 'react-router-dom'
import axios from 'axios'
function UserDetail() {
  const Location = useLocation();
   const user = Location.state?.user;
   const navigate=useNavigate('')
  const [deleted, setdeleted] = useState(false)
  const handledelete = () => {
    setdeleted(true)
  }
 const handleClose=()=>{
    axios.delete('')
    .then(response=>{
      console.log("Deleted successfully")
      navigate('/')
    })
    .catch(error=>{
      console.error("The error is",error)
    })
   
 }
 
  if (!user) {
    return (
      <div>
        <Navbar />

        <p className='user-unfound'>No user found</p>
        <div className='d-flex justify-content-center align-items-center p-3'>
          <Link to="/userlist" className='btn back-btn'>Back</Link>
        </div>
      </div>

    )
  }
  return (
    <div>
      <Navbar />
      <h4 className='view-header'>User</h4>
      <div className='container d-none d-md-block'>
        <table className='table table-hover table-bordered p-5'>
          <thead className='table-info table-head'>
            <tr>
              <td>Fullname</td>
              <td>Email</td>
              <td>Phone Number</td>
              <td>Role</td>
              <td>Created date</td>
              <td>Updated date</td>
            </tr>
          </thead>
          <tbody className='table-body'>
            <tr>
              <td>{user.Fullname}</td>
              <td>{user.Email}</td>
              <td>{user.Phone_Number}</td>
              <td>User</td>
              <td>{user.Created_Date}</td>
              <td>{user.Updated_date}</td>
            </tr>
          </tbody>
        </table>
        <div className='d-flex justify-content-center align-items-center p-3'>
          <Link to="/userlist" className='btn back-btn'>Back</Link>
          <button className='btn action-delete'  onClick={handledelete}>Delete</button>
        </div>
      </div>
      <div className='container d-md-none d-block'>

        <div className='card p-5 usercard ' style={{ border: "none" }}>
          <p><strong className='userstrong'>Name:</strong>{user.Fullname}</p>
          <p><strong className='userstrong'>Email:</strong>{user.Email}</p>
          <p><strong className='userstrong'>Phone Number :</strong>{user.Phone_Number}</p>
          <p><strong className='userstrong'>Role :</strong>user</p>
          <p><strong className='userstrong'>Created date :</strong>{user.Created_Date}</p>
          <p><strong className='userstrong'>Updated date :</strong>{user.Updated_date}</p>
          <div className='d-flex justify-content-center align-items-center p-3'>

            <Link to="/userlist" className='btn back-btn'>Back</Link>
            <button className='btn action-delete ' onClick={handledelete}>Delete</button>
          </div>
        </div>
      </div>
      {deleted && 
        <div className='modal fade show d-block'>
          <div className='modal-dialog'>
            <div className='modal-content'>
              <div className='modal-header'>
                
                <button className='btn-close' onClick={()=>setdeleted(false)}></button>
              </div>
              <div className='modal-body'>
                  <p>Do you want to delete the user</p>
              </div>
              <div className='modal-footer'>
                <button className='btn btn-danger' onClick={()=>setdeleted(false)}style={{color:"white",fontWeight:"bold"}}>Cancel</button>
                <button className='btn btn-warning' onClick={handleClose} style={{color:"white",fontWeight:"bold"}}>Confirm</button>
              </div>
            </div>

          </div>
        </div>
      }
    </div>
  )
}

export default UserDetail