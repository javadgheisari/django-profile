document.addEventListener("DOMContentLoaded", () => {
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
