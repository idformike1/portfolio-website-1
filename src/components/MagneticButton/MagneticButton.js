/* MagneticButton.js */
import { initMagnetic } from "../../modules/interactions/magnetic";

export default class MagneticButton {
    constructor(element, cursor) {
        this.el = element;
        this.cursor = cursor;
        this.init();
    }

    init() {
        initMagnetic(this.el, this.cursor);
    }
}