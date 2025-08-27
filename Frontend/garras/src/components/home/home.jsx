import React from "react";
import styles from "./home.module.css";
import perritos from "../../assets/images/perritos.webp";

export default function Home() {
  return (
    <div>
      <div className={styles.homeContainer}>
        <div className={styles.card}>
          <h2>¿Qué es Garras?</h2>
          <p>Garras es tu tienda de productos para mascotas, dedicada a ofrecer lo mejor para el bienestar y felicidad de tus animales de compañía.</p>
                    <div className={styles.imgContainer}>
            <img src={perritos} alt="Perritos" className={styles.imgPerritos} />
          </div>
        </div>
        <div className={styles.card}>
          <h2>Misión</h2>
          <p>Brindar productos y servicios de calidad para el cuidado, alimentación y diversión de las mascotas, promoviendo el amor y respeto por los animales.</p>
        </div>
        <div className={styles.card}>
          <h2>Visión</h2>
          <p>Ser la tienda líder en productos para mascotas, reconocida por su compromiso con el bienestar animal y la satisfacción de nuestros clientes.</p>
        </div>
      </div>
    </div>
  );
}
