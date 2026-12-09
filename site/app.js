const services = [
 
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
 
    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },
 
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
 
];
 
 
// ================================
// ELEMENTS
// ================================
 
const statusFilter =
    document.getElementById("status-filter");
 
const serviceList =
    document.getElementById("service-list");
 
const emptyState =
    document.getElementById("empty-state");
 
 
// ================================
// DISPLAY SERVICES
// ================================
 
function displayServices(filter = "All") {
 
    serviceList.innerHTML = "";
 
    const filteredServices =
        filter === "All"
            ? services
            : services.filter(
                service => service.status === filter
            );
 
 
    // No services found
    if (filteredServices.length === 0) {
 
        emptyState.hidden = false;
 
        return;
    }
 
 
    emptyState.hidden = true;
 
 
    filteredServices.forEach(service => {
 
        const row =
            document.createElement("tr");
 
 
        const statusClass =
            "status-" +
            service.status.toLowerCase();
 
 
        row.innerHTML = `
 
            <td>
                ${service.name}
            </td>
 
            <td class="${statusClass}">
                ${service.status}
            </td>
 
            <td>
                ${service.update}
            </td>
 
        `;
 
 
        serviceList.appendChild(row);
 
    });
 
}
 
 
// Initially display everything
displayServices();
 
 
// ================================
// FILTER
// ================================
 
statusFilter.addEventListener(
    "change",
    function () {
 
        displayServices(this.value);
 
    }
);
 
 
// ================================
// FORM
// ================================
 
const form =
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
 
 
// ================================
// FORM SUBMIT
// ================================
 
form.addEventListener(
    "submit",
    function (event) {
 
        event.preventDefault();
 
 
        // Remove previous messages
        serviceError.textContent = "";
 
        summaryError.textContent = "";
 
        formMessage.textContent = "";
 
        formMessage.className =
            "form-message";
 
 
        serviceSelect.classList.remove(
            "input-error"
        );
 
        incidentSummary.classList.remove(
            "input-error"
        );
 
 
        const selectedService =
            serviceSelect.value;
 
 
        // IMPORTANT:
        // remove beginning/end spaces
        const summary =
            incidentSummary.value.trim();
 
 
        let valid = true;
 
 
        // -------------------------
        // SERVICE VALIDATION
        // -------------------------
 
        if (!selectedService) {
 
            serviceError.textContent =
                "Please select a service.";
 
            serviceSelect.classList.add(
                "input-error"
            );
 
            valid = false;
 
        }
 
 
        // -------------------------
        // SUMMARY VALIDATION
        // -------------------------
 
        if (
            summary.length < 10 ||
            summary.length > 120
        ) {
 
            summaryError.textContent =
                "Incident summary must be between 10 and 120 characters.";
 
            incidentSummary.classList.add(
                "input-error"
            );
 
            valid = false;
 
        }
 
 
        // Invalid form
        if (!valid) {
 
            return;
 
        }
 
 
        // -------------------------
        // SUCCESS
        // -------------------------
 
        formMessage.textContent =
            `Demo report accepted for ${selectedService}`;
 
        formMessage.className =
            "form-message success";
 
    }
);
 