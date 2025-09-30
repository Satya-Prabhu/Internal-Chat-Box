// Search Contacts
const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    document.querySelectorAll(".contacts .contact").forEach(contact => {
        const name = contact.querySelector(".contact-name").innerText.toLowerCase();
        contact.style.display = name.includes(query) ? "flex" : "none";
    });
});

// Tabs (Groups / Private)
document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll(".tab");
    const groupsList = document.getElementById("groups");
    const privateList = document.getElementById("private-list");
    
    // Default state → Private tab active
    tabs.forEach(tab => tab.classList.remove("active"));
    document.querySelector('.tab[data-tab="private"]').classList.add("active");
    groupsList.style.display = "none";
    privateList.style.display = "block";
    
    // Switch tabs on click
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            if (tab.dataset.tab === "groups") {
                groupsList.style.display = "block";
                privateList.style.display = "none";
            } else {
                groupsList.style.display = "none";
                privateList.style.display = "block";
            }
        });
    });
});


// Dynamic Contact Switching
document.addEventListener("DOMContentLoaded", () => {
    const contacts = document.querySelectorAll(".contacts .contact");
    const chatHeader = document.querySelector(".chat-header .contact");
    
    contacts.forEach(contact => {
        contact.addEventListener("click", () => {
            // Remove 'active' from all contacts
            contacts.forEach(c => c.classList.remove("active"));
            
            // Add 'active' to the clicked one
            contact.classList.add("active");
            
            // Get contact details
            const avatar = contact.querySelector(".contact-avatar").innerText;
            const name = contact.querySelector(".contact-name").innerText;
            const status = contact.querySelector(".contact-status").innerHTML;
            
            // Update chat header
            chatHeader.querySelector(".contact-avatar").innerText = avatar;
            chatHeader.querySelector(".contact-name").innerText = name;
            chatHeader.querySelector(".contact-status").innerHTML = status;
        });
    });
});


// Meeting Modal (Open/Close)
const modal = document.getElementById("meeting-modal");
const openBtn = document.getElementById("meet-btn");
const closeBtn = document.querySelector(".close-modal");

openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
});

