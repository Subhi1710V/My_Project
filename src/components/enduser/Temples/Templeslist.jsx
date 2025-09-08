import React, { useState } from "react";
import Navbar from "../../common/Navbar";
import '../../../styles/Temple.css';
import {Link} from 'react-router-dom'
import Footer from "../../common/Footer";


const TempleList = () => {
  const [temples, setTemples] = useState([
    {
      id: 1,
      name: "Temple A",
      place: "Place A",
      openingTime: "6:00 AM",
      closingTime: "8:00 PM",
      description: "Beautiful temple",
      events: "Festival in August",
      area: "Tenkasi",
      type: "Sivan"
    },
    {
      id: 2,
      name: "Temple B",
      place: "Place B",
      openingTime: "5:30 AM",
      closingTime: "9:00 PM",
      description: "Ancient temple",
      events: "Pooja in July",
      area: "Madurai",
      type: "Vishnu"
    },
    {
      id: 2,
      name: "Temple B",
      place: "Place B",
      openingTime: "5:30 AM",
      closingTime: "9:00 PM",
      description: "Ancient temple",
      events: "Pooja in July",
      area: "Madurai",
      type: "Vishnu"
    }
  ]);

  const [selectedArea, setSelectedArea] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const uniqueAreas = [...new Set(temples.map((t) => t.area))];
  const uniqueTypes = [...new Set(temples.map((t) => t.type))];

  const filteredTemples = temples.filter((t) => {
    return (
      (!selectedArea || t.area === selectedArea) &&
      (!selectedType || t.type === selectedType)
    );
  });

  return (
    <>
    <div>
      <Navbar />
    </div>
    <div className="container mt-5">
      <div className="row mb-4">
        <div className="col-md-6">
          <label>Select Area :</label>
          <select
            className="form-select"
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
          >
            <option value="">Choose your area</option>
            {uniqueAreas.map((area, index) => (
              <option key={index} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6">
          <label>Temple Type :</label>
          <select
            className="form-select"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">Choose temple type</option>
            {uniqueTypes.map((type, index) => (
              <option key={index} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <table className="table table-bordered text-center">
        <thead className="custom-thead">
          <tr>
            <th>ID</th>
            <th>Temple Name</th>
            <th>Temple Place</th>
            <th>Opening Time</th>
            <th>Closing Time</th>
            <th>Description</th>
            <th>Upcoming Events</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredTemples.map((temple) => (
            <tr key={temple.id}>
              <td>{temple.id}</td>
              <td>{temple.name}</td>
              <td>{temple.place}</td>
              <td>{temple.openingTime}</td>
              <td>{temple.closingTime}</td>
              <td>{temple.description}</td>
              <td>{temple.events}</td>
              <td className="text-success" style={{ cursor: "pointer" }}><Link to="/temple1"> View</Link>
             
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <Footer />
    </>
  );
};

export default TempleList;
