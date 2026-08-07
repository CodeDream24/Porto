// ────────────────────────────────────────────────────────────
// Section: 1: Code
// ────────────────────────────────────────────────────────────

my-portfolio/
├── index.html
├── css/
│   └── style.css
└── js/
    ├── app.js
    ├── data.js
    ├── router.js
    └── views/
        ├── aboutView.js
        ├── contactView.js
        ├── homeView.js
        └── projectsView.js

// ────────────────────────────────────────────────────────────
// Section: 2: Code
// ────────────────────────────────────────────────────────────

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Portfolio</title>
    <link rel="stylesheet" href="css/style.css">
    <!-- Defer the script so the DOM is fully loaded before our JS runs -->
    <!-- type="module" is crucial for using ES Modules (import/export) -->
    <script type="module" src="js/app.js" defer></script>
</head>
<body>
    <header class="site-header">
        <div class="container">
            <h1 class="site-title"><a href="#home">My Portfolio</a></h1>
            <nav class="main-nav" aria-label="Main Navigation">
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About Me</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <main id="app-root" class="app-root" aria-live="polite">
        <!-- Content for different sections will be dynamically loaded here by JavaScript -->
        <p class="loading-message">Loading content...</p>
    </main>

    <footer class="site-footer">
        <div class="container">
            <p>&copy; <span id="current-year"></span> Your Name. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>

// ────────────────────────────────────────────────────────────
// Section: 3: Code
// ────────────────────────────────────────────────────────────

/* Universal Box-sizing */
*, *::before, *::after {
    box-sizing: border-box;
}

:root {
    --primary-color: #007bff;
    --secondary-color: #6c757d;
    --background-color: #f8f9fa;
    --text-color: #343a40;
    --light-gray: #e9ecef;
    --border-radius: 0.25rem;
}

body {
    font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    line-height: 1.6;
    margin: 0;
    padding: 0;
    background-color: var(--background-color);
    color: var(--text-color);
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.container {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 1.5rem;
}

/* Header */
.site-header {
    background-color: var(--text-color);
    color: #fff;
    padding: 1rem 0;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.site-header .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.site-title {
    margin: 0;
    font-size: 1.8rem;
}

.site-title a {
    color: #fff;
    text-decoration: none;
    transition: color 0.3s ease;
}

.site-title a:hover {
    color: var(--primary-color);
}

.main-nav ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    gap: 1.5rem; /* Space between nav items */
}

.main-nav a {
    color: #fff;
    text-decoration: none;
    font-weight: 500;
    padding: 0.5rem 0;
    position: relative;
    transition: color 0.3s ease;
}

.main-nav a::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 0;
    height: 2px;
    background-color: var(--primary-color);
    transition: width 0.3s ease;
}

.main-nav a:hover::after,
.main-nav a.active::after { /* 'active' class for current page */
    width: 100%;
}

.main-nav a:hover,
.main-nav a.active {
    color: var(--primary-color);
}

/* Main Content Area */
.app-root {
    flex-grow: 1; /* Allows main content to take available space */
    padding: 2rem 0;
    min-height: calc(100vh - 120px); /* Roughly compensate for header/footer height */
}

.section {
    background-color: #fff;
    border-radius: var(--border-radius);
    padding: 2rem;
    margin-bottom: 2rem;
    box-shadow: 0 0.125rem 0.25rem rgba(0,0,0,0.075);
}

.section h2 {
    color: var(--primary-color);
    font-size: 2.2rem;
    margin-top: 0;
    margin-bottom: 1.5rem;
    border-bottom: 2px solid var(--light-gray);
    padding-bottom: 0.5rem;
}

.section h3 {
    color: var(--text-color);
    font-size: 1.6rem;
    margin-top: 1.5rem;
    margin-bottom: 1rem;
}

/* Home Section Specifics */
.hero {
    text-align: center;
    padding: 4rem 0;
    background-color: var(--primary-color);
    color: #fff;
    border-radius: var(--border-radius);
    margin-bottom: 2rem;
}

