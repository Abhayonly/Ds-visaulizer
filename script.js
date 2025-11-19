//----------------------------------------------------
// STACK
//----------------------------------------------------
let stack = [];

function pushStack() {
    let val = document.getElementById("stackInput").value;
    if (!val) return;
    stack.push(val);
    displayStack();
}

function popStack() {
    if (stack.length === 0) return;
    stack.pop();
    displayStack();
}

function displayStack() {
    document.getElementById("stackDisplay").innerHTML =
        stack.map(item => `<div class="item">${item}</div>`).reverse().join("");
}

//----------------------------------------------------
// QUEUE
//----------------------------------------------------
let queue = [];

function enqueue() {
    let val = document.getElementById("queueInput").value;
    if (!val) return;
    queue.push(val);
    displayQueue();
}

function dequeue() {
    if (queue.length === 0) return;
    queue.shift();
    displayQueue();
}

function displayQueue() {
    document.getElementById("queueDisplay").innerHTML =
        queue.map(item => `<div class="item">${item}</div>`).join("");
}

//----------------------------------------------------
// BINARY SEARCH TREE
//----------------------------------------------------
class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

let bstRoot = null;

function insertIntoBST(root, data) {
    if (!root) return new Node(data);

    if (data < root.data) root.left = insertIntoBST(root.left, data);
    else root.right = insertIntoBST(root.right, data);

    return root;
}

function insertBST() {
    let val = parseInt(document.getElementById("bstInput").value);
    if (!val) return;
    bstRoot = insertIntoBST(bstRoot, val);
    displayBST();
}

function inorder(root, arr) {
    if (!root) return;
    inorder(root.left, arr);
    arr.push(root.data);
    inorder(root.right, arr);
}

function traverseBST() {
    let arr = [];
    inorder(bstRoot, arr);
    alert("Inorder Traversal: " + arr.join(", "));
}

function displayBST() {
    let arr = [];
    inorder(bstRoot, arr);
    document.getElementById("bstDisplay").innerHTML =
        arr.map(n => `<div class="item">${n}</div>`).join("");
}

//----------------------------------------------------
// GRAPH
//----------------------------------------------------
let graph = {};

function addEdge() {
    let a = document.getElementById("nodeA").value;
    let b = document.getElementById("nodeB").value;
    if (!a || !b) return;

    if (!graph[a]) graph[a] = [];
    if (!graph[b]) graph[b] = [];

    graph[a].push(b);
    graph[b].push(a);

    displayGraph();
}

function displayGraph() {
    let out = "";
    for (let node in graph) {
        out += `${node} → ${graph[node].join(", ")}<br>`;
    }
    document.getElementById("graphDisplay").innerHTML = out;
}

function bfs() {
    let start = Object.keys(graph)[0];
    if (!start) return;

    let visited = new Set();
    let q = [start];
    let result = [];

    while (q.length) {
        let node = q.shift();
        if (!visited.has(node)) {
            visited.add(node);
            result.push(node);
            for (let neigh of graph[node]) q.push(neigh);
        }
    }

    alert("BFS Traversal: " + result.join(" → "));
}
