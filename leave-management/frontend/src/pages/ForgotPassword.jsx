import React, { useState } from "react";
import axios from "axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const resetPassword = async () => {
    alert("Forgot password page working!"); // temp test
    // uncomment when backend ready
    // try {
    //   await axios.post("http://localhost:5000/auth/forgot", { email });
    //   alert("Reset link sent to email");
    // } catch {
    //   alert("Error sending reset link");
    // }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card p-5 text-center">
        <h2 className="mb-4">Forgot Password</h2>
        <input
          placeholder="Email"
          className="mb-3"
          onChange={(e) => setEmail(e.target.value)}
        /><br/>
        <button onClick={resetPassword} className="btn btn-primary mt-2">
          Send Reset Link
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;
