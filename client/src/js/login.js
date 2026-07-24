import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";

const inpEmail = document.querySelector("#email");
const inpPwd = document.querySelector("#password");
const loginForm = document.querySelector(".form");

const handleLogin = function(event) {
    event.preventDefault();

    let email = inpEmail ? inpEmail.value.trim() : "";
    let password = inpPwd ? inpPwd.value.trim() : ""; 

    if(!email || !password){
        alert("Vui lòng điền đầy đủ email và mật khẩu!");
        return;
    }

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user;

            const userSession = {
                user: {
                    email: user.email,
                    uid: user.uid
                },
                expiry: new Date().getTime() + 2 * 60 * 60 * 1000 // 2 giờ
            };

            localStorage.setItem('user_session', JSON.stringify(userSession));
            alert("Đăng nhập thành công!");
            window.location.href = 'index.html';
        })
        .catch(e => {
            console.error("Lỗi đăng nhập:", e);
            let errorMessage = "Đăng nhập thất bại!";
            
            if (e.code === 'auth/invalid-credential' || e.code === 'auth/user-not-found' || e.code === 'auth/wrong-password') {
                errorMessage = "Email hoặc mật khẩu không chính xác!\n(Vui lòng kiểm tra lại hoặc Đăng ký tài khoản nếu chưa có).";
            } else if (e.code === 'auth/invalid-email') {
                errorMessage = "Địa chỉ email không đúng định dạng!";
            } else if (e.code === 'auth/too-many-requests') {
                errorMessage = "Tài khoản bị tạm khóa do thử sai quá nhiều lần. Vui lòng thử lại sau!";
            } else {
                errorMessage = `Lỗi (${e.code}): ${e.message}`;
            }
            
            alert(errorMessage);
        });
};

if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
}