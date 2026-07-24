import { auth, db } from "./firebase-config.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";

const inpUsername = document.querySelector("#username");
const inpFullname = document.querySelector("#fullname");
const inpPhone = document.querySelector("#phone");
const inpEmail = document.querySelector("#email");
const inpPassword = document.querySelector("#password");
const registerFrom = document.querySelector(".form");
const upperCaseLetter = /[A-Z]/;
const lowerCaseLetter = /[a-z]/;

const handleRegister = (event) => {
    event.preventDefault();
    let username = inpUsername.value;
    let fullname = inpFullname.value;
    let phone = inpPhone.value;
    let email = inpEmail.value;
    let password = inpPassword.value;
    let role_id = 2; // 1: admin, 2: user

    if (!username || !fullname || !phone || !email || !password) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (password.length < 6) {
        alert("Mật khẩu phải lớn hơn 6 chữ số");
        return;
    }

    if (!password.match(upperCaseLetter)) {
        alert("Mật khẩu cần ít nhất một chữ cái in hoa!");
        return;
    }

    if (!password.match(lowerCaseLetter)) {
        alert("Mật khẩu cần ít nhất một chữ thường!");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then(async (userCredential) => {
            const user = userCredential.user;

            const userData = {
                username,
                email,
                password,
                role_id,
                createdAt: new Date()
            };

            await addDoc(collection(db, "users"), userData);
            alert("Đăng ký thành công! Vui lòng đăng nhập.");
            window.location.href = 'login.html';
        })
        .catch((error) => {
            console.error("Lỗi đăng ký:", error);
            let msg = "Đăng ký thất bại!";
            if (error.code === 'auth/email-already-in-use') {
                msg = "Email này đã được sử dụng!";
            } else if (error.code === 'auth/invalid-email') {
                msg = "Email không đúng định dạng!";
            } else if (error.code === 'auth/weak-password') {
                msg = "Mật khẩu quá yếu!";
            } else {
                msg = `Lỗi (${error.code}): ${error.message}`;
            }
            alert(msg);
        });
};

if (registerFrom) {
    registerFrom.addEventListener('submit', handleRegister);
}