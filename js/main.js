document.addEventListener('DOMContentLoaded', () => {
    // Simulate splash screen timeout
    if (document.title.includes('Splash Screen')) {
        setTimeout(() => {
            window.location.href = 'home.html'; // Or portfolio.html, based on desired flow
        }, 2500);
    }

    // Generic navigation handler
    const navigate = (selector, path) => {
        const element = document.querySelector(selector);
        if (element) {
            element.addEventListener('click', (e) => {
                e.preventDefault();
                window.location.href = path;
            });
        }
    };

    // --- Public App Navigation ---
    // Bottom Navigation
    navigate('a:has(span:contains(Home))', 'home.html');
    navigate('a:has(span:contains(Portfolio))', 'portfolio.html');
    navigate('a:has(span:contains(Services))', 'services.html');
    navigate('a:has(span:contains(Contact))', 'contact.html');
    navigate('a:has(span:contains(About))', 'about.html'); // Assuming 'About Me' is about.html

    // CTA Buttons
    navigate('button:has(span:contains(Let\'s Build Something))', 'contact.html');
    navigate('button:has(span:contains(Let\'s Connect))', 'contact.html');
    navigate('button:has(span:contains(Hire Me))', 'contact.html');
    navigate('button:has(span:contains(Contact Krishna))', 'contact.html');


    // --- Admin App Navigation ---
    navigate('button:has(span:contains(Envs))', 'index.html');
    navigate('a:has(span:contains(Quote))', 'quote-tracker.html');
    navigate('a:has(span:contains(Timeline))', 'timeline-manager.html');
    navigate('button:has(span:contains(Analysis))', 'bottleneck-analysis.html');
    navigate('button:has(span:contains(Board))', 'kanban-board.html');


    // Special Interactive Elements (Toggles)
    const stagingDeployTrigger = document.getElementById('deploy-trigger-staging');
    const prodDeployTrigger = document.getElementById('deploy-trigger-prod');
    const kanbanModalTrigger = document.querySelector('button:has(span:contains(Add New Task))');
    const kanbanModalClose = document.querySelector('.bg-black\\/60 button'); // Simple selector for the close button

    if (stagingDeployTrigger) {
        // This is handled by CSS (:checked), but we can add JS for more complex logic if needed
    }

    if (kanbanModalTrigger) {
        const modal = document.querySelector('.bg-black\\/60');
        kanbanModalTrigger.addEventListener('click', () => {
            if (modal) modal.style.display = 'flex';
        });
        if (kanbanModalClose) {
            kanbanModalClose.addEventListener('click', () => {
                if (modal) modal.style.display = 'none';
            });
        }
    }
});
