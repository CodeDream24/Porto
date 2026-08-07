// ────────────────────────────────────────────────────────────
// Section: 1: Code
// ────────────────────────────────────────────────────────────

my-interactive-viewer/
├── index.html
├── style.css
└── js/
    ├── app.js            # Main application logic
    ├── data.js           # Our dummy content data
    ├── ui.js             # Functions for DOM manipulation and rendering
    └── utils.js          # Helper functions (debounce, local storage)

// ────────────────────────────────────────────────────────────
// Section: 2: Code
// ────────────────────────────────────────────────────────────

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interactive Content Viewer</title>
    <link rel="stylesheet" href="style.css">
    <!-- Favicon (optional, but good practice) -->
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>✨</text></svg>">
</head>
<body>
    <header class="site-header">
        <div class="container">
            <h1>My Creative Works</h1>
            <nav class="main-nav">
                <button id="darkModeToggle" aria-label="Toggle dark mode">
                    <span class="icon">💡</span> Dark Mode
                </button>
            </nav>
        </div>
    </header>

    <main class="container content-area">
        <aside class="sidebar">
            <div class="search-bar">
                <input type="search" id="searchInput" placeholder="Search by title or content..." aria-label="Search content">
            </div>
            <div class="filters">
                <h2>Categories</h2>
                <div id="categoryFilters" class="filter-group" role="group" aria-label="Filter content by category">
                    <button class="filter-btn active" data-category="all">All</button>
                    <!-- Categories will be dynamically loaded here by JS -->
                </div>
            </div>
        </aside>

        <section class="main-content">
            <div id="itemList" class="item-list" aria-live="polite">
                <!-- Content cards will be dynamically loaded here by JS -->
                <p class="loading-message">Loading content...</p>
            </div>
            <div id="itemDetail" class="item-detail hidden" aria-hidden="true">
                <!-- Detailed view will be dynamically loaded here by JS -->
                <button id="closeDetailBtn" class="close-btn" aria-label="Close detail view">&times;</button>
                <h2></h2>
                <img src="" alt="">
                <p class="category"></p>
                <div class="tags"></div>
                <div class="full-content"></div>
            </div>
        </section>
    </main>

    <footer class="site-footer">
        <div class="container">
            <p>&copy; <span id="currentYear"></span> My Interactive Viewer. All rights reserved.</p>
        </div>
    </footer>

    <!-- Defer script loading for better performance, use type="module" for ES Modules -->
    <script type="module" src="js/app.js" defer></script>
</body>
</html>

// ────────────────────────────────────────────────────────────
// Section: 3: Code
// ────────────────────────────────────────────────────────────

/* Basic Reset & Variables */
:root {
    --primary-bg: #ffffff;
    --secondary-bg: #f8f8f8;
    --text-color: #333333;
    --link-color: #007bff;
    --border-color: #e0e0e0;
    --card-bg: #ffffff;
    --card-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
    --button-bg: #007bff;
    --button-text: #ffffff;
    --button-hover-bg: #0056b3;
}

body.dark-mode {
    --primary-bg: #222222;
    --secondary-bg: #333333;
    --text-color: #e0e0e0;
    --link-color: #8ab4f8; /* Lighter blue for dark mode */
    --border-color: #444444;
    --card-bg: #3a3a3a;
    --card-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
    --button-bg: #8ab4f8;
    --button-text: #222222;
    --button-hover-bg: #6f9bd8;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: var(--text-color);
    background-color: var(--primary-bg);
    transition: background-color 0.3s ease, color 0.3s ease;
}

a {
    color: var(--link-color);
    text-decoration: none;
}

a:hover {
    text-decoration: underline;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem;
}

/* Header */
.site-header {
    background-color: var(--secondary-bg);
    padding: 1rem 0;
    border-bottom: 1px solid var(--border-color);
    transition: background-color 0.3s ease, border-color 0.3s ease;
}

.site-header .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap; /* Allow wrapping on small screens */
}

.site-header h1 {
    font-size: 1.8rem;
    margin: 0;
    color: var(--text-color);
}

