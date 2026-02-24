import "./style.css";
import { setupThemeToggle } from "./modules/theme";
import { loadStats } from "./modules/stats";
import { initNotes } from "./modules/notes";

document.addEventListener("DOMContentLoaded", () => {
    setupThemeToggle();
    loadStats();
    initNotes();
});