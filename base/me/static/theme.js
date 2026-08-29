(() => {
    const root = document.documentElement;
    const toggle = document.querySelector(".theme-toggle");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    if (!toggle) {
        return;
    }

    const renderTheme = () => {
        const isLight = root.dataset.theme === "light";
        const nextTheme = isLight ? "dark" : "light";

        toggle.querySelector(".theme-toggle-icon").textContent = isLight ? "☾" : "☀";
        toggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
        toggle.setAttribute("title", `Switch to ${nextTheme} mode`);

        if (themeColor) {
            themeColor.content = isLight ? "#f4f7f2" : "#08110f";
        }
    };

    toggle.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";

        try {
            localStorage.setItem("theme", root.dataset.theme);
        } catch (error) {
            // The selected theme still works for this page if storage is blocked.
        }

        renderTheme();
    });

    renderTheme();
})();