.main-nav button {
    background-color: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-color);
    padding: 0.5rem 1rem;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.main-nav button:hover {
    background-color: var(--secondary-bg);
    border-color: var(--link-color);
}

.main-nav button .icon {
    font-size: 1.2rem;
}

/* Main Content Layout */
.content-area {
    display: flex;
    gap: 2rem;
    padding-top: 2rem;
    padding-bottom: 2rem;
}

@media (max-width: 768px) {
    .content-area {
        flex-direction: column;
        gap: 1rem;
    }
    .sidebar {
        width: 100% !important; /* Override explicit width for mobile */
    }
}

.sidebar {
    flex: 0 0 250px; /* Fixed width sidebar */
    background-color: var(--secondary-bg);
    padding: 1.5rem;
    border-radius: 8px;
    border: 1px solid var(--border-color);
    align-self: flex-start; /* Stick to the top */
    position: sticky; /* Sticky sidebar */
    top: 1rem; /* Adjust as needed */
    transition: background-color 0.3s ease, border-color 0.3s ease;
}

.sidebar h2 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
    color: var(--text-color);
}

.search-bar {
    margin-bottom: 1.5rem;
}

.search-bar input[type="search"] {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid var(--border-color);
    border-radius: 5px;
    font-size: 1rem;
    background-color: var(--card-bg); /* Use card background for input */
    color: var(--text-color);
    transition: border-color 0.2s ease, background-color 0.2s ease;
}

.search-bar input[type="search"]:focus {
    outline: none;
    border-color: var(--link-color);
}

.filter-group {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.filter-btn {
    background-color: var(--secondary-bg);
    border: 1px solid var(--border-color);
    color: var(--text-color);
    padding: 0.6rem 1rem;
    border-radius: 20px;
    cursor: pointer;
    font-size: 0.9rem;
    transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.filter-btn:hover {
    background-color: var(--button-hover-bg);
    color: var(--button-text);
    border-color: var(--button-hover-bg);
}

.filter-btn.active {
    background-color: var(--button-bg);
    color: var(--button-text);
    border-color: var(--button-bg);
}

.main-content {
    flex: 1; /* Takes up remaining space */
}

/* Item List */
.item-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.item-card {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    overflow: hidden;
    box-shadow: var(--card-shadow);
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
    display: flex;
    flex-direction: column;
}

.item-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
}

.item-card-image {
    width: 100%;
    height: 180px;
    object-fit: cover;
    display: block;
}

.item-card-content {
    padding: 1rem;
    flex-grow: 1; /* Make content area fill available space */
    display: flex;
    flex-direction: column;
}

.item-card h3 {
    font-size: 1.4rem;
    margin-bottom: 0.5rem;
    color: var(--text-color);
}

.item-card .category-tag {
    display: inline-block;
    background-color: var(--link-color);
    color: var(--button-text);
    padding: 0.3em 0.7em;
    border-radius: 3px;
    font-size: 0.8em;
    margin-bottom: 0.5rem;
    align-self: flex-start; /* Align to the start within the flex column */
}

.item-card p {
    font-size: 0.95rem;
    color: var(--text-color);
    flex-grow: 1; /* Let description take available space */
}

/* Item Detail View */
.item-detail {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 2rem;
    position: relative;
    box-shadow: var(--card-shadow);
}

.item-detail.hidden {
    display: none;
}

.item-detail .close-btn {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: var(--text-color);
    padding: 0.5rem;
    line-height: 1;
}

.item-detail .close-btn:hover {
    color: var(--link-color);
}

.item-detail h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: var(--text-color);
}

.item-detail img {
    max-width: 100%;
    height: auto;
    border-radius: 5px;
    margin-bottom: 1.5rem;
}

.item-detail .category {
    display: inline-block;
    background-color: var(--link-color);
    color: var(--button-text);
    padding: 0.4em 0.8em;
    border-radius: 5px;
    font-size: 0.9em;
    margin-bottom: 1rem;
}

.item-detail .tags {
    margin-bottom: 1.5rem;
}

