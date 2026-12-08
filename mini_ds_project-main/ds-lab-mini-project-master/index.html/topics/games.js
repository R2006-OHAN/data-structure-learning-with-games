const gameCatalog = [
    { id: "stack", title: "Pancake Tower Rush", icon: "🥞", category: "Stack · LIFO", color: "orange", description: "Stack pancakes in reverse so they reach the guest in the requested order." },
    { id: "queue", title: "Drive-Through Express", icon: "🚙", category: "Queue · FIFO", color: "teal", description: "Keep one lane moving: the first vehicle in is the first one served." },
    { id: "linked", title: "Treasure Hunt Train", icon: "🚂", category: "Linked list", color: "blue", description: "Follow each car's next pointer, then couple or detach a cargo car." },
    { id: "circular", title: "Hot Potato Orbit", icon: "🪐", category: "Circular list", color: "purple", description: "Pass the energy core around a ring with no NULL at the end." },
    { id: "hanoi", title: "Temple of the Disks", icon: "🛕", category: "Recursion", color: "pink", description: "Move every disk to the far peg without placing a large disk on a small one." },
    { id: "sparse", title: "Deep Space Scanner", icon: "🛰️", category: "Sparse matrix", color: "green", description: "Find the non-zero beacons and encode them as row, column, value." },
    { id: "tree", title: "Branch Builder", icon: "🌳", category: "Binary tree", color: "green", description: "Grow a two-child tree and inspect its height, leaves, and shape." },
    { id: "bst", title: "High-Low Detective", icon: "🕵️", category: "Binary search tree", color: "blue", description: "Use smaller-goes-left and larger-goes-right clues to find a suspect." },
    { id: "traversal", title: "Drone Route Planner", icon: "🚁", category: "Tree traversal", color: "yellow", description: "Collect every package in the selected traversal order." },
    { id: "avl", title: "Tightrope Balancer", icon: "⚖️", category: "AVL tree", color: "red", description: "Read balance factors and rotate an unbalanced search tree back into shape." }
];

const gamesGrid = document.getElementById("games-grid");
const gamePlayer = document.getElementById("game-player");
const gameView = document.getElementById("game-view");
const playerTitle = document.getElementById("player-title");
const playerCategory = document.getElementById("player-category");
const playerDescription = document.getElementById("player-description");
let activeGame = null;
let gameStates = createGameStates();

function createGameStates() {
    return {
        stack: {
            orders: [
                ["Strawberry", "Blueberry", "Banana"],
                ["Honey", "Peach", "Chocolate"],
                ["Blueberry", "Banana", "Strawberry"]
            ],
            orderIndex: 0,
            pile: [],
            delivered: [],
            message: "Push the order in reverse, then pop each pancake onto the guest's plate.",
            messageType: ""
        },
        queue: {
            vehicles: [],
            nextNumber: 1,
            capacity: 5,
            message: "The front vehicle is served first. The rear is where new vehicles join.",
            messageType: ""
        },
        linked: {
            cars: ["Engine", "Gold", "Mail", "Caboose"],
            current: 0,
            message: "Mini-mission: find and detach the Gold car without losing the Caboose.",
            messageType: ""
        },
        circular: {
            robots: ["Nova", "Pip", "Zed", "Mochi"],
            current: 0,
            rounds: 0,
            nextNumber: 1,
            message: "The last robot points back to the head. Step around the ring or insert a new robot.",
            messageType: ""
        },
        hanoi: makeHanoiState(3),
        sparse: {
            targets: [
                { row: 1, col: 3, value: "A" },
                { row: 2, col: 8, value: "B" },
                { row: 5, col: 1, value: "C" },
                { row: 7, col: 6, value: "D" },
                { row: 9, col: 4, value: "E" }
            ],
            encoded: [],
            message: "Scan the glowing beacons. Zero cells take no space in the compact coordinate list.",
            messageType: ""
        },
        tree: {
            root: { value: 1, left: null, right: null },
            message: "Add children to build a tree. A node can have at most one left and one right child.",
            messageType: ""
        },
        bst: makeBstState(),
        traversal: {
            mode: "inorder",
            collected: [],
            root: makeTraversalTree(),
            message: "Choose nodes in the selected traversal order. An incorrect pick resets the route.",
            messageType: ""
        },
        avl: makeAvlState()
    };
}

function makeHanoiState(diskCount) {
    return {
        diskCount,
        pegs: [Array.from({ length: diskCount }, (_, index) => diskCount - index), [], []],
        moves: 0,
        message: "Move the full tower to the far peg. A larger disk can never sit on a smaller disk.",
        messageType: ""
    };
}

function makeBstNode(value) {
    return { value, left: null, right: null };
}

function insertBstNode(root, value) {
    if (!root) {
        return makeBstNode(value);
    }

    if (value < root.value) {
        root.left = insertBstNode(root.left, value);
    } else if (value > root.value) {
        root.right = insertBstNode(root.right, value);
    }
    return root;
}

function makeBstState() {
    const root = [50, 25, 75, 12, 37, 62, 87]
        .reduce((tree, value) => insertBstNode(tree, value), null);
    return {
        root,
        current: root,
        target: 62,
        guesses: 0,
        done: false,
        message: "Start at the root and follow the smaller-left, larger-right rule to find 62.",
        messageType: ""
    };
}

function makeTraversalTree() {
    return {
        value: 8,
        left: { value: 4, left: { value: 2, left: null, right: null }, right: { value: 6, left: null, right: null } },
        right: { value: 12, left: { value: 10, left: null, right: null }, right: { value: 14, left: null, right: null } }
    };
}

function makeAvlNode(value) {
    return { value, left: null, right: null, height: 1 };
}

function updateAvlHeight(node) {
    if (node) {
        node.height = 1 + Math.max(avlHeight(node.left), avlHeight(node.right));
    }
    return node;
}

function avlHeight(node) {
    return node ? node.height : 0;
}

function balanceFactor(node) {
    return node ? avlHeight(node.left) - avlHeight(node.right) : 0;
}

