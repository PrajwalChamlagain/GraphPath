
class CircularQueue {
    constructor(capacity) {
        this.capacity = capacity;
        this.arr = new Array(capacity);
        this.size = 0;

        this.front = 0;
        this.rear = -1;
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

        this.rear = (this.rear + 1) % this.capacity;

        this.arr[this.rear] = value;
        this.size++;
    }

    dequeue() {
        if (this.isEmpty()) {
            console.log("Queue is empty");
            return;
        }

        const removed = this.arr[this.front];

        this.arr[this.front] = undefined;

        this.front = (this.front + 1) % this.capacity;

        this.size--;

        return removed;
    }

    getFront() {
        if (this.isEmpty()) {
            return -1;
        }

        return this.arr[this.front];
    }
}

export default CircularQueue;
