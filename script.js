/* =========================================================
   TRACKPRO | LOGISTICS INTELLIGENCE CENTER
   Front-end demonstration using browser localStorage.
   Demo login: admin@trackpro.com / Admin@123
   ========================================================= */

"use strict";

const STORAGE = {
    users: "trackpro_users_v1",
    session: "trackpro_session_v1",
    packages: "trackpro_packages_v1",
    couriers: "trackpro_couriers_v1",
    routes: "trackpro_routes_v1",
    notifications: "trackpro_notifications_v1",
    theme: "trackpro_theme_v1"
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const today = () => new Date().toISOString().slice(0, 10);

const dateAfter = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().slice(0, 10);
};

const makeId = (prefix) =>
    `${prefix}-${Date.now().toString().slice(-7)}-${Math.floor(Math.random() * 90 + 10)}`;

const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));

const titleCase = (value = "") =>
    value.replace(/-/g, " ").replace(/\b\w/g, char => char.toUpperCase());

const formatDate = (value) =>
    value
        ? new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        })
        : "Not scheduled";


/* ================= SAMPLE DATA ================= */

const defaultPackages = [
    {
        id: "TRK-2026-001",
        recipient: "Aarav Mehta",
        email: "aarav@example.com",
        phone: "9876543210",
        origin: "Hyderabad",
        destination: "Bengaluru",
        status: "in-transit",
        courier: "Rahul Sharma",
        weight: "2.5 kg",
        date: dateAfter(2),
        created: dateAfter(-2),
        notes: "Handle with care",
        history: [
            {
                status: "pending",
                location: "Hyderabad Distribution Center",
                date: dateAfter(-2),
                time: "09:15 AM",
                note: "Shipment registered"
            },
            {
                status: "in-transit",
                location: "Kurnool Transit Hub",
                date: dateAfter(-1),
                time: "02:40 PM",
                note: "Package departed facility"
            }
        ]
    },
    {
        id: "TRK-2026-002",
        recipient: "Priya Reddy",
        email: "priya@example.com",
        phone: "9876543211",
        origin: "Chennai",
        destination: "Hyderabad",
        status: "delivered",
        courier: "Sneha Rao",
        weight: "1.2 kg",
        date: dateAfter(-1),
        created: dateAfter(-4),
        notes: "",
        history: [
            {
                status: "pending",
                location: "Chennai Hub",
                date: dateAfter(-4),
                time: "10:00 AM",
                note: "Shipment registered"
            },
            {
                status: "in-transit",
                location: "Vijayawada Hub",
                date: dateAfter(-2),
                time: "11:30 AM",
                note: "In transit"
            },
            {
                status: "delivered",
                location: "Hyderabad",
                date: dateAfter(-1),
                time: "04:20 PM",
                note: "Delivered successfully"
            }
        ]
    },
    {
        id: "TRK-2026-003",
        recipient: "Rohan Kumar",
        email: "rohan@example.com",
        phone: "9876543212",
        origin: "Mumbai",
        destination: "Pune",
        status: "out-for-delivery",
        courier: "Arjun Kumar",
        weight: "3 kg",
        date: today(),
        created: dateAfter(-1),
        notes: "",
        history: [
            {
                status: "pending",
                location: "Mumbai Hub",
                date: dateAfter(-1),
                time: "08:00 AM",
                note: "Shipment registered"
            },
            {
                status: "out-for-delivery",
                location: "Pune Delivery Center",
                date: today(),
                time: "08:45 AM",
                note: "Courier is out for delivery"
            }
        ]
    },
    {
        id: "TRK-2026-004",
        recipient: "Ananya Sharma",
        email: "ananya@example.com",
        phone: "9876543213",
        origin: "Delhi",
        destination: "Jaipur",
        status: "delayed",
        courier: "Rahul Sharma",
        weight: "0.8 kg",
        date: dateAfter(1),
        created: dateAfter(-3),
        notes: "Weather delay",
        history: [
            {
                status: "pending",
                location: "Delhi Hub",
                date: dateAfter(-3),
                time: "01:10 PM",
                note: "Shipment registered"
            },
            {
                status: "delayed",
                location: "Gurugram Transit Hub",
                date: dateAfter(-1),
                time: "06:00 PM",
                note: "Delay due to operational conditions"
            }
        ]
    },
    {
        id: "TRK-2026-005",
        recipient: "Vikram Patel",
        email: "vikram@example.com",
        phone: "9876543214",
        origin: "Bengaluru",
        destination: "Mysuru",
        status: "pending",
        courier: "Priya Nair",
        weight: "4.1 kg",
        date: dateAfter(3),
        created: today(),
        notes: "",
        history: [
            {
                status: "pending",
                location: "Bengaluru Hub",
                date: today(),
                time: "10:15 AM",
                note: "Shipment registered"
            }
        ]
    },
    {
        id: "TRK-2026-006",
        recipient: "Meera Iyer",
        email: "meera@example.com",
        phone: "9876543215",
        origin: "Kochi",
        destination: "Coimbatore",
        status: "failed",
        courier: "Arjun Kumar",
        weight: "1.5 kg",
        date: dateAfter(-1),
        created: dateAfter(-2),
        notes: "Recipient unavailable",
        history: [
            {
                status: "pending",
                location: "Kochi Hub",
                date: dateAfter(-2),
                time: "09:00 AM",
                note: "Shipment registered"
            },
            {
                status: "failed",
                location: "Coimbatore",
                date: dateAfter(-1),
                time: "05:35 PM",
                note: "Delivery attempt unsuccessful"
            }
        ]
    }
];

const defaultCouriers = [
    {
        id: "CR-001",
        name: "Rahul Sharma",
        phone: "9876500001",
        area: "Hyderabad",
        vehicle: "TS 09 AB 1234",
        status: "available",
        deliveries: 42,
        rating: 4.9
    },
    {
        id: "CR-002",
        name: "Priya Nair",
        phone: "9876500002",
        area: "Bengaluru",
        vehicle: "KA 03 CD 5678",
        status: "available",
        deliveries: 36,
        rating: 4.8
    },
    {
        id: "CR-003",
        name: "Arjun Kumar",
        phone: "9876500003",
        area: "Pune",
        vehicle: "MH 12 EF 9012",
        status: "on-delivery",
        deliveries: 51,
        rating: 4.7
    },
    {
        id: "CR-004",
        name: "Sneha Rao",
        phone: "9876500004",
        area: "Chennai",
        vehicle: "TN 10 GH 3456",
        status: "available",
        deliveries: 29,
        rating: 4.9
    }
];

const defaultRoutes = [
    {
        id: "RT-001",
        name: "South Zone Express",
        origin: "Hyderabad",
        destination: "Bengaluru",
        stops: 4,
        distance: "570 km",
        courier: "Rahul Sharma",
        status: "active"
    },
    {
        id: "RT-002",
        name: "Coastal Connect",
        origin: "Chennai",
        destination: "Kochi",
        stops: 3,
        distance: "690 km",
        courier: "Sneha Rao",
        status: "active"
    },
    {
        id: "RT-003",
        name: "Western Freight Line",
        origin: "Mumbai",
        destination: "Pune",
        stops: 2,
        distance: "150 km",
        courier: "Arjun Kumar",
        status: "active"
    }
];

const defaultNotifications = [
    {
        id: 1,
        title: "Shipment delivered successfully",
        message: "TRK-2026-002 was delivered to Priya Reddy.",
        time: "Today, 04:20 PM",
        type: "success",
        read: false
    },
    {
        id: 2,
        title: "Delivery delay detected",
        message: "TRK-2026-004 requires operational attention.",
        time: "Today, 11:45 AM",
        type: "warning",
        read: false
    },
    {
        id: 3,
        title: "New shipment registered",
        message: "TRK-2026-005 has been added to the network.",
        time: "Today, 10:15 AM",
        type: "info",
        read: false
    }
];


