import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../../styles/Viewhotel.css'
function ViewHotel() {
    const { hotel_id } = useParams()
    const [hotels, sethotels] = useState(null)
  
    useEffect(() => {
        axios.get(`https://api.thiruulaa.com/hotels/get-single-id/${hotel_id}`)
            .then(response => {

                sethotels(response.data)
            })
            .catch(error => {
                console.error("The error is ", error)
            })

    }, [hotel_id])

    if (!hotels) {
        return <div className="container"><p>Loading...</p></div>
    }

    return (
        <div className='container'>
            <h4 className='my-4 text-center'>Hotel details</h4>
            <div className='d-flex justify-content-center align-items-center'>
            <form className='hoteldetailform' style={{maxWidth:"800px" ,width:"100%"}}>
                <div>
                    <label className='form-label' htmlFor='hotelname'>Hotel name</label>
                    <input type='text' className='form-control' placeholder='hotel name' id='hotelname' value={hotels.hotel_name} />
                </div>
                <div>
                    <label className='form-label' htmlFor='hotellocation' >Location</label>
                    <input type='text' className='form-control' placeholder='Location' id='hotellocation' value={hotels.location}/>
                </div>
                <div>
                    <label className='form-label' htmlFor='hotelAddress'>Address</label>
                    <input type='text' className='form-control' placeholder='Address' id='hotelAddress' value={hotels.address}/>
                </div>
                <div>
                    <label className='form-label' htmlFor='hotelcontact'>Contact</label>
                    <input type='text' className='form-control' placeholder='Contact' id='hotelcontact' value={hotels.phone}/>
                </div>
                <div>
                    <label className='form-label' htmlFor='description' >Description</label>
                    <input type='text' className='form-control' placeholder='Description' id='description' value={hotels.description}/>
                </div>
            </form>
            </div>
            <div className='d-flex justify-content-center align-items-center my-5'>
                <button className='btn mx-3 hoteleditbtn'>Edit</button>
                <button className='btn deletehotelbtn'>Delete</button>
            </div>

        </div>
    )
}

export default ViewHotel