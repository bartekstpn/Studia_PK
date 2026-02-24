export function setupThemeToggle() {
    const btn = document.createElement("button");
    btn.id = "ToogleTheme";
    btn.textContent = "x";
    document.body.appendChild(btn);
btn.addEventListener("click", () => {
    document.body.classList.toggle("dark")

});
}