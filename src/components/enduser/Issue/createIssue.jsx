import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateIssue = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');

  const [formData, setFormData] = useState({
    user_id: userId ? parseInt(userId) : 0,
    subject: '',
    description: '',
    issue_date: new Date().toISOString().split('T')[0],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://api.thiruulaa.com/issues/create-new-issue', formData);
      alert('Issue raised successfully');
      navigate('/booking-history'); // Redirect to booking history after submission
    } catch (err) {
      console.error('Issue submission error:', err);
      alert('Something went wrong');
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto bg-white rounded shadow justify-center items-center">
      <h2 className="text-xl font-bold mb-4">Raise an Issue</h2>
      <form 
      style={{backgroundColor: 'aliceblue', padding: '20px', borderRadius: '10px', height: '300px', width:'500px', justifyContent: 'center'}}
      onSubmit={handleSubmit}>
        <label className="block mb-2 font-semibold">Subject</label>
        <input
          type="text"
          name="subject"
          className="w-full p-2 border rounded mb-4"
          value={formData.subject}
          onChange={handleChange}
          required
        />

        <label className="block mb-2 font-semibold">Description</label>
        <textarea
          name="description"
          rows="4"
          className="w-full p-2 border rounded mb-4"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          style={{justifyContent: 'center',backgroundColor: '#50568D', color: 'white', padding: '10px 20px', borderRadius: '5px', width: '200px', height:'50px'}}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Submit Issue
        </button>
      </form>
    </div>
  );
};

export default CreateIssue;
