const classes = {
    ClassA: ["Ali", "Aisyah", "Adam"],
    ClassB: ["John", "Sarah", "Daniel"]
};

const classSelect = document.getElementById("classSelect");
const studentSelect = document.getElementById("studentSelect");
const list = document.getElementById("list");

function loadClasses() {
    for (let c in classes) {
        const option = document.createElement("option");
        option.value = c;
        option.textContent = c;
        classSelect.appendChild(option);
    }
}

function loadStudents() {
    studentSelect.innerHTML = "";
    classes[classSelect.value].forEach(s => {
        const option = document.createElement("option");
        option.textContent = s;
        studentSelect.appendChild(option);
    });
}

function saveMark() {
    const data = {
        class: classSelect.value,
        student: studentSelect.value,
        mark: document.getElementById("mark").value
    };

    saveOffline(data);
    list.innerHTML += `<li>${data.class} - ${data.student}: ${data.mark} (offline)</li>`;
}

classSelect.addEventListener("change", loadStudents);

loadClasses();
loadStudents();
