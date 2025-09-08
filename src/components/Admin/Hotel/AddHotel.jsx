import axios from 'axios'
import React, { useState } from 'react'
import '../../../styles/Addhotel.css'
import { useNavigate } from 'react-router-dom'
function AddHotel() {
    const [hotel_name, sethotel_name] = useState('')
    const [location, setlocation] = useState('')
    const [address, setaddress] = useState('')
    const [description, setdescription] = useState('')
    const [phone, setphone] = useState('')
      const [modalbody,setmodalbody]=useState(false)
    const [modalmessage,setmodalmessage]=useState('')
    const navigate=useNavigate()
    const handleHotel = (e) => {
        e.preventDefault()
        axios.post('https://api.thiruulaa.com/hotels/create-hotels', {
            hotel_name: hotel_name,
            phone: phone,
            address: address,
            description: description,
            location: location
        })
            .then(response => {
                setmodalbody(true)
                setmodalmessage("Hotel created successfully")
                sethotel_name('')
                setaddress('')
                setlocation('')
                setphone('')
                setdescription('')
            })
            .catch(error => {
                console.error("The error is", error)
            })

    }
     const Goback = () => {
        navigate('/dashboard')
    }
    return (
        <div className='container hotellist-container'>
            <div className='d-flex justify-content-center align-items-center py-3'>
                    <button onClick={Goback} className='hotellistbackbtn'> <i className="fa-solid fa-arrow-left me-2"></i></button>
                </div>
            <h4 className='text-center my-4'>Create Hotel</h4>
            <div className='d-flex justify-content-center align-items-center'>
            <form className='form hotelformadd' onSubmit={handleHotel} style={{maxWidth:"800px" , width:"100%"}}>
                <div>
                    <label className='form-label' htmlFor='hotel_name' >Hotel name</label>
                    <input className='form-control' id='hotel_name' placeholder='Hotel name' value={hotel_name} onChange={(e) => sethotel_name(e.target.value)} />
                </div>
                <div>
                    <label className='form-label' htmlFor='location' >Location</label>
                    <input className='form-control' id='location' placeholder='Location' value={location} onChange={(e) => setlocation(e.target.value)} />
                </div>
                <div>
                    <label className='form-label' htmlFor='address' >Location</label>
                    <input className='form-control' id='address' placeholder='Address' value={address} onChange={(e) => setaddress(e.target.value)} />
                </div>
                <div>
                    <label className='form-label' htmlFor='phone' >Contact</label>
                    <input className='form-control' id='contact' placeholder='Contact' value={phone} onChange={(e) => setphone(e.target.value)} />
                </div>
                <div>
                    <label className='form-label' htmlFor='description' >Description</label>
                    <textarea className='form-control' id='description' placeholder='description' value={description} onChange={(e) => setdescription(e.target.value)} />
                </div>
                <div className='d-flex justify-content-center align-items-center my-4'>
                    <button className='btn createhotelbtn'>
                        Add Hotel
                    </button>
                </div>

            </form>
            </div>
            {modalbody && (
                <div className='modal-overlay'>
                    <div className='modal-content'>
                        <p>{modalmessage}</p>
                        <button className='btn' onClick={(e)=>{setmodalbody(false),navigate('/admin/Hotels')}}>Ok</button>

                    </div>

                </div>
            )}

        </div>
    )
}

export default AddHotel