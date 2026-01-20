// Get DOM references
const taskField = document.getElementById("taskField");
const categorySelect = document.getElementById("categorySelect");
const createBtn = document.getElementById("createBtn");
const listContainer = document.getElementById("listContainer");

// Event listener for creating tasks
createBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskField.value.trim();
  const chosenCategory = categorySelect.value;

  // Validation
  if (!taskText || !chosenCategory) {
    alert("Please enter a task and select its category.");
    return;
  }

  // Create task card
  const taskCard = document.createElement("li");
  taskCard.className =
    "flex justify-between items-start bg-white shadow-sm border-l-4 rounded-md p-3";

  // Color category marker
  const color =
    chosenCategory === "Work"
      ? "border-blue-500"
      : chosenCategory === "Home"
        ? "border-green-500"
        : "border-pink-500";

  taskCard.classList.add(color);

  // Info block
  const details = document.createElement("div");
  details.innerHTML = `
    <h2 class="font-semibold text-gray-800">${taskText}</h2>
    <p class="text-sm text-gray-500">Category: ${chosenCategory}</p>
  `;

  // Delete button
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.className =
    "bg-red-400 hover:bg-red-500 text-white text-sm px-3 py-1 rounded-md";

  removeBtn.addEventListener("click", () => taskCard.remove());

  // Assemble
  taskCard.append(details, removeBtn);
  listContainer.appendChild(taskCard);

  // Clear inputs
  taskField.value = "";
  categorySelect.value = "";
}
