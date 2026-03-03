import IButton from "./IButton.js";

export default class NeobrutalismButton extends IButton {
    render(text) {
        const btn = document.createElement("button");
        btn.className = "neo-button";
        btn.textContent = text;
        return btn;
    }
}