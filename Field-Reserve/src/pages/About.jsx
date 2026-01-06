import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
    const team = [
        { name: 'Shivam Jha', role: 'Founder & CEO', emoji: '👨‍💼' },
        { name: 'Priya Sharma', role: 'Operations Head', emoji: '👩‍💼' },
        { name: 'Amit Kumar', role: 'Tech Lead', emoji: '👨‍💻' }
    ];

    const stats = [
        { value: '50+', label: 'Turfs Listed' },
        { value: '10K+', label: 'Happy Players' },
        { value: '5K+', label: 'Bookings Monthly' },
        { value: '4.8', label: 'Average Rating' }
    ];

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <span className="about-hero__badge badge badge-primary">About Us</span>
                    <h1 className="about-hero__title">
                        Making Sports Accessible to
                        <span className="text-gradient"> Everyone in Bhilwara</span>
                    </h1>
                    <p className="about-hero__subtitle">
                        We're on a mission to connect sports enthusiasts with the best
                        playing facilities in the city.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="about-story section">
                <div className="container">
                    <div className="about-story__grid">
                        <div className="about-story__image">
                            <img
                                src="https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600&q=80"
                                alt="Sports field"
                            />
                            <div className="about-story__image-badge">
                                <span>🏆</span>
                                <span>Since 2023</span>
                            </div>
                        </div>
                        <div className="about-story__content">
                            <h2>Our Story</h2>
                            <p>
                                BhilwaraTurf was born from a simple frustration - finding and booking
                                a good turf in Bhilwara was way harder than it should be. Phone calls,
                                waiting, uncertainty about availability... we knew there had to be a
                                better way.
                            </p>
                            <p>
                                Founded in 2023, we set out to create a platform that makes booking
                                sports facilities as easy as ordering food online. Today, we're proud
                                to be Bhilwara's leading turf booking platform, connecting thousands
                                of players with quality venues every month.
                            </p>
                            <div className="about-story__values">
                                <div className="about-story__value">
                                    <span className="about-story__value-icon">🎯</span>
                                    <div>
                                        <h4>Our Mission</h4>
                                        <p>Make sports accessible to everyone</p>
                                    </div>
                                </div>
                                <div className="about-story__value">
                                    <span className="about-story__value-icon">👁️</span>
                                    <div>
                                        <h4>Our Vision</h4>
                                        <p>A healthier, more active Bhilwara</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="about-stats section">
                <div className="container">
                    <div className="about-stats__grid">
                        {stats.map((stat, index) => (
                            <div key={index} className="about-stats__item">
                                <span className="about-stats__value">{stat.value}</span>
                                <span className="about-stats__label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="about-team section">
                <div className="container">
                    <div className="about-team__header">
                        <h2>Meet Our Team</h2>
                        <p>The passionate people behind BhilwaraTurf</p>
                    </div>
                    <div className="about-team__grid">
                        {team.map((member, index) => (
                            <div key={index} className="about-team__member">
                                <div className="about-team__avatar">{member.emoji}</div>
                                <h4 className="about-team__name">{member.name}</h4>
                                <span className="about-team__role">{member.role}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partner CTA */}
            <section className="about-partner section">
                <div className="container">
                    <div className="about-partner__card">
                        <div className="about-partner__content">
                            <h2>Partner With Us</h2>
                            <p>
                                Own a turf in Bhilwara? List it on our platform and reach
                                thousands of players looking to book.
                            </p>
                            <ul className="about-partner__benefits">
                                <li>✓ Increase your bookings</li>
                                <li>✓ Hassle-free management</li>
                                <li>✓ Get paid on time</li>
                                <li>✓ Zero listing fees</li>
                            </ul>
                            <a href="mailto:partner@bhilwaraturf.com" className="btn btn-accent btn-lg">
                                Become a Partner
                            </a>
                        </div>
                        <div className="about-partner__visual">
                            <span>🤝</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="about-contact section">
                <div className="container">
                    <div className="about-contact__header">
                        <h2>Get in Touch</h2>
                        <p>We'd love to hear from you</p>
                    </div>
                    <div className="about-contact__grid">
                        <a href="mailto:hello@bhilwaraturf.com" className="about-contact__card">
                            <span className="about-contact__icon">📧</span>
                            <h4>Email Us</h4>
                            <p>hello@bhilwaraturf.com</p>
                        </a>
                        <a href="tel:+919876543210" className="about-contact__card">
                            <span className="about-contact__icon">📞</span>
                            <h4>Call Us</h4>
                            <p>+91 98765 43210</p>
                        </a>
                        <div className="about-contact__card">
                            <span className="about-contact__icon">📍</span>
                            <h4>Visit Us</h4>
                            <p>Bhilwara, Rajasthan, India</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
