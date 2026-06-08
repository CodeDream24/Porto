// ────────────────────────────────────────────────────────────
// Section: 2: Data Structure (JSON)
// ────────────────────────────────────────────────────────────

{
  "profile": {
    "name": "Jane Doe",
    "title": "Full Stack Developer",
    "bio": "Passionate full-stack developer with a focus on building intuitive and scalable web applications. Experienced in Vue.js, Node.js, and PostgreSQL. Always eager to learn new technologies and contribute to open-source projects.",
    "email": "jane.doe@example.com",
    "github": "https://github.com/janedoe",
    "linkedin": "https://linkedin.com/in/janedoe",
    "image": "/images/avatar.jpg"
  },
  "skills": [
    { "category": "Frontend", "items": ["Vue.js", "React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Sass"] },
    { "category": "Backend", "items": ["Node.js", "Express.js", "Python", "Django", "FastAPI", "REST APIs", "GraphQL"] },
    { "category": "Databases", "items": ["PostgreSQL", "MongoDB", "MySQL", "Redis"] },
    { "category": "Tools & DevOps", "items": ["Git", "Docker", "AWS (EC2, S3)", "Vercel", "Netlify", "Jira", "VS Code"] }
  ],
  "projects": [
    {
      "id": 1,
      "title": "E-commerce Platform",
      "description": "A full-stack e-commerce application featuring product listings, user authentication, shopping cart functionality, and secure payment processing.",
      "technologies": ["Vue.js", "Vuex", "Node.js", "Express", "PostgreSQL", "Stripe API"],
      "githubLink": "https://github.com/janedoe/ecommerce-platform",
      "liveLink": "https://ecommerce.janedoe.com",
      "image": "/images/project-ecommerce.jpg"
    },
    {
      "id": 2,
      "title": "Real-time Chat App",
      "description": "A real-time chat application built with WebSockets, allowing instant messaging and group chats with user presence indicators.",
      "technologies": ["Vue.js", "Socket.IO", "Node.js", "MongoDB"],
      "githubLink": "https://github.com/janedoe/realtime-chat-app",
      "liveLink": "https://chat.janedoe.com",
      "image": "/images/project-chat.jpg"
    },
    {
      "id": 3,
      "title": "Personal Blog Engine",
      "description": "A Markdown-based blog engine with administrative panel for post creation, editing, and publishing. Features category tagging and search.",
      "technologies": ["Nuxt.js", "Vue.js", "Strapi", "Markdown", "PostgreSQL"],
      "githubLink": "https://github.com/janedoe/blog-engine",
      "liveLink": "https://blog.janedoe.com",
      "image": "/images/project-blog.jpg"
    }
  ]
}

// ────────────────────────────────────────────────────────────
// Section: 4: Main Application Entry Point
// ────────────────────────────────────────────────────────────

<template>
  <AppLayout :profile="portfolioData.profile" v-if="portfolioData">
    <!-- Router views will be rendered here by AppLayout -->
  </AppLayout>
  <div v-else class="flex justify-center items-center h-screen text-lg text-gray-600">
    Loading portfolio data...
  </div>
</template>

<script setup lang="ts">
import { ref, provide, onMounted } from 'vue';
import AppLayout from './components/AppLayout.vue';
import portfolioDataJson from './data/portfolio-data.json'; // Direct import of the JSON

interface PortfolioData {
  profile: {
    name: string;
    title: string;
    bio: string;
    email: string;
    github: string;
    linkedin: string;
    image: string;
  };
  skills: { category: string; items: string[] }[];
  projects: {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    githubLink: string;
    liveLink?: string;
    image: string;
  }[];
}

const portfolioData = ref<PortfolioData | null>(null);

// Using onMounted to simulate data loading, though with direct import it's synchronous
onMounted(() => {
  // In a real application, you might fetch this from an API:
  // fetch('/api/portfolio').then(res => res.json()).then(data => portfolioData.value = data);
  portfolioData.value = portfolioDataJson as PortfolioData;

  // Provide the data to all child components
  provide('portfolioData', portfolioData);
});
</script>

<style>
/* Global styles for the base Vue app, not specific to a component */
</style>

// ────────────────────────────────────────────────────────────
// Section: 5: Vue Router Configuration
// ────────────────────────────────────────────────────────────

import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import ProjectsView from '../views/ProjectsView.vue';
import ContactView from '../views/ContactView.vue';
import NotFoundView from '../views/NotFoundView.vue'; // We'll create this later

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/projects',
      name: 'projects',
      component: ProjectsView,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
    },
    // Catch-all route for 404 errors
    {
      path: '/:catchAll(.*)',
      name: 'NotFound',
      component: NotFoundView,
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0, behavior: 'smooth' };
    }
  },
});

export default router;

// ────────────────────────────────────────────────────────────
// Section: 5: Vue Router Configuration - main.ts
// ────────────────────────────────────────────────────────────

import './assets/main.css' // Keep main CSS
import './assets/tailwind.css' // We will create this soon for styling

import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Import our router

const app = createApp(App)

app.use(router) // Use the router

app.mount('#app')
