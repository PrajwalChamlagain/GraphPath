class Stack {
    constructor(capacity) {
        this.capacity = capacity;
        this.arr = new Array(capacity);
        this.size = -1;
    }

    isEmpty() {
        return this.size === -1;
    }

    isFull() {
        return this.size === this.capacity - 1;
    }

    push(value) {
        if (this.isFull()) {
            console.log("Stack is full");
            return;
        }

        this.arr[++this.size] = value;
    }

    pop() {
        if (this.isEmpty()) {
            console.log("Stack is empty");
            return -1;
        }
        return this.arr[this.size--];
    }

    peek() {
        if (this.isEmpty()) {
            console.log("Stack Underflow");
            return -1;
        }
        return this.arr[this.size];
    }
}

export default Stack;
