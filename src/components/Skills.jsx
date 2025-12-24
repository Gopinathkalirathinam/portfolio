import React from 'react';
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Programming Languages',
            skills: ['Core Java', 'HTML', 'CSS', 'JavaScript']
        },
        {
            title: 'Frameworks & Libraries',
            skills: ['React.js', 'Spring Boot']
        },
        {
            title: 'Databases',
            skills: ['MySQL']
        },
        {
            title: 'Tools & Technologies',
            skills: ['VS Code', 'Eclipse', 'MySQL Workbench', 'Git']
        }
    ];

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <h2 className="section-title">Technical Skills</h2>
                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <div className="skill-category" key={index}>
                            <h3 className="category-title">{category.title}</h3>
                            <div className="skill-tags">
                                {category.skills.map(skill => (
                                    <span className="skill-tag" key={skill}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