function makeAvlState() {
    const root = makeAvlNode(30);
    root.left = makeAvlNode(20);
    root.left.left = makeAvlNode(10);
    updateAvlHeight(root.left);
    updateAvlHeight(root);
    return {
        root,
        message: "The 30 node is left-heavy by two. Try a right rotation at pivot 30.",
        messageType: ""
    };
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function feedback(state) {
    const type = state.messageType ? ` ${state.messageType}` : "";
    return `<p class="feedback${type}" role="status" aria-live="polite">${escapeHtml(state.message)}</p>`;
}

function renderGameCards() {
    gamesGrid.innerHTML = gameCatalog.map(game => `
        <article class="game-card" data-color="${game.color}">
            <div class="card-top">
                <span class="game-icon" aria-hidden="true">${game.icon}</span>
                <span class="game-category">${game.category}</span>
            </div>
            <h3>${game.title}</h3>
            <p>${game.description}</p>
            <button class="play-game" type="button" data-open-game="${game.id}">
                Play this game <span aria-hidden="true">→</span>
            </button>
        </article>
    `).join("");
    document.getElementById("game-count").textContent = `${gameCatalog.length} mini-games`;
}

function openGame(id) {
    activeGame = gameCatalog.find(game => game.id === id);
    if (!activeGame) {
        return;
    }
    const state = gameStates[id];
    playerTitle.textContent = activeGame.title;
    playerCategory.textContent = activeGame.category;
    playerDescription.textContent = activeGame.description;
    gamePlayer.style.setProperty("--game-accent", getComputedStyle(document.querySelector(`[data-open-game="${id}"]`).closest(".game-card")).getPropertyValue("--card-accent").trim());
    gamePlayer.hidden = false;
    renderActiveGame();
    gamePlayer.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderActiveGame() {
    if (!activeGame) {
        return;
    }

    const renderers = {
        stack: renderStackGame,
        queue: renderQueueGame,
        linked: renderLinkedGame,
        circular: renderCircularGame,
        hanoi: renderHanoiGame,
        sparse: renderSparseGame,
        tree: renderBinaryTreeGame,
        bst: renderBstGame,
        traversal: renderTraversalGame,
        avl: renderAvlGame
    };
    gameView.innerHTML = renderers[activeGame.id]();
}

function renderStackGame() {
    const state = gameStates.stack;
    const target = state.orders[state.orderIndex];
    const delivered = state.delivered;
    const pile = state.pile.map((item, index) => `
        <div class="pancake">
            ${escapeHtml(item)}${index === state.pile.length - 1 ? '<span class="top-tag">TOP</span>' : ""}
        </div>
    `).join("");
    const order = target.map((item, index) => `
        <div class="order-step${delivered[index] === item ? " done" : ""}">
            ${index + 1}. ${escapeHtml(item)} ${delivered[index] === item ? "✓" : ""}
        </div>
    `).join("");
    const toppings = ["Strawberry", "Blueberry", "Banana", "Honey", "Peach", "Chocolate"];

    return `
        <div class="game-board">
            <div class="mission-card">
                <span class="eyebrow-label">Guest order · serve top to bottom</span>
                <div class="pill-row">${target.map((item, index) => `<span class="pill">${index + 1}. ${escapeHtml(item)}</span>`).join("")}</div>
                <p style="margin-top:8px">Because a stack is LIFO, push this order in reverse.</p>
            </div>
            <div class="stack-and-order">
                <div class="stack-well" aria-label="Pancake stack, capacity five">${pile || '<span class="null-node">Empty stack</span>'}</div>
                <div class="delivery-order">
                    <span class="eyebrow-label">Guest's plate · ${delivered.length}/${target.length}</span>
                    ${order}
                    <span class="stat-chip">Stack capacity <strong>${state.pile.length}/5</strong></span>
                </div>
            </div>
            <div class="game-controls">
                <form class="game-form" data-form="stack-push">
                    <label class="visually-hidden" for="topping-choice">Choose pancake topping</label>
                    <select id="topping-choice" name="topping">
                        ${toppings.map(item => `<option>${item}</option>`).join("")}
                    </select>
                    <button class="primary" type="submit">Push onto stack</button>
                    <button class="game-button" type="button" data-action="stack-pop">Pop to plate</button>
                    <button class="game-button" type="button" data-action="stack-peek">Peek</button>
                    <button class="game-button" type="button" data-action="stack-new-order">New order</button>
                </form>
            </div>
            ${feedback(state)}
        </div>
    `;
}

function renderQueueGame() {
    const state = gameStates.queue;
    const vehicles = state.vehicles.map((vehicle, index) => `
        <div class="queue-car">
            ${index === 0 ? '<span class="pointer-label pointer-front">FRONT</span>' : ""}
            ${index === state.vehicles.length - 1 ? '<span class="pointer-label pointer-rear">REAR</span>' : ""}
            ${escapeHtml(vehicle)}
        </div>
    `).join('<span class="train-arrow" aria-hidden="true">→</span>');

    return `
        <div class="game-board">
            <div class="mission-card">
                <span class="eyebrow-label">Single-lane checkpoint · capacity ${state.capacity}</span>
                <p>Enqueue at the rear. Dequeue from the front. No cutting the line: FIFO keeps the order fair.</p>
            </div>
            <div class="queue-lane" aria-label="Vehicle queue">
                ${vehicles || '<span class="null-node">Queue empty</span>'}
            </div>
            <div class="stat-row">
                <span class="stat-chip">Front <strong>${state.vehicles[0] ? escapeHtml(state.vehicles[0]) : "—"}</strong></span>
                <span class="stat-chip">Rear <strong>${state.vehicles[state.vehicles.length - 1] ? escapeHtml(state.vehicles[state.vehicles.length - 1]) : "—"}</strong></span>
                <span class="stat-chip">Waiting <strong>${state.vehicles.length}/${state.capacity}</strong></span>
            </div>
            <div class="game-controls">
                <form class="game-form" data-form="queue-enqueue">
                    <label class="visually-hidden" for="vehicle-choice">Vehicle to add</label>
                    <select id="vehicle-choice" name="vehicle">
                        <option>Car</option><option>Taxi</option><option>Van</option><option>Bus</option><option>Bike</option>
                    </select>
                    <button class="primary" type="submit">Enqueue at rear</button>
                    <button class="game-button" type="button" data-action="queue-dequeue">Dequeue front</button>
                </form>
            </div>
            ${feedback(state)}
        </div>
    `;
}

function renderLinkedGame() {
    const state = gameStates.linked;
    const cars = state.cars.map((car, index) => `
        <div class="train-car${index === 0 ? " is-engine" : ""}${index === state.current ? " is-current" : ""}">
            ${index === state.current ? '<span class="pointer-label pointer-rear">CURRENT</span>' : ""}
            ${escapeHtml(car)}
        </div>
        <span class="train-arrow" aria-hidden="true">→</span>
    `).join("");
    const pointer = state.current === null ? "NULL" : state.cars[state.current] || "NULL";
    return `
        <div class="game-board">
            <div class="mission-card">
                <span class="eyebrow-label">Mini-objective</span>
                <strong>Detach the Gold car without dropping the Caboose.</strong>
                <p>Only follow the current car's next pointer to move through this one-way train.</p>
            </div>
            <div class="train-track" aria-label="One-way train of linked nodes">
                ${cars || '<span class="null-node">Empty train</span>'}
                <span class="null-node">${state.current === null ? "CURRENT → " : ""}NULL</span>
            </div>
            <div class="stat-row">
                <span class="stat-chip">HEAD <strong>${escapeHtml(state.cars[0] || "NULL")}</strong></span>
                <span class="stat-chip">Current pointer <strong>${escapeHtml(pointer)}</strong></span>
                <span class="stat-chip">Tail.next <strong>NULL</strong></span>
            </div>
            <div class="game-controls">
                <form class="game-form" data-form="train-insert">
                    <label class="visually-hidden" for="cargo-name">Cargo name</label>
                    <input id="cargo-name" name="cargo" maxlength="18" placeholder="New cargo name" required>
                    <button class="primary" type="submit">Insert after current</button>
                    <button class="game-button" type="button" data-action="train-next">Traverse next</button>
                    <button class="game-button danger" type="button" data-action="train-delete">Delete current</button>
                    <button class="game-button" type="button" data-action="train-head">Return to HEAD</button>
                </form>
            </div>
            ${feedback(state)}
        </div>
    `;
}

function renderCircularGame() {
    const state = gameStates.circular;
    const robots = state.robots.map((robot, index) => `
        <div class="orbit-robot${index === state.current ? " is-current" : ""}">
            ${index === state.current ? '<span class="pointer-label">CORE</span>' : ""}
            ${escapeHtml(robot)}
            <small>next → ${escapeHtml(state.robots[(index + 1) % state.robots.length])}</small>
        </div>
        ${index < state.robots.length - 1 ? '<span class="train-arrow" aria-hidden="true">→</span>' : ""}
    `).join("");

    return `
        <div class="game-board">
            <div class="mission-card">
                <span class="eyebrow-label">Closed loop arena</span>
                <p>Step Forward to pass the core. Eliminate the current robot or insert a new one after it. The tail always points to HEAD.</p>
            </div>
            <div class="orbit-lane" aria-label="Circular ring of robots">
                ${robots}
                <span class="loop-back">TAIL.next ↶ HEAD</span>
            </div>
            <div class="stat-row">
                <span class="stat-chip">HEAD <strong>${escapeHtml(state.robots[0])}</strong></span>
                <span class="stat-chip">Current <strong>${escapeHtml(state.robots[state.current])}</strong></span>
                <span class="stat-chip">Full rotations <strong>${state.rounds}</strong></span>
                <span class="stat-chip">Robots <strong>${state.robots.length}</strong></span>
            </div>
            <div class="game-controls">
                <form class="game-form" data-form="circle-insert">
                    <label class="visually-hidden" for="robot-name">Robot name</label>
                    <input id="robot-name" name="robot" maxlength="14" placeholder="New robot name" required>
                    <button class="primary" type="submit">Insert after current</button>
                    <button class="game-button" type="button" data-action="circle-step">Step forward</button>
                    <button class="game-button danger" type="button" data-action="circle-eliminate">Eliminate current</button>
                </form>
            </div>
            ${feedback(state)}
        </div>
    `;
}

function renderHanoiGame() {
    const state = gameStates.hanoi;
    const pegNames = ["Start", "Storage", "Goal"];
    const pegs = state.pegs.map((peg, index) => `
        <div>
            <div class="hanoi-peg" aria-label="${pegNames[index]} peg">
                ${peg.map(disk => `<div class="hanoi-disk" data-disk="${disk}" style="width:${34 + disk * 13}px">Disk ${disk}</div>`).join("")}
            </div>
            <div class="peg-label">${pegNames[index]}</div>
        </div>
    `).join("");
    const optimalMoves = (2 ** state.diskCount) - 1;
    const complete = state.pegs[2].length === state.diskCount;

    return `
        <div class="game-board">
            <div class="mission-card">
                <span class="eyebrow-label">Temple rule</span>
                <p>Move every disk to Goal. You may move only the top disk, and a larger disk may never sit on a smaller one.</p>
            </div>
            <div class="hanoi-board" aria-label="Three pegs and disks">${pegs}</div>
            <div class="stat-row">
                <span class="stat-chip">Moves <strong>${state.moves}</strong></span>
                <span class="stat-chip">Par for ${state.diskCount} disks <strong>${optimalMoves}</strong></span>
                <span class="stat-chip">Disks <strong>${state.diskCount}</strong></span>
            </div>
            <form class="game-form" data-form="hanoi-move">
                <label class="visually-hidden" for="hanoi-from">Move disk from</label>
                <select id="hanoi-from" name="from"><option value="0">From Start</option><option value="1">From Storage</option><option value="2">From Goal</option></select>
                <label class="visually-hidden" for="hanoi-to">Move disk to</label>
                <select id="hanoi-to" name="to"><option value="2">To Goal</option><option value="1">To Storage</option><option value="0">To Start</option></select>
                <button class="primary" type="submit">Move top disk</button>
                <label for="hanoi-count" class="eyebrow-label" style="margin:0 0 0 8px">Disks</label>
                <select id="hanoi-count" name="count">${[3, 4, 5, 6, 7, 8].map(count => `<option value="${count}"${count === state.diskCount ? " selected" : ""}>${count}</option>`).join("")}</select>
                <button type="submit" name="restart" value="yes">New tower</button>
            </form>
            ${complete ? '<p class="feedback success">Temple cleared! You moved every disk to the Goal peg.</p>' : feedback(state)}
        </div>
    `;
}

function renderSparseGame() {
    const state = gameStates.sparse;
    const encodedKeys = new Set(state.encoded.map(cell => `${cell.row}-${cell.col}`));
    const beacons = new Map(state.targets.map(cell => [`${cell.row}-${cell.col}`, cell]));
    let cells = "";

    for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 10; col++) {
            const key = `${row}-${col}`;
            const beacon = beacons.get(key);
            const scanned = encodedKeys.has(key);
            cells += `<button class="radar-cell${beacon ? " beacon" : ""}${scanned ? " scanned" : ""}" type="button" data-action="sparse-scan" data-row="${row}" data-col="${col}" aria-label="Sector row ${row}, column ${col}${beacon ? `, beacon ${beacon.value}` : ", empty"}">${scanned ? "✓" : beacon ? "✦" : "0"}</button>`;
        }
    }

    const rows = state.encoded.map(cell => `<tr><td>${cell.row}</td><td>${cell.col}</td><td>${cell.value}</td></tr>`).join("");
    const savedPercent = Math.round((state.encoded.length / state.targets.length) * 85);

    return `
        <div class="game-board">
            <div class="mission-card">
                <span class="eyebrow-label">Deep-space scan · 100 × 100 sector</span>
                <p>This 10 × 10 radar window previews the sector. Select each glowing beacon to record its coordinate and value; zeros are skipped.</p>
            </div>
            <div class="radar-layout">
                <div>
                    <span class="eyebrow-label">Radar preview · click the beacons</span>
                    <div class="radar-grid">${cells}</div>
                </div>
                <div class="play-card">
                    <strong>Compressed coordinate list</strong>
                    <table class="coordinate-table">
                        <thead><tr><th>Row</th><th>Column</th><th>Signal</th></tr></thead>
                        <tbody>${rows || '<tr><td colspan="3">No beacons logged yet</td></tr>'}</tbody>
                    </table>
                    <p style="margin-top:8px">${state.encoded.length}/${state.targets.length} beacons logged · ${savedPercent}% of preview cells skipped.</p>
                    <div class="memory-track" aria-label="${savedPercent}% memory saved"><div class="memory-fill" style="width:${savedPercent}%"></div></div>
                </div>
            </div>
            ${state.encoded.length === state.targets.length
                ? '<p class="feedback success">All beacons recorded. The sparse representation stores only non-zero coordinates.</p>'
                : feedback(state)}
        </div>
    `;
}

