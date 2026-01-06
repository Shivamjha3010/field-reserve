import { useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import TurfCard from '../components/TurfCard';
import { turfs, testimonials } from '../data/turfs';
import './Home.css';

const Home = () => {
    const featuresRef = useRef(null);
    const turfsRef = useRef(null);
    const testimonialsRef = useRef(null);

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const revealElements = document.querySelectorAll('.reveal');
        revealElements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const popularTurfs = turfs.filter((turf) => turf.isPopular);

    const features = [
        {
            icon: '⚡',
            title: 'Instant Booking',
            description: 'Book your favorite turf in seconds with our streamlined booking process.'
        },
        {
            icon: '📍',
            title: 'Best Locations',
            description: 'Find turfs in every corner of Bhilwara, always close to you.'
        },
        {
            icon: '💰',
            title: 'Best Prices',
            description: 'Competitive prices with exclusive offers and discounts.'
        },
        {
            icon: '🏆',
            title: 'Premium Quality',
            description: 'All turfs are verified for quality and maintained to high standards.'
        },
        {
            icon: '🕐',
            title: 'Flexible Timings',
            description: 'Book early morning to late night - play when it suits you.'
        },
        {
            icon: '✅',
            title: 'Guaranteed Slots',
            description: 'Your booking is confirmed instantly - no waiting, no hassle.'
        }
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <Hero />

            {/* Features Section */}
            <section className="features section" ref={featuresRef}>
                <div className="container">
                    <div className="features__header reveal">
                        <span className="features__badge badge badge-primary">Why Choose Us</span>
                        <h2 className="features__title">
                            The Best Way to Book Your <span className="text-gradient">Sports Experience</span>
                        </h2>
                        <p className="features__subtitle">
                            We make it easy to find and book the perfect turf for your game
                        </p>
                    </div>

                    <div className="features__grid">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card reveal"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="feature-card__icon">{feature.icon}</div>
                                <h3 className="feature-card__title">{feature.title}</h3>
                                <p className="feature-card__description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Popular Turfs Section */}
            <section className="popular-turfs section" ref={turfsRef}>
                <div className="container">
                    <div className="popular-turfs__header reveal">
                        <span className="popular-turfs__badge badge badge-accent">🔥 Popular</span>
                        <h2 className="popular-turfs__title">Most Booked Turfs</h2>
                        <p className="popular-turfs__subtitle">
                            Top-rated venues loved by players across Bhilwara
                        </p>
                    </div>

                    <div className="popular-turfs__grid reveal">
                        {popularTurfs.map((turf) => (
                            <TurfCard key={turf.id} turf={turf} />
                        ))}
                    </div>

                    <div className="popular-turfs__cta reveal">
                        <a href="/turfs" className="btn btn-secondary btn-lg">
                            View All Turfs
                            <span>→</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials section" ref={testimonialsRef}>
                <div className="container">
                    <div className="testimonials__header reveal">
                        <span className="testimonials__badge badge badge-primary">Testimonials</span>
                        <h2 className="testimonials__title">What Players Say</h2>
                        <p className="testimonials__subtitle">
                            Join thousands of happy players who book with us
                        </p>
                    </div>

                    <div className="testimonials__grid reveal">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.id} className="testimonial-card">
                                <div className="testimonial-card__stars">
                                    {'⭐'.repeat(testimonial.rating)}
                                </div>
                                <p className="testimonial-card__content">"{testimonial.content}"</p>
                                <div className="testimonial-card__author">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="testimonial-card__avatar"
                                    />
                                    <div className="testimonial-card__info">
                                        <h4 className="testimonial-card__name">{testimonial.name}</h4>
                                        <span className="testimonial-card__role">{testimonial.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta section">
                <div className="container">
                    <div className="cta__card reveal">
                        <div className="cta__content">
                            <h2 className="cta__title">
                                Own a Turf in Bhilwara?
                            </h2>
                            <p className="cta__description">
                                List your turf on our platform and reach thousands of players.
                                Increase your bookings and grow your business.
                            </p>
                            <div className="cta__buttons">
                                <a href="/about" className="btn btn-accent btn-lg">
                                    Partner With Us
                                </a>
                                <a href="/about" className="btn btn-ghost btn-lg">
                                    Learn More
                                </a>
                            </div>
                        </div>
                        <div className="cta__visual">
                            <span className="cta__emoji">🏟️</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
