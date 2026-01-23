
const Skills = () => {
    const skills = {
        languages: ["Python", "SQL", ".NET", "C#", "Javascript", "jQuery", "HTML/CSS", "Typescript", "React"],
        tools: ["Visual Studio", "Visual Studio Code", "Jupyter", "Git", "SQL Server Management Studio", "Oracle SQL Developer", "Microsoft Office", "Azure DevOps", "REST API", "Stripe", "Convex", "GitHub Copilot", "Google Antigravity"],
        certifications: ["OCI Generative AI Professional"]
    };

    // Helper to render a category of skills
    interface SkillCategoryProps {
        title: string;
        items: string[];
    }

    const SkillCategory = ({ title, items }: SkillCategoryProps) => (
        <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{title}</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {items.map((skill, index) => (
                    <div key={index} className="glass" style={{
                        padding: '0.8rem 1.5rem',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--text-primary)',
                        fontWeight: '500',
                        transition: 'all 0.2s',
                        cursor: 'default'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = 'var(--accent-primary)';
                            e.currentTarget.style.borderColor = 'var(--accent-primary)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'var(--text-primary)';
                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        }}>
                        {skill}
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <section id="skills" style={{ background: 'linear-gradient(to bottom, transparent, rgba(59, 130, 246, 0.05))' }}>
            <div className="container rounded-xl" style={{ background: 'var(--bg-card)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <h2 style={{ marginBottom: '3rem', marginTop: '1rem' }}>Technical Skills</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                    <div>
                        <SkillCategory title="Programming Languages" items={skills.languages} />
                        <SkillCategory title="Certifications" items={skills.certifications} />
                    </div>
                    <div>
                        <SkillCategory title="Tools & Frameworks" items={skills.tools} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