/* ================= STORAGE ================= */

function load(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : structuredClone(fallback);
    } catch {
        return structuredClone(fallback);
    }
}

function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

let users = load(STORAGE.users, [
    {
        name: "Administrator",
        email: "admin@trackpro.com",
        password: "Admin@123"
    }
]);

if (!users.some(user => user.email.toLowerCase() === "admin@trackpro.com")) {
    users.unshift({
        name: "Administrator",
        email: "admin@trackpro.com",
        password: "Admin@123"
    });

    save(STORAGE.users, users);
}

let packages = load(STORAGE.packages, defaultPackages);
let couriers = load(STORAGE.couriers, defaultCouriers);
let routes = load(STORAGE.routes, defaultRoutes);
let notifications = load(STORAGE.notifications, defaultNotifications);

let currentUser = null;
let charts = {};
let notificationFilter = "all";

function persistAll() {
    save(STORAGE.packages, packages);
    save(STORAGE.couriers, couriers);
    save(STORAGE.routes, routes);
    save(STORAGE.notifications, notifications);
}


/* ================= TOAST MESSAGES ================= */

function toast(message, type = "success") {
    const host = $("#toastContainer");

    if (!host) return;

    const item = document.createElement("div");
    item.className = `toast ${type}`;

    const icon =
        type === "error"
            ? "fa-circle-exclamation"
            : type === "warning"
                ? "fa-triangle-exclamation"
                : "fa-circle-check";

    item.innerHTML = `
        <i class="fa-solid ${icon}"></i>
        <span>${escapeHTML(message)}</span>
    `;

    host.appendChild(item);

    requestAnimationFrame(() => item.classList.add("show"));

    setTimeout(() => {
        item.classList.remove("show");

        setTimeout(() => item.remove(), 300);
    }, 3200);
}


/* ================= STATUS BADGE ================= */

function statusBadge(status) {
    return `
        <span class="status-badge status-${escapeHTML(status)}">
            ${escapeHTML(titleCase(status))}
        </span>
    `;
}


/* ================= AUTHENTICATION ================= */

function showLogin(event) {
    if (event) event.preventDefault();

    $("#registerForm")?.classList.add("hidden");
    $("#loginForm")?.classList.remove("hidden");
}

function showRegister(event) {
    if (event) event.preventDefault();

    $("#loginForm")?.classList.add("hidden");
    $("#registerForm")?.classList.remove("hidden");
}

function togglePassword(id, icon) {
    const field = document.getElementById(id);

    if (!field) return;

    field.type =
        field.type === "password"
            ? "text"
            : "password";

    icon.classList.toggle("fa-eye");
    icon.classList.toggle("fa-eye-slash");
}

window.showLogin = showLogin;
window.showRegister = showRegister;
window.togglePassword = togglePassword;


function openApp(user) {
    currentUser = user;

    $("#authWrapper")?.classList.add("hidden");
    $("#appLayout")?.classList.remove("hidden");

    const initials = user.name
        .split(/\s+/)
        .map(part => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    $("#sidebarUserName").textContent = user.name;
    $("#topbarUserName").textContent = user.name;
    $("#sidebarAvatar").textContent = initials;

    $$(".topbar-user .user-avatar").forEach(node => {
        node.textContent = initials;
    });

    navigate("dashboard");

    applyTheme(localStorage.getItem(STORAGE.theme) || "light");
}


function closeApp() {
    currentUser = null;

    localStorage.removeItem(STORAGE.session);

    $("#appLayout")?.classList.add("hidden");
    $("#authWrapper")?.classList.remove("hidden");

    $("#loginPassword").value = "";

    showLogin();

    toast("You have been signed out.");
}


function setupAuthentication() {

    $("#loginFormElement")?.addEventListener("submit", event => {
        event.preventDefault();

        const email = $("#loginEmail").value.trim().toLowerCase();
        const password = $("#loginPassword").value;

        const user = users.find(item =>
            item.email.toLowerCase() === email &&
            item.password === password
        );

        if (!user) {
            toast("Incorrect email or password. Please try again.", "error");
            return;
        }

        if ($("#rememberMe").checked) {
            save(STORAGE.session, { email: user.email });
        } else {
            localStorage.removeItem(STORAGE.session);
        }

        openApp(user);

        toast(`Welcome back, ${user.name.split(" ")[0]}!`);
    });


    $("#registerFormElement")?.addEventListener("submit", event => {
        event.preventDefault();

        const name = $("#registerName").value.trim();
        const email = $("#registerEmail").value.trim().toLowerCase();
        const password = $("#registerPassword").value;

        if (users.some(user => user.email.toLowerCase() === email)) {
            toast("An account with this email already exists.", "error");
            return;
        }

        const user = {
            name,
            email,
            password
        };

        users.push(user);

        save(STORAGE.users, users);

        $("#registerFormElement").reset();

        openApp(user);

        toast("Your TrackPro account has been created.");
    });


    $("#forgotPassword")?.addEventListener("click", event => {
        event.preventDefault();

        const email = $("#loginEmail").value.trim().toLowerCase();

        if (!email) {
            toast("Enter your email address first.", "warning");
            $("#loginEmail").focus();
            return;
        }

        const user = users.find(item =>
            item.email.toLowerCase() === email
        );

        toast(
            user
                ? "Demo mode: your account is available. Contact your administrator to reset the password."
                : "No account was found with that email.",
            user ? "warning" : "error"
        );
    });


    $("#logoutBtn")?.addEventListener("click", closeApp);


    const session = load(STORAGE.session, null);

    if (session?.email) {
        const user = users.find(item =>
            item.email.toLowerCase() === session.email.toLowerCase()
        );

        if (user) openApp(user);
    }
}


/* ================= NAVIGATION ================= */

function navigate(page) {
    const target = document.getElementById(page);

    if (!target) return;

    $$(".page-section").forEach(section => {
        section.classList.toggle("active", section.id === page);
    });

    $$(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });

    $("#breadcrumbPage").textContent =
        titleCase(page === "tracking" ? "Track Package" : page);

    $("#sidebar")?.classList.remove("open");
    $("#sidebarOverlay")?.classList.remove("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    renderPage(page);
}


function setupNavigation() {

    $$(".nav-link").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
            navigate(link.dataset.page);
        });
    });

    $$("[data-goto]").forEach(button => {
        button.addEventListener("click", () => {
            navigate(button.dataset.goto);
        });
    });

    $("#menuToggle")?.addEventListener("click", () => {
        $("#sidebar")?.classList.add("open");
        $("#sidebarOverlay")?.classList.add("show");
    });

    $("#sidebarClose")?.addEventListener("click", closeSidebar);

    $("#sidebarOverlay")?.addEventListener("click", closeSidebar);

    $("#topNotificationBtn")?.addEventListener("click", () => {
        navigate("notifications");
    });
}


function closeSidebar() {
    $("#sidebar")?.classList.remove("open");
    $("#sidebarOverlay")?.classList.remove("show");
}


function renderPage(page) {

    const renderers = {
        dashboard: renderDashboard,
        packages: renderPackages,
        routes: renderRoutes,
        couriers: renderCouriers,
        notifications: renderNotifications,
        reports: renderReports
    };

    renderers[page]?.();
}


/* ================= DASHBOARD ================= */

