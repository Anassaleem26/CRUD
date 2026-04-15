import './style.css'

const url = "http://localhost:5000/users";
const form = document.getElementById('form')
const table = document.getElementById("table-data")
const search = document.getElementById("search-box")


async function getData() {
    const res = await fetch(url)
    const data = await res.json()
    randerTable(data);
}

function randerTable(data) {
    table.innerHTML = "";
    data.forEach(user => {

        table.innerHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.dept}</td>
                <td>${user.salary}</td>
                <td>${user.exp}</td>
                <td>
                    <button class = "edit-btn" onclick="editUser('${user.id}')" >Edit</button>
                    <button class = "delete-btn" onclick="deleteUser('${user.id}')" >Delete</button>
                </td>

            </tr>
        `;
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const id = document.getElementById("userId").value;``
    const userObj = {
        name: document.getElementById("name-inp").value,
        dept: document.getElementById("dept-inp").value,
        salary: document.getElementById("salary-inp").value,
        exp: document.getElementById("exp-inp").value
    }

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
    document.getElementById("userId").value = "";
    document.getElementById("form-btn").innerText = "Submit";

    getData()
})

async function deleteUser(id) {
    await fetch(`${url}/${id}`, { method: 'DELETE' });
    getData();
}

async function editUser(id) {
    const user = await fetch(`${url}/${id}`)
    const res = await user.json()

    document.getElementById("userId").value = res.id
    document.getElementById("name-inp").value = res.name
    document.getElementById("dept-inp").value = res.dept
    document.getElementById("salary-inp").value = res.salary
    document.getElementById("exp-inp").value = res.exp


    document.getElementById("form-btn").innerText = "Update Record"
    window.scrollTo(0, 0);

}

search.addEventListener("input", async (e) => {
    const term = e.target.value.toLowerCase();
    const data = await fetch(url)
    const res = await data.json()

    const filterData = res.filter(user =>
        user.name.toLowerCase().includes(term)
    )
    randerTable(filterData)
})

window.editUser = editUser;
window.deleteUser = deleteUser;

getData()