.item-detail .tags span {
    display: inline-block;
    background-color: var(--secondary-bg);
    border: 1px solid var(--border-color);
    color: var(--text-color);
    padding: 0.3em 0.7em;
    border-radius: 15px;
    font-size: 0.85em;
    margin-right: 0.5rem;
    margin-bottom: 0.5rem;
}

.item-detail .full-content p {
    margin-bottom: 1rem;
    color: var(--text-color);
}

/* Loading Message */
.loading-message, .no-results-message {
    text-align: center;
    font-size: 1.2rem;
    color: var(--text-color);
    grid-column: 1 / -1; /* Span across all columns */
}

/* Footer */
.site-footer {
    background-color: var(--secondary-bg);
    padding: 1.5rem 0;
    margin-top: 2rem;
    border-top: 1px solid var(--border-color);
    text-align: center;
    font-size: 0.9rem;
    color: var(--text-color);
    transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
}

/* Focus styles for accessibility */
button:focus-visible, input:focus-visible, a:focus-visible {
    outline: 2px solid var(--link-color);
    outline-offset: 3px;
}

// ────────────────────────────────────────────────────────────
// Section: 4: Code
// ────────────────────────────────────────────────────────────

// js/data.js

// Using 'export const' makes this data available to other modules that import it.
export const contentData = [
    {
        id: 'project-1',
        title: 'Celestial Tracker App',
        category: 'Development',
        tags: ['React', 'API', 'Frontend', 'Astronomy'],
        imageUrl: 'https://images.unsplash.com/photo-1444703686983-d922a893240e?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'A web application for tracking celestial events and viewing real-time satellite data.',
        fullContent: `
            <p>The Celestial Tracker App is a passion project built using React, leveraging several external APIs to provide comprehensive astronomy data. Users can explore upcoming meteor showers, planetary alignments, and even track the International Space Station in real-time.</p>
            <p>Key features include a dynamic sky map, customizable notifications for celestial events, and a rich database of astronomical facts. The frontend is built with React, styled with Tailwind CSS, and uses Axios for API requests.</p>
            <p>Challenges included managing asynchronous data from multiple sources and optimizing performance for large datasets.</p>
        `
    },
    {
        id: 'design-1',
        title: 'Brand Identity for "EcoHarvest"',
        category: 'Design',
        tags: ['Logo Design', 'Branding', 'UI/UX', 'Figma'],
        imageUrl: 'https://images.unsplash.com/photo-1594967394334-927181316b23?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'Developed a complete brand identity package for a sustainable agriculture startup.',
        fullContent: `
            <p>EcoHarvest sought a brand identity that conveyed their commitment to sustainability, natural growth, and community. My work involved creating a distinctive logo, a comprehensive color palette, typography guidelines, and a suite of marketing materials.</p>
            <p>The design process began with extensive moodboarding and competitor analysis, followed by iterative sketching and digital mock-ups in Figma and Adobe Illustrator. The final brand guide ensures consistency across all touchpoints, from packaging to digital presence.</p>
            <p>The client was thrilled with the organic yet modern feel of the brand, which resonates well with their target audience.</p>
        `
    },
    {
        id: 'blog-1',
        title: 'Understanding JavaScript Closures',
        category: 'Blog',
        tags: ['JavaScript', 'Concepts', 'Frontend', 'Interview Prep'],
        imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f4d1c?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'A deep dive into one of JavaScript\'s fundamental and often misunderstood concepts.',
        fullContent: `
            <p>JavaScript closures are a powerful feature that allow functions to "remember" the environment in which they were created, even after that environment has ceased to exist. This article explores closures through practical examples and analogies.</p>
            <p>We start with the basics of lexical scoping, then demonstrate how closures enable private variables, module patterns, and memoization. Understanding closures is crucial for writing robust and efficient JavaScript code, and for excelling in technical interviews.</p>
            <p>The post includes code snippets and interactive examples to solidify the concepts, making it accessible for developers of all levels.</p>
        `
    },
    {
        id: 'project-2',
        title: 'E-commerce API with Node.js',
        category: 'Development',
        tags: ['Node.js', 'Express', 'MongoDB', 'Backend', 'REST API'],
        imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'Built a robust RESTful API for an e-commerce platform using Node.js and Express.',
        fullContent: `
            <p>This project involved developing a scalable backend for an e-commerce application, handling product management, user authentication, orders, and payments. The API is built with Node.js and the Express framework, using MongoDB as the database.</p>
            <p>Key functionalities include user registration and login with JWT authentication, CRUD operations for products and categories, shopping cart management, and secure payment processing integration (mocked). Unit and integration tests were implemented using Jest.</p>
            <p>Focus was placed on building a clean, maintainable codebase following REST principles and ensuring data integrity and security.</p>
        `
    },
    {
        id: 'design-2',
        title: 'Mobile App UI for "RecipeBox"',
        category: 'Design',
        tags: ['Mobile UI', 'UI/UX', 'Sketch', 'Prototyping'],
        imageUrl: 'https://images.unsplash.com/photo-1621609756041-37d40232f05a?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'Designed an intuitive user interface for a recipe management mobile application.',
        fullContent: `
            <p>RecipeBox is a mobile app designed to help users organize, discover, and share recipes. My role was to create an intuitive and visually appealing UI that simplifies the cooking experience.</p>
            <p>The design process included user research, wireframing, creating detailed mockups in Sketch, and building interactive prototypes. Features designed include personalized recipe recommendations, meal planning, grocery list generation, and step-by-step cooking instructions.</p>
            <p>Emphasis was placed on clean aesthetics, easy navigation, and accessibility for users of all skill levels in the kitchen.</p>
        `
    },
    {
        id: 'blog-2',
        title: 'Mastering Git: A Guide for Developers',
        category: 'Blog',
        tags: ['Git', 'Version Control', 'Developer Tools', 'Workflow'],
        imageUrl: 'https://images.unsplash.com/photo-1563240212-d853b0196883?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'From basic commits to advanced branching strategies, a comprehensive guide to Git.',
        fullContent: `
            <p>Git is an indispensable tool for any developer, but its full potential is often underutilized. This guide aims to take you beyond the basics, covering topics from fundamental commands to complex branching workflows and conflict resolution.</p>
            <p>We explore common scenarios like rebasing, cherry-picking, and collaborating on large teams. The article provides practical tips for maintaining a clean commit history and effectively using Git for project management and version control.</p>
            <p>Whether you're new to Git or looking to deepen your understanding, this guide offers valuable insights and best practices.</p>
        `
    }
];

