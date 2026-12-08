
document.addEventListener("DOMContentLoaded", async function () {

    const API_URL = "http://127.0.0.1:8001";

    const token = sessionStorage.getItem("admin_token");
    const role = sessionStorage.getItem("admin_role");

    // Check Ward Admin login
    if (!token || role !== "sub_admin") {
        window.location.href = "admin.html";
        return;
    }

    // Logout
    window.logout = function () {
        sessionStorage.clear();
        window.location.href = "admin.html";
    };

    // Load Ward Dashboard
    async function loadWardDashboard() {

        try {
            const response = await fetch(
                `${API_URL}/admin/ward-dashboard`,
                {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Unable to load dashboard");
            }

            // Display ward information
            const wardNumber = data.ward_number ?? "--";
            const wardName = data.ward_name ?? "Ward Administrator";
            const municipality = data.municipality ?? "--";

            document.getElementById("wardNumber").textContent =
                wardNumber;

            document.getElementById("wardInfo").textContent =
                wardName;

            document.getElementById("municipality").textContent =
                municipality;

            document.getElementById("totalServices").textContent =
                "Coming Soon";

        } catch (error) {
            document.getElementById("wardInfo").textContent =
                error.message;
        }
    }

    loadWardDashboard();

});
