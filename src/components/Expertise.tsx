import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker } from '@fortawesome/free-brands-svg-icons';
import { faServer, faDatabase, faShieldHalved, faVial } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsBackend = [
    "ASP.NET Core Web API",
    "Entity Framework Core",
    "Laravel",
    "RESTful API",
    "Clean Architecture",
    "Microservices",
    "Background Jobs / Queues"
];

const labelsFrontend = [
    "React",
    "TypeScript",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "HTML5/CSS3",
    "State Management"
];

const labelsDatabase = [
    "PostgreSQL",
    "MySQL",
    "SQL Server",
    "SQLite",
    "Database Design & Optimization"
];

const labelsDevOps = [
    "Docker",
    "Git / GitHub Actions CI/CD",
    "VPS Management",
    "Reverse Proxy (Nginx)",
    "SSL/TLS",
    "Cloudflare DNS"
];

const labelsSecurity = [
    "JWT",
    "Single Sign-On (SSO)",
    "Role-Based Access Control (RBAC)",
    "Audit Trail Logging"
];

const labelsTesting = [
    "Playwright (End-to-End E2E Testing)",
    "Flutter",
    "Dart",
    "Firebase (Security Rules & Cloud Functions)"
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Keahlian Teknis</h1>
            <p>Full Stack Developer dengan 3 tahun pengalaman (termasuk magang & pekerjaan proyek) dalam merancang, membangun, dan merilis aplikasi web skala enterprise maupun bisnis operasional. Ahli mengintegrasikan backend modern (ASP.NET Core, Laravel) dan arsitektur database relasional dengan frontend reaktif (React + TypeScript), serta otomatisasi pipeline CI/CD Docker. Memiliki rekam jejak terbukti dalam meningkatkan efisiensi rilis hingga 77%, menurunkan tingkat kegagalan transaksi backend sebesar 30%, serta menerapkan standar keamanan kuat (JWT, SSO, RBAC, Audit Trail).</p>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faServer} size="3x"/>
                    <h3>Backend Development</h3>
                    <p>Backend modern untuk aplikasi enterprise dan bisnis operasional.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsBackend.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Frontend Development</h3>
                    <p>Antarmuka reaktif dan responsif yang terhubung ke RESTful API.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFrontend.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDatabase} size="3x"/>
                    <h3>Database & Query</h3>
                    <p>Perancangan dan optimasi database relasional.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsDatabase.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker} size="3x"/>
                    <h3>DevOps & Cloud</h3>
                    <p>Otomatisasi deployment dan pengelolaan infrastruktur.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsDevOps.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faShieldHalved} size="3x"/>
                    <h3>Keamanan & Otentikasi</h3>
                    <p>Standar keamanan aplikasi dan kontrol akses pengguna.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecurity.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faVial} size="3x"/>
                    <h3>Testing & Mobile</h3>
                    <p>Pengujian otomatis end-to-end dan pengembangan aplikasi mobile.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsTesting.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;
