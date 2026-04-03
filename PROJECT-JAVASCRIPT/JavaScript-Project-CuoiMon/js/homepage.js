const currentUser = JSON.parse(localStorage.getItem("currentUser"));
/* if (!currentUser) {
    window.location.href = "./login.html";  khi chưa đăng nhập vào trang chủ thì đá lại trang login
} */
const loginLink = document.getElementById("loginLink");
const logoutLink = document.getElementById("logoutLink");
const adminLink = document.getElementById("adminLink");
const userGreeting = document.getElementById("userGreeting");

if (currentUser) {
    loginLink.style.display = "none";
    logoutLink.style.display = "inline";
     // hiện tên
    userGreeting.innerText = "Xin chào, " + currentUser.fullname;

    // nếu là admin thì hiện quản lý
    if (currentUser.role === "admin") {
        adminLink.style.display = "inline";
    }
} else {
    loginLink.style.display = "inline";
    logoutLink.style.display = "none";
    adminLink.style.display = "none";
    userGreeting.innerText = "";
}

// đăng xuất
logoutLink.onclick = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}