function updateDashboardStats() {

    const total = packages.length;

    const count = status =>
        packages.filter(item => item.status === status).length;

    $("#totalPackages").textContent = total.toLocaleString("en-IN");

    $("#inTransitCount").textContent =
        (count("in-transit") + count("out-for-delivery")).toLocaleString("en-IN");

    $("#deliveredCount").textContent =
        count("delivered").toLocaleString("en-IN");

    $("#delayedCount").textContent =
        count("delayed").toLocaleString("en-IN");
}


function renderDashboard() {

    updateDashboardStats();

    const body = $("#recentPackagesBody");

    if (body) {

        body.innerHTML = packages.slice(0, 5).map(item => `
            <tr>
                <td><strong>${escapeHTML(item.id)}</strong></td>
                <td>${escapeHTML(item.recipient)}</td>
                <td>${escapeHTML(item.destination)}</td>
                <td>${statusBadge(item.status)}</td>
                <td>${formatDate(item.date)}</td>
                <td>
                    <button class="table-action"
                        data-track="${escapeHTML(item.id)}"
                        title="Track shipment">
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </button>
                </td>
            </tr>
        `).join("") ||
        `<tr><td colspan="6" class="table-empty">No shipments have been added yet.</td></tr>`;

        $$("[data-track]", body).forEach(button => {
            button.addEventListener("click", () => {
                navigate("tracking");

                $("#trackingSearchInput").value = button.dataset.track;

                showTracking(button.dataset.track);
            });
        });
    }

    renderDashboardCharts();
}


/* ================= CHARTS ================= */

function chartAvailable() {
    return typeof window.Chart !== "undefined";
}


function destroyChart(id) {
    if (charts[id]) {
        charts[id].destroy();
        delete charts[id];
    }
}


