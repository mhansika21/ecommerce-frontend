import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/LoginSignup.css";

const LoginSignup = () => {
  const [state, setState] = useState("Sign Up");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (state === "Login") {
      alert("Login Successful");
    } else {
      alert("Account Created Successfully");
    }

    navigate("/shop");
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state}</h1>

        <div className="loginsignup-fields">
          {state === "Sign Up" && (
            <input type="text" placeholder="Your Name" />
          )}

          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
        </div>

        <button onClick={handleSubmit}>
          {state}
        </button>

        {state === "Sign Up" ? (
          <p className="loginsignup-login">
            Already have an account?{" "}
            <span onClick={() => setState("Login")}>
              Login here
            </span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Don't have an account?{" "}
            <span onClick={() => setState("Sign Up")}>
              Sign up here
            </span>
          </p>
        )}

        <div className="loginsignup-agree">
          <input type="checkbox" />
          <p>
            By continuing, I agree to the terms of use & privacy policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;