
/*
    MIN HEAP
    Implementation of a Priority Queue.

    The element with the lowest priority
    is always at the root.
*/

class MinHeap {
    constructor() {
        this.heap = [];
    }

    // Swap two elements
    swap(i, j) {
        [this.heap[i], this.heap[j]] =
            [this.heap[j], this.heap[i]];
    }

    // Insert an element into the heap
    insert(value, priority) {
        const newNode = { value, priority };

        this.heap.push(newNode);

        let index = this.heap.length - 1;

        // Heapify upwards
        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);

            if (
                this.heap[parent].priority <=
                this.heap[index].priority
            ) {
                break;
            }

            this.swap(index, parent);
            index = parent;
        }
    }

    // Remove and return the minimum element
    extractMin() {
        if (this.isEmpty()) {
            return null;
        }

        const minimum = this.heap[0];
        const last = this.heap.pop();

        if (!this.isEmpty()) {
            this.heap[0] = last;

            let index = 0;

            // Heapify downwards
            while (true) {
                const left = 2 * index + 1;
                const right = 2 * index + 2;

                let smallest = index;

                if (
                    left < this.heap.length &&
                    this.heap[left].priority <
                    this.heap[smallest].priority
                ) {
                    smallest = left;
                }

                if (
                    right < this.heap.length &&
                    this.heap[right].priority <
                    this.heap[smallest].priority
                ) {
                    smallest = right;
                }

                if (smallest === index) {
                    break;
                }

                this.swap(index, smallest);
                index = smallest;
            }
        }

        return minimum;
    }

    // View the minimum element
    peek() {
        if (this.isEmpty()) {
            return null;
        }

        return this.heap[0];
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    size() {
        return this.heap.length;
    }
}

export default MinHeap;
