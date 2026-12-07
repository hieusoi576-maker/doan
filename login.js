
const USER_HIEU = "hieu";
const PASS_HIEU = "2005";
const SESSION_KEY = "qh_emerald_auth_ok";

function xuLyDangNhap(e) {
    e.preventDefault();
    const u = document.getElementById("inp-user").value.trim();
    const p = document.getElementById("inp-pass").value.trim();
    const msg = document.getElementById("login-msg");

    if (u === USER_HIEU && p === PASS_HIEU) {
        localStorage.setItem(SESSION_KEY, "true");
        window.location.href = "index.html";
    } else {
        msg.textContent = "Tài khoản hoặc mật khẩu chưa đúng (Gợi ý: hieu / 2005).";
        msg.style.display = "block";
    }
}

function batBuocDangNhap() {
    if (localStorage.getItem(SESSION_KEY) !== "true") {
        window.location.href = "login.html";
    }
}

function dangXuatHeThong() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "login.html";
}

function anHienMatKhau() {
    const passInput = document.getElementById("inp-pass");
    const toggleBtn = document.getElementById("btn-toggle-pass");
    if (passInput.type === "password") {
        passInput.type = "text";
        toggleBtn.textContent = "Ẩn";
    } else {
        passInput.type = "password";
        toggleBtn.textContent = "Hiện";
    }
}
