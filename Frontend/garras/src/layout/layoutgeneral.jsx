import React from "react";
import Header from "../components/Header/header";
import Navbar from "../components/Header/navbar";
import styles from "./layoutgeneral.module.css";
import Footer from "../components/Footer/footer";

export default function LayoutCargos({ children }) {
  return (
    <div className={styles.layoutCargosContainer}>
      <Header />
      <Navbar />
      <main className={styles.mainCargos}>{children}</main>
      <Footer />
    </div>
  );
}
