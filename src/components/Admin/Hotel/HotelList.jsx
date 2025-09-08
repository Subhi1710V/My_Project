import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../../styles/Hotellist.css'
function HotelList() {
    // const[hotel_name,sethotel_name]=useState('')
    // const[phone,setphone]=useState('')
    // const[address,setaddress]=useState('')
    // const[description,setdescription]=useState('')
    // const[location,setlocation]=useState('')
    const [hotels, sethotels] = useState([])
    useEffect(() => {
        axios.get('https://api.thiruulaa.com/hotels/list-hotel')
            .then(response => {
                console.log(response.data)
                const res = response.data
                sethotels(res)

            })

    }, [])

    return (
        <>
            <div className='container d-none d-md-block d-lg-block'>
                <h4 className='my-4 text-center text-warning'>Hotel List</h4>
                <table className='table table-bordered table-hover'>
                    <thead className='table-warning'>
                        <tr>
                            <th>Hotel name</th>
                            <th>Address</th>
                            <th>Location</th>
                            <th>Contact</th>
                            <th>Description</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hotels.length > 0 ? (
                            hotels.map((hotel, idx) => (
                                <tr key={idx}>
                                    <td>{hotel.hotel_name}</td>
                                    <td>{hotel.address}</td>
                                    <td>{hotel.location}</td>
                                    <td>{hotel.phone}</td>
                                    <td>{hotel.description}</td>
                                    <td>
                                        
                                        <Link to={`/dashboard/viewhotel/${hotel.hotel_id}`} className='btn hotellistbtn' style={{whiteSpace:"nowrap"}}>View details</Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr className='text-center'>
                                <td colSpan={6}>No hotels found</td>
                            </tr>
                        )}
                    </tbody>
                </table>

            </div>
            <div className='d-block d-md-none d-lg-none container'>
                <h4 className='text-center my-4 text-warning'>Hotel List</h4>
                {hotels.length > 0 ? (
                    hotels.map((hotel, idx) => (
                        <div className='card mb-3 hotellist-card'>
                            <div className='card-body'>
                                <p><strong>Hotel name :</strong>{hotel.hotel_name}</p>
                                <p><strong>Location :</strong>{hotel.location}</p>
                                <p><strong>Address :</strong>{hotel.address}</p>
                                <p><strong>Contact :</strong>{hotel.phone}</p>
                                <p><strong>Description :</strong>{hotel.description}</p>
                                <div>
                                   <Link to={`/dashboard/viewhotel/${hotel.hotel_id}`} className='btn hotellistbtn' style={{whiteSpace:"nowrap"}}>View details</Link>
                                </div>

                            </div>

                        </div>
                    ))
                ) : (
                    <div>No hotel found</div>
                )}

            </div>
        </>
    )
}

export default HotelList