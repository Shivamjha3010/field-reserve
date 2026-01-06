import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { label: 'Home', path: '/' },
        { label: 'Book Turf', path: '/turfs' },
        { label: 'About Us', path: '/about' }
    ];

    const sports = [
        { label: 'Cricket', path: '/turfs?sport=Cricket' },
        { label: 'Football', path: '/turfs?sport=Football' },
        { label: 'Badminton', path: '/turfs?sport=Badminton' }
    ];

    const contact = {
        email: 'shivamjha3010@gmail.com',
        phone: '+91 97992 68555',
        address: 'Bhilwara, Rajasthan, India'
    };

    return (
        <footer className="footer">
            {/* Top Wave */}
            <div className="footer__wave">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                        fill="currentColor"
                    />
                </svg>
            </div>

            <div className="footer__container container">
                {/* Main Content */}
                <div className="footer__grid">
                    {/* Brand */}
                    <div className="footer__brand">
                        <Link to="/" className="footer__logo">
                            <img src={logo} alt="BhilwaraTurf" className="footer__logo-img" />
                            <span className="footer__logo-text">
                                Bhilwara<span className="footer__logo-accent">Turf</span>
                            </span>
                        </Link>
                        <p className="footer__description">
                            Your go-to platform for booking sports turfs in Bhilwara.
                            Play your favorite sport anytime, anywhere.
                        </p>
                        <div className="footer__social">
                            <a href="#" className="footer__social-link" aria-label="Facebook">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                </svg>
                            </a>
                            <a href="#" className="footer__social-link" aria-label="Instagram">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="currentColor" strokeWidth="2" />
                                    <circle cx="17.5" cy="6.5" r="1.5" />
                                </svg>
                            </a>
                            <a href="#" className="footer__social-link" aria-label="Twitter">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer__section">
                        <h4 className="footer__title">Quick Links</h4>
                        <ul className="footer__links">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="footer__link">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Sports */}
                    <div className="footer__section">
                        <h4 className="footer__title">Sports</h4>
                        <ul className="footer__links">
                            {sports.map((sport) => (
                                <li key={sport.path}>
                                    <Link to={sport.path} className="footer__link">
                                        {sport.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer__section">
                        <h4 className="footer__title">Contact</h4>
                        <ul className="footer__contact">
                            <li>
                                <span className="footer__contact-icon">📧</span>
                                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                            </li>
                            <li>
                                <span className="footer__contact-icon">📞</span>
                                <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                            </li>
                            <li>
                                <span className="footer__contact-icon">📍</span>
                                <span>{contact.address}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="footer__newsletter">
                    <div className="footer__newsletter-content">
                        <h4 className="footer__newsletter-title">Stay Updated</h4>
                        <p className="footer__newsletter-text">
                            Subscribe for special offers and new turf listings
                        </p>
                    </div>
                    <form className="footer__newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="footer__newsletter-input"
                        />
                        <button type="submit" className="btn btn-primary">
                            Subscribe
                        </button>
                    </form>
                </div>

                {/* Bottom */}
                <div className="footer__bottom">
                    <p className="footer__copyright">
                        © {currentYear} BhilwaraTurf. All rights reserved.
                    </p>
                    <div className="footer__legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
