/**
 * ResearchMind - Dashboard JavaScript
 * Handles dashboard-specific interactions and SPA-style section switching
 */

document.addEventListener('DOMContentLoaded', function() {
    "use strict";

    const sidebarLinks = document.querySelectorAll('.sidebar-link[data-section]');
    const sections = document.querySelectorAll('.dashboard-section');
    const sectionTitle = document.getElementById('section-title');
    const sectionSubtitle = document.getElementById('section-subtitle');
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');

    // --- Sidebar Toggle for Mobile ---
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('show');
        });
    }

    // --- Close Sidebar on Click Outside (Mobile) ---
    document.addEventListener('click', function(event) {
        if (window.innerWidth < 992 && sidebar.classList.contains('show')) {
            if (!sidebar.contains(event.target) && !sidebarToggle.contains(event.target)) {
                sidebar.classList.remove('show');
            }
        }
    });

    // --- Section Switching Logic ---
    if (sidebarLinks.length > 0) {
        sidebarLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetSectionId = link.getAttribute('data-section');
                if (!targetSectionId) return;

                e.preventDefault();
                
                // Update Active Link
                sidebarLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                // Update Visible Section
                sections.forEach(section => {
                    section.classList.remove('active');
                    if (section.id === targetSectionId) {
                        section.classList.add('active');
                    }
                });

                // Update Topbar Title & Subtitle based on section
                const pageName = link.innerText.trim();
                const titleMap = {
                    'overview-section': 'Research Dashboard',
                    'builder-section': 'Survey Instrument Builder',
                    'projects-section': 'Strategic Project Management',
                    'pilot-section': 'Quality Assurance & Pilot',
                    'analytics-section': 'Advanced Analytics Suite',
                    'exports-section': 'Data Export Center',
                    'messages-section': 'Collaboration Hub',
                    'settings-section': 'Platform Preferences'
                };
                if (sectionTitle) sectionTitle.innerText = titleMap[targetSectionId] || pageName;
                if (sectionSubtitle) {
                    const subtitleMap = {
                        'overview-section': 'Welcome back, Dr. Elena Vance',
                        'builder-section': 'Create and manage your professional research questionnaires.',
                        'projects-section': 'View and organize your ongoing research studies.',
                        'pilot-section': 'Monitor real-time response quality and logic validation.',
                        'analytics-section': 'Advanced statistical insights and automated reporting.',
                        'exports-section': 'Download data in SPSS, Excel, CSV, or JSON formats.',
                        'messages-section': 'Internal collaboration and participant communication.',
                        'settings-section': 'Manage your researcher profile and platform settings.'
                    };
                    sectionSubtitle.innerText = subtitleMap[targetSectionId] || 'Manage your research workflow.';
                }

                // Close sidebar on mobile after selection
                if (window.innerWidth < 992) {
                    sidebar.classList.remove('show');
                }

                // Update URL Hash without jumping
                history.pushState(null, null, '#' + targetSectionId.replace('-section', ''));
            });
        });
    }

    // --- Handle Initial Section from Hash ---
    const hash = window.location.hash.substring(1);
    if (hash) {
        const targetLink = document.querySelector(`.sidebar-link[data-section="${hash}-section"]`);
        if (targetLink) targetLink.click();
    }

    // --- Survey Builder: Add Question Button Placeholder ---
    const addQuestionBtn = document.getElementById('add-question-btn');
    if (addQuestionBtn) {
        addQuestionBtn.addEventListener('click', function() {
            alert('Opening Question Modal...');
        });
    }

    // --- Analytics: Export Button Action ---
    const exportBtns = document.querySelectorAll('.export-btn');
    exportBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const format = this.getAttribute('data-format') || 'PDF';
            alert(`Generating ${format} export for the current project...`);
        });
    });

});
