const Footer = () => {
    return (
        <footer style={{
            padding: '2rem 0',
            textAlign: 'center',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            marginTop: '2rem'
        }}>
            <div className="container">
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    © {new Date().getFullYear()} Ravid Rahman. Built with React.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
