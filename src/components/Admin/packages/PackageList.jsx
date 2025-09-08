import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { Navbar } from 'react-bootstrap';
import '../../../styles/PackageList.css';
import { Link, useNavigate } from 'react-router-dom';


function PackageList() {
    const [packages, setpackages] = useState([])
    const [currentpage, setcurrentpage] = useState(1)
    const limit = 10
    const navigate=useNavigate()
    useEffect(() => {
        const offset = (currentpage - 1) * limit
        axios.get(`https://api.thiruulaa.com/api/packages?limit=${limit}&offset=${offset}`)
            .then(response => {
                const res = Array.isArray(response.data?.packages)
                    ? response.data.packages :
                    [];
                setpackages(res);
            })
            .catch(error => {
                console.error("The error is", error)
            })

    }, [currentpage])
    const handleprev = () => {
        setcurrentpage(prev => prev - 1)
    }
    const handlenext = () => {
        setcurrentpage(prev => prev + 1)
    }
    const Goback=()=>{
        navigate('/dashboard')
    }

    return (
        <>
            <div className='container d-none d-md-block d-lg-block package-container' >
                <div className='d-flex justify-content-center align-items-center py-3 '>
                    <button onClick={Goback} className='packagebackbtn'> <i className="fa-solid fa-arrow-left me-2"></i></button>
                </div>
              
                <h3 className='text-center m-5'>Package List</h3>
                <table className='table table-bordered table-hover'>
                    <thead className='table-info'>
                        <tr>
                            <th>Package Id</th>
                            <th>Package Name</th>
                            <th>Package Type</th>
                            <th>Created date</th>
                            <th>Package description</th>
                            <th>Package Price</th>
                            <th>Location</th>
                            <th>Actions Needed</th>

                        </tr>
                    </thead>
                    <tbody>
                        {packages.length > 0 ? (
                            packages.map((adminpack, idx) => (
                                <tr key={idx}>
                                    <td>{adminpack.package_id}</td>
                                    <td>{adminpack.package_name}</td>
                                    <td>{adminpack.type}</td>
                                    <td className='createdate'>{adminpack.creation_date}</td>
                                    <td>{adminpack.description}</td>
                                    <td>{adminpack.package_price}</td>
                                    <td>{adminpack.package_place}</td>
                                    <td>
                                        <div className='d-flex justify-content-center align-items-center'>
                                             <Link to={`/dashboard/Editpackage/${adminpack.package_id}`}className='btn adminview'>View</Link>

                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr className='text-center'>
                                <td colSpan="6" >No packages found</td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>
            <div className='container d-block d-md-none d-lg-none'>
                <h3 className='text-center m-5'>Package List</h3>
                {packages.length > 0 ? (
                    packages.map((adminpack, idx) => (
                        <div key={idx} className='card mb-4 adminpackagecard'>
                            <div className='card-body'>
                                <p><strong>Package Id : </strong>{adminpack.package_id}</p>
                                <p><strong>Package Name : </strong>{adminpack.package_name}</p>
                                <p><strong>Description : </strong>{adminpack.description}</p>
                                <p><strong>Created date : </strong>{adminpack.creation_date}</p>
                                <p><strong>Price : </strong>{adminpack.package_price}</p>
                                <p><strong>Location : </strong>{adminpack.package_place}</p>
                                <div className='d-flex justify-content-center align-items-center'>
                                  <Link to={`/dashboard/Editpackage/${adminpack.package_id}`} className='btn adminview'>View</Link>
                                </div>
                            </div>

                        </div>
                    ))
                ) : (
                    <div className='d-flex justify-content-center align-items-center'>
                        <p className='text-center'>No packages found</p>
                    </div>
                )}

            </div>
            <div className='d-flex justify-content-center align-items-center m-5 page-section'>
                <button onClick={handleprev} disabled={currentpage === 1} className='btn page prevbtn'>Prev</button>
                <span className='btn page currentbtn'>{currentpage}</span>
                <button onClick={handlenext} className='btn page nextbtn'>Next</button>
            </div>

        </>
    )
}

export default PackageList;

