const registeredStudents = [];
document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const studentId = document.getElementById('studentId').value.trim();
    const email = document.getElementById('email').value.trim();
    const creditsInput = document.getElementById('credits').value.trim();
    const department = document.getElementById('department').value;
    const errorDisplay = document.getElementById('errorDisplay');

    errorDisplay.style.display = "none";
    errorDisplay.innerText = "";

    if (firstName === "" || lastName === "") {
        showError("First name and Last name cannot be empty.");
        return;
    }

    if (!studentId.includes("-")) {
        showError("Student ID must contain a '-' character.");
        return;
    }

    if (!email.includes("@student.aiub.edu")) {
        showError("Email must belong to the domain '@student.aiub.edu'.");
        return;
    }

    if (creditsInput === "") {
        showError("Please enter the number of completed credits.");
        return;
    }
    const credits = Number(creditsInput);
    if (isNaN(credits) || credits < 0 || credits >= 148) {
        showError("Credits completed must be 0 or more, but less than 148.");
        return;
    }

    if (department === "") {
        showError("Please select a Department.");
        return;
    }
    
    const newStudent = {
        fullName: `${firstName} ${lastName}`,
        studentId: studentId,
        email: email,
        credits: credits,
        department: department
    };

    registeredStudents.push(newStudent);
    updateStudentList();
    document.getElementById('registrationForm').reset();
});

function showError(message) {
    const errorDisplay = document.getElementById('errorDisplay');
    errorDisplay.innerText = message;
    errorDisplay.style.display = "block";
}

function updateStudentList() {
    const tbody = document.getElementById('studentListBody');
    tbody.innerHTML = "";

    registeredStudents.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.fullName}</td>
            <td>${student.studentId}</td>
            <td>${student.email}</td>
            <td>${student.credits}</td>
            <td>${student.department}</td>
        `;
        tbody.appendChild(row);
    });
}
