import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, Badge, Modal } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { tripClient, bookingClient, paymentClient } from '../api/client';

const Booking = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  
  const [trip, setTrip] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [totalFare, setTotalFare] = useState(0);
  const [passengers, setPassengers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [bookingData, setBookingData] = useState(null);

  useEffect(() => {
    if (location.state) {
      setSelectedSeats(location.state.selectedSeats || []);
      setTotalFare(location.state.totalFare || 0);
    }
    loadTripDetails();
  }, [tripId, location.state]);

  const loadTripDetails = async () => {
    try {
      setLoading(true);
      const response = await tripClient.get(`/api/v1/trips/${tripId}`);
      setTrip(response.data);
      
      // Initialize passengers array based on selected seats
      if (selectedSeats.length > 0) {
        const initialPassengers = selectedSeats.map((seat, index) => ({
          id: index,
          seatNumber: seat.seatNumber,
          name: '',
          age: '',
          gender: '',
          phone: '',
          email: user?.email || ''
        }));
        setPassengers(initialPassengers);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Error loading trip details');
    } finally {
      setLoading(false);
    }
  };

  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index] = {
      ...updatedPassengers[index],
      [field]: value
    };
    setPassengers(updatedPassengers);
  };

  const validatePassengers = () => {
    for (const passenger of passengers) {
      if (!passenger.name.trim()) {
        setError('Please enter passenger name for all seats');
        return false;
      }
      if (!passenger.age || passenger.age < 1 || passenger.age > 120) {
        setError('Please enter valid age for all passengers');
        return false;
      }
      if (!passenger.gender) {
        setError('Please select gender for all passengers');
        return false;
      }
      if (!passenger.phone.trim()) {
        setError('Please enter phone number for all passengers');
        return false;
      }
      if (!passenger.email.trim()) {
        setError('Please enter email for all passengers');
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validatePassengers()) {
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      // Create booking
      const bookingRequest = {
        tripId: parseInt(tripId),
        userId: user.id,
        seatNumbers: selectedSeats.map(seat => seat.seatNumber),
        passengerDetails: passengers,
        totalAmount: totalFare,
        bookingDate: new Date().toISOString()
      };

      const bookingResponse = await bookingClient.post('/api/v1/bookings', bookingRequest);
      const booking = bookingResponse.data;

      // Create payment record
      const paymentRequest = {
        bookingId: booking.id,
        amount: totalFare,
        paymentMethod: 'CARD', // Default payment method
        status: 'PENDING'
      };

      const paymentResponse = await paymentClient.post('/api/v1/payments/process', paymentRequest);
      
      setBookingData({
        booking: booking,
        payment: paymentResponse.data
      });
      
      setShowConfirmModal(true);
    } catch (error) {
      setError(error.response?.data?.message || 'Error creating booking');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePayment = () => {
    setShowConfirmModal(false);
    // In a real application, this would redirect to a payment gateway
    // For now, we'll simulate successful payment
    navigate('/dashboard', { 
      state: { 
        message: 'Booking successful! Payment processed successfully.',
        bookingId: bookingData?.booking?.id 
      } 
    });
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-3">Loading booking details...</p>
      </Container>
    );
  }

  if (error && !trip) {
    return (
      <Container>
        <Alert variant="danger">{error}</Alert>
        <Button variant="secondary" onClick={() => navigate('/search')}>
          Back to Search
        </Button>
      </Container>
    );
  }

  if (!trip || selectedSeats.length === 0) {
    return (
      <Container>
        <Alert variant="warning">No seats selected for booking</Alert>
        <Button variant="primary" onClick={() => navigate(`/seats/${tripId}`)}>
          Select Seats
        </Button>
      </Container>
    );
  }

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Complete Your Booking</h2>
        <Button variant="outline-secondary" onClick={() => navigate(`/seats/${tripId}`)}>
          Back to Seat Selection
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Trip Details</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col sm={6}>
                  <p><strong>From:</strong> {trip.source}</p>
                  <p><strong>To:</strong> {trip.destination}</p>
                  <p><strong>Date:</strong> {new Date(trip.date).toLocaleDateString()}</p>
                </Col>
                <Col sm={6}>
                  <p><strong>Departure:</strong> {trip.departureTime}</p>
                  <p><strong>Arrival:</strong> {trip.arrivalTime}</p>
                  <p><strong>Bus:</strong> {trip.bus?.busNumber || 'N/A'}</p>
                </Col>
              </Row>
              
              <div className="mt-3">
                <h6>Selected Seats:</h6>
                <div>
                  {selectedSeats.map(seat => (
                    <Badge key={seat.id} bg="primary" className="me-1 mb-1">
                      Seat {seat.seatNumber}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>
              <h5 className="mb-0">Passenger Details</h5>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                {passengers.map((passenger, index) => (
                  <Card key={passenger.id} className="mb-3 border-primary">
                    <Card.Header className="bg-light">
                      <h6 className="mb-0">Passenger {index + 1} - Seat {passenger.seatNumber}</h6>
                    </Card.Header>
                    <Card.Body>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Full Name *</Form.Label>
                            <Form.Control
                              type="text"
                              value={passenger.name}
                              onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                              required
                              placeholder="Enter full name"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Age *</Form.Label>
                            <Form.Control
                              type="number"
                              value={passenger.age}
                              onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                              required
                              min="1"
                              max="120"
                              placeholder="Enter age"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Gender *</Form.Label>
                            <Form.Select
                              value={passenger.gender}
                              onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                              required
                            >
                              <option value="">Select gender</option>
                              <option value="MALE">Male</option>
                              <option value="FEMALE">Female</option>
                              <option value="OTHER">Other</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Phone Number *</Form.Label>
                            <Form.Control
                              type="tel"
                              value={passenger.phone}
                              onChange={(e) => handlePassengerChange(index, 'phone', e.target.value)}
                              required
                              placeholder="Enter phone number"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      
                      <Form.Group className="mb-3">
                        <Form.Label>Email Address *</Form.Label>
                        <Form.Control
                          type="email"
                          value={passenger.email}
                          onChange={(e) => handlePassengerChange(index, 'email', e.target.value)}
                          required
                          placeholder="Enter email address"
                        />
                      </Form.Group>
                    </Card.Body>
                  </Card>
                ))}
                
                <div className="d-grid">
                  <Button
                    variant="primary"
                    type="submit"
                    size="lg"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        Processing...
                      </>
                    ) : (
                      'Proceed to Payment'
                    )}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="sticky-top" style={{ top: '20px' }}>
            <Card.Header>
              <h5 className="mb-0">Booking Summary</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <h6>Fare Details</h6>
                <p className="mb-1"><strong>Per Seat:</strong> ₹{trip.fare}</p>
                <p className="mb-1"><strong>Total Seats:</strong> {selectedSeats.length}</p>
                <hr />
                <h5 className="text-primary">Total Amount: ₹{totalFare}</h5>
              </div>

              <div className="mb-3">
                <h6>Important Notes</h6>
                <ul className="small text-muted">
                  <li>Please verify all passenger details</li>
                  <li>ID proof may be required during travel</li>
                  <li>Booking is non-refundable</li>
                  <li>Arrive 30 minutes before departure</li>
                </ul>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Confirmation Modal */}
      <Modal show={showConfirmModal} onHide={() => setShowConfirmModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Booking Confirmation</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="success">
            <h6>Booking Created Successfully!</h6>
            <p className="mb-0">Your booking has been confirmed. Please proceed with payment to complete the reservation.</p>
          </Alert>
          
          <div className="mb-3">
            <h6>Booking Details:</h6>
            <p><strong>Booking ID:</strong> {bookingData?.booking?.id}</p>
            <p><strong>Total Amount:</strong> ₹{totalFare}</p>
            <p><strong>Payment Status:</strong> Pending</p>
          </div>
          
          <div className="mb-3">
            <h6>Next Steps:</h6>
            <ol>
              <li>Complete payment to confirm your seats</li>
              <li>Receive confirmation email with e-ticket</li>
              <li>Present e-ticket at boarding</li>
            </ol>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handlePayment}>
            Proceed to Payment
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Booking;


