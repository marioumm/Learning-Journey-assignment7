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
totalCount.textContent = contactsList.length;
var favoriteList = [];
favoriteCount.textContent = favoriteList.length;
var emergencyList = [];
emergencyCount.textContent = emergencyList.length;

function addContact() {
  document.querySelector(".overlay").classList.remove("d-none");
}
function closeAddContact() {
  document.querySelector(".overlay").classList.add("d-none");
}
function contactDetails() {
  var contact = {
    name: contactNameInput.value,
    phone: contactPhoneInput.value,
    email: contactEmailInput.value,
    address: contactAddressInput.value,
    group: contactGroupInput.value,
    note: contactNoteInput.value,
    favorite: contactStatusFavInput.checked,
    emergency: contactStatusEmerInput.checked,
  };
  contactsList.push(contact);
  totalCount.textContent = contactsList.length;
  favouriteItems()
  emergencyItems()
  displayContact();
  closeAddContact();
  clearData();
}
function displayContact() {
  var cartona = "";
  for (var i = 0; i < contactsList.length; i++) {
    cartona += `
                           <div class="p-5">
                            <div class="card p-0 shadow border-0">
                                <div class="card-body d-flex flex-wrap flex-column gap-5">
                                    <div class="head d-flex flex-wrap align-items-center gap-3">
                                        <div class="icon bg-success p-5 rounded-9">
                                            <p class="m-0 fg-white text-uppercase fw-bold fs-lg">nm</p>
                                        </div>
                                        <div class="contactName text-start">
                                            <h2 class="fs-md fw-bold">${contactsList[i].name}</h2>
                                            <div class="phoone d-flex flex-wrap align-items-center gap-3">
                                                <i class="fa-solid fa-phone fg-primary p-2 bg-primary rounded-5 bg-20 fs-sm"></i>
                                                <p class="fg-secondary m-0">${contactsList[i].phone}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="mail d-flex flex-wrap align-items-center gap-3">
                                        <i class="fa-solid fa-envelope fg-warning p-2 bg-warning rounded-5 bg-20 fs-sm"></i>
                                        <p class="fg-secondary m-0">${contactsList[i].email}</p>
                                    </div>
                                    <div class="address d-flex flex-wrap align-items-center gap-3">
                                        <i class="fa-solid fa-location-dot fg-danger p-2 bg-danger rounded-5 bg-20 fs-sm"></i>
                                        <p class="fg-secondary m-0">${contactsList[i].address}</p>
                                    </div>
                                    <div class="grouup text-start">
                                        <span class="badge theme-primary">
                                        ${contactsList[i].group}
                                        </span>
                                    </div>
                                </div>
                                <div class="card-footer d-flex flex-wrap justify-content-between align-items-center">
                                    <div class="contactBtn">
                                        <i class="fa-solid fa-phone fg-primary p-2 bg-primary rounded-5 bg-20 fs-sm"></i>
                                        <i class="fa-solid fa-envelope fg-warning p-2 bg-warning rounded-5 bg-20 fs-sm"></i>
                                    </div>
                                    <div class="actions d-flex flex-wrap gap-3">
                                    
                                        <i onclick="toggleFavorite(${i})" class="fa-solid fa-star fg-secondary fs-xs"></i>
                                        <i onclick="" class="fa-solid fa-heart fg-secondary fs-xs"></i>
                                        <i class="fa-solid fa-edit fg-secondary fs-xs"></i>
                                        <i class="fa-solid fa-trash fg-secondary fs-xs"></i>
                                    </div>
                                </div>
                               </div>
                           </div>
                        
    `;
  }
  document.querySelector(".noContact").classList.add("d-none");
  document.getElementById("rowData").innerHTML = cartona;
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
    favCartona += `<div class="favContent w-100">
                        <div class="head d-flex flex-wrap align-items-center gap-3">
                            <div class="icon bg-success p-4 rounded-3">
                                <p class="m-0 fg-white text-uppercase fw-bold fs-sm">nm</p>
                            </div>
                            <div class="contactName text-start d-flex flex-wrap justify-content-between">
                                <div>
                                    <h2 class="fs-sm fw-bold">${favoriteList[i].name}</h2>
                                <p class="fg-secondary fs-sm m-0">${favoriteList[i].phone}</p>
                                </div>
                                <div class="phoone d-flex flex-wrap align-items-center gap-3">
                                    <i class="fa-solid fa-phone fg-primary p-2 bg-primary rounded-5 bg-20 fs-sm"></i>
                                </div>
                            </div>
                        </div>
                    </div>`;
  }
  document.getElementById("favContent").innerHTML = favCartona;
}
function emergencyItems() {
    if (contactStatusEmerInput.checked) {
        var emerContact = {
            name: contactNameInput.value,
            phone: contactPhoneInput.value,
          };
          emergencyList.push(emerContact);
          emergencyCount.textContent =  emergencyList.length;
          emergencyDisplay()
    }
}
function emergencyDisplay() {
    var emerCartona = "";
  for (var i = 0; i < emergencyList.length; i++) {
    emerCartona += `<div class="favContent w-100">
                        <div class="head d-flex flex-wrap align-items-center gap-3">
                            <div class="icon bg-success p-4 rounded-3">
                                <p class="m-0 fg-white text-uppercase fw-bold fs-sm">nm</p>
                            </div>
                            <div class="contactName text-start d-flex flex-wrap justify-content-between">
                                <div>
                                    <h2 class="fs-sm fw-bold">${emergencyList[i].name}</h2>
                                <p class="fg-secondary fs-sm m-0">${emergencyList[i].phone}</p>
                                </div>
                                <div class="phoone d-flex flex-wrap align-items-center gap-3">
                                    <i class="fa-solid fa-phone fg-primary p-2 bg-primary rounded-5 bg-20 fs-sm"></i>
                                </div>
                            </div>
                        </div>
                    </div>`;
  }
  document.getElementById("emerContent").innerHTML = emerCartona;
}
function toggleFavorite(i) {
    contactsList[i].favorite = !contactsList[i].favorite;
    favouriteItems();
    displayContact();
}