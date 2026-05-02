// Lấy các phần tử DOM
const authForm = document.getElementById('authForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submitBtn');
const formTitle = document.getElementById('formTitle');
const toggleLink = document.getElementById('switchForm');
const messageDiv = document.getElementById('message');
const roleSelect = document.getElementById('roleSelect');
const adminCodeInput = document.getElementById('adminCode');
const usernameInput = document.getElementById('username');

let isLogin = true; // true = đăng nhập, false = đăng ký

// Chuyển đổi giữa đăng nhập và đăng ký
toggleLink.addEventListener('click', (e) => {
    e.preventDefault();
    isLogin = !isLogin;
    if (isLogin) {
        formTitle.textContent = 'Đăng nhập';
        submitBtn.textContent = 'Đăng nhập';
        toggleLink.innerHTML = 'Chưa có tài khoản? <a href="#" id="switchForm">Đăng ký</a>';
        roleSelect.style.display = 'none';
        adminCodeInput.style.display = 'none';
        usernameInput.style.display = 'none'; // Ẩn username khi đăng nhập
    } else {
        formTitle.textContent = 'Đăng ký';
        submitBtn.textContent = 'Đăng ký';
        toggleLink.innerHTML = 'Đã có tài khoản? <a href="#" id="switchForm">Đăng nhập</a>';
        roleSelect.style.display = 'block';
        usernameInput.style.display = 'block';
        // Hiện ô mã admin nếu chọn admin
        roleSelect.addEventListener('change', () => {
            if (roleSelect.value === 'admin') {
                adminCodeInput.style.display = 'block';
            } else {
                adminCodeInput.style.display = 'none';
            }
        });
        // trigger ban đầu
        if (roleSelect.value === 'admin') {
            adminCodeInput.style.display = 'block';
        }
    }
    // Cần gán lại sự kiện cho thẻ a mới (nếu dùng innerHTML)
    document.getElementById('switchForm').addEventListener('click', arguments.callee);
});

// Gán lại sự kiện sau khi thay đổi innerHTML (ban đầu)
document.getElementById('switchForm').addEventListener('click', () => {
    // Đã xử lý ở trên, nhưng cần thêm để tránh lỗi
});

// Xử lý submit form
authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const username = usernameInput ? usernameInput.value.trim() : '';
    const role = roleSelect ? roleSelect.value : 'user';
    const adminCode = adminCodeInput ? adminCodeInput.value.trim() : '';

    messageDiv.textContent = '';

    try {
        if (isLogin) {
            // Đăng nhập
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            const user = userCredential.user;
            // Lấy role từ Firestore và chuyển hướng
            const userDoc = await db.collection('users').doc(user.uid).get();
            if (userDoc.exists) {
                const role = userDoc.data().role;
                if (role === 'admin') {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'user.html';
                }
            } else {
                // Tài khoản không có document (trường hợp hiếm)
                window.location.href = 'user.html';
            }
        } else {
            // Đăng ký
            // Kiểm tra mã admin nếu chọn admin (mã giả định là "ADMIN123")
            let finalRole = role;
            if (role === 'admin') {
                if (adminCode !== 'ADMIN123') {
                    messageDiv.textContent = 'Mã Admin không đúng!';
                    return;
                }
            }
            // Tạo tài khoản
            const userCredential = await auth.createUserWithEmailAndPassword(email, password);
            const user = userCredential.user;
            // Lưu vào Firestore
            await db.collection('users').doc(user.uid).set({
                email: email,
                username: username || email.split('@')[0],
                role: finalRole,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            // Chuyển hướng
            if (finalRole === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'user.html';
            }
        }
    } catch (error) {
        messageDiv.textContent = error.message;
    }
});

// Ticker dừng khi chạm (giữ nguyên)
const tickerContent = document.getElementById('tickerContent');
if (tickerContent) {
    tickerContent.addEventListener('mouseenter', () => tickerContent.classList.add('paused'));
    tickerContent.addEventListener('mouseleave', () => tickerContent.classList.remove('paused'));
    tickerContent.addEventListener('touchstart', (e) => {
        e.preventDefault();
        tickerContent.classList.add('paused');
    }, {passive: false});
    tickerContent.addEventListener('touchend', () => tickerContent.classList.remove('paused'));
}

// Đăng xuất (gán cho các nút logout ở admin/user page)
document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'logoutBtn') {
        e.preventDefault();
        auth.signOut().then(() => window.location.href = 'index.html');
    }
});
