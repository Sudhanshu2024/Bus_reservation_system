import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, Row, Col, Button, Container, Badge, Table, Alert, Spinner } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { bookingClient, tripClient } from '../api/client';

const Dashboard = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [recentTrips, setRecentTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      loadUserData();
    }
  }, [user]);

  const loadUserData = async () => {
    setLoading(true);
    try {
      const [bookingsRes, tripsRes] = await Promise.all([
        bookingClient.get(`/api/v1/bookings/user/${user.id}`),
        tripClient.get('/api/v1/trips')
      ]);
      
      setBookings(bookingsRes.data);
      // Get recent trips (last 5)
      setRecentTrips(tripsRes.data.slice(0, 5));
    } catch (error) {
      setError('Error loading user data');
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getBookingStatus = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return <Badge bg="success">Confirmed</Badge>;
      case 'PENDING':
        return <Badge bg="warning">Pending</Badge>;
      case 'CANCELLED':
        return <Badge bg="danger">Cancelled</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (time) => {
    if (!time) return '';
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <Container>
      {/* Success Message */}
      {location.state?.message && (
        <Alert variant="success" className="mb-4" dismissible>
          {location.state.message}
          {location.state.bookingId && (
            <div className="mt-2">
              <strong>Booking ID:</strong> {location.state.bookingId}
            </div>
          )}
        </Alert>
      )}

      <h2 className="mb-4">Welcome to Bus Management System</h2>
      
      <Row className="mb-4">
        <Col>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Quick Actions</Card.Title>
              <div className="d-grid gap-2 d-md-block">
                <Button as={Link} to="/search" variant="primary" className="me-2">
                  Search Trips
                </Button>
                {user?.role === 'ADMIN' && (
                  <Button as={Link} to="/admin" variant="success">
                    Admin Panel
                  </Button>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6} className="mb-3">
          <Card>
            <Card.Header>User Information</Card.Header>
            <Card.Body>
              <p><strong>Username:</strong> {user?.username}</p>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Role:</strong> 
                <Badge bg={user?.role === 'ADMIN' ? 'danger' : 'primary'} className="ms-2">
                  {user?.role}
                </Badge>
              </p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6} className="mb-3">
          <Card>
            <Card.Header>System Features</Card.Header>
            <Card.Body>
              <ul className="list-unstyled">
                <li>✅ Real-time seat availability</li>
                <li>✅ Secure booking system</li>
                <li>✅ E-ticket generation</li>
                <li>✅ Payment processing</li>
                <li>✅ Booking management</li>
                {user?.role === 'ADMIN' && (
                  <>
                    <li>✅ Bus & route management</li>
                    <li>✅ Trip scheduling</li>
                    <li>✅ Reports & analytics</li>
                  </>
                )}
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Bookings */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Recent Bookings</h5>
              <Button as={Link} to="/search" variant="outline-primary" size="sm">
                Book New Trip
              </Button>
            </Card.Header>
            <Card.Body>
              {loading ? (
                <div className="text-center py-3">
                  <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </Spinner>
                </div>
              ) : bookings.length > 0 ? (
                <Table responsive striped>
                  <thead>
                    <tr>
                      <th>Booking ID</th>
                      <th>Route</th>
                      <th>Date</th>
                      <th>Seats</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.slice(0, 5).map(booking => (
                      <tr key={booking.id}>
                        <td>#{booking.id}</td>
                        <td>
                          {booking.trip?.source} → {booking.trip?.destination}
                        </td>
                        <td>{formatDate(booking.trip?.date)}</td>
                        <td>
                          {booking.seatNumbers?.map(seat => (
                            <Badge key={seat} bg="info" className="me-1">
                              {seat}
                            </Badge>
                          ))}
                        </td>
                        <td>₹{booking.totalAmount}</td>
                        <td>{getBookingStatus(booking.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center py-4">
                  <p className="text-muted mb-3">No bookings found</p>
                  <Button as={Link} to="/search" variant="primary">
                    Book Your First Trip
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Trips */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Available Trips</h5>
            </Card.Header>
            <Card.Body>
              {loading ? (
                <div className="text-center py-3">
                  <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </Spinner>
                </div>
              ) : recentTrips.length > 0 ? (
                <Row>
                  {recentTrips.map(trip => (
                    <Col key={trip.id} md={6} lg={4} className="mb-3">
                      <Card className="h-100 trip-card">
                        <Card.Body>
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h6 className="card-title mb-1">
                              {trip.source} → {trip.destination}
                            </h6>
                            <Badge bg="success" className="fs-6">
                              ₹{trip.fare}
                            </Badge>
                          </div>
                          <p className="text-muted small mb-2">
                            {formatDate(trip.date)}
                          </p>
                          <div className="mb-2">
                            <small>
                              <strong>Departure:</strong> {formatTime(trip.departureTime)}
                            </small>
                          </div>
                          <div className="mb-3">
                            <small>
                              <strong>Available Seats:</strong> {trip.availableSeats}
                            </small>
                          </div>
                          <Button
                            as={Link}
                            to={`/seats/${trip.id}`}
                            variant="primary"
                            size="sm"
                            className="w-100"
                            disabled={trip.availableSeats === 0}
                          >
                            {trip.availableSeats === 0 ? 'No Seats' : 'Book Now'}
                          </Button>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              ) : (
                <div className="text-center py-4">
                  <p className="text-muted mb-3">No trips available</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Quick Stats */}
      <Row>
        <Col md={3} className="mb-3">
          <Card className="text-center text-white bg-primary">
            <Card.Body>
              <h4>{bookings.length}</h4>
              <p className="mb-0">Total Bookings</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center text-white bg-success">
            <Card.Body>
              <h4>
                {bookings.filter(b => b.status === 'CONFIRMED').length}
              </h4>
              <p className="mb-0">Confirmed</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center text-white bg-warning">
            <Card.Body>
              <h4>
                {bookings.filter(b => b.status === 'PENDING').length}
              </h4>
              <p className="mb-0">Pending</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center text-white bg-info">
            <Card.Body>
              <h4>{recentTrips.length}</h4>
              <p className="mb-0">Available Trips</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="mt-4" onClose={() => setError('')} dismissible>
          {error}
        </Alert>
      )}
    </Container>
  );
};

export default Dashboard;