// ────────────────────────────────────────────────────────────
// Section: 5: Code
// ────────────────────────────────────────────────────────────

// js/utils.js

/**
 * Returns a function, that, when invoked, will only be triggered at most once
 * during a given window of time.
 * @param {Function} func The function to debounce.
 * @param {number} delay The debounce delay in milliseconds.
 * @returns {Function} The debounced function.
 */
export const debounce = (func, delay) => {
    let timeout;
    return function(...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), delay);
    };
};

/**
 * A utility object for interacting with localStorage.
 */
export const localStorageUtil = {
    /**
     * Get an item from localStorage.
     * @param {string} key The key of the item.
     * @returns {any | null} The parsed item or null if not found/error.
     */
    get(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Error getting item from localStorage for key "${key}":`, error);
            return null;
        }
    },

    /**
     * Set an item in localStorage.
     * @param {string} key The key of the item.
     * @param {any} value The value to store (will be JSON.stringified).
     */
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Error setting item in localStorage for key "${key}":`, error);
        }
    },

    /**
     * Remove an item from localStorage.
     * @param {string} key The key of the item.
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error(`Error removing item from localStorage for key "${key}":`, error);
        }
    }
};

// ────────────────────────────────────────────────────────────
// Section: 6: Code
// ────────────────────────────────────────────────────────────

// js/ui.js

// Cache DOM elements for efficiency
const Elements = {
    itemList: document.getElementById('itemList'),
    itemDetail: document.getElementById('itemDetail'),
    searchInput: document.getElementById('searchInput'),
    categoryFilters: document.getElementById('categoryFilters'),
    darkModeToggle: document.getElementById('darkModeToggle'),
    closeDetailBtn: document.getElementById('closeDetailBtn'),
    siteHeader: document.querySelector('.site-header'),
    mainContent: document.querySelector('.main-content')
};

/**
 * Creates and returns an HTML element.
 * @param {string} tag - The HTML tag name (e.g., 'div', 'p').
 * @param {Object} [options={}] - Options for the element.
 * @param {string[]} [options.classNames=[]] - Array of class names to add.
 * @param {string} [options.textContent=''] - Text content for the element.
 * @param {Object} [options.attributes={}] - Object of attributes to set (e.g., { 'src': '...', 'alt': '...' }).
 * @param {HTMLElement[]} [options.children=[]] - Array of child HTMLElements to append.
 * @returns {HTMLElement} The created HTML element.
 */
