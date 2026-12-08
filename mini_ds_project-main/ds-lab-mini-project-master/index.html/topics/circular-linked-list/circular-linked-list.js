class SignalNode {
    constructor(name, color, action) {
        this.name = name;
        this.color = color;
        this.action = action;
        this.next = null;
    }
}

const signalCatalog = [
    { name: "Red", color: "red", action: "Stop and wait" },
    { name: "Green", color: "green", action: "Go when the road is clear" },
    { name: "Yellow", color: "yellow", action: "Prepare to stop" },
    { name: "Blue", color: "blue", action: "Demo signal color" },
    { name: "Purple", color: "purple", action: "Demo signal color" },
    { name: "Orange", color: "orange", action: "Demo signal color" }
];

let head = new SignalNode("Red", "red", "Stop and wait");
const green = new SignalNode("Green", "green", "Go when the road is clear");
const yellow = new SignalNode("Yellow", "yellow", "Prepare to stop");
head.next = green;
green.next = yellow;
yellow.next = head;

let tail = yellow;
let currentSignal = head;
let cycleTimer = null;

const sequence = document.getElementById("signal-sequence");
const intersection = document.querySelector(".intersection");
const lightHousing = document.getElementById("light-housing");
const phaseName = document.getElementById("current-signal-name");
const phaseAction = document.getElementById("current-signal-action");
const activeNode = document.getElementById("active-node");
const nextNode = document.getElementById("next-node");
const message = document.getElementById("message");
const autoButton = document.getElementById("auto-button");
const advanceButton = document.getElementById("advance-button");
const resetButton = document.getElementById("reset-button");
const addForm = document.getElementById("add-signal-form");
const addColor = document.getElementById("add-color");
const addButton = addForm.querySelector("button[type='submit']");
const removeForm = document.getElementById("remove-signal-form");
const removeColor = document.getElementById("remove-color");
const removeButton = removeForm.querySelector("button[type='submit']");
const headTarget = document.getElementById("head-target");
const tailTarget = document.getElementById("tail-target");
const introHead = document.getElementById("intro-head");
const cycleCaption = document.getElementById("cycle-caption");

function getSignals() {
    const nodes = [];
    let node = head;

    do {
        nodes.push(node);
        node = node.next;
    } while (node !== head && nodes.length <= signalCatalog.length);

    return nodes;
}

function renderSequence() {
    sequence.innerHTML = "";

    const nodes = getSignals();
    nodes.forEach((node, index) => {
        const card = document.createElement("div");
        card.className = `signal-node color-${node.color}`;
        if (node === currentSignal) {
            card.classList.add("is-current");
        }
        if (node === head) {
            card.classList.add("is-head");
        }
        if (node === tail) {
            card.classList.add("is-tail");
        }
        card.setAttribute("role", "listitem");
        card.setAttribute("aria-label", `${node.name} signal, points to ${node.next.name}${node.next === head ? ", the head node" : ""}`);

        if (node === head || node === tail) {
            const flag = document.createElement("span");
            flag.className = "node-flag";
            flag.textContent = node === head && node === tail
                ? "HEAD · TAIL"
                : node === head ? "HEAD" : "TAIL";
            card.appendChild(flag);
        }

        const lamp = document.createElement("span");
        lamp.className = "node-lamp";
        lamp.setAttribute("aria-hidden", "true");

        const name = document.createElement("span");
        name.className = "node-name";
        name.textContent = node.name.toUpperCase();

        const pointer = document.createElement("span");
        pointer.className = "node-next";
        pointer.textContent = `NEXT → ${node.next === head ? "HEAD" : node.next.name.toUpperCase()}`;

        card.appendChild(lamp);
        card.appendChild(name);
        card.appendChild(pointer);
        sequence.appendChild(card);

        if (node !== tail) {
            const arrow = document.createElement("span");
            arrow.className = "node-arrow";
            arrow.setAttribute("aria-hidden", "true");
            arrow.textContent = "→";
            sequence.appendChild(arrow);
        }
    });

    headTarget.textContent = `HEAD · ${head.name.toUpperCase()}`;
    tailTarget.textContent = `${tail.name.toUpperCase()}.next`;
    introHead.textContent = `HEAD · ${head.name}`;
    cycleCaption.textContent = `HEAD starts at ${head.name}. Follow the arrows in order:`;
    resetButton.textContent = `Reset to ${head.name}`;
    document.querySelector(".return-link").setAttribute(
        "aria-label",
        `${tail.name} next pointer returns to Head ${head.name}`
    );
}

