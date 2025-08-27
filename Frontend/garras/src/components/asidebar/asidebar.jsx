// Asidebar vertical con navegación
import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './asidebar.module.css';

export default function Asidebar() {
  return (
    <aside className={styles.asidebar}>
      <nav className={styles.nav}>
        <NavLink to="/home" className={({ isActive }) => isActive ? styles.active : ''}>Inicio</NavLink>
        <NavLink to="/cargos" className={({ isActive }) => isActive ? styles.active : ''}>Cargos</NavLink>
        <NavLink to="/usuarios" className={({ isActive }) => isActive ? styles.active : ''}>Usuarios</NavLink>
        <NavLink to="/personas" className={({ isActive }) => isActive ? styles.active : ''}>Personas</NavLink>
      </nav>
    </aside>
  );
}
