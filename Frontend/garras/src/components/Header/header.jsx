import React from 'react';
import logo from "../../assets/images/icono.jpg";
import styles from "./header.module.css";
import { useLocation } from "react-router-dom";
import Navbar from "./navbar";

export default function Header() {
  const location = useLocation();
  const showNavbar = location.pathname === "/cargos";
  return (
    <header className={styles.header}>
      <img src={logo} alt="icono" className={styles.logo} />
      <span className={styles.title}>Garras - Tienda de productos para mascotas</span>
    </header>
  );
}
