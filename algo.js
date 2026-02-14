// PART A: BASIC ALGORITHMS
// Task A1: Greedy Algorithm – Make Change
function makeChange(amount) {
    const coins = [25, 10, 5, 1];
    let result = {};

    for (let coin of coins) {
        result[coin] = Math.floor(amount / coin);
        amount = amount % coin;
    }

    return result;
}
console.log("--------- Greedy Algorithm------------")
console.log(makeChange(87));
console.log("------------------------------------")
// Output: {25: 3, 10: 1, 5: 0, 1: 2}
// _________________________________________________________________

// Task A2: Binary Search
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}
console.log("--------- Binary Search------------")
console.log(binarySearch([1,3,5,7,9,11], 7));
console.log("------------------------------------")
// Output: 3
// _________________________________________________________________

//Task A3: Sorting (Bubble Sort)
function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}
console.log("-------Sorting (Bubble Sort)----------")
console.log(bubbleSort([5, 2, 9, 1, 5, 6]));
console.log("------------------------------------")
// Output: [1, 2, 5, 5, 6, 9]

// Task A4: Fibonacci (Dynamic Programming – Optional)
function fibonacci(n, memo = {}) {
    if (n <= 1) return n;
    if (memo[n]) return memo[n];

    memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
    return memo[n];
}
console.log("---------Fibonacci-----------------")
console.log(fibonacci(10));
console.log("------------------------------------")
// Output: 55

// ||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||

// =================================
// PART B: BASIC DATA STRUCTURES
// =================================

// Task B1: Stack

class Stack {
    constructor() {
        this.items = [];
    }

    push(item) {
        this.items.push(item);
    }

    pop() {
        return this.items.pop();
    }

    peek() {
        return this.items[this.items.length - 1];
    }
}

const stack = new Stack();
stack.push("Task 1");
stack.push("Task 2");
stack.push("Task 3");
console.log("--------------stack----------------------")
console.log(stack.pop()); // Removes "Task 3"
console.log("------------------------------------")
// _________________________________________________________________

//Task B2: Queue

class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(item) {
        this.items.push(item);
    }

    dequeue() {
        return this.items.shift();
    }

    peek() {
        return this.items[0];
    }
}

const queue = new Queue();
queue.enqueue("Task A");
queue.enqueue("Task B");
queue.enqueue("Task C");
console.log("-----------------Queue-------------------")
console.log(queue.dequeue()); // Processes "Task A"
console.log("------------------------------------")
// _________________________________________________________________

//Task B3: Hash Table
const tasks = {
    1: "Write report",
    2: "Attend meeting",
    3: "Submit assignment"
};

console.log(tasks[2]);
// Output: "Attend meeting"

//Task B4: Priority Queue (Optional)

const priorityQueue = [
    { task: "Low priority task", priority: 3 },
    { task: "High priority task", priority: 1 },
    { task: "Medium priority task", priority: 2 }
];

priorityQueue.sort((a, b) => a.priority - b.priority);
console.log("--------------------Hash Table------------")
console.log(priorityQueue);
console.log("------------------------------------")
// ||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||

// =================================
// PART C: STRINGS AND GRAPHS
// =================================

// Task C1: Count Vowels
function countVowels(str) {
    const vowels = "aeiou";
    let count = 0;

    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}
console.log("---------Counting vowels - strings------------")
console.log(countVowels("hello world"));
console.log("------------------------------------")
// Output: 3

// _________________________________________________________________

// Task C2: Graph – Adjacency List
const graph = {
    A: ["B", "C"],
    B: ["D"],
    C: ["D"],
    D: []
};

function printNeighbors(node) {
    console.log("--------Graph – Adjacency List----------")
    console.log(`Neighbors of ${node}:`, graph[node]);
    console.log("------------------------------------")
}

printNeighbors("A");
// Output: Neighbors of A: [ 'B', 'C' ]

// _________________________________________________________________

// Task C3: Shortest Path (BFS – Optional)
function bfsShortestPath(graph, start, end) {
    let queue = [[start]];
    let visited = new Set();

    while (queue.length > 0) {
        let path = queue.shift();
        let node = path[path.length - 1];

        if (node === end) return path;

        if (!visited.has(node)) {
            visited.add(node);
            for (let neighbor of graph[node]) {
                queue.push([...path, neighbor]);
            }
        }
    }
    return null;
}
console.log("---------Shortest Path - BFS-----------")
console.log(bfsShortestPath(graph, "A", "D"));
console.log("------------------------------------")
// Output: [ 'A', 'B', 'D' ]

// ||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||=||