function collectTreeNodes(root, result = []) {
    if (!root) {
        return result;
    }
    result.push(root);
    collectTreeNodes(root.left, result);
    collectTreeNodes(root.right, result);
    return result;
}

function treeHeight(root) {
    return root ? 1 + Math.max(treeHeight(root.left), treeHeight(root.right)) : 0;
}

function countLeaves(root) {
    if (!root) {
        return 0;
    }
    if (!root.left && !root.right) {
        return 1;
    }
    return countLeaves(root.left) + countLeaves(root.right);
}

function isFullTree(root) {
    if (!root) {
        return true;
    }
    if (Boolean(root.left) !== Boolean(root.right)) {
        return false;
    }
    return isFullTree(root.left) && isFullTree(root.right);
}

function isCompleteTree(root) {
    if (!root) {
        return true;
    }
    const queue = [root];
    let foundGap = false;
    while (queue.length) {
        const node = queue.shift();
        for (const child of [node.left, node.right]) {
            if (child) {
                if (foundGap) {
                    return false;
                }
                queue.push(child);
            } else {
                foundGap = true;
            }
        }
    }
    return true;
}

function renderTreeHtml(node, options = {}) {
    if (!node) {
        return '<span class="tree-empty">·</span>';
    }
    const currentClass = options.currentValue === node.value ? " current" : "";
    const factor = options.balance ? `<span class="balance-badge${Math.abs(balanceFactor(node)) > 1 ? " danger" : ""}">BF ${balanceFactor(node) > 0 ? "+" : ""}${balanceFactor(node)}</span>` : "";
    let children = "";
    if (node.left || node.right || options.showEmpty) {
        children = `
            <ul>
                <li>${renderTreeHtml(node.left, options)}</li>
                <li>${renderTreeHtml(node.right, options)}</li>
            </ul>
        `;
    }
    return `<span class="tree-node${currentClass}">${escapeHtml(node.value)}${factor}</span>${children}`;
}

