import IInput from "./IInput.js";

export default class GlassInput extends IInput {
    render(placeholder) {
        const input = document.createElement("input");
        input.className = "glass-input";
        input.placeholder = placeholder;
        return input;
    }
}