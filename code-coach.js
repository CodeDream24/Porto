// ────────────────────────────────────────────────────────────
// Section: 1: Code
// ────────────────────────────────────────────────────────────

my-portfolio/
├── index.html
├── style.css
└── script.js

// ────────────────────────────────────────────────────────────
// Section: 2: Code
// ────────────────────────────────────────────────────────────

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Name - Portfolio</title>
    <!-- Link to our CSS file -->
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!--
        ============================================================
        1. HEADER SECTION: Navigation, Logo, Mobile Menu Button
        ============================================================
    -->
    <header class="header">
        <div class="container">
            <a href="#" class="logo">Your Name</a>
            <nav class="main-nav">
                <ul class="nav-list">
                    <li class="nav-item"><a href="#hero" class="nav-link active">Home</a></li>
                    <li class="nav-item"><a href="#about" class="nav-link">About</a></li>
                    <li class="nav-item"><a href="#portfolio" class="nav-link">Portfolio</a></li>
                    <li class="nav-item"><a href="#contact" class="nav-link">Contact</a></li>
                </ul>
            </nav>
            <button class="mobile-nav-toggle" aria-controls="main-nav" aria-expanded="false">
                <span class="sr-only">Menu</span>
                <!-- Hamburger Icon (CSS will style this) -->
                <div class="hamburger"></div>
            </button>
        </div>
    </header>

    <!--
        ============================================================
        2. MAIN CONTENT AREA: Contains all page sections
        ============================================================
    -->
    <main>
        <!--
            ========================================================
            2.1. HERO SECTION: Your introduction
            ========================================================
        -->
        <section id="hero" class="hero-section">
            <div class="container">
                <p class="intro-greeting">Hi, I'm</p>
                <h1 class="hero-title">Your Name Here</h1>
                <p class="hero-subtitle">
                    <span class="typing-text">A Web Developer</span> <!-- JS will animate this -->
                </p>
                <a href="#portfolio" class="btn btn-primary">View My Work</a>
            </div>
        </section>

        <!--
            ========================================================
            2.2. ABOUT SECTION: Who you are, what you do
            ========================================================
        -->
        <section id="about" class="about-section">
            <div class="container">
                <h2 class="section-title">About Me</h2>
                <div class="about-content">
                    <div class="about-image">
                        <img src="https://via.placeholder.com/300" alt="Your Profile Picture" class="profile-pic">
                    </div>
                    <div class="about-text">
                        <p>Hello! I'm [Your Name], an enthusiastic and dedicated web developer with a passion for creating beautiful and functional web experiences. I specialize in front-end development, bringing designs to life with clean, efficient code and user-friendly interfaces.</p>
                        <p>My journey into web development started with a curiosity for how websites work, which quickly grew into a drive to build them myself. I love learning new technologies and constantly challenging myself to improve.</p>
                        <h3>Skills</h3>
                        <div class="skills-list">
                            <div class="skill-item">
                                <span>HTML5</span>
                                <div class="skill-bar"><div class="skill-level" data-level="90%"></div></div>
                            </div>
                            <div class="skill-item">
                                <span>CSS3</span>
                                <div class="skill-bar"><div class="skill-level" data-level="85%"></div></div>
                            </div>
                            <div class="skill-item">
                                <span>JavaScript</span>
                                <div class="skill-bar"><div class="skill-level" data-level="75%"></div></div>
                            </div>
                            <!-- Add more skills as needed -->
                            <div class="skill-item">
                                <span>React</span>
                                <div class="skill-bar"><div class="skill-level" data-level="60%"></div></div>
                            </div>
                        </div>
                        <a href="#" class="btn btn-secondary">Download CV</a>
                    </div>
                </div>
            </div>
        </section>

        <!--
            ========================================================
            2.3. PORTFOLIO SECTION: Your projects
            ========================================================
        -->
        <section id="portfolio" class="portfolio-section">
            <div class="container">
                <h2 class="section-title">My Portfolio</h2>
                <div class="filter-buttons">
                    <button class="filter-btn active" data-filter="all">All</button>
                    <button class="filter-btn" data-filter="web-dev">Web Development</button>
                    <button class="filter-btn" data-filter="design">UI/UX Design</button>
                    <!-- Add more categories as needed -->
                </div>
                <div class="portfolio-grid">
                    <!-- Project Card 1 -->
                    <div class="portfolio-item" data-category="web-dev">
                        <img src="https://via.placeholder.com/400x250" alt="Project 1">
                        <h3>Project Title One</h3>
                        <p>A brief description of your project. What technologies did you use?</p>
                        <div class="project-links">
                            <a href="#" class="link-btn">Live Demo</a>
                            <a href="#" class="link-btn">GitHub</a>
                        </div>
                    </div>
                    <!-- Project Card 2 -->
                    <div class="portfolio-item" data-category="design">
                        <img src="https://via.placeholder.com/400x250" alt="Project 2">
                        <h3>Project Title Two</h3>
                        <p>Another awesome project description. Highlight key features.</p>
                        <div class="project-links">
                            <a href="#" class="link-btn">Live Demo</a>
                            <a href="#" class="link-btn">GitHub</a>
                        </div>
                    </div>
                    <!-- Project Card 3 -->
                    <div class="portfolio-item" data-category="web-dev">
                        <img src="https://via.placeholder.com/400x250" alt="Project 3">
                        <h3>Project Title Three</h3>
                        <p>This project showcases your skills in X, Y, and Z. Give details.</p>
                        <div class="project-links">
                            <a href="#" class="link-btn">Live Demo</a>
                            <a href="#" class="link-btn">GitHub</a>
                        </div>
                    </div>
                    <!-- Add more project cards as needed -->
                </div>
            </div>
        </section>

        <!--
            ========================================================
            2.4. CONTACT SECTION: Get in touch
            ========================================================
        -->
        <section id="contact" class="contact-section">
            <div class="container">
                <h2 class="section-title">Get In Touch</h2>
                <p class="contact-intro">Have a question or want to work together? Send me a message!</p>
                <form class="contact-form" id="contactForm">
                    <div class="form-group">
                        <label for="name" class="sr-only">Name</label>
                        <input type="text" id="name" name="name" placeholder="Your Name" required>
                        <div class="error-message" id="nameError"></div>
                    </div>
                    <div class="form-group">
                        <label for="email" class="sr-only">Email</label>
                        <input type="email" id="email" name="email" placeholder="Your Email" required>
                        <div class="error-message" id="emailError"></div>
                    </div>
                    <div class="form-group">
                        <label for="message" class="sr-only">Message</label>
                        <textarea id="message" name="message" rows="6" placeholder="Your Message" required></textarea>
                        <div class="error-message" id="messageError"></div>
                    </div>
                    <button type="submit" class="btn btn-primary">Send Message</button>
                    <div class="form-status" id="formStatus"></div>
                </form>
                <div class="social-links">
                    <a href="#" target="_blank" class="social-icon">GitHub</a>
                    <a href="#" target="_blank" class="social-icon">LinkedIn</a>
                    <!-- Add more social media links as needed -->
                </div>
            </div>
        </section>
    </main>

    <!--
        ============================================================
        3. FOOTER SECTION: Copyright and general info
        ============================================================
    -->
    <footer class="footer">
        <div class="container">
            <p>&copy; <span id="currentYear"></span> Your Name. All rights reserved.</p>
            <div class="dark-mode-toggle">
                <label class="switch">
                    <input type="checkbox" id="darkModeToggle">
                    <span class="slider round"></span>
                </label>
                <span>Dark Mode</span>
            </div>
        </div>
    </footer>

    <!-- Link to our JavaScript file, defer for performance -->
    <script src="script.js" defer></script>
