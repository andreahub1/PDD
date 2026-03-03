import IAbstractFactory from "./IAbstractFactory.js";
import MinimalButton from "../products/MinimalButton.js";
import MinimalInput from "../products/MinimalInput.js";

export default class MinimalistFactory extends IAbstractFactory {
    createButton() {
        return new MinimalButton();
    }

    createInput() {
        return new MinimalInput();
    }
}