function renderBinaryTreeGame() {
    const state = gameStates.tree;
    const nodes = collectTreeNodes(state.root);
    const parents = nodes.map(node => `<option value="${escapeHtml(node.value)}">${escapeHtml(node.value)}</option>`).join("");
    const full = isFullTree(state.root);
    const complete = isCompleteTree(state.root);
    const goalMet = treeHeight(state.root) === 3 && countLeaves(state.root) === 4;

    return `
        <div class="game-board">
            <div class="mission-card">
                <span class="eyebrow-label">Build objective</span>
                <strong>Create height 3 with exactly 4 leaves.</strong>
                <p>Choose an existing parent and an empty left or right socket. Each node has at most two children.</p>
            </div>
            <div class="tree-scroll"><ul class="tree-visual"><li>${renderTreeHtml(state.root, { showEmpty: true })}</li></ul></div>
            <div class="tree-properties">
                <span class="property-badge">Height <strong>${treeHeight(state.root)}</strong></span>
                <span class="property-badge">Leaves <strong>${countLeaves(state.root)}</strong></span>
                <span class="property-badge ${full ? "good" : "bad"}">Full tree <strong>${full ? "Yes" : "Not yet"}</strong></span>
                <span class="property-badge ${complete ? "good" : "bad"}">Complete <strong>${complete ? "Yes" : "Not yet"}</strong></span>
            </div>
            <form class="game-form" data-form="tree-add">
                <label class="visually-hidden" for="tree-parent">Parent node</label>
                <select id="tree-parent" name="parent">${parents}</select>
                <label class="visually-hidden" for="tree-side">Child side</label>
                <select id="tree-side" name="side"><option value="left">Left child</option><option value="right">Right child</option></select>
                <label class="visually-hidden" for="tree-value">New node value</label>
                <input id="tree-value" name="value" type="number" placeholder="Node value" required>
                <button class="primary" type="submit">Attach branch</button>
            </form>
            ${goalMet ? '<p class="feedback success">Goal complete: height 3 and four leaves. Both child sockets are shown for every branch.</p>' : feedback(state)}
        </div>
    `;
}

