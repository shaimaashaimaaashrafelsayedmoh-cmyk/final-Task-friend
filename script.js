function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();
  if (text === "") {
    alert("اكتب مهمة الأول!");
    return;
  }

  let li = document.createElement("li");
  li.textContent = text;

  li.onclick = function() {
    li.classList.toggle("done");
  };

  let del = document.createElement("span");
  del.textContent = "×";
  del.onclick = function(e) {
    e.stopPropagation();
    li.remove();
  };

  li.appendChild(del);
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
