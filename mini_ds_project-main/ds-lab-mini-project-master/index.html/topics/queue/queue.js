const queue = [
    { name: "Sam" },
    { name: "Jordan" }
];
const maxQueueSize = 10;
let nextVisitorNumber = 4;
let nextTicketNumber = 102;
let lastServed = { name: "Alex", ticket: "T-101" };
let isServing = false;

const container = document.getElementById("queue");
const servingPerson = document.getElementById("serving-person");
const issuedTicket = document.getElementById("issued-ticket");
const queueSize = document.getElementById("queue-size");
const message = document.getElementById("message");
const form = document.getElementById("visitor-form");
const input = document.getElementById("visitor-name");
const dequeueButton = document.getElementById("dequeue-button");

function renderCounter() {
    servingPerson.innerHTML = "";

    if (!lastServed) {
        servingPerson.textContent = "Waiting for the first visitor";
        issuedTicket.textContent = "NO TICKET YET";
        return;
    }

    const avatar = document.createElement("div");
    avatar.className = "counter-avatar";

    const head = document.createElement("span");
    head.className = "person-head";

    const body = document.createElement("span");
    body.className = "person-body";

    avatar.appendChild(head);
    avatar.appendChild(body);

    const name = document.createElement("span");
    name.className = "served-name";
    name.textContent = lastServed.name;

    servingPerson.appendChild(avatar);
    servingPerson.appendChild(name);
    issuedTicket.textContent = lastServed.ticket;
}

function renderQueue() {
    container.innerHTML = "";

    if (queue.length === 0) {
        const emptyLine = document.createElement("p");
        emptyLine.className = "empty-line";
        emptyLine.textContent = "The line is empty. Enqueue the first visitor!";
        container.appendChild(emptyLine);
    } else {
        queue.forEach((visitor, index) => {
            const card = document.createElement("div");
            card.className = index === 0 ? "customer-card is-next" : "customer-card";
            card.setAttribute("role", "listitem");
            card.setAttribute("aria-label", `${visitor.name}, position ${index + 1} in line`);

            if (index === 0) {
                const badge = document.createElement("span");
                badge.className = "next-badge";
                badge.textContent = "NEXT UP";
                card.appendChild(badge);
            }

            const avatar = document.createElement("div");
            avatar.className = "person-avatar";

            const head = document.createElement("span");
            head.className = "person-head";

            const body = document.createElement("span");
            body.className = "person-body";

            avatar.appendChild(head);
            avatar.appendChild(body);

            const name = document.createElement("span");
            name.className = "customer-name";
            name.textContent = visitor.name;

            const position = document.createElement("span");
            position.className = "line-position";
            position.textContent = index === 0 ? "At the front" : `Wait #${index + 1}`;

            card.appendChild(avatar);
            card.appendChild(name);
            card.appendChild(position);
            container.appendChild(card);
        });
    }

    const visitorWord = queue.length === 1 ? "visitor" : "visitors";
    queueSize.textContent = `${queue.length} / ${maxQueueSize} ${visitorWord}`;
    container.setAttribute("aria-label", `${queue.length} people waiting in line`);
}

function render() {
    renderCounter();
    renderQueue();
}

form.addEventListener("submit", event => {
    event.preventDefault();

    if (queue.length >= maxQueueSize) {
        message.textContent = "The line is full. Serve someone before adding another visitor.";
        return;
    }

    const enteredName = input.value.trim();
    const name = enteredName || `Visitor ${nextVisitorNumber}`;
    queue.push({ name });
    nextVisitorNumber++;
    input.value = "";
    renderQueue();
    message.textContent = `${name} joined the back of the line. ${queue[0].name} is still next.`;
    input.focus();
});

function dequeue() {
    if (isServing) {
        return;
    }

    if (queue.length === 0) {
        message.textContent = "The line is empty. Enqueue a visitor before issuing a ticket.";
        return;
    }

    isServing = true;
    dequeueButton.disabled = true;

    const nextVisitor = queue[0];
    const ticket = `T-${String(nextTicketNumber).padStart(3, "0")}`;
    const nextCard = container.firstElementChild;
    nextCard.classList.add("is-serving");
    message.textContent = `${nextVisitor.name} is at the counter collecting ticket ${ticket}...`;

    window.setTimeout(() => {
        queue.shift();
        lastServed = { name: nextVisitor.name, ticket };
        nextTicketNumber++;
        render();
        const nextMessage = queue.length
            ? `${nextVisitor.name} collected ${ticket}. ${queue[0].name} is next in line.`
            : `${nextVisitor.name} collected ${ticket}. The line is now empty.`;
        message.textContent = nextMessage;
        isServing = false;
        dequeueButton.disabled = false;
    }, 500);
}

function front() {
    if (isServing) {
        message.textContent = "A ticket is being issued. Please wait a moment.";
        return;
    }

    message.textContent = queue.length
        ? `${queue[0].name} is at the front and will collect the next ticket.`
        : "The line is empty. Enqueue a visitor to see who is next.";
}

render();
message.textContent = `${lastServed.name} collected ${lastServed.ticket}. ${queue[0].name} is next in line.`;
