import IButton from "./IButton.js";

export default class MinimalButton extends IButton {
    render(text) {
        const btn = document.createElement("button");
        btn.className = "minimal-button";
        btn.textContent = text;
        return btn;
    }
}