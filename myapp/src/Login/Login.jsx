import React, { useState } from "react";
import "../Login/login.css";
import { assets } from "../assets/assets";
import Mainbutton, { Loginbutton } from "../custom/Mainbutton";

const Login = ({ setshowlogin }) => {
  const [currentstate, setcuurentstae] = useState("Login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // ✅ تحقق مباشر من الاسم أثناء الكتابة
  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);

    if (value.trim().length < 3) {
      setNameError("الاسم يجب أن يكون على الأقل 3 أحرف!");
    } else if (/^[0-9]+$/.test(value)) {
      setNameError("الاسم لا يمكن أن يكون أرقام فقط!");
    } else if (!/^[\u0600-\u06FFa-zA-Z\s]+$/.test(value)) {
      setNameError("الاسم يجب أن يحتوي على حروف فقط بدون رموز!");
    } else {
      setNameError("");
    }
  };


  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value && !emailRegex.test(value)) {
      setEmailError("من فضلك أدخل بريد إلكتروني صالح!");
    } else {
      setEmailError("");
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (value.length > 0 && value.length < 6) {
      setPasswordError("كلمة المرور يجب أن تكون 6 أحرف على الأقل!");
    } else {
      setPasswordError("");
    }
  };


  const handleSubmit = (e) => {
    e.preventDefault();


    if (currentstate === "sign up") {
      if (!name.trim() || !email.trim() || !password.trim()) {
        if (!name.trim()) setNameError("من فضلك أدخل الاسم!");
        if (!email.trim()) setEmailError("من فضلك أدخل البريد الإلكتروني!");
        if (!password.trim()) setPasswordError("من فضلك أدخل كلمة المرور!");
        return;
      }

      if (nameError || emailError || passwordError) return;

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const userExists = users.find((u) => u.email === email);

      if (userExists) {
        setEmailError("هذا الإيميل مستخدم من قبل!");
        return;
      }

      users.push({ name, email, password });
      localStorage.setItem("users", JSON.stringify(users));

      alert("✅ تم إنشاء الحساب بنجاح!");
      setcuurentstae("Login");
      setName("");
      setEmail("");
      setPassword("");
    } else {

      if (!email.trim() || !password.trim()) {
        if (!email.trim()) setEmailError("من فضلك أدخل البريد الإلكتروني!");
        if (!password.trim()) setPasswordError("من فضلك أدخل كلمة المرور!");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const validUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (validUser) {
        alert(`مرحباً ${validUser.name}! تم تسجيل الدخول بنجاح ✅`);
        localStorage.setItem("loggedInUser", JSON.stringify(validUser));
        setshowlogin(false);
      } else {
        setEmailError("الإيميل أو كلمة المرور غير صحيحة!");
        setPasswordError("تحقق من البيانات وحاول مرة أخرى.");
      }
    }
  };

  return (
    <div className="login">
      <form className="login-container" onSubmit={handleSubmit}>
        <div className="login-tittle">
          <h2>{currentstate}</h2>
          <img
            onClick={() => setshowlogin(false)}
            src={assets.cross_icon}
            alt="close"
          />
        </div>

        <div className="login-input">
          {currentstate === "Login" ? null : (
            <>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={handleNameChange}
              />
              {nameError && <small>{nameError}</small>}
            </>
          )}

          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={handleEmailChange}
          />
          {emailError && <small>{emailError}</small>}

          <input
            type="password"
            placeholder="Your password"
            value={password}
            onChange={handlePasswordChange}
          />
          {passwordError && <small>{passwordError}</small>}
        </div>

        <Loginbutton type="submit">
          {currentstate === "sign up" ? "Create an account" : "Login"}
        </Loginbutton>

        <div className="login-condetion">
          <input type="checkbox" required />
          <p>By continuing I agree to the terms of use & privacy policy.</p>
        </div>

        <div>
          {currentstate === "Login" ? (
            <p>
              Create a new account?{" "}
              <span onClick={() => setcuurentstae("sign up")}>Click here</span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span onClick={() => setcuurentstae("Login")}>Login here</span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;
