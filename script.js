let students = JSON.parse(
    localStorage.getItem("students") || "[]"
  );

  let editId = null;

  function saveStudent() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value.trim();

    if (!name || !email || !course) {
      alert("Please fill all fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Enter a valid email address");
      return;
    }

    if (editId !== null) {
      const student = students.find(s => s.id === editId);
      Object.assign(student, { name, email, course });
      editId = null;
    } else {
      const student = {
        id: Date.now(),
        name,
        email,
        course
      };
      students.push(student);
    }

    localStorage.setItem("students", JSON.stringify(students));
    clearForm();
    displayStudents();
  }

  function displayStudents() {
    const search = document.getElementById("search")
      .value.toLowerCase();

    const list = document.getElementById("studentList");
    list.innerHTML = "";

    students
      .filter(s =>
        s.name.toLowerCase().includes(search) ||
        String(s.id).includes(search)
      )
      .forEach(s => {
        list.innerHTML += `
          <tr>
            <td>${s.id}</td>
            <td>${escapeHTML(s.name)}</td>
            <td>${escapeHTML(s.email)}</td>
            <td>${escapeHTML(s.course)}</td>
            <td>
              <button class="edit"
                onclick="editStudent(${s.id})">Edit</button>
              <button class="delete"
                onclick="deleteStudent(${s.id})">Delete</button>
            </td>
          </tr>`;
      });
  }

  function editStudent(id) {
    const s = students.find(x => x.id === id);
    if (!s) return;

    document.getElementById("name").value = s.name;
    document.getElementById("email").value = s.email;
    document.getElementById("course").value = s.course;
    editId = id;
  }

  function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?"))
      return;

    students = students.filter(s => s.id !== id);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
  }

  function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("course").value = "";
    editId = null;
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    })[c]);
  }

  displayStudents();