import NeobrutalismFactory from "./factories/NeobrutalismFactory.js";
import GlassFactory from "./factories/GlassFactory.js";
import DarktechFactory from "./factories/DarktechFactory.js";
import MinimalistFactory from "./factories/MinimalistFactory.js";

const container = document.getElementById("form-container");
const themeStyle = document.getElementById("theme-style");

/* Lista de familias */
const factories = [
    {
        factory: new NeobrutalismFactory(),
        css: "styles/neobrutalismo.css"
    },
    {
        factory: new GlassFactory(),
        css: "styles/glass.css"
    },
    {
        factory: new DarktechFactory(),
        css: "styles/dark.css"
    },
    {
        factory: new MinimalistFactory(),
        css: "styles/minimal.css"
    }
];

let currentIndex = 0;

function renderForm() {

    const current = factories[currentIndex];

    /* Cambiar CSS */
    themeStyle.href = current.css;

    container.innerHTML = "";

    const input1 = current.factory.createInput();
    const input2 = current.factory.createInput();
    const input3 = current.factory.createInput();
    const button = current.factory.createButton();

    container.appendChild(input1.render("Nombre(s)"));
    container.appendChild(input2.render("Apellidos"));
    container.appendChild(input3.render("Correo Electrónico"));

    const btnElement = button.render("Mostrar otro");

    btnElement.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % factories.length;
        renderForm();
    });

    container.appendChild(btnElement);
}

/* Inicial */
renderForm();