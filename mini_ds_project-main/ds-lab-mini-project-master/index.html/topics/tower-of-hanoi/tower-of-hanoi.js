
let towers = [[], [], []];
let moves = 0;
let totalDisks = 3;

function start() {
    totalDisks = Number(document.getElementById("disks").value);

    if (!Number.isInteger(totalDisks) || totalDisks < 1 || totalDisks > 7) {
        alert("Choose between 1 and 7 disks.");
        return;
    }

    towers = [[], [], []];
    moves = 0;

    for (let i = totalDisks; i >= 1; i--) {
        towers[0].push(i);
    }

    render();
    document.getElementById("message").textContent =
        "Minimum moves: " + (2 ** totalDisks - 1);
}

function render() {
    const container = document.getElementById("towers");
    container.innerHTML = "";

    ["A", "B", "C"].forEach((name, index) => {
        const tower = document.createElement("div");
        tower.className = "tower";
        tower.innerHTML = "<h3>Tower " + name + "</h3>";

        towers[index].forEach(size => {
            const disk = document.createElement("div");
            disk.className = "disk";
            disk.style.width = (size * 25 + 30) + "px";
            disk.textContent = size;
            tower.appendChild(disk);
        });

        const button = document.createElement("button");
        button.textContent = "Select " + name;
        button.onclick = () => selectTower(index);
        tower.appendChild(button);

        container.appendChild(tower);
    });
}

let selected = null;

function selectTower(index) {
    if (selected === null) {
        if (!towers[index].length) return;

        selected = index;
        document.getElementById("message").textContent =
            "Now select the destination tower.";
        return;
    }

    if (selected === index) {
        selected = null;
        return;
    }

    const disk = towers[selected][towers[selected].length - 1];
    const destination = towers[index];

    if (destination.length &&
        destination[destination.length - 1] < disk) {
        document.getElementById("message").textContent =
            "Invalid move! A larger disk cannot go on a smaller disk.";
        selected = null;
        return;
    }

    destination.push(towers[selected].pop());
    moves++;
    selected = null;
    render();

    document.getElementById("message").textContent =
        "Moves: " + moves;

    if (towers[2].length === totalDisks) {
        document.getElementById("message").textContent =
            "Congratulations! Puzzle completed in " + moves + " moves.";
    }
}

start();
