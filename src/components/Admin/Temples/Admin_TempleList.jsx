import axios from 'axios'
import React, { useEffect, useState } from 'react'
import '../../../styles/Admin_Templelist.css';
import { Link } from 'react-router-dom';
function Admin_TempleList() {
  const [temples, settemples] = useState([])
  useEffect(() => {
    axios.get("https://api.thiruulaa.com/temples")
      .then(response => {
        const res = Array.isArray(response.data?.temples)
          ? response.data.temples
          : [];
        settemples(res)
      })
      .catch(error => {
        console.error("The error is", error)
      })
  },[])
  return (
    <>
    <div className='container d-md-block d-none d-lg-block'>
      <h3 className='text-center m-4 templelistheading'>Temple List</h3>
      <table className='table table-bordered table-hover'>
        <thead>
          <tr>
            <th>Temple name</th>
            <th>Location</th>

            <th>Open time</th>
            <th>Close time</th>
            <th>Pooja timings</th>
            <th>Deity</th>
            <th>Archagar contact</th>
            <th>Website</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {temples.length > 0 ? (
            temples.map((temple, idx) => (
              <tr>
                <td>{temple.name}</td>
                <td>{temple.location ? `${temple.location.place},${temple.location.state},${temple.location.district}` : "N/A"}</td>
                <td>{temple.open_time}</td>
                <td>{temple.close_time}</td>
                <td>{temple.pooja_timings?.join(", ") || "N/A"}</td>
                <td>{temple.deity}</td>
                <td>{temple.archagar_contact}</td>
                <td><a href={temple.website} target='_blank' rel='none'></a></td>
                <td>
                  <Link to="/" className='btn templelistbtn'>View details</Link>
                </td>

              </tr>
            ))
          ) : (
            <tr className='text-center'>
              <td colSpan={9}>No package Found</td>
            </tr>
          )}


        </tbody>

      </table>
   
    </div>
       <div className='d-block d-md-none d-lg-none'>
        {temples.length > 0 ? (
          temples.map((temple, idx) => (
            <div className='card mb-4 templelistcard' key={idx}>
              <p>{temple.name}</p>
              <p>{temple.location ? `${temple.location.place},${temple.location.state},${temple.location.district}` : "N/A"}</p>
              <p>{temple.open_time}</p>
              <p>{temple.close_time}</p>
              <p>{temple.pooja_timings?.join(", ") || "N/A"}</p>
              <p>{temple.deity}</p>
              <p>{temple.archagar_contact}</p>
              <a href={temple.website} target='_blank'></a>
              <div>
                <Link to="/"className='btn templelistbtn'>View details</Link>
              </div>
            </div>
          ))
        ) : (
          <div>
            <p>No temples found</p>
          </div>
        )}

      </div>
    </>
  )
}

export default Admin_TempleList