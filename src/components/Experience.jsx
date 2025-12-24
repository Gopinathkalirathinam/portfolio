import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import './Experience.css';

const Experience = () => {
    return (
        <section id="experience" className="section experience-section">
            <div className="container">
                <h2 className="section-title">Work Experience</h2>

                <div className="timeline">
                    {/* Item 1 */}
                    <div className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                            <div className="job-header">
                                <div>
                                    <h3 className="job-title">Full Stack Developer Intern</h3>
                                    <h4 className="company-name">Tap Academy</h4>
                                </div>
                                <div className="job-meta">
                                    <span className="job-date"><Calendar size={14} /> July 2025 – Present</span>
                                    <span className="job-location"><MapPin size={14} /> Bengaluru, India</span>
                                </div>
                            </div>
                            <ul className="job-description">
                                <li>Currently working on full-stack web development projects using Java, MySQL, HTML, CSS, JavaScript, React, and Hibernate.</li>
                                <li>Gaining hands-on experience in developing and deploying responsive web applications.</li>
                                <li>Collaborating in a team environment to design, test, and maintain scalable applications.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