const createElement = (tag, { classNames = [], textContent = '', attributes = {}, children = [] } = {}) => {
    const element = document.createElement(tag);
    if (classNames.length) {
        element.classList.add(...classNames);
    }
    if (textContent) {
        element.textContent = textContent;
    }
    for (const key in attributes) {
        if (attributes.hasOwnProperty(key)) {
            element.setAttribute(key, attributes[key]);
        }
    }
    children.forEach(child => element.appendChild(child));
    return element;
};

/**
 * Renders a list of content items into the item list container.
 * @param {Array<Object>} items - An array of item objects.
 * @param {Function} onItemClick - Callback function for when an item card is clicked.
 */
export const renderItemList = (items, onItemClick) => {
    Elements.itemList.innerHTML = ''; // Clear previous items

    if (!items || items.length === 0) {
        Elements.itemList.appendChild(createElement('p', { classNames: ['no-results-message'], textContent: 'No items found matching your criteria.' }));
        return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach(item => {
        const itemCard = createElement('div', { classNames: ['item-card'], attributes: { 'data-id': item.id } });
        itemCard.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.title}" class="item-card-image">
            <div class="item-card-content">
                <span class="category-tag">${item.category}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        `;
        itemCard.addEventListener('click', () => onItemClick(item.id));
        fragment.appendChild(itemCard);
    });
    Elements.itemList.appendChild(fragment);
};

/**
 * Renders the detailed view of a single content item.
 * @param {Object} item - The item object to display.
 */
export const renderItemDetail = (item) => {
    Elements.itemList.classList.add('hidden');
    Elements.itemDetail.classList.remove('hidden');
    Elements.itemDetail.setAttribute('aria-hidden', 'false');

    // Update detail content
    Elements.itemDetail.querySelector('h2').textContent = item.title;
    const imgElement = Elements.itemDetail.querySelector('img');
    imgElement.src = item.imageUrl;
    imgElement.alt = item.title;
    Elements.itemDetail.querySelector('.category').textContent = item.category;

    const tagsContainer = Elements.itemDetail.querySelector('.tags');
    tagsContainer.innerHTML = '';
    item.tags.forEach(tag => {
        tagsContainer.appendChild(createElement('span', { textContent: tag }));
    });

    Elements.itemDetail.querySelector('.full-content').innerHTML = item.fullContent;
    Elements.itemDetail.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top of detail view
};

/**
 * Hides the detailed view and shows the item list.
 */
export const hideItemDetail = () => {
    Elements.itemDetail.classList.add('hidden');
    Elements.itemDetail.setAttribute('aria-hidden', 'true');
    Elements.itemList.classList.remove('hidden');
};

/**
 * Renders the category filter buttons.
 * @param {Array<string>} categories - An array of unique category strings.
 * @param {Function} onFilterClick - Callback function for when a filter button is clicked.
 * @param {string} activeCategory - The category that is currently active.
 */
export const renderCategoryFilters = (categories, onFilterClick, activeCategory) => {
    Elements.categoryFilters.innerHTML = ''; // Clear existing filters

    // Add 'All' button
    const allButton = createElement('button', {
        classNames: ['filter-btn', activeCategory === 'all' ? 'active' : ''],
        attributes: { 'data-category': 'all' },
        textContent: 'All'
    });
    allButton.addEventListener('click', () => onFilterClick('all'));
    Elements.categoryFilters.appendChild(allButton);

    // Add dynamic category buttons
    categories.forEach(category => {
        const button = createElement('button', {
            classNames: ['filter-btn', activeCategory === category ? 'active' : ''],
            attributes: { 'data-category': category },
            textContent: category
        });
        button.addEventListener('click', () => onFilterClick(category));
        Elements.categoryFilters.appendChild(button);
    });
};

/**
 * Toggles the dark mode class on the body.
 * @param {boolean} isDark - True to enable dark mode, false to disable.
 */
export const toggleDarkMode = (isDark) => {
    document.body.classList.toggle('dark-mode', isDark);
    Elements.darkModeToggle.querySelector('.icon').textContent = isDark ? '💡' : '💡'; // Could change icon here too
    Elements.darkModeToggle.ariaLabel = isDark ? 'Toggle light mode' : 'Toggle dark mode';
};

/**
 * Updates the active state of filter buttons.
 * @param {string} category - The category to set as active.
 */
export const setActiveFilterButton = (category) => {
    document.querySelectorAll('#categoryFilters .filter-btn').forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
};

/**
 * Sets the search input value.
 * @param {string} value - The value to set.
 */
export const setSearchInputValue = (value) => {
    Elements.searchInput.value = value;
};

/**
 * Sets the copyright year in the footer.
 */
export const setCopyrightYear = () => {
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
};

export { Elements }; // Export Elements for app.js to attach listeners

// ────────────────────────────────────────────────────────────
// Section: 7: Code
// ────────────────────────────────────────────────────────────

// js/app.js

// Import necessary modules
import { contentData } from './data.js';
import { debounce, localStorageUtil } from './utils.js';
import {
    Elements, // Exported for event listeners
    renderItemList,
    renderItemDetail,
    hideItemDetail,
    renderCategoryFilters,
    toggleDarkMode,
    setActiveFilterButton,
    setSearchInputValue,
    setCopyrightYear
} from './ui.js';

// --- Global State ---
let currentFilter = 'all'; // Currently active category filter
let currentSearchTerm = ''; // Current search input value
let allContent = []; // Holds the original data
let uniqueCategories = []; // Holds unique categories for filters

// --- Constants ---
const LOCAL_STORAGE_DARK_MODE_KEY = 'darkModeEnabled';
const LOCAL_STORAGE_LAST_SEARCH_KEY = 'lastSearchTerm';
const LOCAL_STORAGE_LAST_CATEGORY_KEY = 'lastCategory';

// --- Data & Filtering Functions ---

/**
 * Initializes content data and extracts unique categories.
 */
const initializeContent = () => {
    allContent = contentData; // In a real app, this would be a fetch call
    uniqueCategories = [...new Set(allContent.map(item => item.category))].sort();
};

/**
 * Filters and searches the content based on current criteria.
 * @returns {Array<Object>} The filtered and searched array of items.
 */
const getFilteredContent = () => {
    let filtered = allContent;

    // Filter by category
    if (currentFilter !== 'all') {
        filtered = filtered.filter(item => item.category === currentFilter);
    }

    // Filter by search term
    if (currentSearchTerm) {
        const searchTermLower = currentSearchTerm.toLowerCase();
        filtered = filtered.filter(item =>
            item.title.toLowerCase().includes(searchTermLower) ||
            item.description.toLowerCase().includes(searchTermLower) ||
            item.fullContent.toLowerCase().includes(searchTermLower) ||
            item.tags.some(tag => tag.toLowerCase().includes(searchTermLower))
        );
    }
    return filtered;
};

/**
 * Renders the content list based on current filters and search.
 */
const updateContentList = () => {
    const itemsToShow = getFilteredContent();
    renderItemList(itemsToShow, handleItemClick);
};

// --- Event Handlers ---

/**
 * Handles clicks on individual item cards.
 * @param {string} itemId - The ID of the clicked item.
 */
const handleItemClick = (itemId) => {
    const item = allContent.find(i => i.id === itemId);
    if (item) {
        renderItemDetail(item);
        updateURLHash(itemId); // Update URL hash for deep linking
    }
};

/**
 * Handles filter button clicks.
 * @param {string} category - The category to filter by ('all' or specific category).
 */
const handleFilterClick = (category) => {
    currentFilter = category;
    setActiveFilterButton(category); // Update UI for active button
    updateContentList();
    updateURLHash(); // Clear item detail hash if present, or just update category filter state
    localStorageUtil.set(LOCAL_STORAGE_LAST_CATEGORY_KEY, category);
};

/**
 * Handles search input changes (debounced).
 * @param {Event} event - The input event object.
 */
const handleSearchInput = debounce((event) => {
    currentSearchTerm = event.target.value.trim();
    updateContentList();
    localStorageUtil.set(LOCAL_STORAGE_LAST_SEARCH_KEY, currentSearchTerm);
}, 300); // Debounce by 300ms

/**
 * Handles dark mode toggle button clicks.
 */
const handleDarkModeToggle = () => {
    const isDark = !document.body.classList.contains('dark-mode');
    toggleDarkMode(isDark);
    localStorageUtil.set(LOCAL_STORAGE_DARK_MODE_KEY, isDark);
};

/**
 * Handles closing the item detail view.
 */
const handleCloseDetail = () => {
    hideItemDetail();
    updateURLHash(); // Clear hash when closing detail
};

/**
 * Handles browser hash changes (e.g., back/forward buttons).
 */
const handleHashChange = () => {
    const itemId = window.location.hash.slice(1); // Remove '#'
    if (itemId) {
        const item = allContent.find(i => i.id === itemId);
        if (item) {
            renderItemDetail(item);
        } else {
            // If hash is for a non-existent item, or invalid, clear it.
            updateURLHash();
        }
    } else {
        hideItemDetail(); // If hash is empty, hide detail view
    }
};

// --- URL Hash Management ---

/**
 * Updates the browser's URL hash.
 * @param {string | null} [itemId=null] - The ID of the item to set in the hash, or null to clear.
 */
const updateURLHash = (itemId = null) => {
    if (itemId) {
        window.location.hash = itemId;
    } else {
        history.replaceState(null, '', ' '); // Clear the hash without reloading
    }
};

// --- Initialization ---

/**
 * Initializes the application.
 */
const init = async () => {
    // 1. Initialize content data
    initializeContent();

    // 2. Load preferences from localStorage
    const lastDarkMode = localStorageUtil.get(LOCAL_STORAGE_DARK_MODE_KEY);
    if (lastDarkMode !== null) { // If it's explicitly set, use it
        toggleDarkMode(lastDarkMode);
    }
    const lastSearch = localStorageUtil.get(LOCAL_STORAGE_LAST_SEARCH_KEY);
    if (lastSearch) {
        currentSearchTerm = lastSearch;
        setSearchInputValue(lastSearch);
    }
    const lastCategory = localStorageUtil.get(LOCAL_STORAGE_LAST_CATEGORY_KEY);
    if (lastCategory) {
        currentFilter = lastCategory;
    }

    // 3. Render initial UI components
    renderCategoryFilters(uniqueCategories, handleFilterClick, currentFilter);
    setActiveFilterButton(currentFilter); // Ensure button state is correct
    updateContentList(); // Render the main list with loaded preferences

    // 4. Check for initial URL hash (deep linking)
    handleHashChange(); // This will show a detail if a hash is present

    // 5. Attach Event Listeners
    Elements.searchInput.addEventListener('input', handleSearchInput);
    Elements.darkModeToggle.addEventListener('click', handleDarkModeToggle);
    Elements.closeDetailBtn.addEventListener('click', handleCloseDetail);
    window.addEventListener('hashchange', handleHashChange); // Listen for browser back/forward

    // 6. Set copyright year
    setCopyrightYear();
};

// Kick off the application when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);
