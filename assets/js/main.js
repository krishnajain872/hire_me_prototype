// main.js - Common interactivity for prototypes

document.addEventListener('DOMContentLoaded', () => {
    // 1. Back Button Functionality
    // Looks for elements with 'arrow_back', 'arrow_back_ios', or specific classes/ids
    const backButtons = document.querySelectorAll('button:has(.material-symbols-outlined), .material-symbols-outlined');

    backButtons.forEach(btn => {
        // Check if the button icon is a back arrow
        if (btn.innerText.includes('arrow_back') || btn.innerText.includes('arrow_back_ios') || btn.innerText.includes('chevron_left')) {
            btn.style.cursor = 'pointer';
            btn.addEventListener('click', (e) => {
                e.preventDefault(); // Prevent default link behavior if wrapped
                window.history.back();
            });
        }
    });

    // 2. Tab Switching Logic (Simple Class Toggling)
    // Assumes tabs have a common parent and use some visual class to indicate active state
    const tabGroups = document.querySelectorAll('.tab-group, nav .flex'); // Adjust selector based on HTML structure

    tabGroups.forEach(group => {
        const tabs = group.querySelectorAll('button, a');
        if (tabs.length > 0) {
            tabs.forEach(tab => {
                tab.addEventListener('click', (e) => {
                    // Logic to find "active" class (often text-primary or border-primary)
                    // This is a generic handler; specific implementations might need more custom logic
                    // For now, we mainly prevent dead links for demo purposes unless they have href
                    if (!tab.getAttribute('href') || tab.getAttribute('href') === '#') {
                        e.preventDefault();

                        // Remove active styling from siblings
                        tabs.forEach(t => {
                            t.classList.remove('text-primary', 'border-primary', 'bg-primary', 'text-white');
                            t.classList.add('text-gray-500', 'text-slate-400', 'border-transparent');
                            // Add back specific inactive classes if needed
                        });

                        // Add active styling to clicked
                        // This assumes a standard primary color active state
                        tab.classList.add('text-primary');
                        tab.classList.remove('text-gray-500', 'text-slate-400');

                        if(tab.classList.contains('border-b-2') || tab.classList.contains('border-b-[3px]')) {
                             tab.classList.add('border-primary');
                             tab.classList.remove('border-transparent');
                        }
                    }
                });
            });
        }
    });
});
