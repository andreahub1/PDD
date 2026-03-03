import IInput from "./IInput.js";

export default class NeobrutalismInput extends IInput {
    render(placeholder) {
        const input = document.createElement("input");
        input.className = "neo-input";
        input.placeholder = placeholder;
        return input;
    }
}