const STORAGE_KEY = "contacts";

function getContacts() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveContacts(contacts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

function displayContacts() {
    const list = document.getElementById("contactList");
    list.innerHTML = "";

    const contacts = getContacts();

    contacts.forEach((contact, index) => {
        list.innerHTML += `
            <div class="contact">
                <h2>${escapeHtml(contact.name)} ${escapeHtml(contact.surname)}</h2><br>
                <p>Тел: ${escapeHtml(contact.phone)}</p><br>
                <p>Email: ${escapeHtml(contact.email)}</p><br>
                <button class="edit" onclick="editContact(${index})">Редагувати</button>
                <button class="delete" onclick="deleteContact(${index})">Видалити</button>
            </div>
        `;
    });
}

function addContact() {
    const name = document.getElementById("name").value.trim();
    const surname = document.getElementById("surname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !surname || !phone || !email) {
        alert("Заповніть усі поля!");
        return;
    }

    const contacts = getContacts();
    contacts.push({ name, surname, phone, email });
    saveContacts(contacts);

    displayContacts();
    clearFields();
}

function deleteContact(index) {
    const contacts = getContacts();
    contacts.splice(index, 1);
    saveContacts(contacts);
    displayContacts();
}

function editContact(index) {
    const contacts = getContacts();
    const contact = contacts[index];

    const newName = prompt("Нове ім'я:", contact.name);
    const newSurname = prompt("Нове прізвище:", contact.surname);
    const newPhone = prompt("Новий телефон:", contact.phone);
    const newEmail = prompt("Новий Email:", contact.email);

    if (newName && newSurname && newPhone && newEmail) {
        contacts[index] = {
            name: newName,
            surname: newSurname,
            phone: newPhone,
            email: newEmail
        };
        saveContacts(contacts);
        displayContacts();
    }
}

function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("surname").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("email").value = "";
}

function escapeHtml(text) {
    if (!text) return "";
    return text
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
}

window.addContact = addContact;
window.deleteContact = deleteContact;
window.editContact = editContact;

document.addEventListener("DOMContentLoaded", () => {
    displayContacts();


    const addBtn = document.querySelector('button[onclick="addContact()"]');
    if (addBtn) {
    }
});