.hero h2 {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: #fff; /* Override section h2 color */
    border-bottom: none;
    padding-bottom: 0;
}

.hero p {
    font-size: 1.2rem;
    max-width: 700px;
    margin: 0 auto;
}

.hero .btn-primary {
    display: inline-block;
    background-color: #fff;
    color: var(--primary-color);
    padding: 0.8rem 2rem;
    text-decoration: none;
    border-radius: var(--border-radius);
    margin-top: 1.5rem;
    font-weight: bold;
    transition: background-color 0.3s ease, color 0.3s ease;
}

.hero .btn-primary:hover {
    background-color: var(--light-gray);
}


/* About Section Specifics */
.about-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
}

@media (min-width: 768px) {
    .about-grid {
        grid-template-columns: 1fr 2fr; /* Image on left, text on right */
    }
}

.profile-image {
    width: 100%;
    max-width: 250px;
    height: auto;
    border-radius: 50%;
    display: block;
    margin: 0 auto 1.5rem auto; /* Center on small screens */
    box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.15);
}

.skills-list {
    list-style: none;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
}

.skill-item {
    background-color: var(--light-gray);
    padding: 0.5rem 1rem;
    border-radius: var(--border-radius);
    font-size: 0.9rem;
    color: var(--secondary-color);
    white-space: nowrap; /* Keep skills on one line */
}

/* Projects Section Specifics */
.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.project-card {
    background-color: var(--light-gray);
    border-radius: var(--border-radius);
    overflow: hidden;
    box-shadow: 0 0.25rem 0.5rem rgba(0,0,0,0.1);
    display: flex;
    flex-direction: column;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.project-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.15);
}

.project-card img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    display: block;
}

.project-card-content {
    padding: 1.5rem;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
}

.project-card h3 {
    margin-top: 0;
    margin-bottom: 0.8rem;
    color: var(--primary-color);
}

.project-card p {
    font-size: 0.95rem;
    margin-bottom: 1rem;
    flex-grow: 1; /* Push buttons to bottom */
}

.project-links {
    margin-top: auto; /* Push links to bottom */
    display: flex;
    gap: 0.8rem;
}

.project-links a {
    display: inline-block;
    background-color: var(--primary-color);
    color: #fff;
    padding: 0.6rem 1.2rem;
    border-radius: var(--border-radius);
    text-decoration: none;
    font-size: 0.9rem;
    transition: background-color 0.3s ease;
}

.project-links a:hover {
    background-color: #0056b3; /* Darker primary */
}

/* Contact Section Specifics */
.contact-form {
    display: grid;
    gap: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
}

.form-group input[type="text"],
.form-group input[type="email"],
.form-group textarea {
    width: 100%;
    padding: 0.8rem;
    border: 1px solid var(--light-gray);
    border-radius: var(--border-radius);
    font-size: 1rem;
    font-family: inherit; /* Inherit font from body */
}

.form-group textarea {
    resize: vertical;
    min-height: 120px;
}

.btn-submit {
    display: inline-block;
    background-color: var(--primary-color);
    color: #fff;
    padding: 0.8rem 2rem;
    border: none;
    border-radius: var(--border-radius);
    cursor: pointer;
    font-size: 1.1rem;
    font-weight: bold;
    transition: background-color 0.3s ease;
}

.btn-submit:hover {
    background-color: #0056b3;
}

.contact-info {
    margin-top: 2rem;
    background-color: var(--light-gray);
    padding: 1.5rem;
    border-radius: var(--border-radius);
}

.contact-info p {
    margin-bottom: 0.5rem;
}

/* Footer */
.site-footer {
    background-color: var(--text-color);
    color: #fff;
    padding: 1.5rem 0;
    text-align: center;
    margin-top: auto; /* Pushes footer to bottom */
}

.site-footer p {
    margin: 0;
    font-size: 0.9rem;
}

/* Utility / Responsive */
.hidden {
    display: none !important;
}

