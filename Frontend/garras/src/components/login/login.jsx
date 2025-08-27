
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from "./login.module.css";


export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!usuario) newErrors.usuario = "El usuario es obligatorio";
    if (!password) newErrors.password = "La contraseña es obligatoria";
    setErrors(newErrors);
    setMensaje("");
    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      try {
        const res = await axios.post("http://localhost:8080/login/login", null, {
          params: { usuario, pass: password }
        });
        // Redirigir al home si login exitoso
        if (res.data && res.status === 200) {
          setTimeout(() => {
            navigate("/home");
          }, 800);
        }
      } catch (err) {
        if (err.response && err.response.status === 401) {
          setMensaje("Usuario o contraseña incorrectos");
        } else {
          setMensaje("Error de servidor. Intenta más tarde.");
        }
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <div className={styles.formGroup}>
          <label htmlFor="usuario">Usuario:</label>
          <input
            id="usuario"
            type="text"
            value={usuario}
            onChange={e => setUsuario(e.target.value)}
            autoComplete="username"
            disabled={loading}
          />
          {errors.usuario && <div className={styles.error}>{errors.usuario}</div>}
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="password">Contraseña:</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="current-password"
            disabled={loading}
          />
          {errors.password && <div className={styles.error}>{errors.password}</div>}
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Ingresando..." : "Ingresar"}
        </button>
        {mensaje && <div className={styles.error} style={{ marginTop: 16 }}>{mensaje}</div>}
      </form>
    </div>
  );
}