function bstNodeCount(root) {
    return collectTreeNodes(root).length;
}

function renderBstGame() {
    const state = gameStates.bst;
    const budget = treeHeight(state.root);
    const buttonsDisabled = state.done ? " disabled" : "";

    return `
        <div class="game-board">
            <div class="mission-card">
                <span class="eyebrow-label">Find the hidden suspect</span>
                <strong>Target: ${state.target} · Current junction: ${state.current ? state.current.value : "none"}</strong>
                <p>At each guard, choose Left if the target is smaller or Right if it is larger. Exact match catches the suspect.</p>
            </div>
            <div class="tree-scroll"><ul class="tree-visual"><li>${renderTreeHtml(state.root, { currentValue: state.current && state.current.value })}</li></ul></div>
            <div class="stat-row">
                <span class="stat-chip">Steps <strong>${state.guesses}/${budget}</strong></span>
                <span class="stat-chip">Safehouses <strong>${bstNodeCount(state.root)}</strong></span>
                <span class="stat-chip">Sorted rule <strong>Left &lt; Node &lt; Right</strong></span>
            </div>
            <div class="game-controls">
                <div class="game-form">
                    <button class="primary game-button" type="button" data-action="bst-step" data-direction="left"${buttonsDisabled}>Compare &amp; go left</button>
                    <button class="primary game-button" type="button" data-action="bst-step" data-direction="right"${buttonsDisabled}>Compare &amp; go right</button>
                    <button class="game-button" type="button" data-action="bst-next">New target</button>
                </div>
                <form class="game-form" data-form="bst-insert">
                    <label class="visually-hidden" for="suspect-value">Insert suspect number</label>
                    <input id="suspect-value" name="value" type="number" placeholder="Add suspect number" required>
                    <button type="submit">Insert suspect</button>
                </form>
            </div>
            ${feedback(state)}
        </div>
    `;
}

function traversalOrder(root, mode, result = []) {
    if (!root) {
        return result;
    }
    if (mode === "preorder") {
        result.push(root.value);
    }
    traversalOrder(root.left, mode, result);
    if (mode === "inorder") {
        result.push(root.value);
    }
    traversalOrder(root.right, mode, result);
    if (mode === "postorder") {
        result.push(root.value);
    }
    return result;
}

function renderTraversalGame() {
    const state = gameStates.traversal;
    const values = collectTreeNodes(state.root).map(node => node.value);
    const order = traversalOrder(state.root, state.mode);
    const complete = state.collected.length === order.length;

    return `
        <div class="game-board">
            <div class="mission-card">
                <span class="eyebrow-label">Drone collection route</span>
                <p>Select the package nodes in the order required by the traversal mode. A wrong pick resets the collected route.</p>
            </div>
            <div class="tree-scroll"><ul class="tree-visual"><li>${renderTreeHtml(state.root)}</li></ul></div>
            <div class="game-form">
                <label for="traversal-mode" class="eyebrow-label" style="margin:0">Mission order</label>
                <select id="traversal-mode" class="game-select">
                    <option value="preorder"${state.mode === "preorder" ? " selected" : ""}>Preorder · Root, Left, Right</option>
                    <option value="inorder"${state.mode === "inorder" ? " selected" : ""}>Inorder · Left, Root, Right</option>
                    <option value="postorder"${state.mode === "postorder" ? " selected" : ""}>Postorder · Left, Right, Root</option>
                </select>
            </div>
            <div class="traversal-nodes" aria-label="Click a tree node in traversal order">
                ${values.map(value => `<button class="traversal-node${state.collected.includes(value) ? " done" : ""}" type="button" data-action="traversal-pick" data-value="${value}"${complete ? " disabled" : ""}>${value}</button>`).join("")}
            </div>
            <div class="play-card">
                <strong>Output tape</strong>
                <div class="output-tape">${state.collected.map(value => `<span class="output-value">${value}</span>`).join("") || '<span class="tree-empty">Packages collected appear here</span>'}</div>
            </div>
            ${complete ? '<p class="feedback success">Route complete! Every package was collected in the selected traversal order.</p>' : feedback(state)}
        </div>
    `;
}

function renderAvlGame() {
    const state = gameStates.avl;
    const nodes = collectTreeNodes(state.root);
    const pivotOptions = nodes.map(node => `<option value="${node.value}">${node.value}</option>`).join("");
    const dangerNodes = nodes.filter(node => Math.abs(balanceFactor(node)) > 1);
    const dangerText = dangerNodes.length
        ? `Unbalanced pivot${dangerNodes.length > 1 ? "s" : ""}: ${dangerNodes.map(node => node.value).join(", ")}`
        : "Every node is balanced (|BF| ≤ 1).";

    return `
        <div class="game-board">
            <div class="mission-card">
                <span class="eyebrow-label">Restore the mobile</span>
                <strong>${escapeHtml(dangerText)}</strong>
                <p>Balance factor = height(left) − height(right). Rotate the selected pivot; for a left-heavy node, rotate right.</p>
            </div>
            <div class="tree-scroll"><ul class="tree-visual"><li>${renderTreeHtml(state.root, { balance: true })}</li></ul></div>
            <form class="game-form" data-form="avl-insert">
                <label class="visually-hidden" for="avl-value">Insert a weight</label>
                <input id="avl-value" name="value" type="number" placeholder="Insert a weight" required>
                <button class="primary" type="submit">Insert weight</button>
            </form>
            <div class="game-form">
                <label class="visually-hidden" for="avl-pivot">Select rotation pivot</label>
                <select id="avl-pivot" class="game-select">${pivotOptions}</select>
                <button class="game-button" type="button" data-action="avl-rotate" data-direction="right">Rotate right</button>
                <button class="game-button" type="button" data-action="avl-rotate" data-direction="left">Rotate left</button>
            </div>
            ${feedback(state)}
        </div>
    `;
}

