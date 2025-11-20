'use client';

import { useState } from 'react';

export default function Home() {
    const [flightNumber, setFlightNumber] = useState('');
    const [flightData, setFlightData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!flightNumber.trim()) return;

        setLoading(true);
        setError('');
        setFlightData(null);
        setHasSearched(true);

        try {
            const response = await fetch(`/api/flights?flightNumber=${encodeURIComponent(flightNumber)}`);
            if (!response.ok) {
                throw new Error('Failed to fetch flight data');
            }
            const data = await response.json();
            if (data.length > 0) {
                setFlightData(data[0]);
            } else {
                setFlightData(null);
            }
        } catch (err) {
            setError('An error occurred while fetching flight details.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main>
            <h1>Flight Tracker</h1>

            <div className="card">
                <form onSubmit={handleSearch} className="search-form">
                    <input
                        type="text"
                        placeholder="Enter Flight Number (e.g., AA123)"
                        value={flightNumber}
                        onChange={(e) => setFlightNumber(e.target.value)}
                        aria-label="Flight Number"
                    />
                    <button type="submit" disabled={loading}>
                        {loading ? 'Searching...' : 'Track Flight'}
                    </button>
                </form>

                {error && <p className="error">{error}</p>}

                {hasSearched && !loading && !flightData && !error && (
                    <div className="no-results">
                        <p>No flight found with number "{flightNumber}".</p>
                        <p>Try AA123, BA456, or DL789.</p>
                    </div>
                )}

                {flightData && (
                    <div className="result-item">
                        <h2>Flight Details</h2>
                        <div className="result-row">
                            <span className="label">Flight Number:</span>
                            <span className="value">{flightData.flightNumber}</span>
                        </div>
                        <div className="result-row">
                            <span className="label">From:</span>
                            <span className="value">{flightData.startLocation}</span>
                        </div>
                        <div className="result-row">
                            <span className="label">To:</span>
                            <span className="value">{flightData.endLocation}</span>
                        </div>
                        <div className="result-row">
                            <span className="label">Departure:</span>
                            <span className="value">{new Date(flightData.startTime).toLocaleString()}</span>
                        </div>
                        <div className="result-row">
                            <span className="label">Arrival:</span>
                            <span className="value">{new Date(flightData.endTime).toLocaleString()}</span>
                        </div>
                        <div className="result-row">
                            <span className="label">Time Zone:</span>
                            <span className="value">{flightData.timeZone}</span>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
