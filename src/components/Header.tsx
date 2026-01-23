import { useState, useEffect } from 'react';
import logoImage from '../assets/IMG_20190722_222308_539.jpg';
import { resumeData } from '../data/resume';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Skills', href: '#skills' },
        { name: 'GitHub', href: 'https://github.com/Rav91', external: true },
        { name: 'LinkedIn', href: `https://${resumeData.personalInfo.linkedin}`, external: true },
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass' : ''}`}
            style={{
                height: 'var(--header-height)',
                background: scrolled ? 'var(--bg-card)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none',
                position: 'fixed',
                width: '100%',
                zIndex: 1000,
                top: 0
            }}
        >
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '100%'
            }}>
                <a href="#" style={{

                }}>
                    <img src={logoImage} alt="Logo" style={{
                        height: '40px',
                        width: '40px',
                        borderRadius: '50%',
                        objectFit: 'cover'
                    }} />
                </a>

                <nav>
                    <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    style={{ fontWeight: '500', fontSize: '0.95rem', opacity: 0.9 }}
                                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