function setMessage(state, message, type = "") {
    state.message = message;
    state.messageType = type;
}

function handleForm(form, values) {
    switch (form) {
        case "stack-push":
            pushPancake(values.topping);
            break;
        case "queue-enqueue":
            enqueueVehicle(values.vehicle);
            break;
        case "train-insert":
            insertTrainCar(values.cargo);
            break;
        case "circle-insert":
            insertRobot(values.robot);
            break;
        case "hanoi-move":
            if (values.restart === "yes") {
                gameStates.hanoi = makeHanoiState(Number(values.count));
            } else {
                moveHanoiDisk(Number(values.from), Number(values.to));
            }
            break;
        case "tree-add":
            addTreeChild(Number(values.parent), values.side, Number(values.value));
            break;
        case "bst-insert":
            insertSuspect(Number(values.value));
            break;
        case "avl-insert":
            insertAvlWeight(Number(values.value));
            break;
        default:
            return;
    }
    renderActiveGame();
}

function pushPancake(topping) {
    const state = gameStates.stack;
    const target = state.orders[state.orderIndex];
    if (state.delivered.length >= target.length) {
        setMessage(state, "This order is finished. Choose New order to start another stack challenge.");
        return;
    }
    if (state.pile.length >= 5) {
        setMessage(state, "Stack overflow! The pancake tower is full. Pop a pancake before pushing another.", "error");
        return;
    }
    state.pile.push(topping);
    setMessage(state, `${topping} pushed onto the top of the stack. Last in means first out.`);
}

function popPancake() {
    const state = gameStates.stack;
    const target = state.orders[state.orderIndex];
    if (state.delivered.length >= target.length) {
        setMessage(state, "This order is finished. Choose New order to start another stack challenge.");
        return;
    }
    if (!state.pile.length) {
        setMessage(state, "Stack underflow! There is no pancake to pop.", "error");
        return;
    }
    const topping = state.pile.pop();
    const expected = target[state.delivered.length];
    state.delivered.push(topping);
    if (topping !== expected) {
        setMessage(state, `You served ${topping}, but the next order is ${expected}. Start a new order and try again.`, "error");
        return;
    }
    if (state.delivered.length === target.length) {
        const orderMatched = target.every((item, index) => state.delivered[index] === item);
        setMessage(
            state,
            orderMatched
                ? "Order complete! The stack served every pancake in the requested order."
                : "The last pancake was correct, but an earlier one was out of order. Start a new order and try again.",
            orderMatched ? "success" : "error"
        );
    } else {
        setMessage(state, `${topping} served correctly. The next pancake to pop is ${target[state.delivered.length]}.`);
    }
}

function enqueueVehicle(vehicle) {
    const state = gameStates.queue;
    if (state.vehicles.length >= state.capacity) {
        setMessage(state, "Queue full! The lane is at capacity. Serve the front vehicle first.", "error");
        return;
    }
    const label = `${vehicle} ${String(state.nextNumber).padStart(2, "0")}`;
    state.nextNumber++;
    state.vehicles.push(label);
    setMessage(state, `${label} joined at the rear. The front stays ${state.vehicles[0]}.`);
}

function dequeueVehicle() {
    const state = gameStates.queue;
    if (!state.vehicles.length) {
        setMessage(state, "Queue empty! There is no front vehicle to serve (underflow).", "error");
        return;
    }
    const served = state.vehicles.shift();
    setMessage(state, `${served} was served from the front. The next vehicle moves up.`);
}

function insertTrainCar(cargo) {
    const state = gameStates.linked;
    const name = cargo.trim();
    if (!name || state.current === null || state.current >= state.cars.length) {
        setMessage(state, "Return to a car in the train before inserting a new node.", "error");
        return;
    }
    if (state.cars.some(car => car.toLowerCase() === name.toLowerCase())) {
        setMessage(state, "That cargo name is already in the train. Choose a unique name.", "error");
        return;
    }
    state.cars.splice(state.current + 1, 0, name);
    setMessage(state, `${name} coupled after ${state.cars[state.current]}. The next pointer now leads through the new car.`);
}

function traverseTrain() {
    const state = gameStates.linked;
    if (state.current === null || state.current >= state.cars.length - 1) {
        state.current = null;
        setMessage(state, "The tail's next pointer is NULL. Return to HEAD to traverse again.");
        return;
    }
    state.current++;
    setMessage(state, `Followed next to ${state.cars[state.current]}.`);
}

function deleteTrainCar() {
    const state = gameStates.linked;
    if (state.current === null || state.current >= state.cars.length) {
        setMessage(state, "The current pointer is NULL. Select a car before deleting.", "error");
        return;
    }
    const removed = state.cars.splice(state.current, 1)[0];
    if (!state.cars.length) {
        state.current = null;
    } else if (state.current >= state.cars.length) {
        state.current = state.cars.length - 1;
    }
    setMessage(state, `${removed} detached. The previous node now points to the following node.`);
    if (removed === "Gold" && state.cars.includes("Caboose")) {
        setMessage(state, "Mission complete! Gold is detached and the Caboose is still connected.", "success");
    }
}

function insertRobot(robotName) {
    const state = gameStates.circular;
    const name = robotName.trim();
    if (!name || !state.robots.length) {
        setMessage(state, "Enter a robot name and keep at least one node in the ring.", "error");
        return;
    }
    if (state.robots.some(robot => robot.toLowerCase() === name.toLowerCase())) {
        setMessage(state, "That robot is already in the ring. Choose a different name.", "error");
        return;
    }
    state.robots.splice(state.current + 1, 0, name);
    setMessage(state, `${name} inserted after ${state.robots[state.current]}. The tail still links back to HEAD.`);
}