function renderDashboardCharts() {

    if (!chartAvailable()) return;

    const performanceCanvas = $("#performanceChart");

    if (performanceCanvas) {

        destroyChart("performance");

        const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

        const delivered = [18, 24, 21, 30, 27, 35, 31];
        const transit = [12, 16, 14, 19, 17, 20, 18];

        charts.performance = new Chart(performanceCanvas, {
            type: "line",

            data: {
                labels,

                datasets: [
                    {
                        label: "Delivered",
                        data: delivered,
                        borderColor: "#15966d",
                        backgroundColor: "rgba(21,150,109,.10)",
                        fill: true,
                        tension: .38
                    },
                    {
                        label: "In transit",
                        data: transit,
                        borderColor: "#4d83c8",
                        backgroundColor: "rgba(77,131,200,.08)",
                        fill: true,
                        tension: .38
                    }
                ]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        position: "bottom"
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: "rgba(120,130,145,.12)"
                        }
                    },

                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    renderStatusChart("shipmentChart", "shipment");

    const filter = $("#performanceFilter");

    if (filter && !filter.dataset.bound) {

        filter.dataset.bound = "true";

        filter.addEventListener("change", () => {

            if (charts.performance) {

                const days = Number(filter.value);

                charts.performance.data.labels =
                    days === 7
                        ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
                        : ["Week 1", "Week 2", "Week 3", "Week 4"];

                charts.performance.data.datasets[0].data =
                    days === 7
                        ? [18, 24, 21, 30, 27, 35, 31]
                        : [110, 145, 132, 168];

                charts.performance.data.datasets[1].data =
                    days === 7
                        ? [12, 16, 14, 19, 17, 20, 18]
                        : [75, 82, 91, 88];

                charts.performance.update();
            }
        });
    }
}


function renderStatusChart(canvasId, key) {

    const canvas = document.getElementById(canvasId);

    if (!canvas || !chartAvailable()) return;

    destroyChart(key);

    const labels = [
        "Pending",
        "In Transit",
        "Out for Delivery",
        "Delivered",
        "Delayed",
        "Failed"
    ];

    const statuses = [
        "pending",
        "in-transit",
        "out-for-delivery",
        "delivered",
        "delayed",
        "failed"
    ];

    const values = statuses.map(status =>
        packages.filter(item => item.status === status).length
    );

    const colors = [
        "#9aa5b1",
        "#4d83c8",
        "#d49a35",
        "#15966d",
        "#d97745",
        "#c75b5b"
    ];

    charts[key] = new Chart(canvas, {
        type: "doughnut",

        data: {
            labels,

            datasets: [{
                data: values,
                backgroundColor: colors,
                borderWidth: 0,
                hoverOffset: 5
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            cutout: "68%",

            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    const legend = $("#shipmentLegend");

    if (legend && canvasId === "shipmentChart") {

        legend.innerHTML = labels.map((label, index) => `
            <span>
                <i style="background:${colors[index]}"></i>
                ${label}
                <strong>${values[index]}</strong>
            </span>
        `).join("");
    }
}


/* ================= PACKAGE MANAGEMENT ================= */

function renderPackages() {

    const body = $("#packagesTableBody");

    const search = ($("#packageSearch")?.value || "").toLowerCase();

    const filter = $("#packageStatusFilter")?.value || "all";

    const filtered = packages.filter(item => {

        const matchesSearch = [
            item.id,
            item.recipient,
            item.origin,
            item.destination
        ].join(" ").toLowerCase().includes(search);

        return matchesSearch &&
            (filter === "all" || item.status === filter);
    });


    if (body) {

        body.innerHTML = filtered.map(item => `
            <tr>
                <td><strong>${escapeHTML(item.id)}</strong></td>
                <td>${escapeHTML(item.recipient)}</td>
                <td>${escapeHTML(item.origin)}</td>
                <td>${escapeHTML(item.destination)}</td>
                <td>${statusBadge(item.status)}</td>
                <td>${formatDate(item.date)}</td>

                <td class="action-cell">

                    <button class="table-action"
                        data-edit-package="${escapeHTML(item.id)}"
                        title="Edit">
                        <i class="fa-regular fa-pen-to-square"></i>
                    </button>

                    <button class="table-action danger"
                        data-delete-package="${escapeHTML(item.id)}"
                        title="Delete">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>

                    <button class="table-action"
                        data-track-package="${escapeHTML(item.id)}"
                        title="Track">
                        <i class="fa-solid fa-location-dot"></i>
                    </button>

                </td>
            </tr>
        `).join("") ||
        `<tr><td colspan="7" class="table-empty">No matching shipments found.</td></tr>`;


        $$("[data-edit-package]", body).forEach(button => {
            button.addEventListener("click", () => {
                openPackageModal(button.dataset.editPackage);
            });
        });

        $$("[data-delete-package]", body).forEach(button => {
            button.addEventListener("click", () => {
                deletePackage(button.dataset.deletePackage);
            });
        });

        $$("[data-track-package]", body).forEach(button => {
            button.addEventListener("click", () => {

                navigate("tracking");

                $("#trackingSearchInput").value =
                    button.dataset.trackPackage;

                showTracking(button.dataset.trackPackage);
            });
        });
    }


    const mini = $("#packageMiniStats");

    if (mini) {

        mini.innerHTML = miniStats([
            ["Total shipments", packages.length, "fa-box"],

            [
                "In transit",
                packages.filter(item =>
                    ["in-transit", "out-for-delivery"].includes(item.status)
                ).length,
                "fa-truck-fast"
            ],

            [
                "Delivered",
                packages.filter(item => item.status === "delivered").length,
                "fa-circle-check"
            ],

            [
                "Needs attention",
                packages.filter(item =>
                    ["delayed", "failed"].includes(item.status)
                ).length,
                "fa-triangle-exclamation"
            ]
        ]);
    }
}


function miniStats(items) {

    return items.map(([label, value, icon]) => `
        <div class="mini-stat-card">

            <span>
                <i class="fa-solid ${icon}"></i>
            </span>

            <div>
                <small>${label}</small>
                <strong>${value}</strong>
            </div>

        </div>
    `).join("");
}


function deletePackage(id) {

    if (!confirm(`Delete shipment ${id}? This cannot be undone.`)) {
        return;
    }

    packages = packages.filter(item => item.id !== id);

    persistAll();

    renderPackages();
    updateDashboardStats();

    toast("Shipment deleted.");
}


/* ================= MODAL ================= */

function openModal(title, html) {

    $("#modalTitle").textContent = title;

    $("#modalBody").innerHTML = html;

    $("#modalOverlay").classList.remove("hidden");
}


function closeModal() {

    $("#modalOverlay")?.classList.add("hidden");

    $("#modalBody").innerHTML = "";
}


function setupModal() {

    $("#modalClose")?.addEventListener("click", closeModal);

    $("#modalOverlay")?.addEventListener("click", event => {

        if (event.target.id === "modalOverlay") {
            closeModal();
        }
    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeModal();
        }
    });
}


/* ================= ADD / EDIT PACKAGE ================= */

function openPackageModal(id = null) {

    const item = packages.find(entry => entry.id === id);

    const editing = Boolean(item);

    const data = item || {
        recipient: "",
        email: "",
        phone: "",
        origin: "",
        destination: "",
        status: "pending",
        date: dateAfter(2),
        weight: "1 kg",
        courier: "",
        notes: ""
    };


    openModal(
        editing ? "Edit Shipment" : "Create New Shipment",

        `
        <form id="packageForm" class="modal-form">

            <div class="form-grid">

                <div class="form-group">
                    <label>Recipient name *</label>
                    <input name="recipient" required
                        value="${escapeHTML(data.recipient)}"
                        placeholder="Full name">
                </div>

                <div class="form-group">
                    <label>Email address</label>
                    <input name="email" type="email"
                        value="${escapeHTML(data.email || "")}"
                        placeholder="recipient@example.com">
                </div>

                <div class="form-group">
                    <label>Phone number</label>
                    <input name="phone"
                        value="${escapeHTML(data.phone || "")}"
                        placeholder="10-digit mobile number">
                </div>

                <div class="form-group">
                    <label>Weight</label>
                    <input name="weight"
                        value="${escapeHTML(data.weight || "")}"
                        placeholder="e.g. 2 kg">
                </div>

                <div class="form-group">
                    <label>Origin *</label>
                    <input name="origin" required
                        value="${escapeHTML(data.origin)}"
                        placeholder="Pickup city">
                </div>

                <div class="form-group">
                    <label>Destination *</label>
                    <input name="destination" required
                        value="${escapeHTML(data.destination)}"
                        placeholder="Delivery city">
                </div>

                <div class="form-group">
                    <label>Delivery date *</label>
                    <input name="date" type="date" required
                        value="${escapeHTML(data.date)}">
                </div>

                <div class="form-group">
                    <label>Status</label>

                    <select name="status">

                        ${[
                            "pending",
                            "in-transit",
                            "out-for-delivery",
                            "delivered",
                            "delayed",
                            "failed"
                        ].map(status => `
                            <option value="${status}"
                                ${data.status === status ? "selected" : ""}>
                                ${titleCase(status)}
                            </option>
                        `).join("")}

                    </select>
                </div>

                <div class="form-group">
                    <label>Assign courier</label>

                    <select name="courier">

                        <option value="">Unassigned</option>

                        ${couriers.map(courier => `
                            <option value="${escapeHTML(courier.name)}"
                                ${data.courier === courier.name ? "selected" : ""}>
                                ${escapeHTML(courier.name)}
                            </option>
                        `).join("")}

                    </select>
                </div>

                <div class="form-group full-width">
                    <label>Shipment notes</label>

                    <textarea name="notes" rows="3"
                        placeholder="Optional handling instructions">${escapeHTML(data.notes || "")}</textarea>
                </div>

            </div>

            <div class="modal-actions">

                <button type="button"
                    class="btn btn-outline"
                    data-cancel-modal>
                    Cancel
                </button>

                <button type="submit" class="btn btn-primary">
                    ${editing ? "Save Changes" : "Create Shipment"}
                </button>

            </div>

        </form>
        `
    );


    $("[data-cancel-modal]")?.addEventListener("click", closeModal);


    $("#packageForm").addEventListener("submit", event => {

        event.preventDefault();

        const form = new FormData(event.currentTarget);

        const values = Object.fromEntries(form.entries());


        if (editing) {

            Object.assign(item, values);

            if (!item.history) {
                item.history = [];
            }

            item.history.push({
                status: values.status,
                location: values.destination,
                date: today(),

                time: new Date().toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit"
                }),

                note: "Shipment record updated"
            });

        } else {

            const newItem = {
                ...values,

                id: makeId("TRK"),

                created: today(),

                history: [
                    {
                        status: values.status,
                        location: values.origin,
                        date: today(),

                        time: new Date().toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit"
                        }),

                        note: "Shipment registered"
                    }
                ]
            };

            packages.unshift(newItem);

            notifications.unshift({
                id: Date.now(),
                title: "New shipment registered",
                message: `${newItem.id} has been added to the network.`,
                time: "Just now",
                type: "info",
                read: false
            });
        }


        persistAll();

        closeModal();

        renderPackages();

        updateDashboardStats();

        toast(editing
            ? "Shipment details updated."
            : "New shipment created."
        );
    });
}


/* ================= TRACKING ================= */

function showTracking(id) {

    const item = packages.find(entry =>
        entry.id.toLowerCase() === id.trim().toLowerCase()
    );

    const result = $("#trackingResult");

    const empty = $(".tracking-empty");


    if (!item) {

        result.classList.add("hidden");

        empty?.classList.remove("hidden");

        toast("No shipment found for that tracking ID.", "error");

        return;
    }


    empty?.classList.add("hidden");

    result.classList.remove("hidden");


    result.innerHTML = `

        <div class="content-card tracking-detail-card">

            <div class="tracking-result-header">

                <div>
                    <span class="eyebrow">TRACKING RESULT</span>

                    <h2>${escapeHTML(item.id)}</h2>

                    <p>Shipment for ${escapeHTML(item.recipient)}</p>
                </div>

                ${statusBadge(item.status)}

            </div>


            <div class="tracking-route-summary">

                <div>
                    <small>ORIGIN</small>
                    <strong>${escapeHTML(item.origin)}</strong>
                </div>

                <i class="fa-solid fa-arrow-right"></i>

                <div>
                    <small>DESTINATION</small>
                    <strong>${escapeHTML(item.destination)}</strong>
                </div>

                <div>
                    <small>EST. DELIVERY</small>
                    <strong>${formatDate(item.date)}</strong>
                </div>

            </div>


            <div class="tracking-info-grid">

                <div>
                    <small>Courier</small>
                    <strong>${escapeHTML(item.courier || "Not assigned")}</strong>
                </div>

                <div>
                    <small>Package weight</small>
                    <strong>${escapeHTML(item.weight || "Not specified")}</strong>
                </div>

                <div>
                    <small>Contact</small>
                    <strong>${escapeHTML(item.phone || "Not provided")}</strong>
                </div>

            </div>


            <h3>Shipment journey</h3>

            <div class="shipment-timeline">

                ${(item.history || []).slice().reverse().map(step => `

                    <div class="timeline-item">

                        <span class="timeline-marker"></span>

                        <div>

                            <strong>${escapeHTML(titleCase(step.status))}</strong>

                            <p>${escapeHTML(step.note || "")}</p>

                            <small>
                                ${escapeHTML(step.location || "")}
                                · ${formatDate(step.date)}
                                · ${escapeHTML(step.time || "")}
                            </small>

                        </div>

                    </div>

                `).join("")}

            </div>

        </div>
    `;
}


function setupTracking() {

    $("#trackingSearchForm")?.addEventListener("submit", event => {

        event.preventDefault();

        showTracking($("#trackingSearchInput").value);
    });


    $("#timelineSearchForm")?.addEventListener("submit", event => {

        event.preventDefault();

        showTimeline($("#timelineSearchInput").value);
    });
}


/* ================= DELIVERY TIMELINE ================= */

 
function showTimeline(id) {
    const host = $("#timelineContent");

    if (!host) return;

    const trackingId = String(id || "").trim();

    if (!trackingId) {
        host.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-box-open"></i>
                <h3>Enter a tracking ID</h3>
                <p>Search for a shipment to view its delivery journey.</p>
            </div>
        `;
        return;
    }

    const item = packages.find(entry =>
        String(entry.id).toLowerCase() === trackingId.toLowerCase()
    );

    if (!item) {
        host.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-circle-exclamation"></i>
                <h3>Shipment not found</h3>
                <p>Check the tracking number and try again.</p>
            </div>
        `;

        toast("No shipment found for that tracking ID.", "error");
        return;
    }

    const history = Array.isArray(item.history) ? item.history : [];

    const statusIcons = {
        pending: "fa-clipboard-check",
        "in-transit": "fa-truck-fast",
        "out-for-delivery": "fa-location-dot",
        delivered: "fa-circle-check",
        delayed: "fa-clock",
        failed: "fa-circle-xmark"
    };

    const latest = history.length ? history[history.length - 1] : null;

    const isAttention = ["delayed", "failed"].includes(item.status);

    const timelineEvents = history.map((step, index) => {
        const status = String(step.status || "pending").toLowerCase();
        const icon = statusIcons[status] || "fa-box";
        const isLatest = index === history.length - 1;

        return `
            <article class="delivery-event ${isLatest ? "latest-event" : ""}">
                <div class="delivery-event-marker">
                    <i class="fa-solid ${icon}"></i>
                </div>

                <div class="delivery-event-content">
                    <div class="delivery-event-heading">
                        <strong>${escapeHTML(titleCase(status))}</strong>
                        ${isLatest ? '<span class="latest-update-tag">LATEST UPDATE</span>' : ""}
                    </div>

                    <p>${escapeHTML(step.note || "Shipment status updated.")}</p>

                    <div class="delivery-event-details">
                        <span>
                            <i class="fa-solid fa-location-dot"></i>
                            ${escapeHTML(step.location || "Location unavailable")}
                        </span>

                        <span>
                            <i class="fa-regular fa-calendar"></i>
                            ${formatDate(step.date)}
                        </span>

                        <span>
                            <i class="fa-regular fa-clock"></i>
                            ${escapeHTML(step.time || "Time unavailable")}
                        </span>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    host.innerHTML = `
        <section class="delivery-timeline-panel">

            <div class="delivery-overview">
                <div>
                    <span class="delivery-eyebrow">SHIPMENT JOURNEY</span>
                    <h2>${escapeHTML(item.id)}</h2>
                    <p>Track every milestone of this delivery.</p>
                </div>

                ${statusBadge(item.status)}
            </div>

            <div class="delivery-route-strip">
                <div class="delivery-route-point">
                    <span class="route-point-label">ORIGIN</span>
                    <strong>${escapeHTML(item.origin)}</strong>
                </div>

                <div class="delivery-route-connector">
                    <i class="fa-solid fa-truck-fast"></i>
                    <span></span>
                </div>

                <div class="delivery-route-point destination">
                    <span class="route-point-label">DESTINATION</span>
                    <strong>${escapeHTML(item.destination)}</strong>
                </div>
            </div>

            <div class="delivery-meta-grid">
                <div class="delivery-meta-card">
                    <i class="fa-solid fa-user"></i>
                    <div>
                        <small>RECIPIENT</small>
                        <strong>${escapeHTML(item.recipient || "Not provided")}</strong>
                    </div>
                </div>

                <div class="delivery-meta-card">
                    <i class="fa-solid fa-truck"></i>
                    <div>
                        <small>COURIER</small>
                        <strong>${escapeHTML(item.courier || "Not assigned")}</strong>
                    </div>
                </div>

                <div class="delivery-meta-card">
                    <i class="fa-solid fa-calendar-check"></i>
                    <div>
                        <small>EXPECTED DELIVERY</small>
                        <strong>${formatDate(item.date)}</strong>
                    </div>
                </div>

                <div class="delivery-meta-card">
                    <i class="fa-solid fa-clock-rotate-left"></i>
                    <div>
                        <small>TOTAL UPDATES</small>
                        <strong>${history.length}</strong>
                    </div>
                </div>
            </div>

            ${isAttention ? `
                <div class="delivery-alert ${item.status}">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    <div>
                        <strong>${item.status === "delayed" ? "Delivery delayed" : "Delivery attempt unsuccessful"}</strong>
                        <p>${escapeHTML(item.notes || (latest?.note || "Please check the latest shipment update."))}</p>
                    </div>
                </div>
            ` : ""}

            <div class="delivery-history-heading">
                <div>
                    <span class="delivery-eyebrow">TRACKING ACTIVITY</span>
                    <h3>Delivery milestones</h3>
                </div>

                <span class="delivery-update-count">${history.length} updates</span>
            </div>

            <div class="delivery-events-list">
                ${timelineEvents || `
                    <div class="delivery-no-events">
                        <i class="fa-solid fa-clock"></i>
                        <p>No delivery updates are available yet.</p>
                    </div>
                `}
            </div>

        </section>
    `;
}



/* ================= DELIVERY ROUTES ================= */

function renderRoutes() {
    const stats = $("#routeStats");
    const list = $("#routesList");

    // Route statistics
    if (stats) {
        stats.innerHTML = miniStats([
            ["Total routes", routes.length, "fa-route"],
            [
                "Active routes",
                routes.filter(route => route.status === "active").length,
                "fa-circle-check"
            ],
            [
                "Total stops",
                routes.reduce((sum, route) => sum + Number(route.stops || 0), 0),
                "fa-location-dot"
            ]
        ]);
    }

    if (!list) return;

    // Professional route cards
    list.innerHTML = routes.map(route => `
        <article class="route-pro-card">

            <div class="route-pro-top">
                <div class="route-pro-heading">
                    <div class="route-pro-icon">
                        <i class="fa-solid fa-route"></i>
                    </div>

                    <div>
                        <span class="route-pro-code">
                            ROUTE ${escapeHTML(route.id)}
                        </span>
                        <h3>${escapeHTML(route.name)}</h3>
                    </div>
                </div>

                <span class="route-pro-status">
                    <span></span>
                    ${escapeHTML(titleCase(route.status))}
                </span>
            </div>

            <div class="route-pro-journey">

                <div class="route-pro-location">
                    <span class="route-point"></span>
                    <small>ORIGIN</small>
                    <strong>${escapeHTML(route.origin)}</strong>
                </div>

                <div class="route-pro-connector">
                    <span></span>
                    <i class="fa-solid fa-truck-fast"></i>
                    <span></span>
                </div>

                <div class="route-pro-location destination">
                    <span class="route-point"></span>
                    <small>DESTINATION</small>
                    <strong>${escapeHTML(route.destination)}</strong>
                </div>

            </div>

            <div class="route-pro-metrics">
                <div>
                    <i class="fa-solid fa-location-dot"></i>
                    <span>${Number(route.stops) || 0} stops</span>
                </div>

                <div>
                    <i class="fa-solid fa-road"></i>
                    <span>${escapeHTML(route.distance || "Not specified")}</span>
                </div>
            </div>

            <div class="route-pro-footer">
                <div class="route-pro-courier">
                    <div class="route-courier-avatar">
                        <i class="fa-solid fa-user"></i>
                    </div>

                    <div>
                        <small>ASSIGNED COURIER</small>
                        <strong>${escapeHTML(route.courier || "Unassigned")}</strong>
                    </div>
                </div>

                <button
                    class="route-delete-btn"
                    data-delete-route="${escapeHTML(route.id)}"
                    title="Delete route"
                    aria-label="Delete ${escapeHTML(route.name)}">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>

        </article>
    `).join("") || `
        <div class="empty-state">
            <i class="fa-solid fa-route"></i>
            <h3>No routes available</h3>
            <p>Create a delivery route to get started.</p>
        </div>
    `;

    // Delete route functionality
    $$("[data-delete-route]", list).forEach(button => {
        button.addEventListener("click", () => {
            const routeId = button.dataset.deleteRoute;

            if (!confirm("Are you sure you want to delete this route?")) {
                return;
            }

            routes = routes.filter(route => route.id !== routeId);

            persistAll();
            renderRoutes();

            toast("Route deleted successfully.");
        });
    });
}
renderRouteMap();

/* ================= SIMULATED LOGISTICS MAP ================= */

function renderRouteMap() {
    const map = $("#routeMap");
    if (!map) return;

    const cityPositions = {
        "hyderabad": [52, 52],
        "bengaluru": [43, 72],
        "chennai": [68, 67],
        "mumbai": [22, 38],
        "pune": [30, 48],
        "delhi": [48, 15],
        "jaipur": [38, 24],
        "kolkata": [83, 34],
        "mysuru": [35, 82],
        "coimbatore": [54, 88],
        "vijayawada": [67, 48],
        "nagpur": [57, 39]
    };

    const fallbackPositions = [
        [18, 25], [78, 20], [82, 75],
        [25, 78], [50, 15], [52, 85]
    ];

    const cities = [...new Set(
        routes.flatMap(route => [
            route.origin,
            route.destination
        ]).filter(Boolean)
    )];

    const positionOf = city => {
        const key = city.toLowerCase().trim();

        if (cityPositions[key]) return cityPositions[key];

        const index = cities.indexOf(city);
        return fallbackPositions[
            Math.max(0, index) % fallbackPositions.length
        ];
    };

    const nodes = cities.map(city => {
        const [x, y] = positionOf(city);

        return `
            <button class="map-city-marker"
                style="left:${x}%;top:${y}%"
                data-map-city="${escapeHTML(city)}"
                title="${escapeHTML(city)}">
                <span class="map-marker-dot"></span>
                <span class="map-city-label">${escapeHTML(city)}</span>
            </button>
        `;
    }).join("");

    const routeLines = routes.map(route => {
        const [x1, y1] = positionOf(route.origin);
        const [x2, y2] = positionOf(route.destination);

        return `
            <line
                x1="${x1 * 9}"
                y1="${y1 * 4.2}"
                x2="${x2 * 9}"
                y2="${y2 * 4.2}"
                class="map-route-line">
            </line>
        `;
    }).join("");

    map.innerHTML = `
        <div class="track-map-surface">

            <div class="map-top-info">
                <div>
                    <span class="map-live-dot"></span>
                    NETWORK OVERVIEW
                </div>
                <span>SIMULATED MAP</span>
            </div>

            <div class="map-visual-area">

                <svg class="map-route-svg"
                    viewBox="0 0 900 420"
                    preserveAspectRatio="none">
                    ${routeLines}
                </svg>

                ${nodes}

                ${cities.length === 0 ? `
                    <div class="map-no-routes">
                        <i class="fa-solid fa-route"></i>
                        <strong>No active routes yet</strong>
                        <span>Create a delivery route to display it here.</span>
                    </div>
                ` : ""}
            </div>

            <div class="map-bottom-info">
                <div class="map-legend">
                    <span><i class="legend-dot active-dot"></i> Route location</span>
                    <span><i class="legend-line"></i> Delivery path</span>
                </div>
                <strong>${routes.length} routes mapped</strong>
            </div>

        </div>
    `;

    $$("[data-map-city]", map).forEach(marker => {
        marker.addEventListener("click", () => {
            const city = marker.dataset.mapCity;
            const related = routes.filter(route =>
                route.origin === city ||
                route.destination === city
            );

            toast(
                `${city}: ${related.length} associated route(s).`
            );
        });
    });
}



function openRouteModal() {

    openModal(
        "Create Delivery Route",

        `
        <form id="routeForm" class="modal-form">

            <div class="form-grid">

                <div class="form-group full-width">
                    <label>Route name *</label>
                    <input name="name" required
                        placeholder="e.g. Central Zone Express">
                </div>

                <div class="form-group">
                    <label>Origin *</label>
                    <input name="origin" required>
                </div>

                <div class="form-group">
                    <label>Destination *</label>
                    <input name="destination" required>
                </div>

                <div class="form-group">
                    <label>Number of stops</label>
                    <input name="stops" type="number" min="0" value="2">
                </div>

                <div class="form-group">
                    <label>Distance</label>
                    <input name="distance" placeholder="e.g. 120 km">
                </div>

                <div class="form-group">
                    <label>Assign courier</label>

                    <select name="courier">

                        <option value="">Unassigned</option>

                        ${couriers.map(c => `
                            <option>${escapeHTML(c.name)}</option>
                        `).join("")}

                    </select>
                </div>

            </div>


            <div class="modal-actions">

                <button type="button"
                    class="btn btn-outline"
                    data-cancel-modal>
                    Cancel
                </button>

                <button class="btn btn-primary">
                    Create Route
                </button>

            </div>

        </form>
        `
    );


    $("[data-cancel-modal]")?.addEventListener("click", closeModal);


    $("#routeForm").addEventListener("submit", event => {

        event.preventDefault();

        const data = Object.fromEntries(
            new FormData(event.currentTarget).entries()
        );

        routes.unshift({
            ...data,
            id: makeId("RT"),
            stops: Number(data.stops),
            status: "active"
        });

        persistAll();

        closeModal();

        renderRoutes();

        toast("Delivery route created.");
    });
}


/* ================= COURIER MANAGEMENT ================= */

function renderCouriers() {
    const stats = $("#courierStats");

    if (stats) {
        stats.innerHTML = miniStats([
            ["Total couriers", couriers.length, "fa-users"],
            ["Available", couriers.filter(c => c.status === "available").length, "fa-user-check"],
            ["On delivery", couriers.filter(c => c.status === "on-delivery").length, "fa-truck-fast"]
        ]);
    }

    const grid = $("#courierGrid");
    if (!grid) return;

    grid.innerHTML = couriers.map(courier => {
        const initials = String(courier.name || "Courier")
            .split(" ")
            .map(part => part[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();

        const available = courier.status === "available";
        const rating = Math.min(5, Math.max(0, Number(courier.rating) || 0));
        const ratingPercent = rating * 20;

        return `
            <article class="courier-pro-card">
                <div class="courier-pro-header">
                    <div class="courier-pro-identity">
                        <div class="courier-pro-avatar">
                            ${escapeHTML(initials)}
                            <span class="courier-avatar-indicator ${available ? "online" : "busy"}"></span>
                        </div>
                        <div class="courier-pro-name">
                            <span class="courier-id-label">DELIVERY PARTNER</span>
                            <h3>${escapeHTML(courier.name || "Unnamed courier")}</h3>
                            <p><i class="fa-solid fa-location-dot"></i> ${escapeHTML(courier.area || "Location not set")}</p>
                        </div>
                    </div>
                    <span class="courier-pro-status ${available ? "available" : "busy"}">
                        <span></span>${available ? "Available" : "On Delivery"}
                    </span>
                </div>

                <div class="courier-pro-divider"></div>

                <div class="courier-pro-contact">
                    <div class="courier-info-item">
                        <span class="courier-info-icon"><i class="fa-solid fa-phone"></i></span>
                        <div>
                            <small>PHONE NUMBER</small>
                            <strong>${escapeHTML(courier.phone || "Not provided")}</strong>
                        </div>
                    </div>
                    <div class="courier-info-item">
                        <span class="courier-info-icon"><i class="fa-solid fa-motorcycle"></i></span>
                        <div>
                            <small>VEHICLE REGISTRATION</small>
                            <strong>${escapeHTML(courier.vehicle || "Not assigned")}</strong>
                        </div>
                    </div>
                </div>

                <div class="courier-pro-performance">
                    <div class="courier-performance-heading">
                        <span>PERFORMANCE OVERVIEW</span>
                        <span class="courier-performance-tag"><i class="fa-solid fa-chart-line"></i> Performance</span>
                    </div>
                    <div class="courier-pro-metrics">
                        <div class="courier-pro-metric">
                            <div class="courier-metric-icon deliveries"><i class="fa-solid fa-box"></i></div>
                            <div>
                                <strong>${Number(courier.deliveries) || 0}</strong>
                                <small>Completed deliveries</small>
                            </div>
                        </div>
                        <div class="courier-pro-metric">
                            <div class="courier-metric-icon rating"><i class="fa-solid fa-star"></i></div>
                            <div>
                                <strong>${rating.toFixed(1)} <span>/ 5</span></strong>
                                <small>Customer rating</small>
                            </div>
                        </div>
                    </div>
                    <div class="courier-rating-track">
                        <div style="width: ${ratingPercent}%"></div>
                    </div>
                </div>

                <div class="courier-pro-footer">
                    <span class="courier-profile-label"><i class="fa-solid fa-shield-halved"></i> Partner profile</span>
                    <div class="courier-pro-actions">
                        <button class="courier-edit-btn" data-edit-courier="${escapeHTML(courier.id)}">
                            <i class="fa-solid fa-pen"></i> Edit Profile
                        </button>
                        <button class="courier-delete-btn" data-delete-courier="${escapeHTML(courier.id)}" title="Remove courier" aria-label="Remove ${escapeHTML(courier.name)}">
                            <i class="fa-regular fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("") || `
        <div class="empty-state">
            <i class="fa-solid fa-users"></i>
            <h3>No couriers registered</h3>
            <p>Add a delivery partner to get started.</p>
        </div>
    `;

    $$('[data-edit-courier]').forEach(button => {
        button.addEventListener("click", () => {
            openCourierModal(button.dataset.editCourier);
        });
    });

    $$('[data-delete-courier]').forEach(button => {
        button.addEventListener("click", () => {
            if (!confirm("Remove this courier?")) return;

            couriers = couriers.filter(c => c.id !== button.dataset.deleteCourier);
            persistAll();
            renderCouriers();
            toast("Courier removed.");
        });
    });
}

function openCourierModal(id = null) {

    const courier = couriers.find(c => c.id === id);

    const data = courier || {
        name: "",
        phone: "",
        area: "",
        vehicle: "",
        status: "available",
        deliveries: 0,
        rating: 5
    };


    openModal(
        courier ? "Edit Courier" : "Add Courier",

        `
        <form id="courierForm" class="modal-form">

            <div class="form-grid">

                <div class="form-group">
                    <label>Full name *</label>
                    <input name="name" required
                        value="${escapeHTML(data.name)}">
                </div>

                <div class="form-group">
                    <label>Phone *</label>
                    <input name="phone" required
                        value="${escapeHTML(data.phone)}">
                </div>

                <div class="form-group">
                    <label>Service area *</label>
                    <input name="area" required
                        value="${escapeHTML(data.area)}">
                </div>

                <div class="form-group">
                    <label>Vehicle number</label>
                    <input name="vehicle"
                        value="${escapeHTML(data.vehicle)}">
                </div>

                <div class="form-group">
                    <label>Availability</label>

                    <select name="status">

                        <option value="available"
                            ${data.status === "available" ? "selected" : ""}>
                            Available
                        </option>

                        <option value="on-delivery"
                            ${data.status === "on-delivery" ? "selected" : ""}>
                            On delivery
                        </option>

                    </select>
                </div>

                <div class="form-group">
                    <label>Completed deliveries</label>

                    <input name="deliveries"
                        type="number"
                        min="0"
                        value="${Number(data.deliveries)}">
                </div>

            </div>


            <div class="modal-actions">

                <button type="button"
                    class="btn btn-outline"
                    data-cancel-modal>
                    Cancel
                </button>

                <button class="btn btn-primary">
                    ${courier ? "Save Changes" : "Add Courier"}
                </button>

            </div>

        </form>
        `
    );


    $("[data-cancel-modal]")?.addEventListener("click", closeModal);


    $("#courierForm").addEventListener("submit", event => {

        event.preventDefault();

        const values = Object.fromEntries(
            new FormData(event.currentTarget).entries()
        );

        values.deliveries = Number(values.deliveries);

        values.rating = Number(data.rating || 5);


        if (courier) {
            Object.assign(courier, values);
        } else {
            couriers.unshift({
                ...values,
                id: makeId("CR")
            });
        }

        persistAll();

        closeModal();

        renderCouriers();

        toast(courier
            ? "Courier details updated."
            : "Courier added."
        );
    });
}


/* ================= NOTIFICATIONS ================= */


/* =========================================================
   TRACKPRO | NOTIFICATION INTELLIGENCE CENTER
========================================================= */

function renderNotifications() {
    const list = $("#notificationList");

    if (!list) return;

    const unreadCount = notifications.filter(item => !item.read).length;

    const filtered = notifications.filter(item =>
        notificationFilter === "all" || !item.read
    );

    const typeConfig = {
        success: {
            icon: "fa-circle-check",
            label: "DELIVERY UPDATE",
            className: "success"
        },
        warning: {
            icon: "fa-triangle-exclamation",
            label: "ACTION REQUIRED",
            className: "warning"
        },
        info: {
            icon: "fa-box",
            label: "SHIPMENT UPDATE",
            className: "info"
        },
        error: {
            icon: "fa-circle-xmark",
            label: "SYSTEM ALERT",
            className: "error"
        }
    };

    const notificationCards = filtered.map(item => {
        const config = typeConfig[item.type] || typeConfig.info;

        return `
            <article class="notification-card ${item.read ? "is-read" : "is-unread"} notification-${config.className}">

                <div class="notification-card-icon">
                    <i class="fa-solid ${config.icon}"></i>
                </div>

                <div class="notification-card-content">

                    <div class="notification-card-topline">
                        <span class="notification-category">
                            ${config.label}
                        </span>

                        ${item.read
                            ? `<span class="notification-read-label">
                                <i class="fa-solid fa-check"></i> Read
                               </span>`
                            : `<span class="notification-unread-label">
                                <span></span> NEW
                               </span>`
                        }
                    </div>

                    <h3>${escapeHTML(item.title)}</h3>

                    <p>${escapeHTML(item.message)}</p>

                    <div class="notification-card-footer">
                        <span class="notification-time">
                            <i class="fa-regular fa-clock"></i>
                            ${escapeHTML(item.time)}
                        </span>

                        ${item.read
                            ? ""
                            : `<button
                                class="notification-read-button"
                                data-read-notification="${item.id}">
                                Mark as read
                                <i class="fa-solid fa-arrow-right"></i>
                              </button>`
                        }
                    </div>

                </div>

            </article>
        `;
    }).join("");

    list.innerHTML = `
        <div class="notification-center-header">

            <div>
                <span class="notification-center-eyebrow">
                    OPERATIONS CENTER
                </span>

                <h2>Notification Activity</h2>

                <p>Stay informed about your shipment operations.</p>
            </div>

            <div class="notification-summary">
                <div class="notification-summary-icon">
                    <i class="fa-regular fa-bell"></i>
                </div>

                <div>
                    <strong>${unreadCount}</strong>
                    <span>Unread alerts</span>
                </div>
            </div>

        </div>

        <div class="notification-list-heading">
            <div>
                <h3>Recent notifications</h3>
                <span>${filtered.length} notifications displayed</span>
            </div>

            <span class="notification-live-indicator">
                <span></span> LIVE ACTIVITY
            </span>
        </div>

        <div class="notification-card-list">
            ${notificationCards || `
                <div class="notification-empty-state">
                    <div class="notification-empty-icon">
                        <i class="fa-regular fa-bell-slash"></i>
                    </div>

                    <h3>You're all caught up</h3>

                    <p>
                        There are no notifications in this view.
                        New shipment updates will appear here.
                    </p>
                </div>
            `}
        </div>
    `;

    $$("[data-read-notification]").forEach(button => {
        button.addEventListener("click", () => {
            const item = notifications.find(notification =>
                notification.id === Number(button.dataset.readNotification)
            );

            if (!item || item.read) return;

            item.read = true;

            persistAll();
            renderNotifications();
            updateNotificationCount();

            toast("Notification marked as read.");
        });
    });

    updateNotificationCount();
}


function updateNotificationCount() {
    const unread = notifications.filter(item => !item.read).length;

    $$(".notification-count").forEach(node => {
        node.textContent = unread;
        node.classList.toggle("hidden", unread === 0);
    });

    $(".top-notification-dot")?.classList.toggle(
        "hidden",
        unread === 0
    );
}


function setupNotifications() {
    $$("[data-notification-filter]").forEach(button => {
        button.addEventListener("click", () => {
            notificationFilter = button.dataset.notificationFilter;

            $$("[data-notification-filter]").forEach(chip => {
                chip.classList.toggle("active", chip === button);
            });

            renderNotifications();
        });
    });

    $("#markAllRead")?.addEventListener("click", () => {
        const unread = notifications.filter(item => !item.read);

        if (!unread.length) {
            toast("All notifications are already read.", "warning");
            return;
        }

        notifications.forEach(item => {
            item.read = true;
        });

        persistAll();
        renderNotifications();

        toast("All notifications marked as read.");
    });
}

/* ================= REPORTS & ANALYTICS ================= */

function renderReports() {

    const count = status =>
        packages.filter(item => item.status === status).length;

    const total = packages.length;

    const delivered = count("delivered");

    const rate = total
        ? Math.round(delivered / total * 100)
        : 0;


    const stats = $("#reportStats");

    if (stats) {

        stats.innerHTML = miniStats([
            ["Total shipments", total, "fa-box"],

            ["Delivered", delivered, "fa-circle-check"],

            ["Delivery success rate", `${rate}%`, "fa-chart-line"],

            [
                "Delayed / failed",
                count("delayed") + count("failed"),
                "fa-triangle-exclamation"
            ]
        ]);
    }


    const body = $("#reportTableBody");

    if (body) {

        body.innerHTML = packages.map(item => `

            <tr>

                <td><strong>${escapeHTML(item.id)}</strong></td>

                <td>${escapeHTML(item.recipient)}</td>

                <td>${statusBadge(item.status)}</td>

                <td>${escapeHTML(item.destination)}</td>

                <td>${formatDate(item.date)}</td>

            </tr>

        `).join("") ||
        `<tr><td colspan="5" class="table-empty">No shipment data available.</td></tr>`;
    }


    renderStatusChart("reportStatusChart", "reportStatus");


    const canvas = $("#courierChart");

    if (canvas && chartAvailable()) {

        destroyChart("courier");

        charts.courier = new Chart(canvas, {

            type: "bar",

            data: {

                labels: couriers.map(c => c.name.split(" ")[0]),

                datasets: [{
                    label: "Completed deliveries",

                    data: couriers.map(c => c.deliveries),

                    backgroundColor: "#4d83c8",

                    borderRadius: 6
                }]
            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        display: false
                    }
                },

                scales: {

                    y: {
                        beginAtZero: true
                    },

                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}


/* ================= CSV EXPORT ================= */

function exportCSV() {

    const headers = [
        "Tracking ID",
        "Recipient",
        "Email",
        "Phone",
        "Origin",
        "Destination",
        "Status",
        "Courier",
        "Weight",
        "Delivery Date"
    ];

    const rows = packages.map(item => [
        item.id,
        item.recipient,
        item.email,
        item.phone,
        item.origin,
        item.destination,
        titleCase(item.status),
        item.courier,
        item.weight,
        item.date
    ]);


    const csv = [headers, ...rows]
        .map(row =>
            row.map(value =>
                `"${String(value ?? "").replace(/"/g, '""')}"`
            ).join(",")
        )
        .join("\r\n");


    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");

    anchor.href = url;

    anchor.download = `trackpro-report-${today()}.csv`;

    anchor.click();

    URL.revokeObjectURL(url);

    toast("CSV report exported.");
}


