class Queue {
    constructor(capacity) {
        this.capacity = capacity;
        this.arr = new Array(capacity);
        this.size = 0;
    }

    isEmpty() {
        return this.size === 0;
    }

    isFull() {
        return this.size === this.capacity;
    }

    enqueue(value) {
        if (this.isFull()) {
            console.log("Queue is full");
            return;
        }

        this.arr[this.size] = value;
        this.size++;
    }

    dequeue() {
        if (this.isEmpty()) {
            console.log("Queue is empty");
            return;
        }

        const removed = this.arr[0];

        for (let i = 1; i < this.size; i++) {
            this.arr[i - 1] = this.arr[i];
        }

        this.size--;
        this.arr[this.size] = undefined;

        return removed;
    }

    getFront() {
        if (this.isEmpty()) {
            return -1;
        }
        return this.arr[0];
    }
    clear() {
    this.arr = new Array(this.capacity);
    this.size = 0;
    }
}

export default Queue;
