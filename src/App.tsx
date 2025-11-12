import { useState } from "react";
import "./App.css";

interface UserInfo {
  name: string;
  email: string;
  password: string;
}

interface FormErrors {
  name: string;
  email: string;
  password: string;
}

function App() {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({
    name: "",
    email: "",
    password: "",
  });
  const regex = /^[ა-ჰ]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordMinLength = 8;
  const hasUpperCase = /[A-Z]/;
  const hasLowerCase = /[a-z]/;
  const hasNumber = /[0-9]/;
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/;
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (userInfo.name === "") {
      setErrors({
        ...errors,
        name: "Name is required",
      });
      return;
    }
    if (!regex.test(userInfo.name)) {
      setErrors({
        ...errors,
        name: "Name must be in Georgian",
      });
      return;
    }

    if (userInfo.name.length < 3) {
      setErrors({
        ...errors,
        name: "Name must be at least 3 characters",
      });
      return;
    }

    if (userInfo.email === "") {
      setErrors({
        ...errors,
        email: "Email is required",
      });
      return;
    }

    if (!emailRegex.test(userInfo.email)) {
      setErrors({
        ...errors,
        email: "Please enter a valid email address",
      });
      return;
    }

    if (userInfo.password === "") {
      setErrors({
        ...errors,
        password: "Password is required",
      });
      return;
    }

    if (userInfo.password.length < passwordMinLength) {
      setErrors({
        ...errors,
        password: `Password must be at least ${passwordMinLength} characters`,
      });
      return;
    }

    if (
      !hasUpperCase.test(userInfo.password) ||
      !hasLowerCase.test(userInfo.password) ||
      !hasNumber.test(userInfo.password) ||
      !hasSpecialChar.test(userInfo.password)
    ) {
      setErrors({
        ...errors,
        password:
          "Password must contain uppercase, lowercase,\nnumber and special character",
      });
      return;
    }

    setUserInfo({
      name: "",
      email: "",
      password: "",
    });
    setErrors({
      name: "",
      email: "",
      password: "",
    });
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserInfo({
      ...userInfo,
      [event.target.name]: event.target.value,
    });
    setErrors({
      ...errors,
      [event.target.name]: "",
    });
  };
  return (
    <>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
        }}
        onSubmit={handleSubmit}
      >
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={userInfo.name}
          onChange={handleChange}
        ></input>
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={userInfo.email}
          onChange={handleChange}
        ></input>
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          value={userInfo.password}
          onChange={handleChange}
        ></input>
        {errors.password && (
          <p style={{ color: "red", whiteSpace: "pre-line" }}>
            {errors.password}
          </p>
        )}
        <button type="submit">Submit</button>
      </form>
    </>
  );
}
export default App;
