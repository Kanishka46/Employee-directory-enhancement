

const sampleEmployees = [
    {
        id: "EMP001",
        name: "Rahul Kumar",
        designation: "Developer",
        email: "rahul@company.com",
        department: "IT",
        status: "Active",
        experience: 3,
        type: "Remote"
    },
    {
        id: "EMP002",
        name: "Priya Sharma",
        designation: "Manager",
        email: "priya@company.com",
        department: "HR",
        status: "Active",
        experience: 5,
        type: "Onsite"
    },
    {
        id: "EMP003",
        name: "Arun Raj",
        designation: "Tester",
        email: "arun@company.com",
        department: "IT",
        status: "Inactive",
        experience: 2,
        type: "Hybrid"
    },
    {
        id: "EMP004",
        name: "Divya S",
        designation: "Analyst",
        email: "divya@company.com",
        department: "Finance",
        status: "Active",
        experience: 4,
        type: "Onsite"
    },
    {
        id: "EMP005",
        name: "Karthik M",
        designation: "Designer",
        email: "karthik@company.com",
        department: "Marketing",
        status: "Active",
        experience: 1,
        type: "Remote"
    },
    {
        id: "EMP006",
        name: "Sneha R",
        designation: "Developer",
        email: "sneha@company.com",
        department: "IT",
        status: "Active",
        experience: 6,
        type: "Hybrid"
    },
    {
        id: "EMP007",
        name: "Vijay Kumar",
        designation: "Manager",
        email: "vijay@company.com",
        department: "Sales",
        status: "Inactive",
        experience: 8,
        type: "Onsite"
    },
    {
        id: "EMP008",
        name: "Ananya P",
        designation: "Tester",
        email: "ananya@company.com",
        department: "IT",
        status: "Active",
        experience: 2,
        type: "Remote"
    },
    {
        id: "EMP009",
        name: "Sanjay R",
        designation: "Analyst",
        email: "sanjay@company.com",
        department: "Finance",
        status: "Active",
        experience: 7,
        type: "Hybrid"
    },
    {
        id: "EMP010",
        name: "Meena S",
        designation: "Designer",
        email: "meena@company.com",
        department: "Marketing",
        status: "Inactive",
        experience: 3,
        type: "Onsite"
    }
];


// Step 2: Get Employee Data from Local Storage

const STORAGE_KEY = "employeeDirectory_v2";

let employees = JSON.parse(localStorage.getItem(STORAGE_KEY));

if (!Array.isArray(employees)) {
    employees = sampleEmployees;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}


// Step 3: Get HTML Elements

const search = document.getElementById("search");
const department = document.getElementById("department");
const designation = document.getElementById("designation");
const status = document.getElementById("status");
const type = document.getElementById("type");
const sort = document.getElementById("sort");

const employeeList = document.getElementById("employeeList");
const count = document.getElementById("count");

const dialog = document.getElementById("employeeDialog");
const form = document.getElementById("employeeForm");


// Step 4: Save Employee Data

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}


// Step 5: Update Dashboard Summary

function updateSummary() {

    document.getElementById("totalEmployees").textContent =
        employees.length;

    document.getElementById("totalDepartments").textContent =
        new Set(employees.map(emp => emp.department)).size;

    document.getElementById("activeEmployees").textContent =
        employees.filter(emp => emp.status === "Active").length;
}


// Step 6: Display Employee Records

function displayEmployees(data) {

    employeeList.innerHTML = "";

    count.textContent = `Showing ${data.length} employees`;

    if (data.length === 0) {
        employeeList.innerHTML =
            <tr><td colspan="8">No employees found.</td></tr>;
        return;
    }

    function safe(value) {
        return String(value).replace(/[&<>"']/g, char =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[char]
        );
    }

    data.forEach(emp => {

        employeeList.innerHTML += `
            <tr>
                <td>${safe(emp.id)}</td>
                <td>${safe(emp.name)}</td>
                <td>${safe(emp.designation)}</td>
                <td>${safe(emp.email)}</td>
                <td>${safe(emp.department)}</td>
                <td class="${emp.status === "Active" ? "active" : "inactive"}">
                    ${safe(emp.status)}
                </td>
                <td>${safe(emp.experience)} years</td>
                <td>${safe(emp.type)}</td>
            </tr>
        `;
    });
}


// Step 7: Search, Filter and Sort Employees

function updateEmployees() {

    let result = employees.filter(emp => {

        return (

            (emp.name.toLowerCase().includes(search.value.toLowerCase()) ||
             emp.id.toLowerCase().includes(search.value.toLowerCase())) &&

            (department.value === "" ||
             emp.department === department.value) &&

            (designation.value === "" ||
             emp.designation === designation.value) &&

            (status.value === "" ||
             emp.status === status.value) &&

            (type.value === "" ||
             emp.type === type.value)

        );
    });


    // Sorting

    if (sort.value === "az") {
        result.sort((a, b) =>
            a.name.localeCompare(b.name));
    }

    if (sort.value === "za") {
        result.sort((a, b) =>
            b.name.localeCompare(a.name));
    }

    if (sort.value === "expLow") {
        result.sort((a, b) =>
            a.experience - b.experience);
    }

    if (sort.value === "expHigh") {
        result.sort((a, b) =>
            b.experience - a.experience);
    }

    displayEmployees(result);
}


// Step 8: Search and Filter Events

[search, department, designation, status, type, sort]
    .forEach(element => {
        element.addEventListener("input", updateEmployees);
        element.addEventListener("change", updateEmployees);
    });


// Step 9: Open and Close Add Employee Form

document.getElementById("addBtn").addEventListener("click", () => {
    dialog.showModal();
});

document.getElementById("closeBtn").addEventListener("click", () => {
    dialog.close();
    form.reset();
});


// Step 10: Add New Employee

form.addEventListener("submit", event => {

    event.preventDefault();

    const newEmployee = Object.fromEntries(new FormData(form));

    newEmployee.name = newEmployee.name.trim();
    newEmployee.email = newEmployee.email.trim().toLowerCase();
    newEmployee.experience = Number(newEmployee.experience);

    // Check Duplicate Email

    if (employees.some(emp =>
        emp.email.toLowerCase() === newEmployee.email
    )) {
        alert("Email already exists! Please enter another email.");
        return;
    }

    // Automatically Generate Employee ID

    const maxId = employees.reduce((max, emp) => {
        const number = Number(emp.id.replace("EMP", ""));
        return Math.max(max, number);
    }, 0);

    newEmployee.id = "EMP" + String(maxId + 1).padStart(3, "0");

    // Add Employee

    employees.push(newEmployee);

    // Save and Update Dashboard

    saveData();
    updateSummary();
    updateEmployees();

    form.reset();
    dialog.close();

    alert("Employee added successfully! ID: " + newEmployee.id);
});




updateSummary();
updateEmployees();