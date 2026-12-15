document.addEventListener("DOMContentLoaded", () => {

    const optionsButton = document.getElementById("optionsButton");
    const optionsMenu = document.getElementById("optionsMenu");

    // All Options menu open / close
    if (optionsButton && optionsMenu) {

        optionsButton.addEventListener("click", (event) => {
            event.stopPropagation();

            const isOpening = optionsMenu.hidden;

            optionsMenu.hidden = !isOpening;
            optionsButton.setAttribute(
                "aria-expanded",
                String(isOpening)
            );
        });

        // Menu ke bahar click karne par close
        document.addEventListener("click", (event) => {
            if (
                !optionsMenu.contains(event.target) &&
                !optionsButton.contains(event.target)
            ) {
                optionsMenu.hidden = true;
                optionsButton.setAttribute("aria-expanded", "false");
            }
        });

        // Menu item click hone par close
        optionsMenu.querySelectorAll("[data-menu-close]").forEach((link) => {
            link.addEventListener("click", () => {
                optionsMenu.hidden = true;
                optionsButton.setAttribute("aria-expanded", "false");
            });
        });

        // Escape button se menu close
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                optionsMenu.hidden = true;
                optionsButton.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Download buttons
    document.querySelectorAll('a[download]').forEach((button) => {
        button.addEventListener("click", () => {
            console.log("Live Dating APK download requested");
        });
    });

});
