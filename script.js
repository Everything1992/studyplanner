const coreCourses = [
  "CNIT 103 - Hardware",
  "CNIT 131 - Internet & Intro to HTML, CSS",
  "CNIT 106 - Introduction to Networks",
  "CNIT 120 - Network Security"
];

const courseList = document.getElementById("course-list");
const courseCount = document.getElementById("course-count");
const dropdown = document.getElementById("course-dropdown");
const addBtn = document.getElementById("add-btn");

let courses = [...coreCourses];

function renderCourses() {
  courseList.innerHTML = "";
  courses.forEach((course, index) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", () => {
      li.classList.toggle("completed", checkbox.checked);
    });

    label.appendChild(checkbox);
    label.append(` ${course}`);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete";
    delBtn.onclick = () => {
      courses.splice(index, 1);
      renderCourses();
    };

    li.append(label, delBtn);
    courseList.appendChild(li);
  });

  courseCount.textContent = `${courses.length} courses listed`;
}

addBtn.addEventListener("click", () => {
  const newCourse = dropdown.value;
  if (newCourse && !courses.includes(newCourse)) {
    courses.push(newCourse);
    renderCourses();
    dropdown.value = "";
  }
});

renderCourses();
