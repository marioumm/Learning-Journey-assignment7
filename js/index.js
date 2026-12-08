
var totalCount = document.getElementById("totalCount");
var favoriteCount = document.getElementById("favoriteCount");
var emergencyCount = document.getElementById("emergencyCount");

var contactNameInput = document.getElementById("name");
var contactPhoneInput = document.getElementById("phone");
var contactEmailInput = document.getElementById("email");
var contactAddressInput = document.getElementById("address");
var contactGroupInput = document.getElementById("group");
var contactNoteInput = document.getElementById("note");
var contactStatusFavInput = document.getElementById("favorite");
var contactStatusEmerInput = document.getElementById("emerg");

var contactsList = [];
var favoriteList = [];
var emergencyList = [];

var updateIndex = -1;
var searchTerm = "";

totalCount.textContent = contactsList.length;
favoriteCount.textContent = favoriteList.length;
emergencyCount.textContent = emergencyList.length;

function addContact() {
    updateIndex = -1;

    clearData();

    document.querySelector(".form-head h2").textContent = "Add New Contact";

    document.getElementById("saveBtn").innerHTML =
        '<i class="fa-solid fa-check"></i> Save Contact';

    document.querySelector(".overlay").classList.remove("d-none");
}

function closeAddContact() {
    document.querySelector(".overlay").classList.add("d-none");

    updateIndex = -1;

    clearData();
}

function contactDetails() {

    if (validateData() === false) {
        return;
    }

    var contact = {
        name: contactNameInput.value.trim(),
        phone: contactPhoneInput.value.trim(),
        email: contactEmailInput.value.trim(),
        address: contactAddressInput.value.trim(),
        group: contactGroupInput.value,
        note: contactNoteInput.value.trim(),
        favorite: contactStatusFavInput.checked,
        emergency: contactStatusEmerInput.checked,
    };

    if (updateIndex === -1) {
        contactsList.push(contact);
    } else {
        contactsList[updateIndex] = contact;
    }

    totalCount.textContent = contactsList.length;

    favouriteItems();
    emergencyItems();
    displayContact();
    saveData();
    closeAddContact();
}

function displayContact() {

    var cartona = "";

    for (var i = 0; i < contactsList.length; i++) {

        if (
            !contactsList[i].name.toLowerCase().includes(searchTerm) &&
            !contactsList[i].phone.includes(searchTerm) &&
            !contactsList[i].email.toLowerCase().includes(searchTerm)
        ) {
            continue;
        }

        cartona += `
            <div class="p-5">
                <div class="card p-0 shadow border-0">

                    <div class="card-body d-flex flex-wrap flex-column gap-5">

                        <div class="head d-flex flex-wrap align-items-center gap-3">

                            <div class="icon bg-success p-5 rounded-9">
                                <p class="m-0 fg-white text-uppercase fw-bold fs-lg">
                                    ${escapeHTML(getInitials(contactsList[i].name))}
                                </p>
                            </div>

                            <div class="contactName text-start">

                                <h2 class="fs-md fw-bold">
                                    ${escapeHTML(contactsList[i].name)}
                                </h2>

                                <div class="phoone d-flex flex-wrap align-items-center gap-3">

                                    <i class="fa-solid fa-phone fg-primary p-2 bg-primary rounded-5 bg-20 fs-sm"></i>

                                    <p class="fg-secondary m-0">
                                        ${escapeHTML(contactsList[i].phone)}
                                    </p>

                                </div>

                            </div>

                        </div>

                        <div class="mail d-flex flex-wrap align-items-center gap-3">

                            <i class="fa-solid fa-envelope fg-warning p-2 bg-warning rounded-5 bg-20 fs-sm"></i>

                            <p class="fg-secondary m-0">
                                ${escapeHTML(contactsList[i].email)}
                            </p>

                        </div>

                        <div class="address d-flex flex-wrap align-items-center gap-3">

                            <i class="fa-solid fa-location-dot fg-danger p-2 bg-danger rounded-5 bg-20 fs-sm"></i>

                            <p class="fg-secondary m-0">
                                ${escapeHTML(contactsList[i].address)}
                            </p>

                        </div>

                        <div class="grouup text-start">

                            <span class="badge theme-primary">
                                ${escapeHTML(contactsList[i].group)}
                            </span>

                        </div>

                    </div>

                    <div class="card-footer d-flex flex-wrap justify-content-between align-items-center">

                        <div class="contactBtn">

                            <i onclick="callContact(${i})"
                                class="fa-solid fa-phone fg-primary p-2 bg-primary rounded-5 bg-20 fs-sm">
                            </i>

                            <i onclick="emailContact(${i})"
                                class="fa-solid fa-envelope fg-warning p-2 bg-warning rounded-5 bg-20 fs-sm">
                            </i>

                        </div>

                        <div class="actions d-flex flex-wrap gap-3">

                            <i onclick="toggleFavorite(${i})"
                                class="fa-solid fa-star fs-xs ${contactsList[i].favorite ? 'fg-yellow' : 'fg-secondary'}">
                            </i>

                            <i onclick="toggleEmergency(${i})"
                                class="fa-solid fa-heart fs-xs ${contactsList[i].emergency ? 'fg-danger' : 'fg-secondary'}">
                            </i>

                            <i onclick="updateContact(${i})"
                                class="fa-solid fa-edit fg-secondary fs-xs">
                            </i>

                            <i onclick="deleteContact(${i})"
                                class="fa-solid fa-trash fg-secondary fs-xs">
                            </i>

                        </div>

                    </div>

                </div>
            </div>
        `;
    }

    document.getElementById("rowData").innerHTML = cartona;

    var allContactsCount = document.getElementById("allContactsCount");

    if (allContactsCount !== null) {
        allContactsCount.textContent = contactsList.length;
    }

    if (cartona === "") {
        document.querySelector(".noContact").classList.remove("d-none");
    } else {
        document.querySelector(".noContact").classList.add("d-none");
    }
}

