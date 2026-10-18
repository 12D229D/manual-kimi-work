/**
 * KIMI WORK MANUAL - JAVASCRIPT ENGINE
 * Sidebar navigation, search filter, ScrollSpy, copy code, progress bar and interactive widget simulator.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Sidebar Toggle
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // 2. Search Filter in Table of Contents
    const searchInput = document.getElementById('searchInput');
    const navItems = document.querySelectorAll('#navMenu li a');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase().trim();
            navItems.forEach(link => {
                const text = link.textContent.toLowerCase();
                link.parentElement.style.display = (term === '' || text.includes(term)) ? 'block' : 'none';
            });
        });
    }

    // 3. ScrollSpy & Reading Progress
    const progressBar = document.getElementById('progressBar');
    const sections = document.querySelectorAll('section.section');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;

        if (progressBar) progressBar.style.width = `${progress}%`;
        if (backToTop) backToTop.style.display = scrollTop > 400 ? 'flex' : 'none';

        // Scrollspy
        let currentSectionId = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 120;
            const height = sec.offsetHeight;
            if (scrollTop >= top && scrollTop < top + height) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navItems.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
            });
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 4. Code Copy Buttons
    document.querySelectorAll('.code-block, pre').forEach(block => {
        if (!block.querySelector('.copy-btn')) {
            const btn = document.createElement('button');
            btn.className = 'copy-btn';
            btn.textContent = 'Copiar';
            btn.style.cssText = 'position:absolute;top:6px;right:6px;font-size:0.75rem;padding:3px 8px;border-radius:4px;border:1px solid rgba(255,255,255,0.2);background:rgba(0,0,0,0.5);color:#fff;cursor:pointer;';
            block.style.position = 'relative';
            btn.addEventListener('click', () => {
                const code = block.querySelector('code') ? block.querySelector('code').textContent : block.textContent;
                navigator.clipboard.writeText(code.trim()).then(() => {
                    btn.textContent = '¡Copiado!';
                    setTimeout(() => btn.textContent = 'Copiar', 2000);
                });
            });
            block.appendChild(btn);
        }
    });
});
