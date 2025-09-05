import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Container, Row, Col, Alert, Spinner, Badge } from 'react-bootstrap';
import { busClient, tripClient } from '../api/client';

const TripSearch = () => {
  const [formData, setFormData] = useState({
    source: '',
    destination: '',
    date: ''
  });
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [routes, setRoutes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load available routes for autocomplete
    loadRoutes();
  }, []);

  const loadRoutes = async () => {
    try {
      const response = await busClient.get('/api/v1/routes');
      setRoutes(response.data);
    } catch (error) {
      console.error('Error loading routes:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.source || !formData.destination || !formData.date) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');
    setTrips([]);

    try {
      const response = await tripClient.get('/api/v1/trips/search', {
        params: {
          source: formData.source,
          destination: formData.destination,
          date: formData.date
        }
      });
      setTrips(response.data);
    } catch (error) {
      setError(error.response?.data?.message || 'Error searching trips');
    } finally {
      setLoading(false);
    }
  };

  const handleTripSelect = (tripId) => {
    navigate(`/seats/${tripId}`);
  };

  const formatTime = (time) => {
    if (!time) return '';
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Container>
      <h2 className="mb-4">Search Bus Trips</h2>
      
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>From</Form.Label>
                  <Form.Control
                    as="select"
                    name="source"
                    value={formData.source}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select departure city</option>
                    {routes.map(route => (
                      <option key={route.id} value={route.source}>
                        {route.source}
                      </option>
                    ))}
                  </Form.Control>
                </Form.Group>
              </Col>
              
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>To</Form.Label>
                  <Form.Control
                    as="select"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select arrival city</option>
                    {routes.map(route => (
                      <option key={route.id} value={route.destination}>
                        {route.destination}
                      </option>
                    ))}
                  </Form.Control>
                </Form.Group>
              </Col>
              
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Date of Journey</Form.Label>
                  <Form.Control
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <div className="text-center">
              <Button
                variant="primary"
                type="submit"
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                      className="me-2"
                    />
                    Searching...
                  </>
                ) : (
                  'Search Trips'
                )}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger">{error}</Alert>}

      {trips.length > 0 && (
        <div>
          <h3 className="mb-3">Available Trips</h3>
          <Row>
            {trips.map(trip => (
              <Col key={trip.id} lg={6} className="mb-3">
                <Card className="h-100 trip-card">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h5 className="card-title mb-1">
                          {trip.source} → {trip.destination}
                        </h5>
                        <p className="text-muted mb-0">
                          {formatDate(trip.date)}
                        </p>
                      </div>
                      <Badge bg="success" className="fs-6">
                        ₹{trip.fare}
                      </Badge>
                    </div>
                    
                    <Row className="mb-3">
                      <Col sm={6}>
                        <div className="d-flex align-items-center mb-2">
                          <i className="bi bi-clock me-2"></i>
                          <span><strong>Departure:</strong> {formatTime(trip.departureTime)}</span>
                        </div>
                        <div className="d-flex align-items-center">
                          <i className="bi bi-clock-fill me-2"></i>
                          <span><strong>Arrival:</strong> {formatTime(trip.arrivalTime)}</span>
                        </div>
                      </Col>
                      <Col sm={6}>
                        <div className="d-flex align-items-center mb-2">
                          <i className="bi bi-bus-front me-2"></i>
                          <span><strong>Bus:</strong> {trip.bus?.busNumber || 'N/A'}</span>
                        </div>
                        <div className="d-flex align-items-center">
                          <i className="bi bi-people me-2"></i>
                          <span><strong>Available Seats:</strong> {trip.availableSeats}</span>
                        </div>
                      </Col>
                    </Row>
                    
                    <div className="d-grid">
                      <Button
                        variant="primary"
                        onClick={() => handleTripSelect(trip.id)}
                        disabled={trip.availableSeats === 0}
                      >
                        {trip.availableSeats === 0 ? 'No Seats Available' : 'Select Seats'}
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}

      {!loading && trips.length === 0 && formData.source && formData.destination && formData.date && (
        <Alert variant="info">
          No trips found for the selected criteria. Please try different dates or routes.
        </Alert>
      )}
    </Container>
  );
};

export default TripSearch;


