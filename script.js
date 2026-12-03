document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("b_hamburger");
    const menu = document.getElementById("Menu");

    if (!boton || !menu) return;

    const enlaces = menu.querySelectorAll("a");
    boton.addEventListener("click", () => {
        const Abierto = menu.classList.toggle("abierto");
        boton.classList.toggle("abierto", Abierto);
        boton.setAttribute("aria-expanded", Abierto);
    });
    enlaces.forEach((enlace) => {
        enlace.addEventListener("click", () => {
            menu.classList.remove("abierto");
            boton.classList.remove("abierto");
            boton.setAttribute("aria-expanded", "false");
        });
    });
});

function ejecutarPython() {
    document.getElementById("resultado").textContent = "Cargando...";
}

