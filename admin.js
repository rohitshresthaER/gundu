
const API_URL = "http://127.0.0.1:8001";

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const loginBtn = document.getElementById("loginBtn");

loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    loginMessage.textContent = "Signing in...";
    loginMessage.style.color = "#2563eb";
    loginBtn.disabled = true;

    try {
        const formData = new URLSearchParams();

        formData.append("username", username);
        formData.append("password", password);

        const response = await fetch(`${API_URL}/admin/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Login failed");
        }

        // Save login information
        sessionStorage.setItem("admin_token", data.access_token);
        sessionStorage.setItem("admin_role", data.role);
        sessionStorage.setItem("ward_id", data.ward_id ?? "");

        loginMessage.textContent = "Login successful!";
        loginMessage.style.color = "green";

        // Redirect based on admin role
        setTimeout(() => {
            if (data.role === "super_admin") {
                window.location.href = "super-dashboard.html";
            } 
            else if (data.role === "sub_admin") {
                window.location.href = "ward-dashboard.html";
            }
            else {
                loginMessage.textContent = "Unknown admin role.";
                loginBtn.disabled = false;
            }
        }, 1000);

    } catch (error) {
        loginMessage.textContent = error.message;
        loginMessage.style.color = "red";
        loginBtn.disabled = false;
    }
});
