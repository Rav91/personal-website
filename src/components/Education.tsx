import { resumeData } from '../data/resume';

const Education = () => {
    const { education } = resumeData;
    return (
        <section id="education">
            <div className="container">
                <h2 style={{ marginBottom: '3rem' }}>Education</h2>

                <div className="glass" style={{
                    padding: '2rem',
                    borderRadius: 'var(--radius-lg)',
                    borderLeft: '4px solid var(--accent-primary)'
                }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{education.school}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{education.degree}</p>
                </div>
            </div>
        </section>
    );
};

export default Education;