</body>
</html>

// ────────────────────────────────────────────────────────────
// Section: 3: Code
// ────────────────────────────────────────────────────────────

/* Basic Resets & Global Styles */
body {
    margin: 0;
    font-family: sans-serif;
    line-height: 1.6;
    color: #333;
    background-color: #f4f4f4;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Header */
.header {
    background-color: #333;
    color: #fff;
    padding: 1rem 0;
    position: sticky; /* Will make it stick later */
    top: 0;
    z-index: 1000;
}

.header .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    color: #fff;
    text-decoration: none;
    font-size: 1.8rem;
    font-weight: bold;
}

.main-nav .nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
}

.nav-item {
    margin-left: 25px;
}

.nav-link {
    color: #fff;
    text-decoration: none;
    font-size: 1.1rem;
    padding: 5px 0;
    position: relative;
}

.nav-link.active::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -5px;
    width: 100%;
    height: 2px;
    background-color: #007bff; /* Highlight color */
}

/* Mobile Nav Toggle - Hidden by default */
.mobile-nav-toggle {
    display: none; /* Hide on desktop */
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    z-index: 9999;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
}

/* Basic Section Padding for visibility */
section {
    padding: 80px 0;
    min-height: 50vh; /* Ensures sections are tall enough to scroll */
    background-color: #fff;
    margin-bottom: 20px;
    border-radius: 8px;
}

