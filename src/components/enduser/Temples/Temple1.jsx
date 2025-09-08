import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Card, Row, Col, Spinner } from 'react-bootstrap';
import Navbar from '../../common/Navbar';
import Footer from '../../common/Footer';

function Temple1() {
  const { id } = useParams(); // get temple ID from URL
  const [templeData, setTempleData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/temples/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch temple');
        return res.json();
      })
      .then(data => {
        setTempleData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching temple:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading temple details...</p>
      </div>
    );
  }

  if (!templeData) {
    return (
      <div className="text-center py-5 text-danger">
        <p>Temple not found or failed to load.</p>
      </div>
    );
  }

  const data = templeData;

  return (
    <>
      <div>
        <Navbar />
      </div>
      <Container className="my-4">
        <h2 className="text-center text-primary mb-4">{data.name}</h2>

        <Row className="mb-3">
          <Col md={8}>
            <Card className="mb-3 shadow-sm">
              <Card.Body>
                <Card.Title>Temple Overview</Card.Title>
                <p><strong>Deity:</strong> {data.deity}</p>
                <p><strong>Type:</strong> {data.templeType}</p>
                <p><strong>Established:</strong> {data.yearsEstablished}</p>
                <p><strong>History:</strong> {data.historySummary}</p>
                <p><strong>Thalapuranaam:</strong> {data.thalapuranaam}</p>
              </Card.Body>
            </Card>

            <Card className="mb-3 shadow-sm">
              <Card.Body>
                <Card.Title>Timings</Card.Title>
                <Row>
                  <Col><strong>Open:</strong> {data.openTime}</Col>
                  <Col><strong>Close:</strong> {data.closeTime}</Col>
                </Row>
                <hr />
                <strong>Pooja Timings:</strong>
                <ul>{data.poojaTimings?.map((time, idx) => <li key={idx}>{time}</li>)}</ul>
              </Card.Body>
            </Card>

            <Card className="mb-3 shadow-sm">
              <Card.Body>
                <Card.Title>Festivals & Specialties</Card.Title>
                <strong>Festivals:</strong>
                <ul>{data.festival?.map((fest, idx) => <li key={idx}>{fest}</li>)}</ul>
                <strong>Special:</strong>
                <p>{data.special}</p>
                <strong>Sub Deities:</strong>
                <ul>{data.subdeities?.map((sub, idx) => <li key={idx}>{sub}</li>)}</ul>
                <strong>Benefits:</strong>
                <ul>{data.benefits?.map((b, idx) => <li key={idx}>{b}</li>)}</ul>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-3 shadow-sm">
              <Card.Body>
                <Card.Title>Location</Card.Title>
                <p><strong>District:</strong> {data.location?.district}</p>
                <p><strong>Village/Town:</strong> {data.location?.town}</p>
                <p><strong>Address:</strong> {data.address}</p>
                <p><strong>Latitude:</strong> {data.location?.latitude}</p>
                <p><strong>Longitude:</strong> {data.location?.longitude}</p>
              </Card.Body>
            </Card>

            <Card className="mb-3 shadow-sm">
              <Card.Body>
                <Card.Title>Contact</Card.Title>
                <p><strong>Phone:</strong> {data.contactPhone}</p>
                <p><strong>Email:</strong> {data.email}</p>
                {data.archagarContact && (
                  <>
                    <p><strong>Archagar:</strong> {data.archagarContact.name}</p>
                    <p><strong>Archagar Phone:</strong> {data.archagarContact.phone}</p>
                  </>
                )}
                <p><strong>Created By:</strong> {data.createdBy}</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Card className="mb-3 shadow-sm">
          <Card.Body>
            <Card.Title>Visitor Info</Card.Title>
            <Row>
              <Col md={4}><strong>Entry Fee:</strong> {data.entryFree}</Col>
              <Col md={4}><strong>Parking:</strong> {data.parkingAvailability?.toString()}</Col>
              <Col md={4}><strong>Annadhanam Time:</strong> {data.annadhanamTime}</Col>
            </Row>
            <Row className="mt-3">
              <Col><strong>Languages Supported:</strong> {data.languageSupport?.join(", ")}</Col>
            </Row>
            <Row className="mt-2">
              <Col><strong>Wheelchair Access:</strong> {data.wheelchairAccess ? "Yes" : "No"}</Col>
            </Row>
            <Row className="mt-2">
              <Col><strong>Facilities:</strong>
                <ul>{data.facilities?.map((f, idx) => <li key={idx}>{f}</li>)}</ul>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <Card className="mb-3 shadow-sm">
          <Card.Body>
            <Card.Title>How to Reach</Card.Title>
            <p>{data.howToReach}</p>
            <Row>
              <Col md={4}><strong>Nearest Town:</strong> {data.nearestTown}</Col>
              <Col md={4}><strong>Railway Station:</strong> {data.nearestRailwayStation}</Col>
              <Col md={4}><strong>Airport:</strong> {data.nearestAirport}</Col>
            </Row>
          </Card.Body>
        </Card>

        <Card className="mb-3 shadow-sm">
          <Card.Body>
            <Card.Title>Temple Gallery</Card.Title>
            <Row>
              {data.images?.map((img, idx) => (
                <Col key={idx} xs={6} md={3} className="mb-3">
                  <img src={img} alt={`temple-${idx}`} className="img-fluid rounded shadow" />
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>

        <Card className="mb-5 shadow-sm">
          <Card.Body>
            <Card.Title>Additional Info</Card.Title>
            <p><strong>Rating:</strong> {data.rating} / 5</p>
            <p><strong>Website:</strong> <a href={data.website} target="_blank" rel="noopener noreferrer">{data.website}</a></p>
          </Card.Body>
        </Card>

        <div className="text-center mb-4">
          <button
            className="btn btn-secondary"
            onClick={() => window.location.href = "/Templelist"}
          >
            Back to Temple List
          </button>
        </div>
      </Container>
      <Footer />
    </>
  );
}

export default Temple1;
