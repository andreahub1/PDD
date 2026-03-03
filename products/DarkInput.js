import IInput from "./IInput.js";

export default class DarkInput extends IInput {
    render(placeholder) {
        const input = document.createElement("input");
        input.className = "dark-input";
        input.placeholder = placeholder;
        return input;
    }
}