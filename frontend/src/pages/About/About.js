import React from 'react';
import './About.css';

export default function About() {
    return (
        <div className="about-container">
            <div className="about-hero">
                {/* <p className="about-kicker">Practice with confidence</p> */}
                <h1 className="about-heading">About YogaVision AI</h1>
                <p className="about-subtitle">
                    YogaVision AI is an AI-powered yoga companion that guides your form in real time,
                    so every session feels focused, clear, and motivating.
                </p>
                <div className="about-badges">
                    <span className="about-badge">MoveNet keypoints</span>
                    <span className="about-badge">On-device inference</span>
                    <span className="about-badge">React + TensorFlow.js</span>
                </div>
            </div>

            <div className="about-main">
                <p className="about-content">
                    YogaVision AI uses a webcam and lightweight AI to understand your posture and provide
                    instant feedback. The project is open-source, making it a great place to learn,
                    experiment, and contribute.
                </p>
                <p className="about-content">
                    We estimate body keypoints with MoveNet, transform them into a pose embedding, and
                    classify the pose with a custom model. The guidance appears immediately in the UI,
                    so you can correct form without breaking flow.
                </p>
                <p className="about-content">
                    The training pipeline lives in Python, while the live experience runs in the browser
                    using TensorFlow.js. This keeps feedback fast and lets the session stay fully interactive.
                </p>

                <div className="about-grid">
                    <div className="about-card">
                        <h3 className="about-card-title">Real-time feedback</h3>
                        <p className="about-card-text">
                            Live pose checks and a visual skeleton help you align as you move.
                        </p>
                    </div>
                    <div className="about-card">
                        <h3 className="about-card-title">Privacy-first flow</h3>
                        <p className="about-card-text">
                            On-device inference means your video stays in your session.
                        </p>
                    </div>
                    <div className="about-card">
                        <h3 className="about-card-title">Designed to learn</h3>
                        <p className="about-card-text">
                            Clean code, clear data flow, and a friendly UX for learners and makers.
                        </p>
                    </div>
                </div>

                <div className="about-accordion">
                    <details className="about-detail" open>
                        <summary>How the feedback works</summary>
                        <p>
                            The camera stream becomes pose keypoints, then an embedding, then a classified
                            pose. The UI highlights accuracy so you can adjust instantly.
                        </p>
                    </details>
                    <details className="about-detail">
                        <summary>What makes it feel fast</summary>
                        <p>
                            TensorFlow.js runs the model directly in the browser, avoiding round trips to a server.
                        </p>
                    </details>
                </div>

                <div className="developer-section">
                    <h2 className="section-heading">Developers</h2>
                    <div className="developer-grid">
                        <div className="developer-card">
                            <div className="developer-avatar">SS</div>
                            <h3 className="developer-name">Siddhi Sanjay Shilahar</h3>
                            <p className="developer-role">Project Developer</p>
                        </div>
                        <div className="developer-card">
                            <div className="developer-avatar">PK</div>
                            <h3 className="developer-name">Pushkar Dhiraj Kaslikar</h3>
                            <p className="developer-role">Project Developer</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
