(() => {
    const storageKey = 'glossary-theme';
    const root = document.documentElement;

    try {
        if (localStorage.getItem(storageKey) === 'light') {
            root.dataset.theme = 'light';
        }
    } catch {
        // The theme still works when storage is unavailable.
    }

    document.addEventListener('DOMContentLoaded', () => {
        const toggle = document.querySelector('.theme-toggle');

        function setTheme(light) {
            root.dataset.theme = light ? 'light' : 'dark';
            toggle.setAttribute('aria-pressed', String(light));
        }

        setTheme(root.dataset.theme === 'light');
        toggle.hidden = false;
        toggle.addEventListener('click', () => {
            const light = root.dataset.theme !== 'light';
            setTheme(light);
            try {
                localStorage.setItem(storageKey, root.dataset.theme);
            } catch {
                // Keep the current theme for this page.
            }
        });
    });
})();
