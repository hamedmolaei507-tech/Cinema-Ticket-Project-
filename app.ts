interface SeatInfo {
    row: number;
    number: number;

}

abstract class Reservable {
    abstract reserve(): void;
    abstract isreserve(): boolean;

}


class Seat extends Reservable {
    private selected: boolean = false;
    private reserved: boolean = false;
    private element: HTMLDivElement;

    constructor() {
        super();
        this.element = document.createElement("div");
        this.element.classList.add("seat");
        this.element.addEventListener("click", () => this.toggleSelected())
        this.updateUI();
    }
    toggleSelected(): void {
        if (this.reserved)
            this.selected = !this.selected;
        this.updateUI();
    }


    reserve(): void {
        this.reserved = true;
        this.selected = false;
        this.updateUI();
    }

    isreserve(): boolean {
        return this.reserved;
    }

    updateUI(): void {
        this.element.classList.remove('reserved', 'selected');
        if (this.reserved) {
            this.element.classList.add('reserved')
        } else if (this.selected) {
            this.element.classList.add('selected')
        }
    }
}   