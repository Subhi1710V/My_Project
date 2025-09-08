import React, { useState } from "react";
import axios from "axios";
import '../../../styles/Addtemple.css'
// ✅ Initial empty form data
const initialFormData = {
  name: "",
  location: "",
  address: "",
  festival: [""],
  special: [""],
  thalapuranaam: [""],
  open_time: "",
  pooja_timings: [""],
  close_time: "",
  archagar_contact: "",
  benefits: [""],
  deity: "",
  subdeities: [""],
  temple_type: "",
  years_established: "",
  history_summary: "",
  rules: "",
  website: "",
  contact_phone: "",
  email: "",
  entryfree: "",
  parking_availability: "",
  nearest_town: "",
  nearest_railway_station: "",
  nearest_airport: "",
  how_to_reach: "",
  facilities: [""],
  annadhanam_time: "",
  wheelchair_access: false,
  language_support: [""],
  rating: "",
  created_by: "",
  images: null,
};

function AddTemple() {
  const [formData, setFormData] = useState(initialFormData);
const [modalbody,setmodalbody]=useState(false)
const[modalmessage,setmodalmessage]=useState("")

  // Handle simple input change
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (name === "wheelchair_access") {
      setFormData({ ...formData, wheelchair_access: value === "true" });
    } else if (type === "file") {
      setFormData({ ...formData, images: files });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle array fields
  const handleArrayChange = (e, field, index) => {
    const newArr = [...formData[field]];
    newArr[index] = e.target.value;
    setFormData({ ...formData, [field]: newArr });
  };

  // Add new input for array fields
  const addArrayField = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ""] });
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    // array fields
    [
      "festival",
      "special",
      "thalapuranaam",
      "pooja_timings",
      "benefits",
      "subdeities",
      "language_support",
      "facilities",
    ].forEach((field) => {
      formData[field].forEach((item) => {
        if (item) data.append(field, item); // ✅ send without index
      });
    });

    // images
    if (formData.images && formData.images.length > 0) {
      Array.from(formData.images).forEach((file) => {
        data.append("images", file); // ✅ no index
      });
    }

    // other fields
    Object.keys(formData).forEach((key) => {
      if (
        formData[key] !== null &&
        formData[key] !== "" &&
        ![
          "festival",
          "special",
          "thalapuranaam",
          "pooja_timings",
          "benefits",
          "subdeities",
          "language_support",
          "facilities",
          "images",
        ].includes(key)
      ) {
        data.append(key, formData[key]);
      }
    });

    try {
      const res = await axios.post(
        "https://api.thiruulaa.com/temples/temples/",
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      console.log("Temple Added:", res.data);
      setmodalbody(true)
      setmodalmessage("Temple added successfully!");

      // ✅ Reset form
      setFormData(initialFormData);

      // ✅ Clear file input manually
      const fileInput = document.querySelector('input[name="images"]');
      if (fileInput) fileInput.value = "";

    } catch (error) {
      console.error(
        "Error adding temple:",
        error.response?.data || error.message
      );

      if (error.response?.data?.detail) {
        error.response.data.detail.forEach((err) => {
          console.error("Missing/Invalid field:", err.loc, "-", err.msg);
        });
      }

      alert("Failed to add temple.");
    }
  };


    return (
        <div className="container">
            <h4 className="mt-4 text-center" style={{color:"#f8ba3e"}}>Create Temple</h4>
            <div className="d-flex justify-content-center align-items-center">
            <form onSubmit={handleSubmit} className="m-5 Addtempleform" style={{maxWidth:"800px",width:"100%"}}>
                {/* Name */}
                <div className="mb-3">
                    <label className="form-label">Temple Name *</label>
                    <input className="form-control" name="name" value={formData.name} onChange={handleChange} required/>
                </div>

                {/* Location */}
                <div className="mb-3">
                    <label className="form-label">Location *</label>
                    <input className="form-control" name="location" value={formData.location} onChange={handleChange} required/>
                </div>

                {/* Address */}
                <div className="mb-3">
                    <label className="form-label">Address *</label>
                    <textarea className="form-control" name="address" value={formData.address} onChange={handleChange} required/>
                </div>

                {/* Festival */}
                <div className="mb-3">
                    <label className="form-label">Festival</label>
                    {formData.festival.map((fest, i) => (
                        <input
                            key={i}
                            className="form-control mb-2"
                            value={fest}
                            onChange={(e) => handleArrayChange(e, "festival", i)}
                        />
                    ))}
                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => addArrayField("festival")}>
                        Add More
                    </button>
                </div>

                {/* Special */}
                <div className="mb-3">
                    <label className="form-label">Special</label>
                    {formData.special.map((item, i) => (
                        <input
                            key={i}
                            className="form-control mb-2"
                            value={item}
                            onChange={(e) => handleArrayChange(e, "special", i)}
                        />
                    ))}
                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => addArrayField("special")}>
                        Add More
                    </button>
                </div>

                {/* Thalapuranaam */}
                <div className="mb-3">
                    <label className="form-label">Thalapuranaam</label>
                    {formData.thalapuranaam.map((item, i) => (
                        <textarea
                            key={i}
                            className="form-control mb-2"
                            value={item}
                            onChange={(e) => handleArrayChange(e, "thalapuranaam", i)}
                        />
                    ))}
                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => addArrayField("thalapuranaam")}>
                        Add More
                    </button>
                </div>

                {/* Open Time */}
                <div className="mb-3">
                    <label className="form-label">Open Time</label>
                    <input className="form-control" name="open_time" value={formData.open_time} onChange={handleChange} />
                </div>

                {/* Pooja Timings */}
                <div className="mb-3">
                    <label className="form-label">Pooja Timings</label>
                    {formData.pooja_timings.map((item, i) => (
                        <input
                            key={i}
                            className="form-control mb-2"
                            value={item}
                            onChange={(e) => handleArrayChange(e, "pooja_timings", i)}
                        />
                    ))}
                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => addArrayField("pooja_timings")}>
                        Add More
                    </button>
                </div>

                {/* Close Time */}
                <div className="mb-3">
                    <label className="form-label">Close Time</label>
                    <input className="form-control" name="close_time" value={formData.close_time} onChange={handleChange} />
                </div>

                {/* Archagar Contact */}
                <div className="mb-3">
                    <label className="form-label">Archagar Contact</label>
                    <input className="form-control" name="archagar_contact" value={formData.archagar_contact} onChange={handleChange} />
                </div>

                {/* Benefits */}
                <div className="mb-3">
                    <label className="form-label">Benefits</label>
                    {formData.benefits.map((item, i) => (
                        <input
                            key={i}
                            className="form-control mb-2"
                            value={item}
                            onChange={(e) => handleArrayChange(e, "benefits", i)}
                        />
                    ))}
                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => addArrayField("benefits")}>
                        Add More
                    </button>
                </div>

                {/* Deity */}
                <div className="mb-3">
                    <label className="form-label">Deity</label>
                    <input className="form-control" name="deity" value={formData.deity} onChange={handleChange} />
                </div>

                {/* Subdeities */}
                <div className="mb-3">
                    <label className="form-label">Subdeities</label>
                    {formData.subdeities.map((item, i) => (
                        <input
                            key={i}
                            className="form-control mb-2"
                            value={item}
                            onChange={(e) => handleArrayChange(e, "subdeities", i)}
                        />
                    ))}
                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => addArrayField("subdeities")}>
                        Add More
                    </button>
                </div>

                {/* Temple Type */}
                <div className="mb-3">
                    <label className="form-label">Temple Type</label>
                    <input className="form-control" name="temple_type" value={formData.temple_type} onChange={handleChange} />
                </div>

                {/* Years Established */}
                <div className="mb-3">
                    <label className="form-label">Years Established</label>
                    <input className="form-control" name="years_established" value={formData.years_established} onChange={handleChange} />
                </div>

                {/* History Summary */}
                <div className="mb-3">
                    <label className="form-label">History Summary</label>
                    <textarea className="form-control" name="history_summary" value={formData.history_summary} onChange={handleChange} />
                </div>

                {/* Rules */}
                <div className="mb-3">
                    <label className="form-label">Rules</label>
                    <input className="form-control" name="rules" value={formData.rules} onChange={handleChange} />
                </div>

                {/* Website */}
                <div className="mb-3">
                    <label className="form-label">Website</label>
                    <input className="form-control" name="website" value={formData.website} onChange={handleChange} />
                </div>

                {/* Contact Phone */}
                <div className="mb-3">
                    <label className="form-label">Contact Phone</label>
                    <input className="form-control" name="contact_phone" value={formData.contact_phone} onChange={handleChange} />
                </div>

                {/* Email */}
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} />
                </div>

                {/* Entry Fee */}
                <div className="mb-3">
                    <label className="form-label">Entry Fee</label>
                    <input className="form-control" name="entryfree" value={formData.entryfree} onChange={handleChange} />
                </div>

                {/* Parking Availability */}
                <div className="mb-3">
                    <label className="form-label">Parking Availability</label>
                    <input className="form-control" name="parking_availability" value={formData.parking_availability} onChange={handleChange} />
                </div>

                {/* Nearest Town */}
                <div className="mb-3">
                    <label className="form-label">Nearest Town</label>
                    <input className="form-control" name="nearest_town" value={formData.nearest_town} onChange={handleChange} />
                </div>

                {/* Nearest Railway Station */}
                <div className="mb-3">
                    <label className="form-label">Nearest Railway Station</label>
                    <input className="form-control" name="nearest_railway_station" value={formData.nearest_railway_station} onChange={handleChange} />
                </div>

                {/* Nearest Airport */}
                <div className="mb-3">
                    <label className="form-label">Nearest Airport</label>
                    <input className="form-control" name="nearest_airport" value={formData.nearest_airport} onChange={handleChange} />
                </div>

                {/* How to Reach */}
                <div className="mb-3">
                    <label className="form-label">How to Reach</label>
                    <textarea className="form-control" name="how_to_reach" value={formData.how_to_reach} onChange={handleChange} />
                </div>

                {/* Facilities */}
                <div className="mb-3">
                    <label className="form-label">Facilities</label>
                    {formData.facilities.map((item, i) => (
                        <input
                            key={i}
                            className="form-control mb-2"
                            value={item}
                            onChange={(e) => handleArrayChange(e, "facilities", i)}
                        />
                    ))}
                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => addArrayField("facilities")}>
                        Add More
                    </button>
                </div>

                {/* Annadhanam Time */}
                <div className="mb-3">
                    <label className="form-label">Annadhanam Time</label>
                    <input className="form-control" name="annadhanam_time" value={formData.annadhanam_time} onChange={handleChange} />
                </div>

                {/* Wheelchair Access */}
                <div className="mb-3">
                    <label className="form-label">Wheelchair Access</label>
                    <div>
                        <label>
                            <input type="radio" name="wheelchair_access" value="true" checked={formData.wheelchair_access === true} onChange={handleChange} /> Yes
                        </label>
                        <label className="ms-3">
                            <input type="radio" name="wheelchair_access" value="false" checked={formData.wheelchair_access === false} onChange={handleChange} /> No
                        </label>
                    </div>
                </div>

                {/* Language Support */}
                <div className="mb-3">
                    <label className="form-label">Language Support</label>
                    {formData.language_support.map((item, i) => (
                        <input
                            key={i}
                            className="form-control mb-2"
                            value={item}
                            onChange={(e) => handleArrayChange(e, "language_support", i)}
                        />
                    ))}
                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => addArrayField("language_support")}>
                        Add More
                    </button>
                </div>

                {/* Rating */}
                <div className="mb-3">
                    <label className="form-label">Rating</label>
                    <input type="number" step="0.1" className="form-control" name="rating" value={formData.rating} onChange={handleChange} />
                </div>

                {/* Created By */}
                <div className="mb-3">
                    <label className="form-label">Created By</label>
                    <input className="form-control" name="created_by" value={formData.created_by} onChange={handleChange} />
                </div>

                {/* Images */}
                <div className="mb-3">
                    <label className="form-label">Temple Images</label>
                    <input type="file" className="form-control" name="images" multiple accept="image/*" onChange={handleChange} />
                </div>

                {/* Submit */}
                <div className="d-flex justify-content-center align-items-center my-3"> <button type="submit" className="btn addtemplebtn">Add Temple</button></div>
               
            </form>
            </div>
            {modalbody&&(
                <div className="modal-overlay">
                    <div className="modal-content">
                        <p>{modalmessage}</p>
                        <div>
                            <button className="btn" onClick={(e)=>setmodalbody(false)} style={{backgroundColor:"#f8ba3e",color:"black"}}>Ok</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AddTemple;
