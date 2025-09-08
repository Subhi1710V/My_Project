import React, { useEffect, useState } from 'react';
import { FaAngleDown } from "react-icons/fa";
import {
  Container,
  Row,
  Col,
  Card,
  Spinner,
  Alert,
  Nav,
  Navbar,
  Offcanvas,
  Dropdown,
  Image,
  Button
} from 'react-bootstrap';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
// import axios from 'axios'; // ✅ Uncomment when using real API

export const DashboardHome = () => {
  const [summary, setSummary] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {

    {/*const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [summaryRes, activityRes] = await Promise.all([
          axios.get('/api/admin/summary'),
          axios.get('/api/admin/activity')
        ]);
        setSummary(summaryRes.data);
        setActivities(activityRes.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load dashboard data.');
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);*/}


    // Dummy Data
    const dummySummary = { users: 42, packages: 15, temples: 8, enquiries: 6, issues: 2 };
    const dummyActivities = [
      { message: 'New user registered', timestamp: Date.now() - 1000000 },
      { message: 'Booking created', timestamp: Date.now() - 500000 },
      { message: 'Enquiry received', timestamp: Date.now() - 200000 }
    ];

    const timer = setTimeout(() => {
      setSummary(dummySummary);
      setActivities(dummyActivities);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;
  if (error) return <Container className="mt-4"><Alert variant="danger">{error}</Alert></Container>;

  return (
    <>
      <Row>
        <Col md={4} xl={3} className="mb-3">
          <Card bg="secondary" text="white" onClick={() => navigate('/admin/users')} className="text-center clickable">
            <Card.Body><Card.Title>Users</Card.Title><h4>{summary.users}</h4></Card.Body>
          </Card>
        </Col>
        <Col md={4} xl={3} className="mb-3">
          <Card bg="success" text="white" onClick={() => navigate('/admin/packages')} className="text-center clickable">
            <Card.Body><Card.Title>Bookings</Card.Title><h4>{summary.packages}</h4></Card.Body>
          </Card>
        </Col>
        <Col md={4} xl={3} className="mb-3">
          <Card bg="info" text="white" onClick={() => navigate('/admin/temples')} className="text-center clickable">
            <Card.Body><Card.Title>Temples</Card.Title><h4>{summary.temples}</h4></Card.Body>
          </Card>
        </Col>
        <Col md={4} xl={3} className="mb-3">
          <Card bg="warning" text="dark" onClick={() => navigate('/dashboard/enquiries')} className="text-center clickable">
            <Card.Body><Card.Title>Enquiries</Card.Title><h4>{summary.enquiries}</h4></Card.Body>
          </Card>
        </Col>
        <Col md={4} xl={3} className="mb-3">
          <Card bg="danger" text="white" onClick={() => navigate('manageissues')} className="text-center clickable">
            <Card.Body><Card.Title>Issues</Card.Title><h4>{summary.issues}</h4></Card.Body>
          </Card>
        </Col>
      </Row>
      <Row className="mt-4">
        <Col>
          <h5>Recent Activities</h5>
          <Card>
            <Card.Body>
              <ul className="list-unstyled mb-0">
                {activities.map((activity, index) => (
                  <li key={index} className="mb-2">
                    {activity.message} - <small className="text-muted">{new Date(activity.timestamp).toLocaleString()}</small>
                  </li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

const Sidebar = ({ navigate }) => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const handleToggle = (idx) => {
    setOpenMenu((prev) => (prev === idx ? null : idx));
  };

  // optional: auto-open parent if a child route is active
  useEffect(() => {
    const idx = menuItems.findIndex(
      (item) =>
        item.children && item.children.some((c) => location.pathname.startsWith(c.path))
    );
    if (idx !== -1) setOpenMenu(idx);
  }, [location.pathname]);
  const menuItems = [
    { label: '📊 Dashboard', path: '/dashboard' },
    {
      label: (
        <>
          🎒 Tour Package <FaAngleDown style={{ float: "right" }} />
        </>
      ),
      path: "/dashboard/packages",
      children: [
        { label: "➕ Create Package", path: "/dashboard/Addpackage" },
        { label: "✏️ Manage Package", path: "/dashboard/Package" },
      ],
    },
    { label: '📝 Manage Bookings', path: '/dashboard/bookings' },
    { label: '👥 Manage Users', path: '/dashboard/users' },
    { label: '🛠️ Manage Issues', path: '/dashboard/manageissues' },
    { label: '📩 Manage Enquiries', path: '/dashboard/enquiries' },
    { label: '📄 Manage Pages', path: '/dashboard/pages' },
    {
      label: (
        <>🛕Temples <FaAngleDown style={{ float: "right" }} />

        </>

      ),
      path: "/dashboard/temples", children: [
        { label: "➕ Create Temple", path: "/dashboard/Addtemple" },
        { label: "✏️ Manage Temples", path: "/dashboard/managetemples" }
      ]
    },
    {
      label: (<>🏨 Hotel  <FaAngleDown style={{ float: "right" }} />
      </>), path: "/dashboard/Hotels", 
      children: [{ label: "➕ Create Hotel", path: "/dashboard/Addhotel" }, 
        { label: "✏️ Manage Hotel", path: "/dashboard/Hotellist" }]
    },

    { label: '🚍 Travels', path: '/dashboard/travels' },
  ];

  return (
    <Nav className="flex-column">
      {menuItems.map((item, idx) => (
        <div key={idx}>
          <Nav.Link
            onClick={() => item.children ? handleToggle(idx) : navigate(item.path)}
            className={`text-white px-3 py-2 rounded ${location.pathname === item.path ? "bg-primary fw-bold" : ""
              }`}
            style={{ cursor: "pointer" }}
          >
            {item.label}
          </Nav.Link>

          {/* Render children if exists */}
          {item.children && openMenu === idx && (
            <Nav className="flex-column ms-4">
              {item.children.map((child, cIdx) => (
                <Nav.Link as="span"
                  key={cIdx}
                  onClick={() => navigate(child.path)}
                  className={` px-3 py-2 rounded dropdowntext ${location.pathname === child.path ? "bg-primary fw-bold" : ""
                    }`}
                  style={{ cursor: "pointer", backgroundColor: "orange", marginBottom: "3px", fontSize: "12px", color: "black" }}
                >
                  {child.label}
                </Nav.Link>
              ))}
            </Nav>
          )}
        </div>
      ))}
    </Nav>
  );
};

const Dashboard = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userId');
    navigate('/');
  };

  return (
    <div className="d-flex">
      <style>{`
        .nav-link:hover {
          background-color: rgba(255,255,255,0.1) !important;
        }
      `}</style>

      <Offcanvas show={showSidebar} onHide={() => setShowSidebar(false)} className="d-lg-none" responsive="lg">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="text-success">THIRUULAA</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="bg-dark text-white p-0">
          <Sidebar navigate={navigate} />
        </Offcanvas.Body>
      </Offcanvas>

      <div className="bg-dark text-white p-3 d-none d-lg-block" style={{ width: '250px', minHeight: '100vh' }}>
        <h5 className="text-success mb-4">THIRUULAA</h5>
        <Sidebar navigate={navigate} />
      </div>

      <div className="flex-grow-1">
        <Navbar bg="light" expand="lg" className="px-3 border-bottom">
          <Button variant="outline-secondary" className="d-lg-none me-2" onClick={() => setShowSidebar(true)}>☰</Button>
          <Navbar.Brand className="text-muted">Admin Dashboard</Navbar.Brand>
          <Navbar.Toggle aria-controls="admin-navbar" />
          <Navbar.Collapse id="admin-navbar" className="justify-content-end">
            <Dropdown>
              <Dropdown.Toggle variant="light" id="dropdown-basic" className="d-flex align-items-center gap-2">
                <Image src="https://cdn-icons-png.flaticon.com/512/149/149071.png" roundedCircle width="32" height="32" />
                <span className="text-primary fw-bold">Welcome Admin</span>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Navbar.Collapse>
        </Navbar>

        <main className="p-4">
          <Outlet /> {/* Child components render here */}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;