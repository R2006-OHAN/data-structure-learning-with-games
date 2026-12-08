class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

let head = new Node("Books");
head.next = new Node("Tools");
head.next.next = new Node("Packages");
let highlightedPosition = null;

const container = document.getElementById("list");
const nodeCount = document.getElementById("node-count");
const trainTrack = document.getElementById("train-track");
const statusMessage = document.getElementById("message");
const typingPreview = document.getElementById("typing-preview");
const operationTabs = document.querySelectorAll(".operation-tab");
const operationForms = document.querySelectorAll(".operation-form");
let activeFormId = "append-form";

function getLength() {
    let length = 0;
    let current = head;

    while (current) {
        length++;
        current = current.next;
    }

    return length;
}

function render() {
    container.innerHTML = "";
    const length = getLength();
    trainTrack.classList.toggle("is-compact", length > 4);
    trainTrack.classList.toggle("is-dense", length > 7);

    if (!head) {
        const emptyTrain = document.createElement("p");
        emptyTrain.className = "empty-train";
        emptyTrain.textContent = "No carriages yet · HEAD → NULL";
        container.appendChild(emptyTrain);
    } else {
        let current = head;
        let position = 1;

        while (current) {
            const carriage = document.createElement("div");
            carriage.className = `carriage-node color-${((position - 1) % 4) + 1}`;
            if (position === highlightedPosition) {
                carriage.classList.add("is-found");
            }
            carriage.setAttribute("role", "listitem");
            carriage.setAttribute("aria-label", `Node ${position}: ${current.data}, points to ${current.next ? `node ${position + 1}` : "NULL"}`);

            const nodeLabel = document.createElement("span");
            nodeLabel.className = "node-number";
            nodeLabel.textContent = `NODE ${position}`;

            const cargo = document.createElement("span");
            cargo.className = "cargo-data";
            cargo.textContent = current.data;

            const pointer = document.createElement("span");
            pointer.className = "next-pointer";
            pointer.textContent = current.next ? `NEXT → ${position + 1}` : "NEXT → NULL";

            const leftWheel = document.createElement("span");
            leftWheel.className = "wheel-left";
            leftWheel.setAttribute("aria-hidden", "true");

            carriage.appendChild(nodeLabel);
            carriage.appendChild(cargo);
            carriage.appendChild(pointer);
            carriage.appendChild(leftWheel);
            container.appendChild(carriage);

            if (current.next) {
                const link = document.createElement("span");
                link.className = "link-arrow";
                link.setAttribute("aria-hidden", "true");
                link.textContent = "→";
                container.appendChild(link);
            } else {
                const nullPointer = document.createElement("span");
                nullPointer.className = "null-pointer";
                nullPointer.textContent = "→ NULL";
                container.appendChild(nullPointer);
            }

            current = current.next;
            position++;
        }
    }

    nodeCount.textContent = `${length} ${length === 1 ? "carriage" : "carriages"}`;
    container.setAttribute("aria-label", `${length} singly linked ${length === 1 ? "node" : "nodes"}, ending at NULL`);
}

function setMessage(text) {
    statusMessage.textContent = text;
}

function updateTypingPreview() {
    let previewText;

    if (activeFormId === "append-form") {
        const value = document.getElementById("append-value").value.trim();
        previewText = value
            ? `Cargo "${value}" will be appended after the last carriage.`
            : "Type cargo in Add end to preview it here.";
    } else if (activeFormId === "insert-form") {
        const value = document.getElementById("insert-value").value.trim();
        const position = document.getElementById("insert-position").value;
        previewText = value
            ? `Cargo "${value}" will be inserted${position ? ` at position ${position}` : " at your chosen position"}.`
            : "Type cargo and choose a position to preview the insertion.";
    } else if (activeFormId === "delete-form") {
        const position = document.getElementById("delete-position").value;
        previewText = position
            ? `Node ${position} will be removed from the chain.`
            : "Enter a position to preview which carriage will be removed.";
    } else {
        const value = document.getElementById("search-value").value.trim();
        previewText = value
            ? `Searching for "${value}" from HEAD toward NULL.`
            : "Type cargo in Search to preview your search.";
    }

    typingPreview.textContent = previewText;
}

operationTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        activeFormId = tab.dataset.form;
        operationTabs.forEach(operationTab => {
            const isActive = operationTab === tab;
            operationTab.classList.toggle("is-active", isActive);
            operationTab.setAttribute("aria-selected", String(isActive));
        });
        operationForms.forEach(form => {
            form.hidden = form.id !== activeFormId;
        });
        updateTypingPreview();
    });
});

document.querySelectorAll(".operation-form input").forEach(input => {
    input.addEventListener("input", updateTypingPreview);
});

function append(data) {
    const newNode = new Node(data);

    if (!head) {
        head = newNode;
    } else {
        let current = head;
        while (current.next) {
            current = current.next;
        }
        current.next = newNode;
    }

    highlightedPosition = null;
    render();
}

document.getElementById("append-form").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("append-value");
    const data = input.value.trim();

    if (!data) {
        setMessage("Enter cargo data before appending a carriage.");
        return;
    }

    append(data);
    setMessage(`${data} added to the end of the train. Its pointer is NULL.`);
    input.value = "";
    updateTypingPreview();
    input.focus();
});

document.getElementById("insert-form").addEventListener("submit", event => {
    event.preventDefault();
    const valueInput = document.getElementById("insert-value");
    const positionInput = document.getElementById("insert-position");
    const data = valueInput.value.trim();
    const position = Number(positionInput.value);
    const length = getLength();

    if (!data) {
        setMessage("Enter cargo data for the new carriage.");
        return;
    }

    if (!Number.isInteger(position) || position < 1 || position > length + 1) {
        setMessage(`Choose a position from 1 to ${length + 1} to insert a carriage.`);
        return;
    }

    const newNode = new Node(data);
    if (position === 1) {
        newNode.next = head;
        head = newNode;
    } else {
        let previous = head;
        for (let currentPosition = 1; currentPosition < position - 1; currentPosition++) {
            previous = previous.next;
        }
        newNode.next = previous.next;
        previous.next = newNode;
    }

    highlightedPosition = position;
    render();
    setMessage(`${data} inserted at position ${position}. The one-way links were updated.`);
    valueInput.value = "";
    positionInput.value = "";
    updateTypingPreview();
});

document.getElementById("delete-form").addEventListener("submit", event => {
    event.preventDefault();
    const positionInput = document.getElementById("delete-position");
    const position = Number(positionInput.value);
    const length = getLength();

    if (!Number.isInteger(position) || position < 1 || position > length) {
        setMessage(length
            ? `Choose a position from 1 to ${length} to delete a carriage.`
            : "The train is empty. There is no carriage to delete.");
        return;
    }

    let removedData;
    if (position === 1) {
        removedData = head.data;
        head = head.next;
    } else {
        let previous = head;
        for (let currentPosition = 1; currentPosition < position - 1; currentPosition++) {
            previous = previous.next;
        }
        removedData = previous.next.data;
        previous.next = previous.next.next;
    }

    highlightedPosition = null;
    render();
    setMessage(`${removedData} removed from position ${position}. The remaining carriages still link forward.`);
    positionInput.value = "";
    updateTypingPreview();
});

document.getElementById("search-form").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("search-value");
    const value = input.value.trim();

    if (!value) {
        setMessage("Enter cargo data to search for.");
        return;
    }

    let current = head;
    let position = 1;
    while (current) {
        if (current.data.toLowerCase() === value.toLowerCase()) {
            highlightedPosition = position;
            render();
            setMessage(`Found ${current.data} at node ${position}. Followed ${position} next pointer${position === 1 ? "" : "s"} from HEAD.`);
            return;
        }
        current = current.next;
        position++;
    }

    highlightedPosition = null;
    render();
    setMessage(`${value} was not found in this linked list.`);
});

render();
setMessage("Example train loaded. Follow the pointers from HEAD to NULL.");
updateTypingPreview();
