import './style.css'

const url = "http://localhost:3001/users";
const form = document.getElementById('form');
const tableData = document.getElementById('table-data');
const searchInp = document.getElementById('search-inp');

async function getUsers() {
    const res = await fetch(url);
    const data = await res.json();
    randerData(data);
}

function randerData(data) {
    tableData.innerHTML = "";
    data.forEach(user => {
        tableData.innerHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.dept}</td>
                <td>${user.salary}</td>
                <td>${user.exp}</td>
                <td>
                    <button class="edit-btn" onclick="editUser('${user.id}')">Edit</button>
                    <button class="delete-btn" onclick="deleteUser('${user.id}')">Delete</button>
                </td>
            </tr>
        `;
    });
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('userId').value;``
    const userObj = {
        name: document.getElementById('name-inp').value,
        dept: document.getElementById('dept-inp').value,
        salary: document.getElementById('salary-inp').value,
        exp: document.getElementById('exp-inp').value
    };

    if (id) {
        await fetch(`${url}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userObj)
        });
    } else {
        await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userObj)
        });
    }

    form.reset();
    document.getElementById('userId').value = "";
    document.getElementById('form-btn').innerText = "Submit";
    getUsers();
});

async function deleteUser(id) {
    await fetch(`${url}/${id}`, { method: 'DELETE' });
    getUsers();

}

async function editUser(id) {
    const res = await fetch(`${url}/${id}`);
    const user = await res.json();

    document.getElementById('userId').value = user.id;
    document.getElementById('name-inp').value = user.name;
    document.getElementById('dept-inp').value = user.dept;
    document.getElementById('salary-inp').value = user.salary;
    document.getElementById('exp-inp').value = user.exp;

    document.getElementById('form-btn').innerText = "Update Record";
    window.scrollTo(0, 0);
}

searchInp.addEventListener('input', async (e) => {
    const term = e.target.value.toLowerCase();
    const res = await fetch(url);
    const data = await res.json();

    const filtered = data.filter(user =>
        user.name.toLowerCase().includes(term)
    );
    randerData(filtered);
});

window.editUser = editUser;
window.deleteUser = deleteUser;

getUsers();