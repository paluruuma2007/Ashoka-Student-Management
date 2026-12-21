const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");
const count = document.getElementById("count");
const search = document.getElementById("search");

let students = JSON.parse(
  localStorage.getItem("students") || "[]"
);

function displayStudents() {
  list.replaceChildren();
  count.textContent = "Total Students: " + students.length;

  const query = search.value.toLowerCase().trim();

  students.forEach((student, index) => {
    const matches =
      student.name.toLowerCase().includes(query) ||
      student.roll.toLowerCase().includes(query);

    if (!matches) return;

    const row = document.createElement("tr");

    [student.name, student.roll, student.course].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const action = document.createElement("td");
    const button = document.createElement("button");

    button.textContent = "Delete";
    button.className = "delete";

    button.addEventListener("click", () => {
      students.splice(index, 1);
      saveStudents();
    });

    action.appendChild(button);
    row.appendChild(action);
    list.appendChild(row);
  });
}

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const roll = document.getElementById("roll").value.trim();
  const course = document.getElementById("course").value.trim();

  if (!name || !roll || !course) {
    alert("Please fill all fields.");
    return;
  }

  if (students.some(student => student.roll === roll)) {
    alert("Roll number already exists.");
    return;
  }

  students.push({ name, roll, course });

  search.value = "";
  saveStudents();
  form.reset();
});

search.addEventListener("input", displayStudents);

displayStudents();