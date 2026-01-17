import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import logo from '../../utils/images/navbar_pic.png'; // Import your logo image
import image1 from '../../utils/images/image1.jpeg'; // Add image paths
import image2 from '../../utils/images/image2.jpeg';
import image3 from '../../utils/images/image3.jpeg';
import image4 from '../../utils/images/image4.jpeg';
import image5 from '../../utils/images/image5.jpeg';
import image6 from '../../utils/images/image6.jpeg';
import image7 from '../../utils/images/image7.jpeg';

export default function Home() {
    return (
        <div className='home-container'>
            <div className='home-header'>
                <div className="logo-text-container">
                    <img src={logo} alt="YogaIntelliJ Logo" className="logo-img" />
                    <h1 className='home-heading'>YogaVision AI</h1>
                </div>
                <div className="header-btn-group">
                    <Link to='/about'>
                        <button 
                            className="btn btn-secondary" 
                            id="about-btn"
                        >
                            About
                        </button>
                    </Link>
                    <Link to='/tutorials'>
                        <button
                            className="btn btn-secondary"
                            id="tutorial-btn"
                        >
                            Tutorials
                        </button>
                    </Link>
                </div>
            </div>

            
            <div className="animated-text">
            <h1 className="description">A Yoga AI Trainer</h1> <br/>
                Welcome to YogaIntelliJ! Discover your inner peace and strength through our AI-powered yoga trainer.
            </div>
            <div className="home-main">
                <div className="image-grid">
                    {/* Individual image with its specific button and route */}
                    <div className="image-container">
                        <img src={image1} alt="Yoga Pose 1" className="yoga-img" />
                        <Link to='/yoga1'>
                            <button className="btn start-btn">Vrikshasana</button>
                        </Link>
                        <Link to='/mob_yoga1'>
                            <button className="btn hid-start-btn">Hidden Let's Start Pose 1</button>
                        </Link>
                    </div>
                    
                    <div className="image-container">
                        <img src={image2} alt="Yoga Pose 2" className="yoga-img" />
                        <Link to='/yoga2'>
                            <button className="btn start-btn">Utkatasana</button>
                        </Link>
                        <Link to='/mob_yoga2'>
                            <button className="btn hid-start-btn">Hidden Let's Start Pose 1</button>
                        </Link>
                    </div>
                    
                    <div className="image-container">
                        <img src={image3} alt="Yoga Pose 3" className="yoga-img" />
                        <Link to='/yoga3'>
                            <button className="btn start-btn">Bhujangasana</button>
                        </Link>
                        <Link to='/mob_yoga3'>
                            <button className="btn hid-start-btn">Hidden Let's Start Pose 1</button>
                        </Link>
                    </div>

                    <div className="image-container">
                        <img src={image4} alt="Yoga Pose 4" className="yoga-img" />
                        <Link to='/yoga4'>
                            <button className="btn start-btn">Virabhadrasana</button>
                        </Link>
                        <Link to='/mob_yoga4'>
                            <button className="btn hid-start-btn">Hidden Let's Start Pose 1</button>
                        </Link>
                    </div>
                    
                    <div className="image-container">
                        <img src={image5} alt="Yoga Pose 5" className="yoga-img" />
                        <Link to='/yoga5'>
                            <button className="btn start-btn">Adho Mukha Svanasana</button>
                        </Link>
                        <Link to='/mob_yoga5'>
                            <button className="btn hid-start-btn">Hidden Let's Start Pose 1</button>
                        </Link>
                    </div>

                    <div className="image-container">
                        <img src={image6} alt="Yoga Pose 6" className="yoga-img" />
                        <Link to='/yoga6'>
                            <button className="btn start-btn">Sarvangasana</button>
                        </Link>
                        <Link to='/mob_yoga6'>
                            <button className="btn hid-start-btn">Hidden Let's Start Pose 1</button>
                        </Link>
                    </div>

                    <div className="image-container">
                        <img src={image7} alt="Yoga Pose 7" className="yoga-img" />
                        <Link to='/yoga7'>
                            <button className="btn start-btn">Trikonasana</button>
                        </Link>
                        <Link to='/mob_yoga7'>
                            <button className="btn hid-start-btn">Hidden Let's Start Pose 1</button>
                        </Link>
                    </div>
                </div>
            </div>
            <footer className="footer">
                <p>&copy; 2024 YogaVision AI. All rights reserved.</p>
            </footer>
        </div>
    );
}
