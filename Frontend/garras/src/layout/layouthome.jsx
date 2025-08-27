// Layout principal para Home
import React from "react";
import Header from "../components/Header/header.jsx";
import Asidebar from "../components/asidebar/asidebar.jsx";
import Footer from "../components/Footer/footer.jsx";
import styles from "./layouthome.module.css";

export default function LayoutHome({ children }) {
	return (
		<div className={styles.layoutContainer}>
			<Header />
			<div className={styles.bodyContainer}>
				<Asidebar />
				<main className={styles.mainContent}>{children}</main>
			</div>
			<Footer />
		</div>
	);
}
