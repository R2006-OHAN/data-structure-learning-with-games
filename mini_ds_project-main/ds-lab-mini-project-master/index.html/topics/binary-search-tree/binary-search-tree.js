
let root = null;

class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

function add(node, value) {
    if (!node) return new Node(value);

    if (value < node.value) {
        node.left = add(node.left, value);
    } else if (value > node.value) {
        node.right = add(node.right, value);
    }

    return node;
}

function insert() {
    const input = document.getElementById("value");
    if (input.value === "") return;

    const value = Number(input.value);
    root = add(root, value);
    input.value = "";
    render();
    message("Inserted: " + value);
}

function find(node, value) {
    if (!node) return false;
    if (node.value === value) return true;

    return value < node.value
        ? find(node.left, value)
        : find(node.right, value);
}

function search() {
    const value = Number(document.getElementById("value").value);
    message(find(root, value) ? "Value found!" : "Value not found!");
}

function minimum(node) {
    while (node.left) node = node.left;
    return node;
}

function remove(node, value) {
    if (!node) return null;

    if (value < node.value) {
        node.left = remove(node.left, value);
    } else if (value > node.value) {
        node.right = remove(node.right, value);
    } else {
        if (!node.left) return node.right;
        if (!node.right) return node.left;

        const successor = minimum(node.right);
        node.value = successor.value;
        node.right = remove(node.right, successor.value);
    }

    return node;
}

function removeNode() {
    const value = Number(document.getElementById("value").value);

    if (!find(root, value)) {
        message("Value not found!");
        return;
    }

    root = remove(root, value);
    render();
    message("Deleted: " + value);
}

function inorder(node, result = []) {
    if (!node) return result;

    inorder(node.left, result);
    result.push(node.value);
    inorder(node.right, result);

    return result;
}

function showInorder() {
    message("Sorted values: " + inorder(root).join(" → "));
}

function render() {
    const container = document.getElementById("tree");
    container.innerHTML = "";

    function draw(node) {
        if (!node) return;

        const div = document.createElement("div");
        div.className = "tree-node";
        div.textContent = node.value;
        container.appendChild(div);

        draw(node.left);
        draw(node.right);
    }

    draw(root);
}

function message(text) {
    document.getElementById("message").textContent = text;
}
