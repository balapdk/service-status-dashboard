const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Operational",
        update: "Payment confirmations may take longer than usual."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];

const serviceList = document.getElementById("serviceList");
const filter = document.getElementById("statusFilter");
const serviceSelect = document.getElementById("serviceSelect");
const form = document.getElementById("incidentForm");
const messageBox = document.getElementById("messageBox");

function badgeClass(status) {
    switch (status) {
        case "Operational":
            return "operational";
        case "Degraded":
            return "degraded";
        case "Outage":
            return "outage";
        default:
            return "";
    }
}

function renderServices(selectedStatus = "All") {
    serviceList.innerHTML = "";

    const filteredServices =
        selectedStatus === "All"
            ? services
            : services.filter(service => service.status === selectedStatus);

    filteredServices.forEach(service => {
        const card = document.createElement("div");
        card.className = "service-card";

        card.innerHTML = `
            <div class="service-header">
                <h3>${service.name}</h3>
                <span class="badge ${badgeClass(service.status)}">
                    ${service.status}
                </span>
            </div>
            <p class="update-text">${service.update}</p>
        `;

        serviceList.appendChild(card);
    });
}

function populateServiceDropdown() {
    services.forEach(service => {
        const option = document.createElement("option");
        option.value = service.name;
        option.textContent = service.name;
        serviceSelect.appendChild(option);
    });
}

filter.addEventListener("change", () => {
    renderServices(filter.value);
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const service = serviceSelect.value;
    const summary = document
        .getElementById("incidentSummary")
        .value
        .trim();

    if (!service || !summary) {
        messageBox.className = "message-box error";
        messageBox.textContent =
            "Please select a service and enter an incident summary.";
        return;
    }

    messageBox.className = "message-box success";
    messageBox.textContent =
        `Demo incident report submitted for ${service}.`;

    form.reset();
});

populateServiceDropdown();
renderServices();
