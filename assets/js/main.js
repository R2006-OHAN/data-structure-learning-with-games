const topics = [
    { name: "Stack", folder: "stack", category: "Linear structures", description: "See books move through push and pop in LIFO order." },
    { name: "Queue", folder: "queue", category: "Linear structures", description: "Watch visitors join a line and collect tickets in FIFO order." },
    { name: "Linked List", folder: "linked-list", category: "Linear structures", description: "Add, remove, and search nodes connected by next pointers." },
    { name: "Circular Linked List", folder: "circular-linked-list", category: "Linear structures", description: "Follow signal nodes as the tail pointer loops back to HEAD." },
    { name: "Tower of Hanoi", folder: "tower-of-hanoi", category: "Recursion", description: "Explore how recursive moves solve the three-rod puzzle." },
    { name: "Sparse Matrix", folder: "sparse-matrix", category: "Matrices", description: "See how a matrix can store only its non-zero values." },
    { name: "Binary Tree", folder: "binary-tree", category: "Trees", description: "Explore parent and child relationships in a tree." },
    { name: "Binary Search Tree", folder: "binary-search-tree", category: "Trees", description: "Insert and find values through ordered branches." },
    { name: "Tree Traversal", folder: "tree-traversal", category: "Trees", description: "Visit tree nodes in preorder, inorder, and postorder." },
    { name: "AVL Tree", folder: "avl-tree", category: "Trees", description: "Watch a self-balancing tree restore its height." }
];

const container = document.getElementById("topics-grid");
const searchInput = document.getElementById("topic-search");
const topicCount = document.getElementById("topic-count");
const emptyState = document.getElementById("empty-state");

function renderTopics(query = "") {
    const normalizedQuery = query.trim().toLowerCase();
    const filteredTopics = topics.filter(topic => {
        const searchableText = `${topic.name} ${topic.category} ${topic.description}`.toLowerCase();
        return searchableText.includes(normalizedQuery);
    });

    container.innerHTML = filteredTopics.map(topic => {
        const number = String(topics.indexOf(topic) + 1).padStart(2, "0");
        return `
            <article class="topic-card">
                <span class="topic-number" aria-hidden="true">${number}</span>
                <div class="topic-copy">
                    <h3>${topic.name}</h3>
                    <p>${topic.description}</p>
                </div>
                <div class="topic-meta">
                    <span class="topic-category">${topic.category}</span>
                    <a class="topic-link" href="ds-lab-mini-project-master/index.html/topics/${topic.folder}/index.html" aria-label="Explore ${topic.name} lesson">
                        Explore <span aria-hidden="true">→</span>
                    </a>
                </div>
            </article>
        `;
    }).join("");

    topicCount.textContent = normalizedQuery
        ? `${filteredTopics.length} of ${topics.length} lessons`
        : `${topics.length} lessons`;
    emptyState.hidden = filteredTopics.length > 0;
}

searchInput.addEventListener("input", () => renderTopics(searchInput.value));

document.addEventListener("keydown", event => {
    const isTyping = event.target instanceof HTMLElement
        && (event.target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName));

    if (event.key === "/" && !isTyping) {
        event.preventDefault();
        searchInput.focus();
    }

    if (event.key === "Escape" && document.activeElement === searchInput) {
        searchInput.value = "";
        renderTopics();
        searchInput.blur();
    }
});

renderTopics();