#hero {
    background-color: #e0f2f7;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh; /* Full viewport height */
}

#hero .container {
    max-width: 800px;
}

.hero-title {
    font-size: 3.5rem;
    margin-bottom: 0.5rem;
    color: #333;
}

.hero-subtitle {
    font-size: 1.8rem;
    color: #555;
    min-height: 2.5rem; /* Reserve space for typing effect */
}

.intro-greeting {
    font-size: 1.2rem;
    color: #666;
    margin-bottom: 0.5rem;
}

.section-title {
    text-align: center;
    font-size: 2.5rem;
    margin-bottom: 3rem;
    color: #333;
}

/* Buttons */
.btn {
    display: inline-block;
    padding: 12px 25px;
    text-decoration: none;
    border-radius: 5px;
    font-weight: bold;
    transition: background-color 0.3s ease, transform 0.2s ease;
    margin-top: 1.5rem;
}

.btn-primary {
    background-color: #007bff;
    color: #fff;
    border: 2px solid #007bff;
}

.btn-primary:hover {
    background-color: #0056b3;
    transform: translateY(-2px);
}

.btn-secondary {
    background-color: transparent;
    color: #007bff;
    border: 2px solid #007bff;
}

.btn-secondary:hover {
    background-color: #007bff;
    color: #fff;
    transform: translateY(-2px);
}

/* About Section */
.about-content {
    display: flex;
    align-items: center;
    gap: 40px;
    flex-wrap: wrap; /* Allows wrapping on smaller screens */
    justify-content: center;
}

.about-image {
    flex: 0 0 300px; /* Fixed width for image */
    text-align: center;
}

.profile-pic {
    width: 100%;
    height: auto;
    border-radius: 50%; /* Make it round */
    object-fit: cover;
    border: 5px solid #007bff;
    box-shadow: 0 0 15px rgba(0,0,0,0.1);
}

.about-text {
    flex: 1; /* Takes remaining space */
    min-width: 300px; /* Minimum width before wrapping */
}

.skills-list {
    margin-top: 2rem;
}

.skill-item {
    margin-bottom: 1rem;
}

.skill-item span {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
    color: #555;
}

.skill-bar {
    background-color: #eee;
    height: 10px;
    border-radius: 5px;
    overflow: hidden;
}

.skill-level {
    height: 100%;
    background-color: #007bff;
    width: 0%; /* Initial state for JS animation */
    border-radius: 5px;
    transition: width 1.5s ease-out; /* For skill animation */
}


/* Portfolio Section */
.filter-buttons {
    text-align: center;
    margin-bottom: 3rem;
}

.filter-btn {
    background-color: #eee;
    border: none;
    padding: 10px 20px;
    margin: 5px;
    border-radius: 20px;
    cursor: pointer;
    font-size: 1rem;
    transition: background-color 0.3s ease;
}

.filter-btn:hover,
.filter-btn.active {
    background-color: #007bff;
    color: #fff;
}

.portfolio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); /* Responsive grid */
    gap: 30px;
}

.portfolio-item {
    background-color: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    transition: transform 0.3s ease;
    text-align: center;
}

.portfolio-item:hover {
    transform: translateY(-5px);
}

.portfolio-item img {
    width: 100%;
    height: 200px; /* Fixed height for consistency */
    object-fit: cover;
}

.portfolio-item h3 {
    margin: 15px 0 10px;
    color: #333;
    font-size: 1.5rem;
}

.portfolio-item p {
    padding: 0 15px;
    color: #666;
    font-size: 0.95rem;
    margin-bottom: 15px;
}

.project-links {
    padding: 0 15px 15px;
    display: flex;
    justify-content: center;
    gap: 10px;
}

.link-btn {
    background-color: #f0f0f0;
    color: #333;
    text-decoration: none;
    padding: 8px 15px;
    border-radius: 5px;
    transition: background-color 0.3s ease, color 0.3s ease;
}

.link-btn:hover {
    background-color: #007bff;
    color: #fff;
}


/* Contact Section */
.contact-intro {
    text-align: center;
    font-size: 1.1rem;
    margin-bottom: 2rem;
    color: #666;
}

