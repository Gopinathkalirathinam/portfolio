import React from 'react';
import { Github, ExternalLink, Code } from 'lucide-react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'Smart Agro Craft',
            description: 'An e-commerce website integrated with machine learning (CNN) for vegetable classification and quality detection. Helps farmers and consumers verify produce quality.',
            tags: ['React', 'Machine Learning', 'CNN', 'Web Dev'],
            links: {
                github: '#',
                demo: '#'
            }
        },
        {
            title: 'Forest Fire Detection',
            description: 'A web-based system for early forest fire detection using machine learning algorithms. Provides real-time alerts via a user-friendly interface to minimize damage.',
            tags: ['Web System', 'ML', 'Real-time', 'Alerts'],
            links: {
                github: '#',
                demo: '#'
            }
        },
        {
            title: 'Online Banking System',
            description: 'Built a robust banking system with user authentication, account management, and transaction capabilities using Core Java and MySQL.',
            tags: ['Core Java', 'MySQL', 'JDBC', 'Authentication'],
            links: {
                github: '#',
                demo: '#'
            }
        }
    ];

    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <h2 className="section-title">Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div className="project-card" key={index}>
                            <div className="project-content">
                                <div className="project-header">
                                    <Code size={40} className="project-icon" />
                                    <div className="project-links">
                                        <a href={project.links.github} aria-label="GitHub"><Github size={20} /></a>
                                        <a href={project.links.demo} aria-label="Live Demo"><ExternalLink size={20} /></a>
                                    </div>
                                </div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
