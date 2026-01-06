import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import TurfCard from '../components/TurfCard';
import { turfs, sports, areas } from '../data/turfs';
import './Turfs.css';

const Turfs = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    // Filter states
    const [selectedSport, setSelectedSport] = useState(searchParams.get('sport') || '');
    const [selectedArea, setSelectedArea] = useState('');
    const [priceRange, setPriceRange] = useState([0, 2000]);
    const [sortBy, setSortBy] = useState('rating');
    const [searchQuery, setSearchQuery] = useState('');

    // Update URL when sport filter changes
    useEffect(() => {
        if (selectedSport) {
            searchParams.set('sport', selectedSport);
        } else {
            searchParams.delete('sport');
        }
        setSearchParams(searchParams);
    }, [selectedSport]); // eslint-disable-line

    // Filter and sort turfs
    const filteredTurfs = useMemo(() => {
        let result = [...turfs];

        // Filter by sport
        if (selectedSport) {
            result = result.filter((turf) =>
                turf.sports.includes(selectedSport)
            );
        }

        // Filter by area
        if (selectedArea) {
            result = result.filter((turf) => turf.area === selectedArea);
        }

        // Filter by price range
        result = result.filter(
            (turf) =>
                turf.pricePerHour >= priceRange[0] &&
                turf.pricePerHour <= priceRange[1]
        );

        // Filter by search query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                (turf) =>
                    turf.name.toLowerCase().includes(query) ||
                    turf.address.toLowerCase().includes(query)
            );
        }

        // Sort
        switch (sortBy) {
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'price-low':
                result.sort((a, b) => a.pricePerHour - b.pricePerHour);
                break;
            case 'price-high':
                result.sort((a, b) => b.pricePerHour - a.pricePerHour);
                break;
            case 'reviews':
                result.sort((a, b) => b.totalReviews - a.totalReviews);
                break;
            default:
                break;
        }

        return result;
    }, [selectedSport, selectedArea, priceRange, sortBy, searchQuery]);

    const clearFilters = () => {
        setSelectedSport('');
        setSelectedArea('');
        setPriceRange([0, 2000]);
        setSearchQuery('');
        setSearchParams({});
    };

    return (
        <div className="turfs-page">
            {/* Header */}
            <div className="turfs-page__header">
                <div className="container">
                    <h1 className="turfs-page__title">Find Your Perfect Turf</h1>
                    <p className="turfs-page__subtitle">
                        Browse through our collection of premium sports facilities in Bhilwara
                    </p>
                </div>
            </div>

            <div className="turfs-page__content container">
                {/* Sidebar Filters */}
                <aside className="turfs-filters">
                    <div className="turfs-filters__header">
                        <h3 className="turfs-filters__title">Filters</h3>
                        <button className="turfs-filters__clear" onClick={clearFilters}>
                            Clear All
                        </button>
                    </div>

                    {/* Search */}
                    <div className="turfs-filters__group">
                        <label className="turfs-filters__label">Search</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="Search turfs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Sport Filter */}
                    <div className="turfs-filters__group">
                        <label className="turfs-filters__label">Sport</label>
                        <div className="turfs-filters__options">
                            <button
                                className={`turfs-filters__option ${!selectedSport ? 'turfs-filters__option--active' : ''}`}
                                onClick={() => setSelectedSport('')}
                            >
                                All Sports
                            </button>
                            {sports.map((sport) => (
                                <button
                                    key={sport.id}
                                    className={`turfs-filters__option ${selectedSport === sport.name ? 'turfs-filters__option--active' : ''}`}
                                    onClick={() => setSelectedSport(sport.name)}
                                >
                                    <span>{sport.icon}</span>
                                    <span>{sport.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Area Filter */}
                    <div className="turfs-filters__group">
                        <label className="turfs-filters__label">Area</label>
                        <select
                            className="input select"
                            value={selectedArea}
                            onChange={(e) => setSelectedArea(e.target.value)}
                        >
                            <option value="">All Areas</option>
                            {areas.map((area) => (
                                <option key={area} value={area}>
                                    {area}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Price Range */}
                    <div className="turfs-filters__group">
                        <label className="turfs-filters__label">
                            Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                        </label>
                        <input
                            type="range"
                            className="turfs-filters__range"
                            min="0"
                            max="2000"
                            step="100"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        />
                    </div>
                </aside>

                {/* Results */}
                <main className="turfs-results">
                    {/* Results Header */}
                    <div className="turfs-results__header">
                        <span className="turfs-results__count">
                            {filteredTurfs.length} turf{filteredTurfs.length !== 1 ? 's' : ''} found
                        </span>
                        <div className="turfs-results__sort">
                            <label>Sort by:</label>
                            <select
                                className="input select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="rating">Highest Rated</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="reviews">Most Reviews</option>
                            </select>
                        </div>
                    </div>

                    {/* Turf Grid */}
                    {filteredTurfs.length > 0 ? (
                        <div className="turfs-results__grid">
                            {filteredTurfs.map((turf) => (
                                <TurfCard key={turf.id} turf={turf} />
                            ))}
                        </div>
                    ) : (
                        <div className="turfs-results__empty">
                            <span className="turfs-results__empty-icon">🔍</span>
                            <h3>No turfs found</h3>
                            <p>Try adjusting your filters to find more options</p>
                            <button className="btn btn-primary" onClick={clearFilters}>
                                Clear Filters
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Turfs;
