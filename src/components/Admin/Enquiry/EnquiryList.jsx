import '@fortawesome/fontawesome-free/css/all.min.css';
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import '../../../styles/EnquiryList.css';
import { Link, useNavigate } from 'react-router-dom'
import Dashboard from '../Dashboard';
function EnquiryList() {
    // const[enquiry_id,setenquiry_id]=useState('')
    // const[user_id,setuser_id]=useState('')
    // const[subject,setsubject]=useState('')
    // const[description,setdescription]=useState('')
    // const[enquiry_date,setenquiry_date]=useState('')
    // const[reply,setreply]=useState('')
    // const[status,setstatus]=useState('')
    const [enquiries, setenquiries] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        axios.get('https://api.thiruulaa.com/api/enquiries/')
            .then(response => {
                const res = Array.isArray(response.data?.enquiries)
                    ? response.data.enquiries
                    : [];
                setenquiries(res)

            })
            .catch(error => {
                console.error("The error is", error)
            })
    })
    const Goback = () => {
        navigate('/dashboard')
    }
    return (
        <>
       
            <div className='container d-md-block d-lg-block d-none list-query-container'>
                <div className='d-flex justify-content-center align-items-center py-3'>
                    <button onClick={Goback} className='listquerybackbtn'> <i className="fa-solid fa-arrow-left me-2"></i></button>
                </div>
                <h4 className='text-center mt-0 ' style={{ color: "#f3aa1a" }}>Enquiry List</h4>
                <table className='table table-hover table-bordered'>
                    <thead className='table-warning'>
                        <tr>
                            {/* <th>Enquiry id</th>
                        <th>User id</th> */}
                            <th>Subject</th>
                            <th>Description</th>
                            <th>Enquiry date</th>
                            <th>Reply</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>

                        {enquiries.length > 0 ? (
                            enquiries.map((enquiry, idx) => (
                                <tr>
                                    {/* <td>{enquiry.enquiry_id}</td>
                                <td>{enquiry.user_id}</td> */}
                                    <td>{enquiry.subject}</td>
                                    <td>{enquiry.description}</td>
                                    <td>{enquiry.enquiry_date}</td>
                                    <td>{enquiry.reply}</td>
                                    <td >
                                    <span className={enquiry.status == "open" ? "Openstatus" : "respondstatus"}  style={{fontSize:"12px"}}>{enquiry.status}</span>
                                </td>
                                    {/* <td>
                                        <span
                                            className={`badge ${enquiry.status.toLowerCase() === "open" ? "bg-danger" : "bg-success"}`}
                                        style={{padding:"5px"}}>
                                            {enquiry.status}
                                        </span>
                                    </td> */}

                                    <td>
                                        <Link to={`/dashboard/view/${enquiry.enquiry_id}`}className="btn querybtn">View query</Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <div></div>
                        )}

                    </tbody>
                </table>

            </div>
            <div className='container d-block d-md-none d-lg-none'>
                <h4 className='text-center m-5'>Enquiry List</h4>
                {enquiries.length > 0 ? (
                    enquiries.map((enquiry, idx) => (
                        <div className='card mb-4 enquiry-card'>
                            <div className='card-body'>
                                <p><strong>Subject :</strong>{enquiry.subject}</p>
                                <p><strong>Description :</strong>{enquiry.description}</p>
                                <p><strong>Enquiry date :</strong>{enquiry.enquiry_date}</p>
                                <p><strong>Reply :</strong>{enquiry.reply}</p>
                                <p className={enquiry.status == "open" ? "Openstatus" : "respondstatus"} style={{fontSize:"12px"}}><strong>Status :</strong>{enquiry.status}</p>
                                <div className='d-flex justify-content-center align-items-center'>
                                    <Link to={`/dashboard/view/${enquiry.enquiry_id}`}className="btn querybtn">View query</Link>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div>

                    </div>
                )}

            </div>
        </>
    )
}

export default EnquiryList