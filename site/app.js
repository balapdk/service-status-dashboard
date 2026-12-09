const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Operational",
        update: "Payment confirmations are back to normal."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];
 
 
const statusFilter = document.getElementById("status-filter");
const serviceList = document.getElementById("service-list");
const emptyState = document.getElementById("empty-state");
 
 
// Display services
function displayServices(filter = "All") {
 
    serviceList.innerHTML = "";
 
    const filteredServices =
        filter === "All"
            ? services
            : services.filter(service => service.status === filter);
 
 
    if (filteredServices.length === 0) {
        emptyState.hidden = false;
        return;
    }
 
    emptyState.hidden = true;
 
 
    filteredServices.forEach(service => {
 
        const row = document.createElement("tr");
 
        const badgeClass =
            service.status.toLowerCase();
 
 
        row.innerHTML = `
            <td><strong>${service.name}</strong></td>
 
            <td>
                <span class="badge badge-${badgeClass}">
                    ${service.status}
                </span>
            </td>
 
            <td>${service.update}</td>
        `;
 
        serviceList.appendChild(row);
    });
}
 
 
// Show all services initially
displayServices();
 
 
// Filter services
statusFilter.addEventListener("change", function () {
    displayServices(this.value);
});
 
 
// ------------------------------
// Incident Form Validation
// ------------------------------
 
const incidentForm =
    document.getElementById("incident-form");
 
const serviceSelect =
    document.getElementById("service-select");
 
const incidentSummary =
    document.getElementById("incident-summary");
 
const serviceError =
    document.getElementById("service-error");
 
const summaryError =
    document.getElementById("summary-error");
 
const formMessage =
    document.getElementById("form-message");
 
 
incidentForm.addEventListener("submit", function (event) {
 
    event.preventDefault();
 
    // Clear previous errors/messages
    serviceError.textContent = "";
    summaryError.textContent = "";
    formMessage.textContent = "";
    formMessage.className = "form-message";
 
    serviceSelect.classList.remove("input-error");
    incidentSummary.classList.remove("input-error");
 
 
    const selectedService = serviceSelect.value;
 
    // Trim leading/trailing spaces
    const summary = incidentSummary.value.trim();
 
    let valid = true;
 
 
    // Validate service
    if (selectedService === "") {
 
        serviceError.textContent =
            "Please select a service.";
 
        serviceSelect.classList.add("input-error");
 
        valid = false;
    }
 
 
    // Validate summary
    if (summary.length < 10 || summary.length > 120) {
 
        summaryError.textContent =
            "Summary must be 10–120 characters.";
 
        incidentSummary.classList.add("input-error");
 
        valid = false;
    }
 
 
    // Stop if invalid
    if (!valid) {
        return;
    }
 
 
    // Success
    formMessage.textContent =
        `Demo report accepted for ${selectedService}`;
 
    formMessage.className =
        "form-message success";
});
 