function clearData() {

    contactNameInput.value = "";
    contactPhoneInput.value = "";
    contactEmailInput.value = "";
    contactAddressInput.value = "";
    contactGroupInput.value = "select";
    contactNoteInput.value = "";

    contactStatusFavInput.checked = false;
    contactStatusEmerInput.checked = false;
}

function favouriteItems() {

    favoriteList = [];

    for (var i = 0; i < contactsList.length; i++) {

        if (contactsList[i].favorite === true) {
            favoriteList.push(contactsList[i]);
        }

    }

    favoriteCount.textContent = favoriteList.length;

    favouriteDisplay();
}

function favouriteDisplay() {

    var favCartona = "";

    for (var i = 0; i < favoriteList.length; i++) {

        favCartona += `
            <div class="favContent w-100">

                <div class="head d-flex flex-wrap align-items-center gap-3">

                    <div class="icon bg-success p-4 rounded-3">

                        <p class="m-0 fg-white text-uppercase fw-bold fs-sm">
                            ${escapeHTML(getInitials(favoriteList[i].name))}
                        </p>

                    </div>

                    <div class="contactName text-start d-flex flex-wrap justify-content-between">

                        <div>

                            <h2 class="fs-sm fw-bold">
                                ${escapeHTML(favoriteList[i].name)}
                            </h2>

                            <p class="fg-secondary fs-sm m-0">
                                ${escapeHTML(favoriteList[i].phone)}
                            </p>

                        </div>

                        <div class="phoone d-flex flex-wrap align-items-center gap-3">

                            <i onclick="callContact(${contactsList.indexOf(favoriteList[i])})"
                                class="fa-solid fa-phone fg-primary p-2 bg-primary rounded-5 bg-20 fs-sm">
                            </i>

                        </div>

                    </div>

                </div>

            </div>
        `;
    }

    if (favoriteList.length === 0) {

        favCartona = `
            <p class="fs-sm fg-secondary text-center m-0">
                No favorites yet
            </p>
        `;
    }

    document.getElementById("favContent").innerHTML = favCartona;
}

function emergencyItems() {

    emergencyList = [];

    for (var i = 0; i < contactsList.length; i++) {

        if (contactsList[i].emergency === true) {
            emergencyList.push(contactsList[i]);
        }

    }

    emergencyCount.textContent = emergencyList.length;

    emergencyDisplay();
}

