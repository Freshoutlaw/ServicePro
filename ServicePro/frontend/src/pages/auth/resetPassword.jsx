import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "@/services/api";
import styles from "./resetPassword.module.css";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post(`/auth/reset-password/${token}`, {
        password,
      });

      setMessage("Password reset successful");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setMessage("Invalid or expired token");
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.card}>
        <h2>Reset Password</h2>

        <input
          type="password"
          placeholder="New password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Reset Password</button>

        {message && <p>{message}</p>}
      </form>
    </div>
  );
}