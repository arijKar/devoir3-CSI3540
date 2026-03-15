document.addEventListener("DOMContentLoaded", function () {
  const taskInput = document.getElementById("taskInput");
  const addButton = document.getElementById("addButton");
  const taskList = document.getElementById("taskList");

  function ajouterTache() {
    const texteTache = taskInput.value.trim();

    if (texteTache === "") {
      alert("Veuillez entrer une tâche.");
      return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = texteTache;

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "task-actions";

    const modifierButton = document.createElement("button");
    modifierButton.textContent = "Modifier";
    modifierButton.addEventListener("click", function () {
      const nouveauTexte = prompt("Modifier la tâche :", span.textContent);

      if (nouveauTexte !== null) {
        const texteModifie = nouveauTexte.trim();
        if (texteModifie === "") {
          alert("Le texte de la tâche ne peut pas être vide.");
        } else {
          span.textContent = texteModifie;
        }
      }
    });

    const supprimerButton = document.createElement("button");
    supprimerButton.textContent = "Supprimer";
    supprimerButton.addEventListener("click", function () {
      taskList.removeChild(li);
    });

    actionsDiv.appendChild(modifierButton);
    actionsDiv.appendChild(supprimerButton);

    li.appendChild(span);
    li.appendChild(actionsDiv);

    taskList.appendChild(li);

    taskInput.value = "";
    taskInput.focus();
  }

  addButton.addEventListener("click", ajouterTache);

  taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      ajouterTache();
    }
  });
});
