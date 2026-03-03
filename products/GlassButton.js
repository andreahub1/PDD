import IButton from "./IButton.js";

export default class GlassButton extends IButton {
    render(text) {
        const btn = document.createElement("button");
        btn.className = "glass-button";
        btn.textContent = text;
        return btn;
    }
}