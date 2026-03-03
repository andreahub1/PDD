import IAbstractFactory from "./IAbstractFactory.js";
import NeobrutalismButton from "../products/NeobrutalismButton.js";
import NeobrutalismInput from "../products/NeobrutalismInput.js";

export default class NeobrutalismFactory extends IAbstractFactory {
    createButton() {
        return new NeobrutalismButton();
    }

    createInput() {
        return new NeobrutalismInput();
    }
}