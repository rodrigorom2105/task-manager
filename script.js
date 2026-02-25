const input = document.getElementById("task-input")
const addButton = document.getElementById("add-task-btn")
const taskList = document.getElementById("task-list")

addButton.addEventListener("click", () => {
  const taskText = input.value.trim()
  if (taskText === "") return

  const listItem = document.createElement("li")
  listItem.innerHTML = `
    <span>${taskText}</span>
    <button class="delete-btn">Remove</button>
  `

  listItem.addEventListener("click", () => {
    listItem.classList.toggle("completed")
  })

  listItem.classList.add("task-item")

  taskList.prepend(listItem)

  input.value = ""

  const deleteButton = listItem.querySelector(".delete-btn")
  deleteButton.addEventListener("click", () => {
    taskList.removeChild(listItem)
  })
})
