import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { sports } from '../../data/turfs';
import './Hero.css';

const Hero = () => {
    const navigate = useNavigate();
    const [selectedSport, setSelectedSport] = useState('');
    const [selectedDate, setSelectedDate] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (selectedSport) params.set('sport', selectedSport);
        if (selectedDate) params.set('date', selectedDate);
        navigate(`/turfs?${params.toString()}`);
    };

    // Get today's date for min date attribute
    const today = new Date().toISOString().split('T')[0];

    return (
        <section className="hero">
            {/* Background Elements */}
            <div className="hero__bg">
                <div className="hero__bg-gradient"></div>
                <div className="hero__bg-pattern"></div>
                <div className="hero__bg-glow hero__bg-glow--1"></div>
                <div className="hero__bg-glow hero__bg-glow--2"></div>
            </div>

            <div className="hero__container container">
                <div className="hero__content">
                    {/* Badge */}
                    <div className="hero__badge animate-fade-in-down">
                        <span className="hero__badge-icon">🏆</span>
                        <span>#1 Turf Booking Platform in Bhilwara</span>
                    </div>

                    {/* Heading */}
                    <h1 className="hero__title animate-fade-in-up">
                        Book Your Perfect
                        <span className="hero__title-highlight"> Sports Turf</span>
                        <br />
                        in Bhilwara
                    </h1>

                    {/* Subtitle */}
                    <p className="hero__subtitle animate-fade-in-up delay-200">
                        Discover and book the best sports facilities in your city.
                        Cricket, Football, Badminton - all at your fingertips.
                    </p>

                    {/* Search Form */}
                    <form className="hero__search animate-fade-in-up delay-400" onSubmit={handleSearch}>
                        <div className="hero__search-group">
                            <label className="hero__search-label">Sport</label>
                            <select
                                className="hero__search-select"
                                value={selectedSport}
                                onChange={(e) => setSelectedSport(e.target.value)}
                            >
                                <option value="">All Sports</option>
                                {sports.map((sport) => (
                                    <option key={sport.id} value={sport.name}>
                                        {sport.icon} {sport.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="hero__search-divider"></div>

                        <div className="hero__search-group">
                            <label className="hero__search-label">Date</label>
                            <input
                                type="date"
                                className="hero__search-input"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                min={today}
                            />
                        </div>

                        <button type="submit" className="hero__search-btn">
                            <span className="hero__search-btn-icon">🔍</span>
                            <span>Search</span>
                        </button>
                    </form>

                    {/* Stats */}
                    <div className="hero__stats animate-fade-in-up delay-600">
                        <div className="hero__stat">
                            <span className="hero__stat-value">50+</span>
                            <span className="hero__stat-label">Turfs Listed</span>
                        </div>
                        <div className="hero__stat">
                            <span className="hero__stat-value">10K+</span>
                            <span className="hero__stat-label">Happy Players</span>
                        </div>
                        <div className="hero__stat">
                            <span className="hero__stat-value">4.8</span>
                            <span className="hero__stat-label">Average Rating</span>
                        </div>
                    </div>
                </div>

                {/* Hero Image / Illustration */}
                <div className="hero__visual animate-fade-in delay-300">
                    <div className="hero__visual-card hero__visual-card--1">
                        <span className="hero__visual-emoji">🏏</span>
                        <span>Cricket</span>
                    </div>
                    <div className="hero__visual-card hero__visual-card--2">
                        <span className="hero__visual-emoji">⚽</span>
                        <span>Football</span>
                    </div>
                    <div className="hero__visual-card hero__visual-card--3">
                        <span className="hero__visual-emoji">🏸</span>
                        <span>Badminton</span>
                    </div>
                    <div className="hero__visual-main">
                        <img
                            src="https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600&q=80"
                            alt="Sports turf"
                            className="hero__visual-img"
                        />
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="hero__scroll animate-bounce">
                <span>Scroll to explore</span>
                <div className="hero__scroll-icon">↓</div>
            </div>
        </section>
    );
};

export default Hero;
