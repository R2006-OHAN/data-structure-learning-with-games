
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.height = 1;
        this.bf = 0;
    }
}

let root = null;

// Get height
function height(node) {
    return node ? node.height : 0;
}

// Update height and balance factor
function update(node) {
    node.height = 1 + Math.max(
        height(node.left),
        height(node.right)
    );

    node.bf = height(node.left) - height(node.right);
}

// Right rotation
function rightRotate(y) {
    let x = y.left;
    let temp = x.right;

    x.right = y;
    y.left = temp;

    update(y);
    update(x);

    return x;
}

// Left rotation
function leftRotate(x) {
    let y = x.right;
    let temp = y.left;

    y.left = x;
    x.right = temp;

    update(x);
    update(y);

    return y;
}

// AVL insertion
function insert(node, value) {

    if (node === null) {
        return new Node(value);
    }

    if (value < node.value) {
        node.left = insert(node.left, value);
    }
    else if (value > node.value) {
        node.right = insert(node.right, value);
    }
    else {
        return node;
    }

    update(node);

    // LL Case
    if (node.bf > 1 && value < node.left.value) {
        return rightRotate(node);
    }

    // RR Case
    if (node.bf < -1 && value > node.right.value) {
        return leftRotate(node);
    }

    // LR Case
    if (node.bf > 1 && value > node.left.value) {
        node.left = leftRotate(node.left);
        return rightRotate(node);
    }

    // RL Case
    if (node.bf < -1 && value < node.right.value) {
        node.right = rightRotate(node.right);
        return leftRotate(node);
    }

    return node;
}

// Insert button
function insertNumber() {

    let input = document.getElementById("number");
    let value = Number(input.value);
    let message = document.getElementById("message");

    if (input.value.trim() === "" || !Number.isInteger(value)) {
        message.innerText = "Please enter a valid integer!";
        return;
    }

    if (findNode(root, value)) {
        message.innerText = "Number already exists!";
        return;
    }

    root = insert(root, value);

    message.innerText = value + " inserted successfully!";

    input.value = "";
    input.focus();

    displayTree();
}

// Find duplicate
function findNode(node, value) {
    if (!node) return false;

    if (node.value === value) return true;

    if (value < node.value) {
        return findNode(node.left, value);
    }

    return findNode(node.right, value);
}

// Reset
function resetTree() {
    root = null;
    document.getElementById("tree").innerHTML = "";
    document.getElementById("message").innerText = "Tree has been reset!";
}

// Collect node positions
function getPositions(node, depth, positions) {
    if (!node) return;

    getPositions(node.left, depth + 1, positions);

    node.x = positions.count * 90 + 60;
    node.y = depth * 100 + 60;

    positions.count++;

    getPositions(node.right, depth + 1, positions);
}

// Draw tree
function displayTree() {

    let container = document.getElementById("tree");

    if (!root) {
        container.innerHTML = "Tree is empty";
        return;
    }

    let positions = { count: 0 };
    getPositions(root, 0, positions);

    let nodes = [];

    function collect(node) {
        if (!node) return;

        nodes.push(node);
        collect(node.left);
        collect(node.right);
    }

    collect(root);

    let maxX = Math.max(...nodes.map(n => n.x));
    let maxY = Math.max(...nodes.map(n => n.y));

    let width = Math.max(500, maxX + 100);
    let height = maxY + 120;

    let svg = `
        <svg width="${width}" height="${height}"
             viewBox="0 0 ${width} ${height}">
    `;

    // Draw connecting lines
    nodes.forEach(node => {
        if (node.left) {
            svg += `
                <line class="tree-line"
                x1="${node.x}" y1="${node.y}"
                x2="${node.left.x}" y2="${node.left.y}" />
            `;
        }

        if (node.right) {
            svg += `
                <line class="tree-line"
                x1="${node.x}" y1="${node.y}"
                x2="${node.right.x}" y2="${node.right.y}" />
            `;
        }
    });

    // Draw nodes and BF
    nodes.forEach(node => {
        svg += `
            <circle class="node-circle"
                cx="${node.x}" cy="${node.y}" r="27" />

            <text class="node-value"
                x="${node.x}" y="${node.y - 2}">
                ${node.value}
            </text>

            <text class="node-bf"
                x="${node.x}" y="${node.y + 13}">
                BF: ${node.bf}
            </text>
        `;
    });

    svg += "</svg>";

    container.innerHTML = svg;
}

// Enter key support
document.getElementById("number").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        insertNumber();
    }
});
