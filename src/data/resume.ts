export interface Experience {
    company: string;
    location: string;
    role: string;
    period: string;
    description: string[];
}

export interface Project {
    name: string;
    tech: string[];
    description: string[];
}

export interface ResumeData {
    personalInfo: {
        name: string;
        location: string;
        phone: string;
        email: string;
        linkedin: string;
    };
    skills: {
        languages: string[];
        tools: string[];
        certifications: string[];
    };
    experience: Experience[];
    projects: Project[];
    education: {
        school: string;
        degree: string;
    };
}

export const resumeData: ResumeData = {
    personalInfo: {
        name: "Ravid Rahman",
        location: "Mamaroneck, NY",
        phone: "(914) 325-5836",
        email: "ravidrahman@gmail.com",
        linkedin: "linkedin.com/in/rav91"
    },
    skills: {
        languages: ["Python", "SQL", ".NET", "C#", "Javascript", "jQuery", "HTML/CSS", "Typescript", "React"],
        tools: ["Visual Studio", "Visual Studio Code", "Jupyter", "Git", "SQL Server Management Studio", "Oracle SQL Developer", "Microsoft Office", "Azure DevOps", "REST API", "Stripe", "Convex", "GitHub Copilot"],
        certifications: ["OCI Generative AI Professional"]
    },
    experience: [
        {
            company: "Cognizant",
            location: "Denver, CO",
            role: "Software Developer",
            period: "January 2023 – Present",
            description: [
                "Worked on portfolio deliverables and supported the quality assurance and acceptance testing teams for defect resolution.",
                "Utilized Microsoft SQL Server Management Studio and Control-M to monitor SQL batches processes while providing support for the EAM application post product launch.",
                "Managed Azure DevOps CI/CD pipelines to automate release cycles for the Facets Security Manager (FSM) application, integrating automated testing and reducing deployment friction in a distributed environment.",
                "Translated MS SQL scripts to PL/SQL to transfer tables, views, and stored procedures to oracle environments.",
                "Leveraged Installshield and Powershell Scripts to develop an installer for the FSM application.",
                "Created database deployment scripts using the .Net DbUp library to package alongside an installer.",
                "Attended daily scrum meetings and used Azure DevOps and git to maintain agile work methodologies.",
                "Optimized system performance for scalability, reducing application load times by 25+ seconds via advanced SQL stored procedure tuning and database refactoring.",
                "Developed front-end components and repository methods using .Net (8.0, 9.0, 10.0) and Microsoft Visual Studio.",
                "Leveraged AI-driven development agents (GitHub Copilot) to improve code quality and maintainability while reducing coding time by ~30%.",
                "Implemented test-driven development (TDD) practices to improve code quality and reduce defects through the use of Moq and xUnit for .Net solutions. Configured a CI/CD pipeline to run automated tests on Azure Devops."
            ]
        },
        {
            company: "Pfizer",
            location: "New York, NY",
            role: "Data Science Intern",
            period: "June 2020 - December 2020, June 2021 - August 2021",
            description: [
                "Utilized survey data to design and implement a multi-level machine learning model comprised of three key units: a preprocessing module, a validation module, and a modeling unit.",
                "Developed data observability dashboards using Dataiku DSS and Tableau to translate complex backend data into actionable business insights."
            ]
        }
    ],
    projects: [
        {
            name: "Deepfake Detection",
            tech: ["Python", "TorchVision", "Face_Recognition", "React"],
            description: [
                "Built a Python-based ML detection system utilizing TorchVision and Face_Recognition libraries.",
                "Developed a full-stack web interface to parse video data and render confidence scores for deepfake analysis.",
                "Leveraged the face_recognition library to detect faces and utilized a pre trained model to detect deeepfakes.",
                "Created a web app to allow a user to upload a video to determine what portions are deepfakes."
            ]
        }
    ],
    education: {
        school: "The City College Grove School of Engineering - CUNY",
        degree: "Bachelor of Science in Computer Science, Minor in Economics"
    }
};
