import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { turfs, generateTimeSlots } from '../data/turfs';
import './TurfDetail.css';

const TurfDetail = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const turf = turfs.find((t) => t.slug === slug);

    const [selectedDate, setSelectedDate] = useState(() => {
        const today = new Date();
        return today.toISOString().split('T')[0];
    });
    const [selectedSlots, setSelectedSlots] = useState([]);
    const [activeImage, setActiveImage] = useState(0);
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [bookingData, setBookingData] = useState({
        name: '',
        phone: '',
        email: ''
    });

    // Generate time slots for this turf
    const timeSlots = useMemo(() => {
        if (!turf) return [];
        return generateTimeSlots(turf.openTime, turf.closeTime);
    }, [turf]);

    if (!turf) {
        return (
            <div className="turf-detail__not-found">
                <div className="container">
                    <h2>Turf not found</h2>
                    <p>The turf you're looking for doesn't exist.</p>
                    <Link to="/turfs" className="btn btn-primary">
                        Browse All Turfs
                    </Link>
                </div>
            </div>
        );
    }

    const handleSlotSelect = (slotId) => {
        if (selectedSlots.includes(slotId)) {
            setSelectedSlots(selectedSlots.filter((id) => id !== slotId));
        } else {
            setSelectedSlots([...selectedSlots, slotId]);
        }
    };

    const totalPrice = useMemo(() => {
        let price = selectedSlots.length * turf.pricePerHour;
        if (turf.discount > 0) {
            price = price * (1 - turf.discount / 100);
        }
        return price;
    }, [selectedSlots, turf]);

    const handleBookingSubmit = (e) => {
        e.preventDefault();
        // Navigate to booking confirmation
        navigate('/booking', {
            state: {
                turf,
                selectedDate,
                selectedSlots: selectedSlots.map((id) =>
                    timeSlots.find((slot) => slot.id === id)
                ),
                totalPrice,
                customerData: bookingData
            }
        });
    };

    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="turf-detail">
            {/* Breadcrumb */}
            <div className="turf-detail__breadcrumb">
                <div className="container">
                    <Link to="/">Home</Link>
                    <span>/</span>
                    <Link to="/turfs">Turfs</Link>
                    <span>/</span>
                    <span>{turf.name}</span>
                </div>
            </div>

            <div className="turf-detail__content container">
                {/* Left Column - Gallery & Info */}
                <div className="turf-detail__main">
                    {/* Gallery */}
                    <div className="turf-detail__gallery">
                        <div className="turf-detail__gallery-main">
                            <img
                                src={turf.gallery[activeImage]}
                                alt={turf.name}
                                className="turf-detail__gallery-image"
                            />
                            {turf.discount > 0 && (
                                <span className="turf-detail__discount-badge">
                                    {turf.discount}% OFF
                                </span>
                            )}
                        </div>
                        {turf.gallery.length > 1 && (
                            <div className="turf-detail__gallery-thumbs">
                                {turf.gallery.map((image, index) => (
                                    <button
                                        key={index}
                                        className={`turf-detail__gallery-thumb ${index === activeImage ? 'turf-detail__gallery-thumb--active' : ''}`}
                                        onClick={() => setActiveImage(index)}
                                    >
                                        <img src={image} alt={`${turf.name} ${index + 1}`} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Info */}
                    <div className="turf-detail__info">
                        <div className="turf-detail__header">
                            <div>
                                <div className="turf-detail__sports">
                                    {turf.sports.map((sport, index) => (
                                        <span key={index} className="badge badge-primary">
                                            {sport}
                                        </span>
                                    ))}
                                </div>
                                <h1 className="turf-detail__title">{turf.name}</h1>
                                <p className="turf-detail__location">
                                    <span>📍</span> {turf.address}
                                </p>
                            </div>
                            <div className="turf-detail__rating-box">
                                <span className="turf-detail__rating-value">⭐ {turf.rating}</span>
                                <span className="turf-detail__rating-count">
                                    {turf.totalReviews} reviews
                                </span>
                            </div>
                        </div>

                        <p className="turf-detail__description">{turf.description}</p>

                        {/* Amenities */}
                        <div className="turf-detail__section">
                            <h3 className="turf-detail__section-title">Amenities</h3>
                            <div className="turf-detail__amenities">
                                {turf.amenities.map((amenity, index) => (
                                    <span key={index} className="turf-detail__amenity">
                                        ✓ {amenity}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Timings */}
                        <div className="turf-detail__section">
                            <h3 className="turf-detail__section-title">Timings</h3>
                            <p className="turf-detail__timings">
                                <span>🕐</span> Open {turf.openTime} - {turf.closeTime}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Column - Booking */}
                <div className="turf-detail__sidebar">
                    <div className="turf-detail__booking-card">
                        <div className="turf-detail__price-header">
                            <div className="turf-detail__price">
                                <span className="turf-detail__price-value">₹{turf.pricePerHour}</span>
                                <span className="turf-detail__price-unit">/hour</span>
                            </div>
                            {turf.discount > 0 && (
                                <span className="badge badge-accent">{turf.discount}% OFF</span>
                            )}
                        </div>

                        {/* Date Selection */}
                        <div className="turf-detail__booking-section">
                            <label className="turf-detail__booking-label">Select Date</label>
                            <input
                                type="date"
                                className="input"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                min={today}
                            />
                        </div>

                        {/* Time Slots */}
                        <div className="turf-detail__booking-section">
                            <label className="turf-detail__booking-label">
                                Select Time Slots
                                {selectedSlots.length > 0 && (
                                    <span className="turf-detail__slots-count">
                                        {selectedSlots.length} selected
                                    </span>
                                )}
                            </label>
                            <div className="turf-detail__slots-grid">
                                {timeSlots.map((slot) => (
                                    <button
                                        key={slot.id}
                                        className={`turf-detail__slot ${slot.isBooked ? 'turf-detail__slot--booked' : ''} ${selectedSlots.includes(slot.id) ? 'turf-detail__slot--selected' : ''} ${slot.isPeak ? 'turf-detail__slot--peak' : ''}`}
                                        onClick={() => !slot.isBooked && handleSlotSelect(slot.id)}
                                        disabled={slot.isBooked}
                                    >
                                        <span className="turf-detail__slot-time">
                                            {slot.startTime}
                                        </span>
                                        <span className="turf-detail__slot-status">
                                            {slot.isBooked ? 'Booked' : slot.isPeak ? 'Peak' : 'Available'}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Booking Summary */}
                        {selectedSlots.length > 0 && (
                            <div className="turf-detail__booking-summary">
                                <div className="turf-detail__summary-row">
                                    <span>Slots ({selectedSlots.length} × ₹{turf.pricePerHour})</span>
                                    <span>₹{selectedSlots.length * turf.pricePerHour}</span>
                                </div>
                                {turf.discount > 0 && (
                                    <div className="turf-detail__summary-row turf-detail__summary-row--discount">
                                        <span>Discount ({turf.discount}%)</span>
                                        <span>-₹{Math.round(selectedSlots.length * turf.pricePerHour * turf.discount / 100)}</span>
                                    </div>
                                )}
                                <div className="turf-detail__summary-row turf-detail__summary-row--total">
                                    <span>Total</span>
                                    <span>₹{Math.round(totalPrice)}</span>
                                </div>
                            </div>
                        )}

                        {/* Book Now Button */}
                        {!showBookingForm ? (
                            <button
                                className="btn btn-primary btn-lg turf-detail__book-btn"
                                disabled={selectedSlots.length === 0}
                                onClick={() => setShowBookingForm(true)}
                            >
                                {selectedSlots.length === 0 ? 'Select Slots to Book' : 'Continue Booking'}
                            </button>
                        ) : (
                            <form className="turf-detail__booking-form" onSubmit={handleBookingSubmit}>
                                <div className="input-group">
                                    <label className="input-label">Full Name</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="Enter your name"
                                        value={bookingData.name}
                                        onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Phone Number</label>
                                    <input
                                        type="tel"
                                        className="input"
                                        placeholder="Enter phone number"
                                        value={bookingData.phone}
                                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Email (Optional)</label>
                                    <input
                                        type="email"
                                        className="input"
                                        placeholder="Enter email address"
                                        value={bookingData.email}
                                        onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary btn-lg turf-detail__book-btn">
                                    Confirm Booking - ₹{Math.round(totalPrice)}
                                </button>
                            </form>
                        )}

                        <p className="turf-detail__booking-note">
                            💡 Booking confirmation will be sent to your phone
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TurfDetail;
