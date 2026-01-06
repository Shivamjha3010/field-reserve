import { useLocation, Link } from 'react-router-dom';
import './Booking.css';

const Booking = () => {
    const location = useLocation();
    const bookingData = location.state;

    // If no booking data, show error
    if (!bookingData) {
        return (
            <div className="booking-page">
                <div className="booking-page__container container">
                    <div className="booking-page__error">
                        <span className="booking-page__error-icon">⚠️</span>
                        <h2>No Booking Found</h2>
                        <p>It looks like you haven't made a booking yet.</p>
                        <Link to="/turfs" className="btn btn-primary">
                            Browse Turfs
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const { turf, selectedDate, selectedSlots, totalPrice, customerData } = bookingData;

    // Format date
    const formattedDate = new Date(selectedDate).toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Generate booking ID
    const bookingId = `BT${Date.now().toString().slice(-8)}`;

    return (
        <div className="booking-page">
            <div className="booking-page__container container">
                {/* Success Animation */}
                <div className="booking-page__success">
                    <div className="booking-page__success-icon">
                        <span>✓</span>
                    </div>
                    <h1 className="booking-page__title">Booking Confirmed!</h1>
                    <p className="booking-page__subtitle">
                        Your turf has been successfully booked. Get ready to play!
                    </p>
                </div>

                {/* Booking Details Card */}
                <div className="booking-page__card">
                    <div className="booking-page__card-header">
                        <span className="booking-page__booking-id">Booking ID: {bookingId}</span>
                        <span className="booking-page__status badge badge-success">Confirmed</span>
                    </div>

                    <div className="booking-page__details">
                        {/* Turf Info */}
                        <div className="booking-page__section">
                            <h3 className="booking-page__section-title">Turf Details</h3>
                            <div className="booking-page__turf">
                                <img src={turf.image} alt={turf.name} className="booking-page__turf-image" />
                                <div className="booking-page__turf-info">
                                    <h4>{turf.name}</h4>
                                    <p>📍 {turf.address}</p>
                                </div>
                            </div>
                        </div>

                        {/* Date & Time */}
                        <div className="booking-page__section">
                            <h3 className="booking-page__section-title">Date & Time</h3>
                            <div className="booking-page__datetime">
                                <div className="booking-page__date">
                                    <span className="booking-page__date-icon">📅</span>
                                    <span>{formattedDate}</span>
                                </div>
                                <div className="booking-page__slots">
                                    {selectedSlots.map((slot, index) => (
                                        <span key={index} className="booking-page__slot-tag">
                                            {slot.startTime} - {slot.endTime}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Customer Info */}
                        <div className="booking-page__section">
                            <h3 className="booking-page__section-title">Customer Details</h3>
                            <div className="booking-page__customer">
                                <p><strong>Name:</strong> {customerData.name}</p>
                                <p><strong>Phone:</strong> {customerData.phone}</p>
                                {customerData.email && <p><strong>Email:</strong> {customerData.email}</p>}
                            </div>
                        </div>

                        {/* Payment */}
                        <div className="booking-page__section">
                            <h3 className="booking-page__section-title">Payment Summary</h3>
                            <div className="booking-page__payment">
                                <div className="booking-page__payment-row">
                                    <span>Slots ({selectedSlots.length} × ₹{turf.pricePerHour})</span>
                                    <span>₹{selectedSlots.length * turf.pricePerHour}</span>
                                </div>
                                {turf.discount > 0 && (
                                    <div className="booking-page__payment-row booking-page__payment-row--discount">
                                        <span>Discount ({turf.discount}%)</span>
                                        <span>-₹{Math.round(selectedSlots.length * turf.pricePerHour * turf.discount / 100)}</span>
                                    </div>
                                )}
                                <div className="booking-page__payment-row booking-page__payment-row--total">
                                    <span>Total Amount</span>
                                    <span>₹{Math.round(totalPrice)}</span>
                                </div>
                                <div className="booking-page__payment-status">
                                    <span className="booking-page__payment-badge">💳 Pay at Venue</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="booking-page__actions">
                        <Link to="/" className="btn btn-secondary">
                            Back to Home
                        </Link>
                        <Link to="/turfs" className="btn btn-primary">
                            Book Another Turf
                        </Link>
                    </div>
                </div>

                {/* Help Note */}
                <div className="booking-page__note">
                    <p>
                        📞 Need help? Contact us at <a href="tel:+919876543210">+91 98765 43210</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Booking;
