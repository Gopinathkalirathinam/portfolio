import React from 'react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import './Education.css';

const Education = () => {
    const education = [
        {
            degree: 'Bachelor of Engineering in CSE',
            school: 'Adhiyamaan College of Engineering (Autonomous)',
            year: '2021 - 2025',
            score: 'CGPA: 8.46'
        },
        {
            degree: 'Higher Secondary Education',
            school: 'Swamy Vivekananda Matric Hr Sec School',
            year: '2020 - 2021',
            score: 'Percentage: 88%'
        },
        {
            degree: 'SSLC',
            school: 'Swamy Vivekananda Matric Hr Sec School',
            year: '2018 - 2019',
            score: 'Percentage: 84%'
        }
    ];

    const certifications = [
        'Application Developer-Web (NSQF Level 5) - SKILL INDIA/PMKVY',
        'Web Design, Development and Hosting - Gustovalley Technovation',
        'Data Analytics Using Power BI Workshop',
        'Virtual Reality and Augmented Reality Workshop'
    ];

    return (
        <section id="education" className="section education-section">
            <div className="container">
                <div className="education-grid">

                    {/* Education Column */}
                    <div className="education-column">
                        <h2 className="column-title">
                            <GraduationCap className="icon" /> Education
                        </h2>
                        <div className="edu-list">
                            {education.map((edu, index) => (
                                <div className="edu-card" key={index}>
                                    <h3 className="edu-degree">{edu.degree}</h3>
                                    <h4 className="edu-school">{edu.school}</h4>
                                    <div className="edu-meta">
                                        <span className="edu-year">{edu.year}</span>
                                        <span className="edu-score">{edu.score}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications Column */}
                    <div className="cert-column">
                        <h2 className="column-title">
                            <Award className="icon" /> Certifications
                        </h2>
                        <div className="cert-list">
                            {certifications.map((cert, index) => (
                                <div className="cert-card" key={index}>
                                    <BookOpen size={18} className="cert-icon" />
                                    <p className="cert-name">{cert}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Education;
