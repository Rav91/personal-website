import { resumeData } from '../data/resume';

const Hero = () => {
    const { name, location, linkedin } = resumeData.personalInfo;

    return (
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: 'var(--header-height)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background decoration */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-5%',
                width: '500px',
                height: '500px',
                background: 'var(--accent-primary)',
                borderRadius: '50%',
                filter: 'blur(150px)',
                opacity: 0.15,
                zIndex: -1
            }}></div>

            <div style={{
                position: 'absolute',
                bottom: '10%',
                left: '-10%',
                width: '400px',
                height: '400px',
                background: 'var(--accent-secondary)',
                borderRadius: '50%',
                filter: 'blur(150px)',
                opacity: 0.15,
                zIndex: -1
            }}></div>

            <div className="container">
                <h3 style={{
                    color: 'var(--accent-primary)',
                    marginBottom: '1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontSize: '1rem'
                }}>
                    Software Developer
                </h3>

                <h1 style={{
                    fontSize: 'clamp(3rem, 5vw, 5rem)',
                    marginBottom: '1.5rem',
                    lineHeight: 1.1
                }}>
                    Hi, I'm <span style={{
                        background: 'var(--accent-gradient)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>{name}</span>.
                </h1>

                <p style={{
                    maxWidth: '600px',
                    fontSize: '1.2rem',
                    color: 'var(--text-primary)',
                    marginBottom: '2.5rem'
                }}>
                    I build scalable web applications and intelligent systems. Based in {location}.
                </p>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <a href="https://github.com/Rav91" target="_blank" rel="noopener noreferrer" style={{
                        padding: '0.8rem 2rem',
                        background: 'transparent',
                        color: 'white',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: '600',
                        border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                        GitHub
                    </a>
                    <a href={`https://${linkedin}`} target="_blank" rel="noopener noreferrer" style={{
                        padding: '0.8rem 2rem',
                        background: 'transparent',
                        color: 'white',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: '600',
                        border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                        LinkedIn
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
