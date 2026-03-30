import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import logo from '../../utils/images/navbar_pic.png'; // Import your logo image
import image1 from '../../utils/images/image1.jpg'; // Add image paths
import image2 from '../../utils/images/image2.jpg';
import image3 from '../../utils/images/image3.jpg';
import image4 from '../../utils/images/image4.png';
import image5 from '../../utils/images/image5.jpg';
import image6 from '../../utils/images/image6.jpg';
import image7 from '../../utils/images/image7.jpg';

const Home = () => {
    const navigate = useNavigate();
    const userEmail = localStorage.getItem('email');
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    const [completedPoses, setCompletedPoses] = useState([]);
    const [unlockedLevels, setUnlockedLevels] = useState({
        basic: true,
        intermediate: false,
        advanced: false
    });

    useEffect(() => {
        // Function to update completed poses and unlocked levels
        const updatePosesAndLevels = () => {
            const savedCompletedPoses = JSON.parse(localStorage.getItem(`completedPoses_${userEmail}`) || '[]');
            console.log('User Email:', userEmail);
            console.log('Completed Poses:', savedCompletedPoses);
            
            setCompletedPoses(savedCompletedPoses);

            // Check if all basic poses are completed
            const basicPosesCompleted = [1, 2, 3].every(pose => savedCompletedPoses.includes(pose));
            const intermediatePosesCompleted = [4, 5, 6].every(pose => savedCompletedPoses.includes(pose));
            
            console.log('Basic Poses Completed:', basicPosesCompleted);
            console.log('Intermediate Poses Completed:', intermediatePosesCompleted);

            // Update unlocked levels
            const newUnlockedLevels = {
                basic: true,
                intermediate: basicPosesCompleted,
                advanced: intermediatePosesCompleted
            };
            console.log('New Unlocked Levels:', newUnlockedLevels);
            
            setUnlockedLevels(newUnlockedLevels);
        };

        // Initial update
        updatePosesAndLevels();

        // Listen for storage events
        window.addEventListener('storage', updatePosesAndLevels);

        // Cleanup
        return () => {
            window.removeEventListener('storage', updatePosesAndLevels);
        };
    }, [userEmail]);

    const handleStart = (pose) => {
        // Check if the pose is unlocked
        const isBasicPose = pose <= 3;
        const isIntermediatePose = pose > 3 && pose <= 6;
        
        if (isBasicPose || 
            (isIntermediatePose && unlockedLevels.intermediate) || 
            (pose === 7 && unlockedLevels.advanced)) {
            navigate(`/yoga${pose}`);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('email');
        navigate('/login');
    };

    const renderPoseCard = (poseNumber, image, altText, isLocked) => (
        <div className={`image-container ${isLocked ? 'locked' : ''}`}>
            <img
                src={image}
                alt={altText}
                className="yoga-img"
            />
            {isLocked ? (
                <div className="locked-overlay">
                    <div className="lock-icon">🔒</div>
                    <p>Complete previous poses to unlock</p>
                </div>
            ) : (
                <button
                    className="start-btn"
                    onClick={() => handleStart(poseNumber)}
                >
                    {completedPoses.includes(poseNumber) ? 'Practice Again' : 'Start Pose ' + poseNumber}
                </button>
            )}
        </div>
    );

    return (
        <div className="home-container">
            <header className="home-header">
                <div className="logo-text-container">
                    <img src={logo} alt="Yoga Logo" className="logo-img" />
                    <h1 className="home-heading">AI-YOGA</h1>
                </div>
                <div className="header-right">
                    <div className="user-email">
                        {userEmail}
                    </div>
                    <div className="header-btn-group">
                        {isAdmin && (
                            <button className="btn btn-secondary" onClick={() => navigate('/admin')}>
                                Admin
                            </button>
                        )}
                        <button className="btn btn-secondary" onClick={() => navigate('/about')}>
                            About
                        </button>
                        <button className="btn btn-secondary" onClick={() => navigate('/tutorials')}>
                            Tutorials
                        </button>
                        <button className="btn btn-logout" onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="home-main">
                <h2 className="description">Discover Your Perfect Yoga Pose</h2>
                <p className="animated-text">
                    Select a pose to begin your journey to better health and mindfulness
                </p>

                <div className="yoga-sections">
                    {/* Basic Poses Section */}
                    <div className="yoga-section">
                        <h3 className="section-title">Basic Poses</h3>
                        <div className="difficulty-badge">Beginner</div>
                        <div className="image-grid">
                            {renderPoseCard(1, image1, "Yoga Pose 1", false)}
                            {renderPoseCard(2, image2, "Yoga Pose 2", false)}
                            {renderPoseCard(3, image3, "Yoga Pose 3", false)}
                        </div>
                    </div>

                    {/* Intermediate Poses Section */}
                    <div className="yoga-section">
                        <h3 className="section-title">Intermediate Poses</h3>
                        <div className="difficulty-badge">Intermediate</div>
                        <div className="image-grid">
                            {renderPoseCard(4, image4, "Yoga Pose 4", !unlockedLevels.intermediate)}
                            {renderPoseCard(5, image5, "Yoga Pose 5", !unlockedLevels.intermediate)}
                            {renderPoseCard(6, image6, "Yoga Pose 6", !unlockedLevels.intermediate)}
                        </div>
                    </div>

                    {/* Advanced Poses Section */}
                    <div className="yoga-section">
                        <h3 className="section-title">Advanced Poses</h3>
                        <div className="difficulty-badge">Advanced</div>
                        <div className="image-grid">
                            {renderPoseCard(7, image7, "Yoga Pose 7", !unlockedLevels.advanced)}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Home;
