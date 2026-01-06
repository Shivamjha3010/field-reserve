import { Link } from 'react-router-dom';
import './TurfCard.css';

const TurfCard = ({ turf, featured = false }) => {
    return (
        <Link to={`/turf/${turf.slug}`} className={`turf-card ${featured ? 'turf-card--featured' : ''}`}>
            {/* Image */}
            <div className="turf-card__image-wrapper">
                <img
                    src={turf.image}
                    alt={turf.name}
                    className="turf-card__image"
                    loading="lazy"
                />
                <div className="turf-card__overlay"></div>

                {/* Badges */}
                <div className="turf-card__badges">
                    {turf.isPopular && (
                        <span className="turf-card__badge turf-card__badge--popular">
                            🔥 Popular
                        </span>
                    )}
                    {turf.discount > 0 && (
                        <span className="turf-card__badge turf-card__badge--discount">
                            {turf.discount}% OFF
                        </span>
                    )}
                </div>

                {/* Sports Tags */}
                <div className="turf-card__sports">
                    {turf.sports.map((sport, index) => (
                        <span key={index} className="turf-card__sport">
                            {sport}
                        </span>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="turf-card__content">
                {/* Header */}
                <div className="turf-card__header">
                    <h3 className="turf-card__title">{turf.name}</h3>
                    <div className="turf-card__rating">
                        <span className="turf-card__rating-star">⭐</span>
                        <span className="turf-card__rating-value">{turf.rating}</span>
                        <span className="turf-card__rating-count">({turf.totalReviews})</span>
                    </div>
                </div>

                {/* Location */}
                <p className="turf-card__location">
                    <span className="turf-card__location-icon">📍</span>
                    {turf.address}
                </p>

                {/* Description */}
                <p className="turf-card__description">{turf.shortDescription}</p>

                {/* Footer */}
                <div className="turf-card__footer">
                    <div className="turf-card__price">
                        <span className="turf-card__price-value">₹{turf.pricePerHour}</span>
                        <span className="turf-card__price-unit">/hour</span>
                    </div>
                    <span className="turf-card__cta">
                        View Details
                        <span className="turf-card__cta-arrow">→</span>
                    </span>
                </div>

                {/* Amenities Preview */}
                <div className="turf-card__amenities">
                    {turf.amenities.slice(0, 3).map((amenity, index) => (
                        <span key={index} className="turf-card__amenity">
                            {amenity}
                        </span>
                    ))}
                    {turf.amenities.length > 3 && (
                        <span className="turf-card__amenity turf-card__amenity--more">
                            +{turf.amenities.length - 3}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default TurfCard;
