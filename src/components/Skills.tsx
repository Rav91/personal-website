
const Skills = () => {
    const skills = {
        languages: ["Python", "SQL", ".NET", "C#", "Javascript", "HTML/CSS", "Typescript"],
        tools: ["Git", "SQL Server Management Studio", "Azure DevOps", "Confluence", "Jira", "Stripe API", "Convex", "GitHub Copilot", "Google Antigravity", "React", "jQuery", "NextJS"],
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
        <section id="skills">
            <div className="container rounded-xl" style={{ background: 'rgba(21, 21, 21, 0.5)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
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
