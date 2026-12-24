(() => {
  "use strict";

  function addMobileNavigation() {
    if (document.getElementById("site-mobile-navigation")) return;

    const navigation = document.createElement("nav");
    navigation.id = "site-mobile-navigation";
    navigation.className = "site-mobile-navigation";
    navigation.setAttribute("aria-label", "Mobile page navigation");

    const controls = [
      { label: "Back", text: "←", action: () => window.history.back() },
      { label: "Forward", text: "→", action: () => window.history.forward() },
      { label: "Refresh", text: "↻", action: () => window.location.reload() },
      { label: "Home", text: "⌂", action: () => window.location.assign("/") }
    ];

    controls.forEach(({ label, text, action }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "site-mobile-navigation-button";
      button.setAttribute("aria-label", label);
      button.title = label;
      button.textContent = text;
      button.addEventListener("click", action);
      navigation.appendChild(button);
    });

    document.body.appendChild(navigation);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addMobileNavigation, { once: true });
  } else {
    addMobileNavigation();
  }
})();
