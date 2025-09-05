import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Alert, Spinner, Badge, Modal } from 'react-bootstrap';
import { tripClient } from '../api/client';

const SeatSelection = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    loadTripAndSeats();
  }, [tripId]);

  const loadTripAndSeats = async () => {
    try {
      setLoading(true);
      
      // Load trip details
      const tripResponse = await tripClient.get(`/api/v1/trips/${tripId}`);
      setTrip(tripResponse.data);
      
      // Load seat layout
      const seatsResponse = await tripClient.get(`/api/v1/trips/${tripId}/seats`);
      setSeats(seatsResponse.data);
    } catch (error) {
      setError(error.response?.data?.message || 'Error loading trip details');
    } finally {
      setLoading(false);
    }
  };

  const handleSeatClick = (seat) => {
    if (seat.status === 'BOOKED' || seat.status === 'BLOCKED') {
      return; // Seat is not available
    }

    setSelectedSeats(prev => {
      if (prev.find(s => s.id === seat.id)) {
        // Remove seat if already selected
        return prev.filter(s => s.id !== seat.id);
      } else {
        // Add seat to selection
        return [...prev, seat];
      }
    });
  };

  const getSeatClass = (seat) => {
    let baseClass = 'seat';
    
    if (seat.status === 'BOOKED') {
      baseClass += ' seat-booked';
    } else if (seat.status === 'BLOCKED') {
      baseClass += ' seat-blocked';
    } else if (selectedSeats.find(s => s.id === seat.id)) {
      baseClass += ' seat-selected';
    } else {
      baseClass += ' seat-available';
    }
    
    return baseClass;
  };

  const getSeatStatusText = (seat) => {
    if (seat.status === 'BOOKED') return 'Booked';
    if (seat.status === 'BLOCKED') return 'Blocked';
    if (selectedSeats.find(s => s.id === seat.id)) return 'Selected';
    return 'Available';
  };

  const calculateTotalFare = () => {
    if (!trip || selectedSeats.length === 0) return 0;
    return trip.fare * selectedSeats.length;
  };

  const handleProceedToBooking = () => {
    if (selectedSeats.length === 0) {
      setError('Please select at least one seat');
      return;
    }
    setShowConfirmModal(true);
  };

  const confirmBooking = () => {
    setShowConfirmModal(false);
    navigate(`/booking/${tripId}`, { 
      state: { 
        selectedSeats, 
        totalFare: calculateTotalFare() 
      } 
    });
  };

  const renderSeat = (seat) => (
    <div
      key={seat.id}
      className={getSeatClass(seat)}
      onClick={() => handleSeatClick(seat)}
      title={`Seat ${seat.seatNumber} - ${getSeatStatusText(seat)}`}
    >
      <span className="seat-number">{seat.seatNumber}</span>
    </div>
  );

  const renderSeatRow = (rowSeats, rowIndex) => (
    <div key={rowIndex} className="seat-row">
      {rowSeats.map(seat => renderSeat(seat))}
    </div>
  );

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-3">Loading seat layout...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Alert variant="danger">{error}</Alert>
        <Button variant="secondary" onClick={() => navigate('/search')}>
          Back to Search
        </Button>
      </Container>
    );
  }

  if (!trip) {
    return (
      <Container>
        <Alert variant="warning">Trip not found</Alert>
        <Button variant="secondary" onClick={() => navigate('/search')}>
          Back to Search
        </Button>
      </Container>
    );
  }

  // Group seats by rows (assuming 4 seats per row)
  const seatsPerRow = 4;
  const seatRows = [];
  for (let i = 0; i < seats.length; i += seatsPerRow) {
    seatRows.push(seats.slice(i, i + seatsPerRow));
  }

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Select Your Seats</h2>
        <Button variant="outline-secondary" onClick={() => navigate('/search')}>
          Back to Search
        </Button>
      </div>

      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Bus Seat Layout</h5>
              <small className="text-muted">
                {trip.source} → {trip.destination} | {new Date(trip.date).toLocaleDateString()}
              </small>
            </Card.Header>
            <Card.Body>
              <div className="seat-layout">
                {/* Driver area */}
                <div className="driver-area">
                  <div className="driver-seat">🚌</div>
                  <small className="text-muted">Driver</small>
                </div>
                
                {/* Seat rows */}
                <div className="seat-rows">
                  {seatRows.map((rowSeats, index) => renderSeatRow(rowSeats, index))}
                </div>
                
                {/* Legend */}
                <div className="seat-legend mt-3">
                  <div className="d-flex flex-wrap gap-3">
                    <div className="d-flex align-items-center">
                      <div className="seat seat-available me-2"></div>
                      <small>Available</small>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="seat seat-selected me-2"></div>
                      <small>Selected</small>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="seat seat-booked me-2"></div>
                      <small>Booked</small>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="seat seat-blocked me-2"></div>
                      <small>Blocked</small>
                    </div>
                  </div>
                </div>
              </div>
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
                <h6>Trip Details</h6>
                <p className="mb-1"><strong>From:</strong> {trip.source}</p>
                <p className="mb-1"><strong>To:</strong> {trip.destination}</p>
                <p className="mb-1"><strong>Date:</strong> {new Date(trip.date).toLocaleDateString()}</p>
                <p className="mb-1"><strong>Departure:</strong> {trip.departureTime}</p>
                <p className="mb-1"><strong>Bus:</strong> {trip.bus?.busNumber || 'N/A'}</p>
              </div>

              <div className="mb-3">
                <h6>Selected Seats</h6>
                {selectedSeats.length === 0 ? (
                  <p className="text-muted">No seats selected</p>
                ) : (
                  <div>
                    {selectedSeats.map(seat => (
                      <Badge key={seat.id} bg="primary" className="me-1 mb-1">
                        Seat {seat.seatNumber}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <h6>Fare Details</h6>
                <p className="mb-1"><strong>Per Seat:</strong> ₹{trip.fare}</p>
                <p className="mb-1"><strong>Total Seats:</strong> {selectedSeats.length}</p>
                <h5 className="text-primary">Total: ₹{calculateTotalFare()}</h5>
              </div>

              <div className="d-grid gap-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleProceedToBooking}
                  disabled={selectedSeats.length === 0}
                >
                  Proceed to Booking ({selectedSeats.length} seats)
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Confirmation Modal */}
      <Modal show={showConfirmModal} onHide={() => setShowConfirmModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Seat Selection</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>You have selected {selectedSeats.length} seat(s):</p>
          <div className="mb-3">
            {selectedSeats.map(seat => (
              <Badge key={seat.id} bg="primary" className="me-1">
                Seat {seat.seatNumber}
              </Badge>
            ))}
          </div>
          <p><strong>Total Amount:</strong> ₹{calculateTotalFare()}</p>
          <p className="text-muted">Proceed to complete your booking?</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={confirmBooking}>
            Continue to Booking
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default SeatSelection;


