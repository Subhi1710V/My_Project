import '@fortawesome/fontawesome-free/css/all.min.css';

import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../../styles/Editpackage.css';
import { useNavigate } from 'react-router-dom';

function Editpackage() {
    const { id } = useParams();
    const [Edit, setEdit] = useState(false)
    const [package_id, setpackage_id] = useState('')
    const [package_name, setpackage_name] = useState('')
    const [type, settype] = useState('')
    const [description, setdescription] = useState('')
    const [package_features, setpackage_features] = useState('')
    const [creation_date, setcreation_date] = useState('')
    const [end_date, setend_date] = useState('')
    const [package_location, setpackage_location] = useState('')
    const [package_price, setpackage_price] = useState('')
    const [package_image_url, setpackage_image_url] = useState('')
    const [Update, setUpdate] = useState(false)
    const [originaldata, setoriginaldata] = useState({})
    const [imageFile, setimageFile] = useState(null)
    const [message, setmessage] = useState(false)
    const [messagemodal, setmessagemodal] = useState(false)
    const navigate = useNavigate();
    useEffect(() => {
        axios.get(`https://api.thiruulaa.com/api/packages/${id}`)
            .then(response => {
                console.log(response.data)
                setoriginaldata(response.data?.package)
                setpackage_id(response.data?.package?.package_id)
                setpackage_name(response.data?.package?.package_name)
                settype(response.data?.package?.type)
                setdescription(response.data?.package?.description)
                setpackage_features(response.data?.package?.package_features)
                setcreation_date(response.data?.package?.creation_date)
                setend_date(response.data?.package?.end_date)
                setpackage_location(response.data?.package?.package_location)

                setpackage_price(response.data?.package?.package_price)
                setpackage_image_url(response.data?.package?.package_image_url)
            })
    }, [id])

    const handleEdit = () => {
        setEdit(true)
        setUpdate(true)
    }

    const handleupdate = () => {
        const formData = new FormData();
        if (package_name !== originaldata.package_name) {
            formData.append('package_name', package_name)
        }
        if (type !== originaldata.type) {
            formData.append('package_type', type)
        }
        if (location !== originaldata.location) {
            formData.append('package_location', package_location)

        }
        if (description !== originaldata.description) {
            formData.append('package_detail', description)
        }
        if (package_features !== originaldata.package_features) {
            formData.append('package_features', package_features)
        }
        if (creation_date !== originaldata.creation_date) {
            formData.append('start_date', creation_date)
        }
        if (end_date !== originaldata.end_date) {
            formData.append('end_date', end_date)
        }
        if (package_price !== originaldata.package_price) {
            formData.append('package_price', package_price)
        }
        if (imageFile) {
            formData.append('package_image_raw', imageFile);
        }
        axios.put(`https://api.thiruulaa.com/packages/${id}`, formData, {
            headers: {
                "Content-Type": 'multipart/form-data'
            }
        })
            .then(response => {
                setmessagemodal(true)
                setmessage("Package updated successfully")
                setEdit(false)
                setUpdate(false)

            })
            .catch(error => {
                setmessage("Updation failed")
                console.error("The error is", error)
            })

    }
    const Goback = () => {
        navigate(-1)
    }
    const Deletepack = () => {
        axios.delete(`https://api.thiruulaa.com/${id}`)
            .then(response => {
                setmessagemodal(true)
                setmessage("Package deleted successfully")
            })
            .catch(error => {
                console.error("The error is", error)
            })
    }
    return (
        <div className='container main-container'>
            <div className='d-flex justify-content-center align-items-center py-3'>
                <button onClick={Goback} className='backbtn'> <i className="fa-solid fa-arrow-left me-2"></i></button>
            </div>
            <h4 className='my-3 text-center'>Package Details</h4>
            <div className='d-flex justify-content-center align-items-center'>
                <form className='form Editpackforming' style={{ maxWidth: "800px", width: "100%" }}>

                    <div>
                        <label type="file" className='form-label'>Package Image</label>
                        <input type='file' disabled={!Edit} onChange={(e) => { const file = e.target.files[0]; setimageFile(file); setpackage_image_url(URL.createObjectURL(file)); }} className='form-control' />
                    </div>
                    {package_image_url && (
                        <img src={package_image_url} alt='preview' style={{ height: "200px", width: "200px", marginTop: '10px' }} />
                    )}
                    <div>
                        <label htmlFor='packageid' className='form-label'>Package Id</label>
                        <input className='form-control  editinput' placeholder='package_id' readOnly={!Edit} value={package_id} onChange={(e) => setpackage_id(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor='packagename' className='form-label'>Package Name</label>
                        <input className='form-control editinput' placeholder='package_name' readOnly={!Edit} value={package_name} onChange={(e) => setpackage_name(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor='packagelocation' className='form-label'>Package Location</label>
                        <input className='form-control editinput' placeholder='package_location' readOnly={!Edit} value={package_location} onChange={(e) => setpackage_location(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor='packagetype' className='form-label'>Package_type</label>
                        <input className='form-control editinput' placeholder='package_type' readOnly={!Edit} value={type} onChange={(e) => settype(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor='description' className='form-label'>Package_description</label>
                        <textarea readOnly={!Edit} value={description} className='form-control editinput' rows={5} onChange={(e) => setdescription(e.target.value)} />


                    </div>
                    <div>
                        <label htmlFor='features' className='form-label'>Package Features</label>
                        <textarea readOnly={!Edit} value={package_features} className='form-control editinput' rows={5} onChange={(e) => setpackage_features(e.target.value)} />


                    </div>
                    <div>
                        <label htmlFor='startdate' className='form-label'>Start date</label>
                        <input className='form-control editinput' type="date" placeholder='start_date' readOnly={!Edit} value={creation_date} onChange={(e) => setcreation_date(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor='enddate' className='form-label'>End Date</label>
                        <input className='form-control editinput' type='date' placeholder='End_date' readOnly={!Edit} value={end_date} onChange={(e) => setend_date(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor='price' className='form-label'>Price</label>
                        <input className='form-control editinput' placeholder='Price' readOnly={!Edit} value={package_price} onChange={(e) => setpackage_price(e.target.value)} />
                    </div>

                </form>
            </div>
            {Update &&
                <div className='d-flex justify-content-center align-items-center m-4'>
                    <button onClick={handleupdate} className='btn Editokbtn'>Ok</button>
                </div>
            }
            <div className='d-flex justify-content-center align-items-center m-5 '>
                <button onClick={handleEdit} className='btn Adminedit'>Edit</button>
                <button className='btn Admindelete' onClick={Deletepack}>Delete</button>
            </div>
            {messagemodal &&
                <div className='modal-overlay'>
                    <div className='modal-content'>
                        <button className='btn-close' onClick={(e) => setmessagemodal(false)}></button>
                        <p>{message}</p>
                        <div className='d-flex justify-content-center align-items-center'>
                            <button className='btn editokbtn' onClick={(e) => setmessagemodal(false)} >Ok</button>
                        </div>

                    </div>

                </div>}

        </div>
    )
}

export default Editpackage
