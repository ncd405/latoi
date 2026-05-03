const authForm = document.getElementById('authForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submitBtn');
const formTitle = document.getElementById('formTitle');
const toggleLink = document.getElementById('switchForm');
const messageDiv = document.getElementById('message');
const roleSelect = document.getElementById('roleSelect');
const adminCodeInput = document.getElementById('adminCode');

let isLogin = true;

toggleLink.addEventListener('click', (e) => {
    e.preventDefault();
    isLogin = !isLogin;
    if (isLogin) {
        formTitle.textContent = 'Đăng nhập';
        submitBtn.textContent = 'Đăng nhập';
        toggleLink.innerHTML = 'Chưa có tài khoản? <a href="#" id="switchForm">Đăng ký</a>';
        roleSelect.style.display = 'none';
        adminCodeInput.style.display = 'none';
    } else {
        formTitle.textContent = 'Đăng ký';
        submitBtn.textContent = 'Đăng ký';
        toggleLink.innerHTML = 'Đã có tài khoản? <a href="#" id="switchForm">Đăng nhập</a>';
        roleSelect.style.display = 'block';
        adminCodeInput.style.display = roleSelect.value === 'admin' ? 'block' : 'none';
    }
    document.getElementById('switchForm').addEventListener('click', arguments.callee);
});

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    messageDiv.textContent = '';

    try {
        if (isLogin) {
            await auth.signInWithEmailAndPassword(email, password);
        } else {
            const role = roleSelect.value;
            const adminCode = adminCodeInput.value.trim();
            if (role === 'admin' && adminCode !== 'ADMIN123') {
                messageDiv.textContent = 'Mã Admin không đúng!';
                return;
            }
            const {user} = await auth.createUserWithEmailAndPassword(email, password);
            await db.collection('users').doc(user.uid).set({
                email: email,
                role: role,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
        }
        window.location.href = 'user.html';  // sẽ tự chuyển hướng nếu admin
    } catch (error) {
        messageDiv.textContent = error.message;
    }
});

// Ticker
const tickerContent = document.getElementById('tickerContent');
if (tickerContent) {
    tickerContent.addEventListener('mouseenter', () => tickerContent.classList.add('paused'));
    tickerContent.addEventListener('mouseleave', () => tickerContent.classList.remove('paused'));
    tickerContent.addEventListener('touchstart', (e) => { e.preventDefault(); tickerContent.classList.add('paused'); }, {passive: false});
    tickerContent.addEventListener('touchend', () => tickerContent.classList.remove('paused'));
}
