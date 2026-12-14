// Retrieve stored users and folders from localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];
let folders = JSON.parse(localStorage.getItem("folders")) || [];
let currentUser = sessionStorage.getItem("user");

// Handle Register
function register() {
    let newUsername = document.getElementById("newUsername").value.trim();
    let newPassword = document.getElementById("newPassword").value.trim();

    if (newUsername && newPassword) {
        if (!users.some(user => user.username === newUsername)) {
            users.push({ username: newUsername, password: newPassword });
            localStorage.setItem("users", JSON.stringify(users));
            alert("✅ Registration Successful! You can now log in.");
            window.location.href = "index.html"; // Redirect to login
        } else {
            alert("❌ Username already exists!");
        }
    } else {
        alert("⚠️ Please fill in all fields!");
    }
}

// Handle Login
function login() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    let validUser = users.find(user => user.username === username && user.password === password);
    
    if (validUser) {
        sessionStorage.setItem("user", username);
        window.location.href = "dashboard.html"; // Redirect to dashboard
    } else {
        alert("❌ Invalid username or password!");
    }
}

// Handle Logout
function logout() {
    sessionStorage.removeItem("user");
    window.location.href = "index.html"; // Redirect to login page
}

// Show Current User in Dashboard
document.addEventListener("DOMContentLoaded", function () {
    if (currentUser) {
        let userDisplay = document.getElementById("userDisplay");
        if (userDisplay) {
            userDisplay.textContent = currentUser;
        }
        updateFolderList();
        updateFolderDropdown();
        updateDownloadList();
    }
});

// Create Folder
function createFolder() {
    let folderName = document.getElementById("folderName").value.trim();
    
    if (folderName && !folders.some(f => f.name === folderName)) {
        folders.push({ name: folderName, files: [] });
        localStorage.setItem("folders", JSON.stringify(folders));
        alert("✅ Folder Created!");
        document.getElementById("folderName").value = "";
        updateFolderList();
        updateFolderDropdown();
    } else {
        alert("⚠️ Folder name already exists or is empty!");
    }
}

// Update Folder List in Create Folder Page
function updateFolderList() {
    let folderList = document.getElementById("folderList");
    if (!folderList) return;

    folderList.innerHTML = "";
    folders.forEach(folder => {
        let li = document.createElement("li");
        li.innerHTML = `📁 ${folder.name} <button onclick="deleteFolder('${folder.name}')">❌</button>`;
        folderList.appendChild(li);
    });
}

// Delete Folder
function deleteFolder(folderName) {
    folders = folders.filter(folder => folder.name !== folderName);
    localStorage.setItem("folders", JSON.stringify(folders));
    updateFolderList();
    updateFolderDropdown();
    updateDownloadList();
}

// Update Folder Dropdown in Upload Page
function updateFolderDropdown() {
    let folderSelect = document.getElementById("folderSelect");
    if (!folderSelect) return;

    folderSelect.innerHTML = "";
    folders.forEach(folder => {
        let option = document.createElement("option");
        option.value = folder.name;
        option.textContent = folder.name;
        folderSelect.appendChild(option);
    });
}

// Upload Files
function uploadFiles() {
    let selectedFolder = document.getElementById("folderSelect").value;
    let fileUpload = document.getElementById("fileUpload");
    
    let folderIndex = folders.findIndex(f => f.name === selectedFolder);

    if (folderIndex !== -1) {
        let filesArray = Array.from(fileUpload.files);
        
        filesArray.forEach(file => {
            let reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = function () {
                folders[folderIndex].files.push({ name: file.name, data: reader.result });
                localStorage.setItem("folders", JSON.stringify(folders));
                updateDownloadList();
            };
        });

        alert("✅ Files Uploaded!");
    } else {
        alert("⚠️ Please select a valid folder!");
    }
}

// Update Download List in Download Page
function updateDownloadList() {
    let downloadList = document.getElementById("downloadList");
    if (!downloadList) return;

    downloadList.innerHTML = "";
    folders.forEach(folder => {
        if (folder.files.length > 0) {
            let li = document.createElement("li");
            li.innerHTML = `📁 ${folder.name} <button onclick="downloadFolder('${folder.name}')">⬇️ Download</button>`;
            downloadList.appendChild(li);
        }
    });
}

// Download Folder and Files
function downloadFolder(folderName) {
    let folder = folders.find(f => f.name === folderName);
    if (!folder || folder.files.length === 0) {
        alert("🚫 No files to download!");
        return;
    }

    folder.files.forEach(file => {
        let a = document.createElement("a");
        a.href = file.data;
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });

    alert(`📥 Downloading ${folder.files.length} files from ${folderName}`);
}

// Dark Mode Toggle
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    let darkModeEnabled = document.body.classList.contains("dark-mode");
    localStorage.setItem("darkMode", darkModeEnabled ? "enabled" : "disabled");
}

// Apply Dark Mode if Enabled
document.addEventListener("DOMContentLoaded", function () {
    let darkMode = localStorage.getItem("darkMode") === "enabled";
    if (darkMode) {
        document.body.classList.add("dark-mode");
    }
});