/* ================= DARK MODE ================= */

function applyTheme(theme) {

    document.body.classList.toggle(
        "dark-mode",
        theme === "dark"
    );

    localStorage.setItem(STORAGE.theme, theme);

    const icon = $("#themeToggle i");

    if (icon) {

        icon.classList.toggle("fa-moon", theme !== "dark");

        icon.classList.toggle("fa-sun", theme === "dark");
    }
}


function setupTheme() {

    $("#themeToggle")?.addEventListener("click", () => {

        applyTheme(
            document.body.classList.contains("dark-mode")
                ? "light"
                : "dark"
        );
    });
}


/* ================= BUTTON EVENTS ================= */

function setupMainButtons() {

    $("#addPackageBtn")?.addEventListener("click", () => {
        openPackageModal();
    });

    $("#packageAddBtn")?.addEventListener("click", () => {
        openPackageModal();
    });

    $("#addRouteBtn")?.addEventListener("click", openRouteModal);

    $("#addCourierBtn")?.addEventListener("click", () => {
        openCourierModal();
    });

    $("#packageSearch")?.addEventListener("input", renderPackages);

    $("#packageStatusFilter")?.addEventListener("change", renderPackages);

    $("#exportCSVBtn")?.addEventListener("click", exportCSV);

    $("#printReportBtn")?.addEventListener("click", () => {
        window.print();
    });

    $("#dashboardDate")?.addEventListener("click", () => {

        toast(
            new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }),
            "info"
        );
    });
}


/* ================= INITIALIZATION ================= */

function initialize() {

    setupAuthentication();

    setupNavigation();

    setupModal();

    setupTracking();

    setupNotifications();

    setupTheme();

    setupMainButtons();

    updateNotificationCount();

    if (currentUser) {
        renderDashboard();
    }
}


document.addEventListener("DOMContentLoaded", initialize);