.contact-form {
    max-width: 600px;
    margin: 0 auto 3rem;
    background-color: #f9f9f9;
    padding: 30px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.form-group {
    margin-bottom: 1.5rem;
    position: relative;
}

.form-group input,
.form-group textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 1rem;
    transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
    border-color: #007bff;
    outline: none;
}

.contact-form .btn-primary {
    width: 100%;
    padding: 15px;
    font-size: 1.1rem;
    border: none;
}

.error-message {
    color: #dc3545;
    font-size: 0.9rem;
    margin-top: 5px;
    display: none; /* Hidden by default, JS will show */
}

.form-status {
    margin-top: 1rem;
    text-align: center;
    font-weight: bold;
    color: #28a745; /* Green for success */
    display: none;
}

.social-links {
    text-align: center;
    margin-top: 2rem;
}

.social-icon {
    display: inline-block;
    margin: 0 15px;
    font-size: 1.2rem;
    color: #007bff;
    text-decoration: none;
    transition: color 0.3s ease;
}

.social-icon:hover {
    color: #0056b3;
}


/* Footer */
.footer {
    background-color: #333;
    color: #fff;
    text-align: center;
    padding: 2rem 0;
    font-size: 0.9rem;
}

.footer .container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
}

/* Dark Mode Toggle (Initial Styling) */
.dark-mode-toggle {
    display: flex;
    align-items: center;
    gap: 10px;
}

.switch {
    position: relative;
    display: inline-block;
    width: 40px;
    height: 20px;
}

.switch input {
    opacity: 0;
    width: 0;
    height: 0;
}

.slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    -webkit-transition: .4s;
    transition: .4s;
    border-radius: 20px;
}

.slider:before {
    position: absolute;
    content: "";
    height: 16px;
    width: 16px;
    left: 2px;
    bottom: 2px;
    background-color: white;
    -webkit-transition: .4s;
    transition: .4s;
    border-radius: 50%;
}

input:checked + .slider {
    background-color: #007bff;
}

input:focus + .slider {
    box-shadow: 0 0 1px #007bff;
}

input:checked + .slider:before {
    -webkit-transform: translateX(20px);
    -ms-transform: translateX(20px);
    transform: translateX(20px);
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .main-nav {
        display: none; /* Hide default nav on small screens */
        /* JS will toggle a class to show this */
    }

    .mobile-nav-toggle {
        display: block; /* Show hamburger on small screens */
        color: #fff;
        font-size: 2rem;
    }

    .hamburger {
        width: 30px;
        height: 3px;
        background-color: #fff;
        position: relative;
        transition: background-color 0.3s ease;
    }

    .hamburger::before,
    .hamburger::after {
        content: '';
        position: absolute;
        width: 100%;
        height: 3px;
        background-color: #fff;
        transition: transform 0.3s ease;
    }

    .hamburger::before {
        top: -10px;
    }

    .hamburger::after {
        top: 10px;
    }

    /* Styles for when menu is open (JS will toggle a class) */
    .header.nav-open .hamburger {
        background-color: transparent;
    }

    .header.nav-open .hamburger::before {
        transform: rotate(45deg) translate(7px, 7px);
    }

    .header.nav-open .hamburger::after {
        transform: rotate(-45deg) translate(7px, -7px);
    }

    .header .container {
        flex-wrap: wrap; /* Allows logo and toggle to be on same line, nav below */
    }

    .main-nav {
        flex-basis: 100%; /* Take full width */
        order: 3; /* Push below logo and toggle */
        background-color: #222;
        padding: 1rem 0;
        text-align: center;
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.3s ease-out;
    }

    .header.nav-open .main-nav {
        max-height: 300px; /* Adjust based on menu height */
    }

    .main-nav .nav-list {
        flex-direction: column;
    }

    .nav-item {
        margin: 10px 0;
    }

    .nav-link {
        font-size: 1.3rem;
    }

    .hero-title {
        font-size: 2.5rem;
    }

    .hero-subtitle {
        font-size: 1.4rem;
    }

    .section-title {
        font-size: 2rem;
    }

    .about-content {
        flex-direction: column;
        text-align: center;
    }

    .about-image {
        margin-bottom: 30px;
    }

    .about-text {
        min-width: unset;
    }
}

// ────────────────────────────────────────────────────────────
// Section: 4: Code
// ────────────────────────────────────────────────────────────

// JavaScript for your portfolio website will go here.
// We'll add interactivity in the next phases!