@media (max-width: 768px) {
    .site-header .container {
        flex-direction: column;
    }

    .site-title {
        margin-bottom: 1rem;
    }

    .main-nav ul {
        flex-direction: column;
        align-items: center;
        gap: 0.8rem;
    }

    .hero h2 {
        font-size: 2.5rem;
    }

    .hero p {
        font-size: 1rem;
    }

    .section {
        padding: 1.5rem;
    }
}

@media (max-width: 480px) {
    .site-title {
        font-size: 1.5rem;
    }

    .hero h2 {
        font-size: 2rem;
    }

    .hero p {
        font-size: 0.9rem;
    }
}

// ────────────────────────────────────────────────────────────
// Section: 4: Code
// ────────────────────────────────────────────────────────────

// Using 'export const' to make these variables available to other modules
export const portfolioData = {
    // Basic info about yourself
    about: {
        name: "Your Name",
        tagline: "A Passionate Web Developer | JavaScript Enthusiast",
        bio: `Hello! I'm [Your Name], an intermediate JavaScript developer with a keen interest in building dynamic and user-friendly web applications. I love diving into new technologies and constantly improving my craft. My journey in web development started with a curiosity about how websites work, which quickly blossomed into a passion for creating them. I'm always looking for opportunities to learn, collaborate, and contribute to exciting projects.`,
        profileImage: "https://via.placeholder.com/250/007bff/ffffff?text=Your+Photo" // Replace with your image URL
    },

    // Your skills, categorized
    skills: {
        frontend: [
            "HTML5", "CSS3", "JavaScript (ES6+)", "DOM Manipulation", "Responsive Design",
            "Sass/SCSS", "Bootstrap", "React.js (Basic)", "RESTful APIs"
        ],
        backend: [
            "Node.js (Express)", "MongoDB (Mongoose)", "SQL (PostgreSQL)", "Python (Flask - Basic)"
        ],
        tools: [
            "Git", "VS Code", "Webpack (Basic)", "Figma (Basic)", "NPM/Yarn"
        ]
    },

    // Your projects
    projects: [
        {
            id: 1,
            title: "Interactive To-Do List",
            description: "A simple yet functional To-Do List application built with vanilla JavaScript. Features include adding, deleting, and marking tasks as complete, with data persistence using Local Storage.",
            technologies: ["JavaScript", "HTML5", "CSS3", "Local Storage"],
            image: "https://via.placeholder.com/400x250/6c757d/ffffff?text=To-Do+App", // Replace with project screenshot
            liveUrl: "https://example.com/todo-app", // Replace with your live demo URL
            githubUrl: "https://github.com/yourusername/todo-app" // Replace with your GitHub URL
        },
        {
            id: 2,
            title: "Recipe Finder App",
            description: "An application that fetches recipes from an external API based on user input. Demonstrates asynchronous JavaScript, API integration, and dynamic UI updates.",
            technologies: ["JavaScript", "HTML5", "CSS3", "Fetch API", "JSON"],
            image: "https://via.placeholder.com/400x250/007bff/ffffff?text=Recipe+App",
            liveUrl: "https://example.com/recipe-finder",
            githubUrl: "https://github.com/yourusername/recipe-finder"
        },
        {
            id: 3,
            title: "Portfolio Website (This One!)",
            description: "A single-page portfolio built using modern vanilla JavaScript, demonstrating modular architecture, client-side routing, and dynamic content rendering.",
            technologies: ["JavaScript (ESM)", "HTML5", "CSS3", "SPA Principles", "DOM Manipulation"],
            image: "https://via.placeholder.com/400x250/e9ecef/343a40?text=Portfolio+Site",
            liveUrl: "#", // Current page
            githubUrl: "https://github.com/yourusername/my-portfolio"
        }
    ],

    // Contact information
    contact: {
        email: "your.email@example.com", // Replace with your email
        phone: "+1 (123) 456-7890",      // Replace with your phone
        linkedin: "https://linkedin.com/in/yourprofile", // Replace with your LinkedIn
        github: "https://github.com/yourusername"       // Replace with your GitHub
    }
};