function renderLights() {
    intersection.dataset.signal = currentSignal.color;
    lightHousing.innerHTML = "";

    const nodes = getSignals();
    lightHousing.classList.toggle("many-lights", nodes.length > 3);
    nodes.forEach(node => {
        const light = document.createElement("span");
        light.className = `traffic-light color-${node.color}`;
        light.setAttribute("aria-label", `${node.name} light${node === currentSignal ? ", active" : ""}`);
        light.setAttribute("aria-current", node === currentSignal ? "true" : "false");
        if (node === currentSignal) {
            light.classList.add("is-on");
        }
        lightHousing.appendChild(light);
    });

    const phaseLabels = { red: "STOP", green: "GO", yellow: "CAUTION" };
    phaseName.textContent = `${currentSignal.name.toUpperCase()} · ${phaseLabels[currentSignal.color] || "DEMO"}`;
    phaseAction.textContent = currentSignal.action;
    activeNode.textContent = `${currentSignal.name}${currentSignal === head ? " · HEAD" : ""}`;
    nextNode.textContent = `Next pointer → ${currentSignal.next.name}${currentSignal.next === head ? " · HEAD" : ""}`;
    activeNode.dataset.signal = currentSignal.color;
    phaseName.dataset.signal = currentSignal.color;
}

function renderColorChoices() {
    const nodes = getSignals();
    const usedColors = new Set(nodes.map(node => node.color));
    const previousAddColor = addColor.value;
    const previousRemoveColor = removeColor.value;

    addColor.innerHTML = "";
    const addPlaceholder = document.createElement("option");
    addPlaceholder.value = "";
    addPlaceholder.textContent = "Choose a signal color";
    addColor.appendChild(addPlaceholder);

    signalCatalog.filter(signal => !usedColors.has(signal.color)).forEach(signal => {
        const option = document.createElement("option");
        option.value = signal.color;
        option.textContent = `${signal.name} signal`;
        addColor.appendChild(option);
    });
    addColor.value = usedColors.has(previousAddColor) ? "" : previousAddColor;
    addButton.disabled = addColor.options.length === 1;

    removeColor.innerHTML = "";
    nodes.forEach(node => {
        const option = document.createElement("option");
        option.value = node.color;
        option.textContent = `${node.name}${node === head ? " · HEAD" : node === tail ? " · TAIL" : ""}`;
        removeColor.appendChild(option);
    });
    removeColor.value = nodes.some(node => node.color === previousRemoveColor)
        ? previousRemoveColor
        : currentSignal.color;
    removeButton.disabled = nodes.length <= 1;
}

function render() {
    renderLights();
    renderSequence();
    renderColorChoices();
}

function advanceSignal() {
    const previousSignal = currentSignal;
    currentSignal = currentSignal.next;
    render();

    if (previousSignal === tail) {
        message.textContent = `${previousSignal.name}.next returned to HEAD · ${head.name}. The circular list has completed one full loop.`;
    } else {
        message.textContent = `${previousSignal.name}.next moved to ${currentSignal.name}. ${currentSignal.action}.`;
    }
}

function stopAutoCycle() {
    if (cycleTimer !== null) {
        window.clearInterval(cycleTimer);
        cycleTimer = null;
    }
    autoButton.textContent = "Start auto cycle";
}

addForm.addEventListener("submit", event => {
    event.preventDefault();
    const signal = signalCatalog.find(item => item.color === addColor.value);

    if (!signal) {
        message.textContent = "Choose an available signal color to add.";
        return;
    }

    const newSignal = new SignalNode(signal.name, signal.color, signal.action);
    newSignal.next = head;
    tail.next = newSignal;
    tail = newSignal;
    render();
    message.textContent = `${newSignal.name} added after the old tail. ${tail.name}.next now points back to HEAD · ${head.name}.`;
});

removeForm.addEventListener("submit", event => {
    event.preventDefault();

    const nodes = getSignals();
    if (nodes.length <= 1) {
        message.textContent = "Keep at least one signal node so the circular list can continue.";
        return;
    }

    const removedSignal = nodes.find(node => node.color === removeColor.value);
    if (!removedSignal) {
        message.textContent = "Choose a signal node to remove.";
        return;
    }

    let previous = tail;
    while (previous.next !== removedSignal) {
        previous = previous.next;
    }

    if (removedSignal === head) {
        head = head.next;
        tail.next = head;
    } else {
        previous.next = removedSignal.next;
        if (removedSignal === tail) {
            tail = previous;
        }
    }

    if (currentSignal === removedSignal) {
        currentSignal = removedSignal.next;
    }

    render();
    message.textContent = `${removedSignal.name} removed. ${tail.name}.next still points to HEAD · ${head.name}.`;
});

advanceButton.addEventListener("click", advanceSignal);

autoButton.addEventListener("click", () => {
    if (cycleTimer !== null) {
        stopAutoCycle();
        message.textContent = `${currentSignal.name} is held. Use Advance to continue the cycle.`;
        return;
    }

    cycleTimer = window.setInterval(advanceSignal, 1600);
    autoButton.textContent = "Pause auto cycle";
    message.textContent = "Automatic signal cycle started. Each node follows its next pointer.";
});

resetButton.addEventListener("click", () => {
    stopAutoCycle();
    currentSignal = head;
    render();
    message.textContent = `Reset to ${head.name} at HEAD. The tail still points back to the head node.`;
});

render();
