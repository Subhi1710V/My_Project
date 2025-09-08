import '@fortawesome/fontawesome-free/css/all.min.css';
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import '../../../styles/Viewenquiry.css';

function Viewenquiry() {
    const { enquiry_id } = useParams()
    const [enquiry, setEnquiry] = useState(null)
    const [edit, setedit] = useState(false)
    const [statusedit, setstatusedit] = useState(false)
    const [reply, setReply] = useState("")
    const [modalbody, setmodalbody] = useState(false)
    const [modalmessage, setmodalmessage] = useState('')
    const [status, setstatus] = useState("")
    const navigate=useNavigate()
    useEffect(() => {
        if (enquiry_id) {
            axios.get(`https://api.thiruulaa.com/api/enquiries/${enquiry_id}`)
                .then(response => {
                    setEnquiry(response.data.enquiry)
                    setReply(response.data.enquiry.reply || "")
                    setstatus(response.data.enquiry.status || "open")
                })
                .catch(error => {
                    console.error('The error is', error)
                })
        }
    }, [enquiry_id])

    const handleReply = () => {
        setedit(true)
    }

    const handleStatus = () => {
        setstatusedit(true)
    }

    const handleReplying = () => {
        axios.put(`https://api.thiruulaa.com/api/enquiries/${enquiry_id}/reply`, {
            reply: reply
        })
            .then(res => {
                setmodalbody(true)
                setmodalmessage("Reply updated successfully ")
                setEnquiry({ ...enquiry, reply: reply, is_replied: true }) 
                setedit(false)
            })
            .catch(err => {
                console.error("Error updating reply", err)
            })
    }

    const handleState = () => {
        axios.put(`https://api.thiruulaa.com/api/enquiries/${enquiry_id}/status`, {
            status: status
        })
            .then(response => {
                setmodalbody(true)
                setmodalmessage("Status updated successfully")
                setEnquiry({ ...enquiry, status: status })
                setstatusedit(false)
            })

    }
     const Goback=()=>{
        navigate('/dashboard/enquiries')
    }

    const handleDeletequery = () => {
        axios.delete(`https://api.thiruulaa.com/api/enquiries/${enquiry_id}`)
        .then(response=>{
            setmodalbody(true)
            setmodalmessage("Query deleted successfully")
        })
        .catch(error=>{

            console.error("The error is",error)
        })

    }

    return (
        <div className='container main-query-container'>
            <div className='d-flex justify-content-center align-items-center py-3'>
                <button onClick={Goback} className='querybackbtn'> <i className="fa-solid fa-arrow-left me-2"></i></button>
            </div>
            <h4 className='text-center mt-0 mb-5'>Enquiry Detail</h4>

            {enquiry ? (
                <form className='enquiryforms p-4 m-2'>
                    <div>
                        <label className='form-label'>Subject</label>
                        <input className='form-control' readOnly value={enquiry.subject} />
                    </div>
                    <div>
                        <label className='form-label'>Description</label>
                        <textarea className='form-control' readOnly value={enquiry.description} />
                    </div>
                    <div>
                        <label className='form-label'>Enquiry date</label>
                        <input className='form-control' readOnly value={enquiry.enquiry_date} />
                    </div>
                    <div className="">
                        <label className="form-label">Reply</label>
                        <div className="d-flex align-items-center gap-2">
                            <textarea
                                className="form-control replytext"
                                value={reply}             
                                onChange={(e) => setReply(e.target.value)} 
                                readOnly={!edit}
                            />
                            <div className='EditReplying'>
                                <button className="btn replybtn" type='button' onClick={handleReply}>Reply</button>
                                {edit && (
                                    <button className='btn btn-warning' type='button' onClick={handleReplying}>Ok</button>
                                )}
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className='form-label'>Status</label>
                        <div className="d-flex align-items-center gap-2">
                            <select
                                className='form-control'
                                value={status}
                                onChange={(e) => setstatus(e.target.value)}
                                disabled={!statusedit}
                            >
                                <option value="Open">Open</option>
                                <option value="Responded">Responded</option>
                            </select>

                            <div className='StatusEdit'>
                                <button className="btn statusbtn" onClick={handleStatus} type='button'>Update status</button>
                                {statusedit && (
                                    <button className='btn btn-warning' type='button' onClick={handleState}>Ok</button>
                                )}
                            </div>
                        </div>
                    </div>

                </form>
            ) : (
                <p>Loading...</p>
            )}

            <div className='d-flex justify-content-center align-items-center mt-4'>
                <button className='btn ' style={{ backgroundColor: "red", color: "white" }} onClick={handleDeletequery}>Delete Query</button>
            </div>
            {modalbody && (
                <div className='modal-overlay '>
                    <div className='modal-content'>
                        <p>{modalmessage}</p>
                        <div>
                            <button className='btn' onClick={(e) => (setmodalbody(false),navigate("/admin/enquiries"))} style={{ backgroundColor: "#f1ad27" }} >Ok</button>
                        </div>

                    </div>

                </div>
            )}
        </div>
    )
}

export default Viewenquiry
