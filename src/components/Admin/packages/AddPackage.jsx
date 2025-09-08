
import axios from 'axios';
import React, { useState } from 'react';
import '../../../styles/Addpackage.css';
import { useNavigate } from 'react-router-dom';

function AddPackage() {
    const [package_name, setPackageName] = useState('');
    const [package_type, setPackageType] = useState('');
    const [package_location, setPackageLocation] = useState('');
    const [package_price, setPackagePrice] = useState('');
    const [package_features, setPackageFeatures] = useState('');
    const [package_detail, setPackageDetail] = useState('');
    const [start_date, setStartDate] = useState('');
    const [end_date, setEndDate] = useState('');
    const [package_image_raw, setPackageImageRaw] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);
    const [responseMessage, setResponseMessage] = useState('');
    const [modalmessage, setmodalmessage] = useState(false)
    const navigate=useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('package_name', package_name);
        formData.append('package_type', package_type);
        formData.append('package_location', package_location);
        formData.append('package_price', package_price);
        formData.append('package_features', package_features);
        formData.append('package_detail', package_detail);
        formData.append('start_date', start_date);
        formData.append('end_date', end_date);

        if (package_image_raw) {
            formData.append('package_image_raw', package_image_raw);
        }

        try {
            const response = await axios.post('https://api.thiruulaa.com/packages/create', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data?.message === 'Package created successfully.') {
                setmodalmessage(true)
                setResponseMessage('Package created successfully!');

                setPackageName('');
                setPackageType('');
                setPackageLocation('');
                setPackagePrice('');
                setPackageFeatures('');
                setPackageDetail('');
                setStartDate('');
                setEndDate('');
                setPackageImageRaw(null);
                setPreviewImage(null);
            }
        } catch (err) {
            setmodalmessage(true)
            setResponseMessage('Failed to create package.');
            console.error(err);
        }
    };
     const Goback = () => {
        navigate('/dashboard')
    }

    return (
        <div className="container mt-4  addpack-container">
            <div className='d-flex justify-content-center align-items-center py-3'>
                <button onClick={Goback} className='Addpackbackbtn'> <i className="fa-solid fa-arrow-left me-2"></i></button>
            </div>
            <h4 className='text-center my-3'>Add New Package</h4>
            
            <div className="d-flex justify-content-center ">
                <form onSubmit={handleSubmit} style={{ maxWidth: "800px", width: "100%" }} className='packagecontain m-3'>
                    <div className="mb-3">
                        <label className="form-label">Package Image</label>
                        <input
                            type="file"
                            className="form-control"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files[0];
                                setPackageImageRaw(file);
                                setPreviewImage(URL.createObjectURL(file));
                            }}
                        />
                        {previewImage && <img src={previewImage} alt="Preview" className="img-fluid mt-2" style={{ maxHeight: '200px' }} />}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Package Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={package_name}
                            onChange={(e) => setPackageName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Package Type</label>
                        <input
                            type="text"
                            className="form-control"
                            value={package_type}
                            onChange={(e) => setPackageType(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Package Location</label>
                        <input
                            type="text"
                            className="form-control"
                            value={package_location}
                            onChange={(e) => setPackageLocation(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Package Price</label>
                        <input
                            type="number"
                            className="form-control"
                            value={package_price}
                            onChange={(e) => setPackagePrice(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Package Features</label>
                        <textarea
                            className="form-control"
                            value={package_features}
                            onChange={(e) => setPackageFeatures(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Package Detail</label>
                        <textarea
                            className="form-control"
                            value={package_detail}
                            onChange={(e) => setPackageDetail(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Start Date</label>
                        <input
                            type="datetime-local"
                            className="form-control"
                            value={start_date}
                            onChange={(e) => setStartDate(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">End Date</label>
                        <input
                            type="datetime-local"
                            className="form-control"
                            value={end_date}
                            onChange={(e) => setEndDate(e.target.value)}
                            required
                        />
                    </div>
                    <div className='d-flex justify-content-center align-items-center'>
                        <button type="submit" className="btn Addbtn ">
                            Add package
                        </button>
                    </div>
                </form>
            </div>
            {modalmessage &&
                <div className='modal-overlay'>
                    <div className='modal-content'>
                        {/* <button className='btn-close' onClick={(e)=>setmodalmessage(false)}></button> */}
                        <p>{responseMessage}</p>
                        <div>
                            <button className='btn addokbtn' onClick={(e) => setmodalmessage(false)}>Ok</button>
                        </div>
                    </div>
                </div>
            }
        </div>
    );
}

export default AddPackage;