function stepRobot() {
    const state = gameStates.circular;
    if (!state.robots.length) {
        return;
    }
    const previous = state.current;
    state.current = (state.current + 1) % state.robots.length;
    if (state.current === 0 && previous === state.robots.length - 1) {
        state.rounds++;
        setMessage(state, `Full rotation ${state.rounds}! The tail's next pointer returned to HEAD.`);
    } else {
        setMessage(state, `The core moved to ${state.robots[state.current]} through the next pointer.`);
    }
}

function eliminateRobot() {
    const state = gameStates.circular;
    if (state.robots.length <= 1) {
        setMessage(state, "Keep at least one robot so the circular list can point back to HEAD.", "error");
        return;
    }
    const removed = state.robots.splice(state.current, 1)[0];
    if (state.current >= state.robots.length) {
        state.current = 0;
    }
    setMessage(state, `${removed} eliminated. Its previous node now skips to the next robot; the ring stays closed.`);
}

function moveHanoiDisk(from, to) {
    const state = gameStates.hanoi;
    if (from === to) {
        setMessage(state, "Choose two different pegs for a move.", "error");
        return;
    }
    const disk = state.pegs[from].pop();
    if (!disk) {
        setMessage(state, "That peg is empty. Choose a peg with a top disk.", "error");
        return;
    }
    const destinationTop = state.pegs[to][state.pegs[to].length - 1];
    if (destinationTop && disk > destinationTop) {
        state.pegs[from].push(disk);
        setMessage(state, `Invalid drop! Disk ${disk} is larger than disk ${destinationTop}.`, "error");
        return;
    }
    state.pegs[to].push(disk);
    state.moves++;
    const optimal = (2 ** state.diskCount) - 1;
    if (state.pegs[2].length === state.diskCount) {
        setMessage(state, `Temple cleared in ${state.moves} moves. ${state.moves === optimal ? "Par achieved!" : `Optimal par is ${optimal}.`}`, "success");
    } else {
        setMessage(state, `Disk ${disk} moved. ${Math.max(0, optimal - state.moves)} move${optimal - state.moves === 1 ? "" : "s"} remain to par.`);
    }
}

function scanRadarCell(row, col) {
    const state = gameStates.sparse;
    const cell = state.targets.find(target => target.row === row && target.col === col);
    if (!cell) {
        setMessage(state, "Empty sector: its zero value is skipped in the sparse representation.");
        return;
    }
    if (state.encoded.some(item => item.row === row && item.col === col)) {
        setMessage(state, `Beacon ${cell.value} is already in the coordinate list.`);
        return;
    }
    state.encoded.push(cell);
    setMessage(state, `Beacon ${cell.value} recorded at row ${row}, column ${col}.`);
}

function addTreeChild(parentValue, side, value) {
    const state = gameStates.tree;
    const nodes = collectTreeNodes(state.root);
    if (nodes.length >= 15) {
        setMessage(state, "The practice tree is full at 15 nodes. Restart to try a different shape.", "error");
        return;
    }
    if (nodes.some(node => node.value === value)) {
        setMessage(state, "Use a unique value for each node so the tree is easy to read.", "error");
        return;
    }
    const parent = nodes.find(node => node.value === parentValue);
    if (!parent || parent[side]) {
        setMessage(state, "That child socket is already occupied. Choose an empty left or right socket.", "error");
        return;
    }
    parent[side] = { value, left: null, right: null };
    setMessage(state, `${value} attached as the ${side} child of ${parentValue}.`);
}

function advanceBst(direction) {
    const state = gameStates.bst;
    if (state.done || !state.current) {
        return;
    }
    if (state.current.value === state.target) {
        state.done = true;
        setMessage(state, `Suspect ${state.target} found!`, "success");
        return;
    }
    const correctDirection = state.target < state.current.value ? "left" : "right";
    state.guesses++;
    if (direction !== correctDirection) {
        const clue = correctDirection === "left" ? "smaller" : "larger";
        if (state.guesses >= treeHeight(state.root)) {
            state.done = true;
            setMessage(state, `That route used your last step. The target is ${clue} than ${state.current.value}.`, "error");
        } else {
            setMessage(state, `The guard says the target is ${clue} than ${state.current.value}. Use the other branch.`, "error");
        }
        return;
    }
    state.current = state.current[direction];
    if (!state.current) {
        state.done = true;
        setMessage(state, "No safehouse on that branch. The search ended at an empty child.", "error");
    } else if (state.current.value === state.target) {
        state.done = true;
        setMessage(state, `Suspect ${state.target} found in ${state.guesses} step${state.guesses === 1 ? "" : "s"}!`, "success");
    } else if (state.guesses >= treeHeight(state.root)) {
        state.done = true;
        setMessage(state, "Step budget used. Start a new target and follow the BST comparisons.", "error");
    } else {
        setMessage(state, `Now at ${state.current.value}. Compare the target again.`);
    }
}

function insertSuspect(value) {
    const state = gameStates.bst;
    if (!Number.isFinite(value) || collectTreeNodes(state.root).some(node => node.value === value)) {
        setMessage(state, "Use a new number that is not already in the search tree.", "error");
        return;
    }
    state.root = insertBstNode(state.root, value);
    state.current = state.root;
    state.target = value;
    state.guesses = 0;
    state.done = false;
    setMessage(state, `Suspect ${value} added in sorted position. Find it from the root.`);
}

function pickTraversalNode(value) {
    const state = gameStates.traversal;
    const order = traversalOrder(state.root, state.mode);
    const expected = order[state.collected.length];
    if (value !== expected) {
        state.collected = [];
        setMessage(state, `Not that stop. The next node is ${expected}; your route has been reset.`, "error");
        return;
    }
    state.collected.push(value);
    if (state.collected.length === order.length) {
        setMessage(state, `${state.mode} route complete! Output tape: ${state.collected.join(" → ")}.`, "success");
    } else {
        setMessage(state, `${value} collected. Next package: ${order[state.collected.length]}.`);
    }
}

