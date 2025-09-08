

import React, { useEffect, useState } from 'react'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from '../../common/Navbar'
import cardimage1 from '../../../assets/thirupati.jpeg';
import cardimage2 from '../../../assets/meenakshi.jpg';
import cardimage3 from '../../../assets/tanjore.jpg';
import '../../../styles/Packagefull_list.css'
import { Link } from 'react-router-dom'

function Packagefull_list() {
    const [packages, setpackages] = useState([])
    const [error, seterror] = useState('')
    const [currentPage,setcurrentPage]=useState(1);
    const [limit]=useState(10)
    // const getlocalimage = (name) => {
    //     switch (name.toLowerCase()) {
    //         case 'meenakshi':
    //             return cardimage2
    //         case 'tirupati':
    //             return cardimage1
    //         case 'brahadeeshwar':
    //             return cardimage3

    //         default:
    //             return cardimage1

    //     }


    // }

    useEffect(() => {
        const offset = (currentPage-1)*limit
        axios.get(`https://api.thiruulaa.com/api/packages?limit=${limit}&offset=${offset}`)
            .then(response => {

                const result = Array.isArray(response.data.packages)
                    ? response.data.packages
                    : [];


                setpackages(result)
            })
            .catch((error) => {
                console.error("The error is", error)
                seterror("Unable to fetch")
            })
    },[currentPage]);
    const handlenext=()=>{
       setcurrentPage(prev=>prev+1) 
    }
    const handlePrev=()=>{
         if(currentPage>1){
            setcurrentPage(prev=>prev-1);
         }
    }
    return (
        <div>
            <Navbar />
         
            <div className='container'>
                <h1 className='text-center my-4'>All Packages</h1>
                <div className='row'>
                    <div className='col-12 col-md-12 col-lg-12'>
                        {packages.length > 0 ? (
                            packages.map((pack, idx) => (
                                
                                <div className='packagelist-card 'key={idx}>
                                    <div className=' packagelist-section'>
                                        <img src={pack.package_image_url} alt='packaimage' className='packagelist-image'/>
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
                                <h1 className='text-center' style={{color:"#efab23"}}>Package not found</h1>
                            </div>
                        )}

                    </div>

                </div>
                <div className='Pagination'>
                    <button onClick={handlePrev} className='btn  handlepage prev'disabled={currentPage===1}>Previous</button>
                    <span className='btn handlepage page'> {currentPage}</span>
                    <button onClick={handlenext} className='btn handlepage next'>Next</button>
                </div>

            </div>




        </div>
    )
}

export default Packagefull_list


