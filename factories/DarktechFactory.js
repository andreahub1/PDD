import IAbstractFactory from "./IAbstractFactory.js";
import DarkButton from "../products/DarkButton.js";
import DarkInput from "../products/DarkInput.js";

export default class DarktechFactory extends IAbstractFactory {
    createButton() {
        return new DarkButton();
    }

    createInput() {
        return new DarkInput();
    }
}