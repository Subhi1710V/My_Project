import React, { useEffect, useState } from 'react';
import { Table, Container, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
// import axios from 'axios'; // Uncomment when using real API

function ManageIssues() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // fetchIssues(); // Uncomment this when using the real API
    loadDummyIssues(); // Dummy function to show output
  }, []);

  // ✅ Dummy Data for Testing
  const loadDummyIssues = () => {
    const dummy = [
      {
        _id: '01',
        name: 'xxxxxxxx',
        mobile: '9999999999',
        email: 'demo@test.com',
        issueType: 'Cancellation',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.',
        createdAt: '2017-05-14T06:03:33',
      },
      {
        _id: '02',
        name: 'yyyyyyyy',
        mobile: '9999999999',
        email: 'demo@test.com',
        issueType: 'Cancellation',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        createdAt: '2017-05-14T13:12:14',
      },
      {
        _id: '03',
        name: 'zzzzzzzzzzzz',
        mobile: '9999999999',
        email: 'demo@test.com',
        issueType: 'Refund',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        createdAt: '2017-05-14T15:45:37',
      },
      {
        _id: '04',
        name: 'XYZ',
        mobile: '9999999999',
        email: 'demo@test.com',
        issueType: 'Refund',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        createdAt: '2017-05-14T15:56:46',
      },
    ];
    setIssues(dummy);
    setLoading(false);
  };

  // ✅ Original API call — use later
  /*
  const fetchIssues = async () => {
    try {
      const response = await axios.get('https://api.thiruulaa.com/issues/list-issues');
      setIssues(response.data.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching issues:', error);
      setLoading(false);
    }
  };
  */

  return (
    <Container className="mt-4">
      <h4 className="bg-primary text-white p-2">Manage Issues</h4>
      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <Table striped bordered responsive hover>
          <thead className="bg-danger text-white">
            <tr>
              <th>#</th>
              <th>NAME</th>
              <th>MOBILE NO.</th>
              <th>EMAIL ID</th>
              <th>ISSUES</th>
              <th>DESCRIPTION</th>
              <th>POSTING DATE</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((issue, index) => (
              <tr key={issue._id}>
                <td>#{String(index + 1).padStart(3, '0')}</td>
                <td>{issue.name}</td>
                <td>{issue.mobile}</td>
                <td>{issue.email}</td>
                <td>{issue.issueType}</td>
                <td>{issue.description}</td>
                <td>{new Date(issue.createdAt).toLocaleString()}</td>
                <td>
                  {/*<Link to={`/admin/issues/view/${issue._id}`}>View</Link>*/}
                  {/* <Link to={`/issues/view/${issue._id}`}>View</Link>*/}
                  <Link to={`/dashboard/issues/view/:id`} className="btn btn-primary btn-sm">
                    View
                    </Link>



                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default ManageIssues;
