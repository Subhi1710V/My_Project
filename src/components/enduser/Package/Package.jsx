import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import packimage from '../../../assets/package_dummy_image.jpg';
import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from '../../common/Navbar';
import '../../../styles/Package.css';
function Package() {
  const { id } = useParams()
  // const [destiny, setdestiny] = useState(false);
  // const [viewLocation, setviewLocation] = useState('')
  // const [traveldates, settraveldate] = useState('')
  // const [package_id, setpackage_id] = useState('')
  const [package_name, setpackage_name] = useState('')
  // const [type, settype] = useState('')
  const [description, setdescription] = useState('')
  const [package_price, setpackage_price] = useState('')
  const [package_location, setpackage_location] = useState('')
  const [package_features, setpackage_features] = useState('')
  const [package_image_url, setpackage_image_url] = useState(false)
  const [bookmessage, setbookmessage] = useState('')
  const navigate = useNavigate();

  const [book, setbook] = useState(false);
  const formatDateUtc = () => {

    const now = new Date();
    const pad = (n) => n.toString().padStart(2, '0');
    return `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())} ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}`;

  }

  useEffect(() => {
    // const PackageForm = [packageId, packageName, packageType, packageLocation, packagePrice, packageFeatures, packageDetails, startDate, endDate, packageImage]
    axios.get(`https://api.thiruulaa.com/api/packages/${id}`)
      .then(response => {
        // setpackage_id(response.data?.package?.package_id)
        setpackage_image_url(response.data?.package?.package_image_url)
        setpackage_name(response.data?.package?.package_name)
        // settype(response.data?.package?.type)
        setdescription(response.data?.package?.description)
        setpackage_price(response.data?.package?.package_price)
        setpackage_location(response.data?.package?.package_location)
        setpackage_features(response.data?.package?.package_features)



      })
      .catch(error => {
        console.error(error)
      });


  }, [id])

  const [num_guests, setnum_guests] = useState('')
  const [remarks, setremarks] = useState('')
  const [date, setdate] = useState(formatDateUtc());
  const [createdBookingId, setCreatedBookingId] = useState(null);

  const handlebooking = (e) => {
    e.preventDefault()
    const user_id = localStorage.getItem('userId');
    if (!user_id) {
      setbookmessage("Please login or Signup")
      setbook(true)
      return;
    }


    const formattedDate = date.split(' ')[0];

    const bookingData = {
      user_id: parseInt(user_id),
      package_id: parseInt(id),
      booking_date: formattedDate,
      num_guests: parseInt(num_guests),
      remarks: remarks
    };

    axios.post('https://api.thiruulaa.com/api/bookings', bookingData)
      .then(response => {
        console.log(response.data);
        if (response.data?.message === 'Package booked successfully') {
          const bookingId = response.data?.booking_id;
          setdate(formattedDate);
          setremarks('');
          setnum_guests('');

          setbook(true);
          setbookmessage("Package booked successfully")
          setCreatedBookingId(bookingId);
          // setbookmessage("Thank you ,Booking successfull, We contact you soon")

          // navigate('/createIssue');

        }
      })
      .catch(error => {
        if (error.response?.data?.detail) {
          console.error("Validation errors:", error.response.data.detail);
          // alert(
          //   error.response.data.detail
          //     .map((e) => `${e.loc?.join('.') || ''}: ${e.msg}`)
          //     .join('\n')
          // );
        } else {
          console.error("Booking error:", error.response?.data || error.message);
          alert(error.response?.data?.message || "Booking failed.");
        }
      });
  };



  // const handledestiny = () => {
  //   setdestiny(!destiny)
  //   setviewLocation(false)
  //   settraveldate(false)
  // }
  // const handleLocation = () => {
  //   setviewLocation(!viewLocation)
  //   setdestiny(false)
  //   settraveldate(false)
  // }
  // const handledates = () => {
  //   settraveldate(!traveldates)
  //   setviewLocation(false)
  //   setdestiny(false)
  // }

  return (
    <div>
      <Navbar />
      <div className='container'>
        <div className='row'>
          <div className='col-12 col-md-12 col-lg-12'>
            <div className='singlepage-card'>
              <div className='singlepage-section'>
                <img src={package_image_url ? package_image_url : packimage} className='singlepage-image' />
              </div>
              <div className='singlepage-description'>
                <h1>{package_name}</h1>
                <p><strong>Destination :</strong>{package_location}</p>
                <p><strong>Description :</strong>{description}</p>
                <p><strong>Feature :</strong>{package_features}</p>

                <p className='priceviewbtn'>${package_price}</p>



              </div>
            </div>
          </div>
        </div>
        <div className='d-flex justify-content-center'>
          <div className='comment-section my-4' style={{ maxWidth: "600px", width: "100%" }} >
            <form className='px-5' onSubmit={handlebooking}>
              <h5 className='mt-4 text-center'>Booking Form</h5>
              <div className='singlepage-date'>

                <label htmlFor='fromdate' className='form-label'>From</label>
                <input
                  type='date'
                  id='fromdate'
                  className='form-control'
                  value={date.split(' ')[0]}
                  onChange={(e) => setdate(e.target.value + ' 00:00:00')}
                />


              </div>
              <div>
                <label className='form-label'>Members</label>
                <input type='number' className='form-control' value={num_guests} onChange={(e) => setnum_guests(e.target.value)} required />
              </div>
              <div>
                <h5>Add Comments</h5>
                <textarea typeof='Comments' value={remarks} onChange={(e) => setremarks(e.target.value)} className='form-control' required></textarea>
              </div>

              <div className='booknow-section'>
                <button className='btn booknow' type='submit'>Book Now</button>
              </div>
            </form>
          </div>
        </div>





      </div>
      {/* {book &&
        <div className='modal-overlay'>
          <div className='modal-content'>
            <button className='btn-close' onClick={() => setbook(false)}></button>
            <p className='text-center'>{bookmessage}</p>
            <div className='d-flex justify-content-center align-items-center'>
              <button className='btn okbutton' onClick={()=>{setbook(false);if(bookmessage==="Please login or Signup"){navigate('/signin')} else if(bookmessage==="Thank you ,Booking successfull, We contact you soon"){navigate('/packagefulllist')}}}>Ok</button>
            </div>
          </div>

        </div>
      } */}
      {book && (
        <div className='modal-overlay'>
          <div className='modal-content'>
            {/* <button className='btn-close' onClick={() => setbook(false)}></button> */}
            <p className='text-center'>{bookmessage}</p>

            <div className='d-flex justify-content-center gap-3'>
              {createdBookingId && (
                <button
                  className='btn btn-outline-danger'
                  onClick={() => navigate(`/raise-issue/${createdBookingId}`)}
                >
                  Raise Issue
                </button>
              )}

              <button
                className='btn okbutton'
                onClick={() => {
                  setbook(false);
                  if (bookmessage === 'Please login or Signup') {
                    navigate('/signin');
                  } else {
                    navigate('/packagefulllist');
                  }
                }}
              >
                Ok
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  )
}

export default Package