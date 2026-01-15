import { resumeData } from '../data/resume';

const Projects = () => {
    return (
        <section id="projects">
            <div className="container">
                <h2 style={{ marginBottom: '3rem' }}>Projects</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {resumeData.projects.map((project, index) => (
                        <div key={index} className="glass" style={{
                            padding: '2rem',
                            borderRadius: 'var(--radius-lg)',
                            display: 'flex',
                            flexDirection: 'column'
                        }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'white' }}>{project.name}</h3>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                {project.tech.map((tech, tIndex) => (
                                    <span key={tIndex} style={{
                                        fontSize: '0.8rem',
                                        padding: '0.2rem 0.8rem',
                                        borderRadius: '2rem',
                                        background: 'rgba(59, 130, 246, 0.1)',
                                        color: 'var(--accent-primary)',
                                        border: '1px solid rgba(59, 130, 246, 0.2)'
                                    }}>
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <ul style={{
                                listStyle: 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.8rem',
                                flex: 1
                            }}>
                                {project.description.map((item, i) => (
                                    <li key={i} style={{
                                        color: 'var(--text-secondary)',
                                        fontSize: '0.95rem'
                                    }}>
                                        • {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