function emergencyDisplay() {

    var emerCartona = "";

    for (var i = 0; i < emergencyList.length; i++) {

        emerCartona += `
            <div class="favContent w-100">

                <div class="head d-flex flex-wrap align-items-center gap-3">

                    <div class="icon bg-success p-4 rounded-3">

                        <p class="m-0 fg-white text-uppercase fw-bold fs-sm">
                            ${escapeHTML(getInitials(emergencyList[i].name))}
                        </p>

                    </div>

                    <div class="contactName text-start d-flex flex-wrap justify-content-between">

                        <div>

                            <h2 class="fs-sm fw-bold">
                                ${escapeHTML(emergencyList[i].name)}
                            </h2>

                            <p class="fg-secondary fs-sm m-0">
                                ${escapeHTML(emergencyList[i].phone)}
                            </p>

                        </div>

                        <div class="phoone d-flex flex-wrap align-items-center gap-3">

                            <i onclick="callContact(${contactsList.indexOf(emergencyList[i])})"
                                class="fa-solid fa-phone fg-primary p-2 bg-primary rounded-5 bg-20 fs-sm">
                            </i>

                        </div>

                    </div>

                </div>

            </div>
        `;
    }

    if (emergencyList.length === 0) {

        emerCartona = `
            <p class="fs-sm fg-secondary text-center m-0">
                No emergency contacts
            </p>
        `;
    }

    document.getElementById("emerContent").innerHTML = emerCartona;
}

function toggleFavorite(i) {

    contactsList[i].favorite = !contactsList[i].favorite;

    favouriteItems();
    displayContact();
    saveData();
}

function toggleEmergency(i) {

    contactsList[i].emergency = !contactsList[i].emergency;

    emergencyItems();
    displayContact();
    saveData();
}

function deleteContact(i) {

    var confirmation = confirm(
        "Are you sure you want to delete this contact?"
    );

    if (confirmation === true) {

        contactsList.splice(i, 1);

        totalCount.textContent = contactsList.length;

        favouriteItems();
        emergencyItems();
        displayContact();
        saveData();
    }
}

function updateContact(i) {

    updateIndex = i;

    contactNameInput.value = contactsList[i].name;
    contactPhoneInput.value = contactsList[i].phone;
    contactEmailInput.value = contactsList[i].email;
    contactAddressInput.value = contactsList[i].address;
    contactGroupInput.value = contactsList[i].group;
    contactNoteInput.value = contactsList[i].note;

    contactStatusFavInput.checked = contactsList[i].favorite;
    contactStatusEmerInput.checked = contactsList[i].emergency;

    document.querySelector(".overlay").classList.remove("d-none");

    document.querySelector(".form-head h2").textContent = "Update Contact";

    document.getElementById("saveBtn").innerHTML =
        '<i class="fa-solid fa-check"></i> Update Contact';
}

function searchContacts(value) {

    searchTerm = value.trim().toLowerCase();

    displayContact();
}

function saveData() {

    localStorage.setItem(
        "contactsList",
        JSON.stringify(contactsList)
    );
}

function validateData() {

    var nameRegex = /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]{1,49}$/u;
    var phoneRegex = /^\+?[0-9]{7,15}$/;
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameRegex.test(contactNameInput.value.trim()) === false) {

        alert("Please enter a valid name");

        contactNameInput.focus();

        return false;
    }

    if (phoneRegex.test(contactPhoneInput.value.trim()) === false) {

        alert("Please enter a valid phone number");

        contactPhoneInput.focus();

        return false;
    }

    if (
        contactEmailInput.value.trim() !== "" &&
        emailRegex.test(contactEmailInput.value.trim()) === false
    ) {

        alert("Please enter a valid email address");

        contactEmailInput.focus();

        return false;
    }

    return true;
}

function getInitials(name) {

    var words = name.trim().split(/\s+/);

    if (words.length > 1) {

        return (
            words[0][0] + words[1][0]
        ).toUpperCase();

    } else {

        return words[0].slice(0, 2).toUpperCase();
    }
}

function callContact(i) {

    window.location.href = "tel:" + contactsList[i].phone;
}

function emailContact(i) {

    if (contactsList[i].email === "") {

        alert("No email address available");

    } else {

        window.location.href =
            "mailto:" + encodeURIComponent(contactsList[i].email);
    }
}

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Local Storage

if (localStorage.getItem("contactsList") !== null) {

    try {

        var savedContacts = JSON.parse(
            localStorage.getItem("contactsList")
        );

        if (Array.isArray(savedContacts)) {
            contactsList = savedContacts;
        }

    } catch (error) {

        contactsList = [];
    }
}

totalCount.textContent = contactsList.length;

favouriteItems();
emergencyItems();
displayContact();