function insertAvlWeight(value) {
    const state = gameStates.avl;
    if (!Number.isFinite(value) || collectTreeNodes(state.root).some(node => node.value === value)) {
        setMessage(state, "Use a unique number for each weight.", "error");
        return;
    }
    state.root = insertUnbalanced(state.root, value);
    const unbalanced = collectTreeNodes(state.root).filter(node => Math.abs(balanceFactor(node)) > 1);
    setMessage(state, unbalanced.length
        ? `Weight ${value} inserted. Balance alert at ${unbalanced.map(node => node.value).join(", ")}. Choose a pivot and rotation.`
        : `Weight ${value} inserted. Every node is still within balance factor −1 to +1.`);
}

function insertUnbalanced(root, value) {
    if (!root) {
        return makeAvlNode(value);
    }
    if (value < root.value) {
        root.left = insertUnbalanced(root.left, value);
    } else {
        root.right = insertUnbalanced(root.right, value);
    }
    return updateAvlHeight(root);
}

function rotateLeft(root) {
    const pivot = root.right;
    if (!pivot) {
        return null;
    }
    root.right = pivot.left;
    pivot.left = root;
    updateAvlHeight(root);
    return updateAvlHeight(pivot);
}

function rotateRight(root) {
    const pivot = root.left;
    if (!pivot) {
        return null;
    }
    root.left = pivot.right;
    pivot.right = root;
    updateAvlHeight(root);
    return updateAvlHeight(pivot);
}

function rotateAt(root, value, direction) {
    if (!root) {
        return { root: null, changed: false };
    }
    if (root.value === value) {
        const rotated = direction === "left" ? rotateLeft(root) : rotateRight(root);
        return { root: rotated || root, changed: Boolean(rotated) };
    }
    const branch = value < root.value ? "left" : "right";
    const result = rotateAt(root[branch], value, direction);
    if (result.changed) {
        root[branch] = result.root;
        updateAvlHeight(root);
    }
    return { root, changed: result.changed };
}

function rotateAvlAt(value, direction) {
    const state = gameStates.avl;
    const result = rotateAt(state.root, value, direction);
    state.root = result.root;
    if (!result.changed) {
        setMessage(state, `A ${direction} rotation at ${value} needs a ${direction === "left" ? "right" : "left"} child.`, "error");
        return;
    }
    const balance = balanceFactor(collectTreeNodes(state.root).find(node => node.value === value));
    const remaining = collectTreeNodes(state.root).filter(node => Math.abs(balanceFactor(node)) > 1);
    setMessage(state, remaining.length
        ? `Rotation applied at ${value}. Check the remaining balance alert${remaining.length > 1 ? "s" : ""}: ${remaining.map(node => node.value).join(", ")}.`
        : `Rotation applied at ${value}. Every node is now within balance factor −1 to +1.`, remaining.length ? "" : "success");
}

function runAction(action, button) {
    switch (action) {
        case "stack-pop":
            popPancake();
            break;
        case "stack-peek": {
            const state = gameStates.stack;
            setMessage(state, state.pile.length ? `Peek: ${state.pile[state.pile.length - 1]} is on top. The stack is unchanged.` : "The stack is empty; there is nothing to peek at.", state.pile.length ? "" : "error");
            break;
        }
        case "stack-new-order": {
            const state = gameStates.stack;
            state.orderIndex = (state.orderIndex + 1) % state.orders.length;
            state.pile = [];
            state.delivered = [];
            setMessage(state, "New guest order! Remember to push the requested serving order in reverse.");
            break;
        }
        case "queue-dequeue":
            dequeueVehicle();
            break;
        case "train-next":
            traverseTrain();
            break;
        case "train-delete":
            deleteTrainCar();
            break;
        case "train-head":
            gameStates.linked.current = gameStates.linked.cars.length ? 0 : null;
            setMessage(gameStates.linked, "Current pointer returned to HEAD.");
            break;
        case "circle-step":
            stepRobot();
            break;
        case "circle-eliminate":
            eliminateRobot();
            break;
        case "sparse-scan":
            scanRadarCell(Number(button.dataset.row), Number(button.dataset.col));
            break;
        case "bst-step":
            advanceBst(button.dataset.direction);
            break;
        case "bst-next": {
            gameStates.bst = makeBstState();
            gameStates.bst.target = [12, 25, 37, 62, 75, 87][Math.floor(Math.random() * 6)];
            setMessage(gameStates.bst, `New target: ${gameStates.bst.target}. Start at the root and follow the comparisons.`);
            break;
        }
        case "traversal-pick":
            pickTraversalNode(Number(button.dataset.value));
            break;
        case "avl-rotate": {
            const pivot = Number(gameView.querySelector("#avl-pivot").value);
            rotateAvlAt(pivot, button.dataset.direction);
            break;
        }
        default:
            return;
    }
    renderActiveGame();
}

function resetActiveGame() {
    if (!activeGame) {
        return;
    }
    gameStates = { ...gameStates, ...createGameStates() };
    renderActiveGame();
}

gamesGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-open-game]");
    if (button) {
        openGame(button.dataset.openGame);
    }
});

gamePlayer.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) {
        return;
    }
    if (button.dataset.action === "reset-game") {
        resetActiveGame();
        return;
    }
    if (button.dataset.action === "close-game") {
        gamePlayer.hidden = true;
        activeGame = null;
        document.getElementById("game-library").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
    }
    runAction(button.dataset.action, button);
});

gameView.addEventListener("submit", event => {
    const form = event.target.closest("[data-form]");
    if (!form) {
        return;
    }
    event.preventDefault();
    const formData = event.submitter ? new FormData(form, event.submitter) : new FormData(form);
    handleForm(form.dataset.form, Object.fromEntries(formData.entries()));
});

gameView.addEventListener("change", event => {
    if (event.target.id !== "traversal-mode") {
        return;
    }
    const state = gameStates.traversal;
    state.mode = event.target.value;
    state.collected = [];
    setMessage(state, `Mission changed to ${state.mode}. Start the route from the root.`);
    renderActiveGame();
});

renderGameCards();
