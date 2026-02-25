const API_BASE = "http://127.0.0.1:5000/api";

let isLogin = true;

window.onload = function() {
    const token = localStorage.getItem("token");
    if (token) {
        fetchProfile(token);
    }
};

function toggleForm() {
    isLogin = !isLogin;

    document.getElementById("formTitle").innerText = isLogin ? "Login" : "Register";
    document.getElementById("authBtn").innerText = isLogin ? "Login" : "Register";
    document.getElementById("nameField").classList.toggle("hidden");

    document.querySelector(".switch").innerText =
        isLogin ? "Don't have an account? Register"
                : "Already have an account? Login";

    document.getElementById("message").innerText = "";
}

async function handleAuth() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (isLogin) {
        await login(email, password);
    } else {
        const name = document.getElementById("name").value;
        await register(name, email, password);
    }
}

async function register(name, email, password) {
    const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    document.getElementById("message").innerText = data.message;
}

async function login(email, password) {
    const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
        localStorage.setItem("token", data.access_token);
        fetchProfile(data.access_token);
    } else {
        document.getElementById("message").innerText = data.message;
    }
}

async function fetchProfile(token) {
    const res = await fetch(`${API_BASE}/profile`, {
        headers: { "Authorization": `Bearer ${token}` }
    });

    if (!res.ok) {
        logout();
        return;
    }

    const user = await res.json();

    document.getElementById("authSection").classList.add("hidden");
    document.getElementById("dashboardSection").classList.remove("hidden");
    document.getElementById("userName").innerText = user.name;
}

function logout() {
    localStorage.removeItem("token");
    document.getElementById("dashboardSection").classList.add("hidden");
    document.getElementById("authSection").classList.remove("hidden");
}