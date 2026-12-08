
document.addEventListener("DOMContentLoaded", function () {

    const API_URL = "http://127.0.0.1:8001";
    const token = sessionStorage.getItem("admin_token");
    const role = sessionStorage.getItem("admin_role");

    if (!token || role !== "super_admin") {
        window.location.href = "admin.html";
        return;
    }

    // Show / Hide Ward Form
    window.showWardForm = function () {
        const form = document.getElementById("wardForm");

        if (form.style.display === "none") {
            form.style.display = "block";
        } else {
            form.style.display = "none";
        }
    };

    // Logout
    window.logout = function () {
        sessionStorage.clear();
        window.location.href = "admin.html";
    };

    // API helper
    async function apiFetch(path, options = {}) {
        const response = await fetch(`${API_URL}${path}`, {
            ...options,
            headers: {
                "Authorization": `Bearer ${token}`,
                ...(options.body ? {
                    "Content-Type": "application/json"
                } : {}),
                ...options.headers
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Request failed");
        }

        return data;
    }

    // Load Wards
    async function loadWards() {
        const tableBody = document.getElementById("wardTableBody");

        try {
            const data = await apiFetch("/admin/wards");

            document.getElementById("totalWards").textContent =
                data.total_wards;

            tableBody.replaceChildren();

            data.wards.forEach(ward => {
                const row = document.createElement("tr");

                [ward.id, ward.ward_number, ward.ward_name,
                 ward.municipality].forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

                tableBody.appendChild(row);
            });

        } catch (error) {
            tableBody.textContent = error.message;
        }
    }

    // Create Ward
    document.getElementById("createWardForm")
        .addEventListener("submit", async function (e) {

        e.preventDefault();

        const message = document.getElementById("wardMessage");
        message.textContent = "Creating ward...";

        try {
            const data = await apiFetch("/admin/create-ward", {
                method: "POST",
                body: JSON.stringify({
                    ward_number: Number(document.getElementById("wardNumber").value),
                    ward_name: document.getElementById("wardName").value,
                    municipality: document.getElementById("municipality").value
                })
            });

            message.textContent = data.message || "Ward created successfully!";
            message.style.color = "green";

            this.reset();
            document.getElementById("municipality").value = "Suryabinayak";

            loadWards();

        } catch (error) {
            message.textContent = error.message;
            message.style.color = "red";
        }
    });

    // Create Ward Admin
    document.getElementById("createAdminForm")
        .addEventListener("submit", async function (e) {

        e.preventDefault();

        const message = document.getElementById("adminMessage");
        message.textContent = "Creating Ward Admin...";

        try {
            const data = await apiFetch("/admin/create-ward-admin", {
                method: "POST",
                body: JSON.stringify({
                    username: document.getElementById("adminUsername").value,
                    password: document.getElementById("adminPassword").value,
                    ward_id: Number(document.getElementById("adminWardId").value)
                })
            });

            message.textContent = data.message || "Ward Admin created successfully!";
            message.style.color = "green";

            this.reset();

        } catch (error) {
            message.textContent = error.message;
            message.style.color = "red";
        }
    });

    loadWards();

});
