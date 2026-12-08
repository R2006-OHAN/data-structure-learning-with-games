const stack = [];
const maxBooks = 100;
let nextBookNumber = 1;

const container = document.getElementById("stack");
const message = document.getElementById("message");
const capacity = document.getElementById("capacity");
const input = document.getElementById("book-title");
const form = document.getElementById("book-form");
const addButton = form.querySelector("button[type='submit']");
const removeButton = document.querySelector(".button-remove");
let isPopping = false;

function render() {
    container.innerHTML = "";

    if (stack.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-stack";
        emptyMessage.textContent = "Your stack is ready for books";
        container.appendChild(emptyMessage);
    } else {
        stack.forEach((book, index) => {
            const element = document.createElement("div");
            element.className = index === stack.length - 1 ? "book book-arrive" : "book";
            element.setAttribute("aria-label", `${book.title}, book ${index + 1} of ${stack.length}`);

            const title = document.createElement("span");
            title.className = "book-title";
            title.textContent = book.title;

            element.appendChild(title);
            container.appendChild(element);
        });
    }

    const bookWord = stack.length === 1 ? "book" : "books";
    capacity.textContent = `${stack.length} / ${maxBooks} ${bookWord}`;
    container.setAttribute("aria-label", `${stack.length} of ${maxBooks} books stacked`);
}

form.addEventListener("submit", event => {
    event.preventDefault();

    if (isPopping) {
        return;
    }

    if (stack.length >= maxBooks) {
        message.textContent = "The stack is full. Pop a book before adding another.";
        return;
    }

    const enteredTitle = input.value.trim();
    const title = enteredTitle || `Book ${nextBookNumber}`;
    stack.push({ title });
    nextBookNumber++;
    input.value = "";
    render();
    message.textContent = `${title} pushed onto the stack. There ${stack.length === 1 ? "is" : "are"} ${stack.length} ${stack.length === 1 ? "book" : "books"} in the stack.`;
    input.focus();
});

function pop() {
    if (isPopping) {
        return;
    }

    if (stack.length === 0) {
        message.textContent = "The stack is empty. Push a book before popping one.";
        return;
    }

    isPopping = true;
    addButton.disabled = true;
    removeButton.disabled = true;

    const topElement = container.lastElementChild;
    const removedBook = stack[stack.length - 1];
    topElement.classList.add("book-popping");
    message.textContent = `${removedBook.title} is being popped from the top...`;

    window.setTimeout(() => {
        stack.pop();
        render();
        message.textContent = `${removedBook.title} popped. The last book added is the first one removed.`;
        isPopping = false;
        addButton.disabled = false;
        removeButton.disabled = false;
    }, 380);
}

function peek() {
    const topBook = stack[stack.length - 1];
    message.textContent = topBook
        ? `${topBook.title} is at the top of the stack.`
        : "The stack is empty. There is no top book yet.";
}

render();
