// Global variables
let students = [];
let faculty = [];
let currentEditingStudent = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadStudents();
    loadFaculty();
    updateStats();
});

// Navigation functions
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'login.html';
    }
}

// Student Management Functions
function loadStudents() {
    fetch('students?action=getAll')
        .then(response => response.json())
        .then(data => {
            students = data;
            displayStudents();
            updateStats();
        })
        .catch(error => console.error('Error loading students:', error));
}

function displayStudents() {
    const tbody = document.getElementById('studentsTableBody');
    tbody.innerHTML = '';
    
    students.forEach(student => {
        const row = `
            <tr>
                <td>${student.studentId}</td>
                <td><img src="${student.profileImage || 'images/default-avatar.png'}" alt="Profile" class="profile-img"></td>
                <td>${student.firstName} ${student.lastName}</td>
                <td>${student.email}</td>
                <td>${student.phone}</td>
                <td>${student.department}</td>
                <td>${student.enrollmentDate}</td>
                <td>
                    <button class="btn-edit" onclick="editStudent(${student.studentId})">Edit</button>
                    <button class="btn-delete" onclick="deleteStudent(${student.studentId})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function showAddStudentForm() {
    document.getElementById('studentModalTitle').textContent = 'Add Student';
    document.getElementById('studentForm').reset();
    document.getElementById('studentId').value = '';
    document.getElementById('studentModal').style.display = 'block';
}

function editStudent(id) {
    const student = students.find(s => s.studentId === id);
    if (student) {
        document.getElementById('studentModalTitle').textContent = 'Edit Student';
        document.getElementById('studentId').value = student.studentId;
        document.getElementById('firstName').value = student.firstName;
        document.getElementById('lastName').value = student.lastName;
        document.getElementById('email').value = student.email;
        document.getElementById('phone').value = student.phone;
        document.getElementById('department').value = student.department;
        document.getElementById('enrollmentDate').value = student.enrollmentDate;
        document.getElementById('profileImage').value = student.profileImage || '';
        document.getElementById('studentModal').style.display = 'block';
    }
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        fetch(`students?action=delete&id=${id}`, {
            method: 'DELETE'
        })
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                loadStudents();
                alert('Student deleted successfully!');
            } else {
                alert('Error deleting student!');
            }
        })
        .catch(error => {
            console.error('Error deleting student:', error);
            alert('Error deleting student!');
        });
    }
}

// Student form submission
document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const studentId = formData.get('studentId');
    const action = studentId ? 'update' : 'add';
    
    formData.append('action', action);
    
    fetch('students', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            closeModal('studentModal');
            loadStudents();
            alert(`Student ${action === 'add' ? 'added' : 'updated'} successfully!`);
        } else {
            alert(`Error ${action === 'add' ? 'adding' : 'updating'} student!`);
        }
    })
    .catch(error => {
        console.error('Error saving student:', error);
        alert('Error saving student!');
    });
});

// Faculty Management Functions (similar pattern as students)
function loadFaculty() {
    fetch('faculty?action=getAll')
        .then(response => response.json())
        .then(data => {
            faculty = data;
            displayFaculty();
            updateStats();
        })
        .catch(error => console.error('Error loading faculty:', error));
}

function displayFaculty() {
    const tbody = document.getElementById('facultyTableBody');
    tbody.innerHTML = '';
    
    faculty.forEach(f => {
        const row = `
            <tr>
                <td>${f.facultyId}</td>
                <td><img src="${f.profileImage || 'images/default-avatar.png'}" alt="Profile" class="profile-img"></td>
                <td>${f.firstName} ${f.lastName}</td>
                <td>${f.email}</td>
                <td>${f.department}</td>
                <td>${f.designation}</td>
                <td>${f.joiningDate}</td>
                <td>
                    <button class="btn-edit" onclick="editFaculty(${f.facultyId})">Edit</button>
                    <button class="btn-delete" onclick="deleteFaculty(${f.facultyId})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Modal functions
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Update dashboard stats
function updateStats() {
    document.getElementById('totalStudents').textContent = students.length;
    document.getElementById('totalFaculty').textContent = faculty.length;
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});
