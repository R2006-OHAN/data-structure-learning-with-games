
let root = null;

class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

function insert() {
    const input = document.getElementById("value");
    if (input.value === "") return;

    const node = new Node(Number(input.value));
    input.value = "";

    if (!root) {
        root = node;
    } else {
        const queue = [root];

        while (queue.length) {
            const current = queue.shift();

            if (!current.left) {
                current.left = node;
                break;
            }

            if (!current.right) {
                current.right = node;
                break;
            }

            queue.push(current.left, current.right);
        }
    }

    render();
}

function preorder(node, result) {
    if (!node) return;

    result.push(node.value);
    preorder(node.left, result);
    preorder(node.right, result);
}

function inorder(node, result) {
    if (!node) return;

    inorder(node.left, result);
    result.push(node.value);
    inorder(node.right, result);
}

function postorder(node, result) {
    if (!node) return;

    postorder(node.left, result);
    postorder(node.right, result);
    result.push(node.value);
}

function levelorder(node, result) {
    if (!node) return;

    const queue = [node];

    while (queue.length) {
        const current = queue.shift();
        result.push(current.value);

        if (current.left) queue.push(current.left);
        if (current.right) queue.push(current.right);
    }
}

function showTraversal(type) {
    const result = [];

    if (type === "preorder") preorder(root, result);
    if (type === "inorder") inorder(root, result);
    if (type === "postorder") postorder(root, result);
    if (type === "levelorder") levelorder(root, result);

    document.getElementById("result").textContent =
        result.length ? result.join(" → ") : "Tree is empty";
}

function render() {
    const container = document.getElementById("tree");
    container.innerHTML = "";

    if (!root) return;

    const queue = [root];

    while (queue.length) {
        const current = queue.shift();

        const div = document.createElement("div");
        div.className = "node";
        div.textContent = current.value;
        container.appendChild(div);

        if (current.left) queue.push(current.left);
        if (current.right) queue.push(current.right);
    }
}
