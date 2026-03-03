import IButton from "./IButton.js";

export default class DarkButton extends IButton {
    render(text) {
        const btn = document.createElement("button");
        btn.className = "dark-button";
        btn.textContent = text;
        return btn;
    }
}