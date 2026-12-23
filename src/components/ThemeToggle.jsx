import { useEffect, useState } from "react";

function IconBulb() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 18h6M10 22h4M12 3a5.5 5.5 0 0 0-2.5 10.4V15h5v-1.6A5.5 5.5 0 0 0 12 3z"
      />
    </svg>
  );
}

function applyTheme(light) {
  document.documentElement.dataset.theme = light ? "light" : "dark";
  localStorage.setItem("theme", light ? "light" : "dark");
}

export default function ThemeToggle() {
  const [light, setLight] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("theme") === "light";
  });

  useEffect(() => {
    applyTheme(light);
  }, [light]);

  return (
    <button
      type="button"
      className="icon-link theme-toggle"
      onClick={() => setLight((on) => !on)}
      aria-label={light ? "switch to dark theme" : "switch to light theme"}
      aria-pressed={light}
    >
      <IconBulb />
    </button>
  );
}