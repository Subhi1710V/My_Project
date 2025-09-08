import React, { useEffect, useState } from 'react'
import Navbar from '../../common/Navbar';

import cardimage1 from '../../../assets/thirupati.jpeg';
import cardimage2 from '../../../assets/meenakshi.jpg';
import cardimage3 from '../../../assets/tanjore.jpg';


import { Link } from 'react-router-dom';
import axios from 'axios';


function Package_list() {
  const getlocalimage = (name) => {
    switch (name.toLowerCase()) {
      case 'meenakshi':
        return cardimage2
      case 'tirupati':
        return cardimage1
      case 'brahadeeshwar':
        return cardimage3

      default:
        return cardimage1

    }


  }
  const [packages, setpackages] = useState([])

  useEffect(() => {
    axios.get('https://api.thiruulaa.com/api/packages?limit=3&offset=0')
      .then(response => {
        const result = Array.isArray(response.data?.packages) ?
          response.data.packages :
          [];
        setpackages(result)

      })
      .catch(error => {
        console.error("The error is", error)
      })
  })
  return (
    <>
      <div>
        <Navbar />
      </div>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginTop: '20px', color: '#00A100'}}>List of Package</h1>
        {packages.length > 0 ?
          (packages.map((pack, idx) => (
            <div className='packagelist-card ' key={idx}>
              <div className=' packagelist-section'>
                <img src={getlocalimage(pack.package_name)} alt='packaimage' className='packagelist-image' />
              </div>
              <div className=' packagelist-description'>
                <h2>{pack.package_name}</h2>
                <p><strong>Package type :</strong>{pack.type}</p>
                <p><strong>Description :</strong>{pack.description || 'No description'}</p>
                <Link to={`/packagedetails/${pack.package_id}`} className='btn fulllist-btn'>View details</Link>
              </div>


            </div>
          ))
          ) : (
            <div>
                <p className='text-center'>No package found</p>
            </div>
          )}
      </div>

      <div className='d-flex justify-content-center align-items-center'>
        <Link to='/Packagefulllist' className='btn' style={{ backgroundColor: "#FEA800", color: "white", width: "200px", height: "40px", fontWeight: "bold" }}>View all packages</Link>
      </div>

    </>
  )
}

export default Package_list;