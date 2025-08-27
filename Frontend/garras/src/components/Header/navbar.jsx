import React from "react";
import styles from "./navbar.module.css";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <NavLink to="/home" className={({ isActive }) => isActive ? styles.active : ""}>Inicio</NavLink>
      <NavLink to="/cargos" className={({ isActive }) => isActive ? styles.active : ""}>Cargos</NavLink>
      <NavLink to="/usuarios" className={({ isActive }) => isActive ? styles.active : ""}>Usuarios</NavLink>
      <NavLink to="/personas" className={({ isActive }) => isActive ? styles.active : ""}>Personas</NavLink>
    </nav>
  );
}
