import React from 'react';
import './styles/styles.css';

const LandingPage = () => {
    const handleClick = () => {
        alert('Button clicked!');
    };

    return (
        <div className="landing-page">
            <header className="landing-header">
                <h1>Welcome to Our Landing Page</h1>
                <p>Your journey starts here.</p>
                <button onClick={handleClick} className="cta-button">Get Started</button>
            </header>
            <section className="landing-content">
                <h2>About Us</h2>
                <p>We are dedicated to providing the best service for our customers.</p>
            </section>
            <footer className="landing-footer">
                <p>&copy; 2023 Our Company. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default LandingPage;