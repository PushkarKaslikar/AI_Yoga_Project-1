import React from 'react';
import './About.css';

export default function About() {
    return (
        <div className="about-container">
            <h1 className="about-heading">About YogaIntelliJ</h1>
            <div className="about-main">
                <p className="about-content">
                    YogaIntelliJ is a real-time AI-based Yoga Trainer designed to detect how accurately you're performing poses. 
                    This project is open-source, available for developers interested in AI to learn and contribute. 
                    The code is available on GitHub - <a href="https://github.com/harshbhatt7585/YogaIntelliJ">YogaIntelliJ Repository</a>.
                </p>
                <p className="about-content">
                    The AI predicts the key points (coordinates of different body parts) in real-time. Based on this data, 
                    it classifies poses, and with over 95% accuracy, it will notify you if your pose is correct, 
                    turning the virtual skeleton green. We use TensorFlow's pre-trained MoveNet model to predict keypoints and 
                    build a neural network on top of that for pose classification.
                </p>
                <p className="about-content">
                    Our backend is built in Python, but thanks to TensorFlow.js, we can run this directly in the browser after 
                    converting the model to JavaScript. This allows for seamless performance across all devices.
                </p>

                <div className="developer-info">
                    <h4>About the Developer</h4>
                    <p className="about-content">
                        I’m Harsh, a Full Stack Developer, AI enthusiast, content creator, and tutor. I love working with 
                        technology and sharing knowledge through my YouTube channel. I hope this project inspires 
                        you to explore the intersection of AI and yoga.
                    </p>
                    
                </div>
            </div>
        </div>
    );
}
