const departments = [
    "Computer Science & Engineering",
    "Electronics & Communication Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Electrical Engineering",
    "Information Technology",
    "Applied Sciences",
    "Management Studies"
];

const container = document.getElementById("dept-container");
const search = document.getElementById("search");

// Function to display departments
function displayDepartments(list) {
    container.innerHTML = "";
    if (list.length === 0) {
        container.innerHTML = "<p>No department found.</p>";
        return;
    }

    list.forEach(dep => {
        const card = document.createElement("div");
        card.className = "dept-card";
        card.textContent = dep;
        container.appendChild(card);
    });
}

// Initial department list
displayDepartments(departments);

// Search function
search.addEventListener("input", () => {
    const text = search.value.toLowerCase();
    const filtered = departments.filter(d => d.toLowerCase().includes(text));
    displayDepartments(filtered);
});
