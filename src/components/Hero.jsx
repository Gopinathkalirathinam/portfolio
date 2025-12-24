import React from 'react';
import { Download, ChevronRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-content">
                <div className="hero-text">
                    <p className="hero-greeting">Hello, I'm</p>
                    <h1 className="hero-name">Gopinath K</h1>
                    <h2 className="hero-role">Full Stack Java Developer</h2>
                    <p className="hero-summary">
                        Enthusiastic and detail-oriented specialized in Java, MySQL, HTML, CSS, JavaScript, and React.
                        Passionate about designing responsive web applications and developing efficient backend systems.
                    </p>
                    <div className="hero-actions">
                        <a href="#projects" className="btn">
                            View Projects <ChevronRight size={20} />
                        </a>
                        <a href="#" className="btn btn-outline">
                            Download CV <Download size={20} />
                        </a>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="code-block">
                        <div className="code-header">
                            <span className="dot red"></span>
                            <span className="dot yellow"></span>
                            <span className="dot green"></span>
                        </div>
                        <pre>
                            <code>
                                <span className="keyword">const</span> <span className="variable">developer</span> = {'{'}
                                <span className="key">name</span>: <span className="string">'Gopinath K'</span>,
                                <span className="key">skills</span>: [
                                <span className="string">'Java'</span>,
                                <span className="string">'Spring Boot'</span>,
                                <span className="string">'React'</span>,
                                <span className="string">'MySQL'</span>
                                ],
                                <span className="key">hardWorker</span>: <span className="boolean">true</span>,
                                <span className="key">problemSolver</span>: <span className="boolean">true</span>
                                {'}'};</code>
                        </pre>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
