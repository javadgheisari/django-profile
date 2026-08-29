document.addEventListener("DOMContentLoaded", () => {
    const articleContent = document.querySelector(".article-content");

    const rgbChannels = (cssColor) => {
        const channels = cssColor.match(/[\d.]+/g);
        return channels ? channels.slice(0, 3).map(Number) : null;
    };

    const luminance = (channels) => {
        const linear = channels.map((channel) => {
            const value = channel / 255;
            return value <= 0.04045
                ? value / 12.92
                : ((value + 0.055) / 1.055) ** 2.4;
        });

        return (0.2126 * linear[0]) + (0.7152 * linear[1]) + (0.0722 * linear[2]);
    };

    const contrastRatio = (first, second) => {
        const lighter = Math.max(luminance(first), luminance(second));
        const darker = Math.min(luminance(first), luminance(second));
        return (lighter + 0.05) / (darker + 0.05);
    };

    const backgroundColor = (element) => {
        let current = element;

        while (current) {
            const color = getComputedStyle(current).backgroundColor;
            const channels = rgbChannels(color);
            const alpha = color.match(/[\d.]+/g)?.[3];

            if (channels && (alpha === undefined || Number(alpha) > 0.9)) {
                return channels;
            }

            current = current.parentElement;
        }

        return document.documentElement.dataset.theme === "light"
            ? [244, 247, 242]
            : [8, 17, 15];
    };

    const updateArticleTextContrast = () => {
        if (!articleContent) {
            return;
        }

        articleContent.querySelectorAll('[style*="color"]').forEach((element) => {
            if (!element.style.color) {
                return;
            }

            element.classList.remove("has-adaptive-text-color");
            element.style.removeProperty("--adaptive-text-color");

            const foreground = rgbChannels(getComputedStyle(element).color);
            const background = backgroundColor(element);

            if (!foreground || contrastRatio(foreground, background) >= 4.5) {
                return;
            }

            const darkText = [21, 34, 29];
            const lightText = [241, 245, 237];
            const replacement = contrastRatio(darkText, background) >= contrastRatio(lightText, background)
                ? "#15221d"
                : "#f1f5ed";

            element.style.setProperty("--adaptive-text-color", replacement);
            element.classList.add("has-adaptive-text-color");
        });
    };

    updateArticleTextContrast();

    new MutationObserver(updateArticleTextContrast).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
    });

    document.querySelectorAll(".article-content pre code").forEach((codeBlock) => {
        if (window.hljs) {
            window.hljs.highlightElement(codeBlock);
        }

        const pre = codeBlock.parentElement;
        const button = document.createElement("button");

        button.type = "button";
        button.className = "code-copy-button";
        button.textContent = "Copy";
        button.setAttribute("aria-label", "Copy code to clipboard");

        button.addEventListener("click", async () => {
            const code = codeBlock.textContent;

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(code);
                } else {
                    const textarea = document.createElement("textarea");
                    textarea.value = code;
                    textarea.setAttribute("readonly", "");
                    textarea.style.position = "fixed";
                    textarea.style.opacity = "0";
                    document.body.appendChild(textarea);
                    textarea.select();

                    if (!document.execCommand("copy")) {
                        throw new Error("Copy command failed");
                    }

                    textarea.remove();
                }

                button.textContent = "Copied!";
                button.classList.add("is-copied");
            } catch (error) {
                button.textContent = "Copy failed";
            }

            window.setTimeout(() => {
                button.textContent = "Copy";
                button.classList.remove("is-copied");
            }, 2000);
        });

        pre.appendChild(button);
    });
});
