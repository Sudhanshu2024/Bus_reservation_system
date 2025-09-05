import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Nav, Tab, Table, Form, Modal, Alert, Spinner, Badge } from 'react-bootstrap';
import { busClient, tripClient, bookingClient, reportClient } from '../api/client';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Data states
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [trips, setTrips] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reports, setReports] = useState({});
  
  // Modal states
  const [showBusModal, setShowBusModal] = useState(false);
  const [showRouteModal, setShowRouteModal] = useState(false);
  const [showTripModal, setShowTripModal] = useState(false);
  
  // Form states
 const [busForm, setBusForm] = useState({
  busNumber: '',
  totalSeats: '',
  busType: 'AC', // must be one of: AC, NON_AC, SLEEPER
  operatorName: ''
});
  
  const [routeForm, setRouteForm] = useState({
    source: '',
    destination: '',
    distance: '',
    duration: ''
  });
  
  const [tripForm, setTripForm] = useState({
    routeId: '',
    busId: '',
    date: '',
    departureTime: '',
    arrivalTime: '',
    fare: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [busesRes, routesRes, tripsRes, bookingsRes] = await Promise.all([
        busClient.get('/api/v1/buses'),
        busClient.get('/api/v1/routes'),
        tripClient.get('/api/v1/trips'),
        bookingClient.get('/api/v1/bookings')
      ]);
      
      setBuses(busesRes.data);
      setRoutes(routesRes.data);
      setTrips(tripsRes.data);
      setBookings(bookingsRes.data);
      
      // Load reports
      await loadReports();
    } catch (error) {
      setError('Error loading data');
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadReports = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const [salesReport, routeReport, busReport] = await Promise.all([
        reportClient.get(`/api/v1/reports/sales/daily/${today}`),
        reportClient.get('/api/v1/reports/routes'),
        reportClient.get('/api/v1/reports/buses')
      ]);
      
      setReports({
        sales: salesReport.data,
        routes: routeReport.data,
        buses: busReport.data
      });
    } catch (error) {
      console.error('Error loading reports:', error);
    }
  };

  const handleBusSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await busClient.post('/api/v1/buses', busForm);
    setBuses([...buses, response.data]);
    setShowBusModal(false);
    setBusForm({ busNumber: '', totalSeats: '', busType: 'AC', operatorName: '' });
  } catch (error) {
    setError('Error creating bus');
  }
};

  const handleRouteSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await busClient.post('/api/v1/routes', routeForm);
      setRoutes([...routes, response.data]);
      setShowRouteModal(false);
      setRouteForm({ source: '', destination: '', distance: '', duration: '' });
    } catch (error) {
      setError('Error creating route');
    }
  };

  const handleTripSubmit = async (e) => {
  e.preventDefault();

  // Combine date and time to ISO 8601 datetime string expected by backend
  const departureDateTime = tripForm.date && tripForm.departureTime 
    ? `${tripForm.date}T${tripForm.departureTime}:00`
    : null;

  const arrivalDateTime = tripForm.date && tripForm.arrivalTime 
    ? `${tripForm.date}T${tripForm.arrivalTime}:00`
    : null;

  // Prepare payload with proper types
  const payload = {
    routeId: tripForm.routeId ? Number(tripForm.routeId) : null,
    busId: tripForm.busId ? Number(tripForm.busId) : null,
    departureTime: departureDateTime,
    arrivalTime: arrivalDateTime,
    fare: tripForm.fare ? Number(tripForm.fare) : null,
  };

  try {
    const response = await tripClient.post('/api/v1/trips', payload);
    setTrips([...trips, response.data]);
    setShowTripModal(false);
    setTripForm({ routeId: '', busId: '', date: '', departureTime: '', arrivalTime: '', fare: '' });
    setError('');
  } catch (error) {
    setError('Error creating trip');
    console.error('Trip creation error:', error);
  }
};


  const handleDelete = async (type, id) => {
    if (window.confirm(`Are you sure you want to delete this ${type}?`)) {
      try {
        if (type === 'buses' || type === 'routes') {
          await busClient.delete(`/api/v1/${type}/${id}`);
        } else if (type === 'trips') {
          await tripClient.delete(`/api/v1/${type}/${id}`);
        }
        if (type === 'buses') setBuses(buses.filter(b => b.id !== id));
        if (type === 'routes') setRoutes(routes.filter(r => r.id !== id));
        if (type === 'trips') setTrips(trips.filter(t => t.id !== id));
      } catch (error) {
        setError(`Error deleting ${type}`);
      }
    }
  };

  const renderOverview = () => (
    <Row>
      <Col md={3} className="mb-3">
        <Card className="text-center text-white bg-primary">
          <Card.Body>
            <h3>{buses.length}</h3>
            <p className="mb-0">Total Buses</p>
          </Card.Body>
        </Card>
      </Col>
      <Col md={3} className="mb-3">
        <Card className="text-center text-white bg-success">
          <Card.Body>
            <h3>{routes.length}</h3>
            <p className="mb-0">Total Routes</p>
          </Card.Body>
        </Card>
      </Col>
      <Col md={3} className="mb-3">
        <Card className="text-center text-white bg-info">
          <Card.Body>
            <h3>{trips.length}</h3>
            <p className="mb-0">Active Trips</p>
          </Card.Body>
        </Card>
      </Col>
      <Col md={3} className="mb-3">
        <Card className="text-center text-white bg-warning">
          <Card.Body>
            <h3>{bookings.length}</h3>
            <p className="mb-0">Total Bookings</p>
          </Card.Body>
        </Card>
      </Col>
      
      {reports.sales && (
        <Col md={6} className="mb-3">
          <Card>
            <Card.Header>Today's Sales</Card.Header>
            <Card.Body>
              <h4 className="text-success">₹{reports.sales.totalRevenue || 0}</h4>
              <p className="mb-1">Total Revenue</p>
              <p className="mb-0 text-muted">{reports.sales.totalBookings || 0} bookings</p>
            </Card.Body>
          </Card>
        </Col>
      )}
      
      <Col md={6} className="mb-3">
        <Card>
          <Card.Header>Quick Actions</Card.Header>
          <Card.Body>
            <div className="d-grid gap-2">
              <Button variant="primary" onClick={() => setShowBusModal(true)}>
                Add New Bus
              </Button>
              <Button variant="success" onClick={() => setShowRouteModal(true)}>
                Add New Route
              </Button>
              <Button variant="info" onClick={() => setShowTripModal(true)}>
                Schedule New Trip
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );

  const renderBusManagement = () => (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Bus Management</h5>
        <Button variant="primary" onClick={() => setShowBusModal(true)}>
          Add New Bus
        </Button>
      </div>
      
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Bus Number</th>
            <th>Type</th>
            <th>Total Seats</th>
            <th>Operator</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {buses.map(bus => (
            <tr key={bus.id}>
              <td>{bus.busNumber}</td>
              <td>{bus.busType}</td>
              <td>{bus.totalSeats}</td>
              <td>{bus.operatorName}</td>
              <td>
                <Badge bg="success">Active</Badge>
              </td>
              <td>
                <Button variant="danger" size="sm" onClick={() => handleDelete('buses', bus.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );

  const renderRouteManagement = () => (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Route Management</h5>
        <Button variant="primary" onClick={() => setShowRouteModal(true)}>
          Add New Route
        </Button>
      </div>
      
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Source</th>
            <th>Destination</th>
            <th>Distance (km)</th>
            <th>Duration (min)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {routes.map(route => (
            <tr key={route.id}>
              <td>{route.source}</td>
              <td>{route.destination}</td>
              <td>{route.distance}</td>
              <td>{route.duration}</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => handleDelete('routes', route.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );

  const renderTripManagement = () => (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Trip Management</h5>
        <Button variant="primary" onClick={() => setShowTripModal(true)}>
          Schedule New Trip
        </Button>
      </div>
      
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Route</th>
            <th>Bus</th>
            <th>Date</th>
            <th>Departure</th>
            <th>Arrival</th>
            <th>Fare</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {trips.map(trip => (
            <tr key={trip.id}>
              <td>{trip.source} → {trip.destination}</td>
              <td>{trip.bus?.busNumber || 'N/A'}</td>
              <td>{new Date(trip.date).toLocaleDateString()}</td>
              <td>{trip.departureTime}</td>
              <td>{trip.arrivalTime}</td>
              <td>₹{trip.fare}</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => handleDelete('trips', trip.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );

  const renderReports = () => (
    <Row>
      <Col md={6} className="mb-3">
        <Card>
          <Card.Header>Route Performance</Card.Header>
          <Card.Body>
            {reports.routes ? (
              <div>
                {reports.routes.slice(0, 5).map(route => (
                  <div key={route.routeId} className="d-flex justify-content-between mb-2">
                    <span>{route.source} → {route.destination}</span>
                    <Badge bg="info">{route.occupancyRate}%</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">No route data available</p>
            )}
          </Card.Body>
        </Card>
      </Col>
      
      <Col md={6} className="mb-3">
        <Card>
          <Card.Header>Bus Performance</Card.Header>
          <Card.Body>
            {reports.buses ? (
              <div>
                {reports.buses.slice(0, 5).map(bus => (
                  <div key={bus.busId} className="d-flex justify-content-between mb-2">
                    <span>Bus {bus.busNumber}</span>
                    <Badge bg="success">{bus.utilizationRate}%</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">No bus data available</p>
            )}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-3">Loading admin dashboard...</p>
      </Container>
    );
  }

  return (
    <Container fluid>
      <h2 className="mb-4">Admin Dashboard</h2>
      
      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
      
      <Tab.Container activeKey={activeTab} onSelect={setActiveTab}>
        <Row>
          <Col md={3}>
            <Card>
              <Card.Header>Navigation</Card.Header>
              <Card.Body className="p-0">
                <Nav variant="pills" className="flex-column">
                  <Nav.Item>
                    <Nav.Link eventKey="overview">Overview</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="buses">Bus Management</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="routes">Route Management</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="trips">Trip Management</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="reports">Reports</Nav.Link>
                  </Nav.Item>
                </Nav>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={9}>
            <Tab.Content>
              <Tab.Pane eventKey="overview">{renderOverview()}</Tab.Pane>
              <Tab.Pane eventKey="buses">{renderBusManagement()}</Tab.Pane>
              <Tab.Pane eventKey="routes">{renderRouteManagement()}</Tab.Pane>
              <Tab.Pane eventKey="trips">{renderTripManagement()}</Tab.Pane>
              <Tab.Pane eventKey="reports">{renderReports()}</Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>

      {/* Add Bus Modal */}
      <Modal show={showBusModal} onHide={() => setShowBusModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Bus</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleBusSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Bus Number</Form.Label>
              <Form.Control
                type="text"
                value={busForm.busNumber}
                onChange={(e) => setBusForm({...busForm, busNumber: e.target.value})}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Total Seats</Form.Label>
              <Form.Control
                type="number"
                value={busForm.totalSeats}
                onChange={(e) => setBusForm({...busForm, totalSeats: e.target.value})}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Operator Name</Form.Label>
              <Form.Control
                type="text"
                value={busForm.operatorName}
                onChange={(e) => setBusForm({...busForm, operatorName: e.target.value})}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
  <Form.Label>Bus Type</Form.Label>
  <Form.Select
    value={busForm.busType}
    onChange={(e) => setBusForm({ ...busForm, busType: e.target.value })}
    required
  >
    <option value="AC">AC</option>
    <option value="NON_AC">Non-AC</option>
    <option value="SLEEPER">Sleeper</option>
  </Form.Select>
</Form.Group>
            <div className="d-grid">
              <Button variant="primary" type="submit">Add Bus</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Add Route Modal */}
      <Modal show={showRouteModal} onHide={() => setShowRouteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Route</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleRouteSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Source</Form.Label>
                  <Form.Control
                    type="text"
                    value={routeForm.source}
                    onChange={(e) => setRouteForm({...routeForm, source: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Destination</Form.Label>
                  <Form.Control
                    type="text"
                    value={routeForm.destination}
                    onChange={(e) => setRouteForm({...routeForm, destination: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Distance (km)</Form.Label>
                  <Form.Control
                    type="number"
                    value={routeForm.distance}
                    onChange={(e) => setRouteForm({...routeForm, distance: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Duration (minutes)</Form.Label>
                  <Form.Control
                    type="number"
                    value={routeForm.duration}
                    onChange={(e) => setRouteForm({...routeForm, duration: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <div className="d-grid">
              <Button variant="primary" type="submit">Add Route</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Add Trip Modal */}
      <Modal show={showTripModal} onHide={() => setShowTripModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Schedule New Trip</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleTripSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Route</Form.Label>
                  <Form.Select
                    value={tripForm.routeId}
                    onChange={(e) => setTripForm({...tripForm, routeId: e.target.value})}
                    required
                  >
                    <option value="">Select Route</option>
                    {routes.map(route => (
                      <option key={route.id} value={route.id}>
                        {route.source} → {route.destination}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Bus</Form.Label>
                  <Form.Select
                    value={tripForm.busId}
                    onChange={(e) => setTripForm({...tripForm, busId: e.target.value})}
                    required
                  >
                    <option value="">Select Bus</option>
                    {buses.map(bus => (
                      <option key={bus.id} value={bus.id}>
                        {bus.busNumber} ({bus.busType})
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={tripForm.date}
                    onChange={(e) => setTripForm({...tripForm, date: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Departure Time</Form.Label>
                  <Form.Control
                    type="time"
                    value={tripForm.departureTime}
                    onChange={(e) => setTripForm({...tripForm, departureTime: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Arrival Time</Form.Label>
                  <Form.Control
                    type="time"
                    value={tripForm.arrivalTime}
                    onChange={(e) => setTripForm({...tripForm, arrivalTime: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Fare (₹)</Form.Label>
              <Form.Control
                type="number"
                value={tripForm.fare}
                onChange={(e) => setTripForm({...tripForm, fare: e.target.value})}
                required
              />
            </Form.Group>
            <div className="d-grid">
              <Button variant="primary" type="submit">Schedule Trip</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default AdminDashboard;


