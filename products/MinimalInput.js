import IInput from "./IInput.js";

export default class MinimalInput extends IInput {
    render(placeholder) {
        const input = document.createElement("input");
        input.className = "minimal-input";
        input.placeholder = placeholder;
        return input;
    }
}