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

    constructor(public row: number, public number: number) {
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

    isSelected(): boolean {
        return this.selected;
    }

    getElement(): HTMLDivElement {
        return this.element;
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

class Cinema<T extends Reservable> {

    private items: T[] = [];
    add(items: T): void {
        this.items.push(items)
    }


}

const cinemaDiv = document.getElementById('cinema')
const cinema = new Cinema<Seat>;
for (let i = 1; i < 5; i++) {
    for (let j = 1; j <= 8; j++) {
        const seat = new Seat(i, j)
        cinema.add(seat);
    }
}




