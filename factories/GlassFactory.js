import IAbstractFactory from "./IAbstractFactory.js";
import GlassButton from "../products/GlassButton.js";
import GlassInput from "../products/GlassInput.js";

export default class GlassFactory extends IAbstractFactory {
    createButton() {
        return new GlassButton();
    }

    createInput() {
        return new GlassInput();
    }
}