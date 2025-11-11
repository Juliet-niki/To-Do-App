document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");
  const emptyListImg = document.querySelector(".empty-list-img");
  const todoContainer = document.querySelector(".task-container");
  const form = document.querySelector(".input-area");
  const progressBar = document.getElementById("progress");
  const progressNumbers = document.getElementById("numbers");

  const saveTaskToLocalStorage = () => {
    const tasks = Array.from(taskList.querySelectorAll("li")).map((li) => ({
      text: li.querySelector("span").textContent,
      completed: li.querySelector(".checkbox").checked,
    }));

    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  const loadTaskFromLocalStrage = () => {
    const savedTask = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTask.forEach(({ text, completed }) => addTask(text, completed, false));

    toogleEmptyState();
    updateProgressBar(false);
  };

  const toogleEmptyState = () => {
    emptyListImg.style.display =
      taskList.children.length === 0 ? "block" : "none";
    todoContainer.style.width = taskList.children.length > 0 ? "100%" : "50%";
  };

  const updateProgressBar = (checkCompletion = true) => {
    const totalTasks = taskList.children.length;
    const completedTasks =
      document.querySelectorAll(".checkbox:checked").length;

    progressBar.style.width = totalTasks
      ? `${(completedTasks / totalTasks) * 100}%`
      : "0%";

    progressNumbers.textContent = `${completedTasks} / ${totalTasks}`;

    if (checkCompletion && totalTasks > 0 && completedTasks === totalTasks) {
      launchConfetti();
    }
  };

  const addTask = (text, completed = false, checkCompletion = true) => {
    let taskText = text || taskInput.value.trim();
    taskText = taskText.charAt(0).toUpperCase() + taskText.slice(1);

    if (!taskText) {
      return;
    }
    const li = document.createElement("li");
    li.innerHTML = `
            <input type="checkbox" class="checkbox" ${
              completed ? "checked" : ""
            }/>
            <span>${taskText}</span>
            <div class="task-btns">
            <button class="edit-btn"><i class="fa-solid fa-pencil"></i></button>
            <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
            </div>    
      `;

    const checkbox = li.querySelector(".checkbox");
    const editBtn = li.querySelector(".edit-btn");
    const textSpan = li.querySelector("span");
    const deleteBtn = li.querySelector(".delete-btn");

    if (completed) {
      li.classList.add("completed");
      editBtn.disabled = true;
      editBtn.style.opacity = "0.5";
      editBtn.style.pointerEvents = "none";
    }

    checkbox.addEventListener("change", () => {
      const isChecked = checkbox.checked;
      li.classList.toggle("completed", isChecked);
      editBtn.disabled = isChecked;
      editBtn.style.opacity = isChecked ? "0.5" : "1";
      editBtn.style.pointerEvents = isChecked ? "none" : "auto";
      updateProgressBar();
      saveTaskToLocalStorage();
    });

    editBtn.addEventListener("click", () => {
      if (!checkbox.checked) {
        taskInput.value = textSpan.textContent;
        li.remove();
        toogleEmptyState();

        taskInput.focus();
        taskInput.setSelectionRange(
          taskInput.value.length,
          taskInput.value.length
        );
        updateProgressBar(false);
        saveTaskToLocalStorage();
      }
    });

    deleteBtn.addEventListener("click", () => {
      li.remove();
      toogleEmptyState();
      updateProgressBar();
      saveTaskToLocalStorage();
    });

    taskList.appendChild(li);
    taskInput.value = "";
    toogleEmptyState();
    updateProgressBar(checkCompletion);
    saveTaskToLocalStorage();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    addTask();
  });

  loadTaskFromLocalStrage();
});

const launchConfetti = () => {
  const count = 200,
    defaults = {
      origin: { x: 0.5, y: 1 },
    };

  function fire(particleRatio, opts) {
    confetti(
      Object.assign({}, defaults, opts, {
        particleCount: Math.floor(count * particleRatio),
      })
    );
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
  });

  fire(0.2, {
    spread: 60,
  });

  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
};
