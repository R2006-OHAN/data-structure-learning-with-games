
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
            } else if (!current.right) {
                current.right = node;
                break;
            } else {
                queue.push(current.left, current.right);
            }
        }
    }

    render();
    message("Node inserted!");
}

function render() {
    const container = document.getElementById("tree");
    container.innerHTML = "";

    if (!root) return;

    const queue = [root];

    while (queue.length) {
        const node = queue.shift();

        const div = document.createElement("div");
        div.className = "tree-node";
        div.textContent = node.value;
        container.appendChild(div);

        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
    }
}

function traverse(type) {
    const result = [];

    function visit(node) {
        if (!node) return;

        if (type === "preorder") result.push(node.value);
        visit(node.left);
        if (type === "inorder") result.push(node.value);
        visit(node.right);
        if (type === "postorder") result.push(node.value);
    }

    visit(root);
    return result.join(" → ");
}

function preorder() {
    message("Preorder: " + traverse("preorder"));
}

function inorder() {
    message("Inorder: " + traverse("inorder"));
}

function postorder() {
    message("Postorder: " + traverse("postorder"));
}

function message(text) {
    document.getElementById("message").textContent = text;
}
