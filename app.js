"use strict";
class Reservable {
}
class Seat extends Reservable {
    constructor() {
        super();
        this.selected = false;
        this.reserved = false;
        this.element = document.createElement("div");
        this.element.classList.add("seat");
        this.element.addEventListener("click", () => this.toggleSelected());
        this.updateUI();
    }
    toggleSelected() {
        if (this.reserved)
            this.selected = !this.selected;
        this.updateUI();
    }
    reserve() {
        this.reserved = true;
        this.selected = false;
        this.updateUI();
    }
    isreserve() {
        return this.reserved;
    }
    updateUI() {
        this.element.classList.remove('reserved', 'selected');
        if (this.reserved) {
            this.element.classList.add('reserved');
        }
        else if (this.selected) {
            this.element.classList.add('selected');
        }
    }
}
