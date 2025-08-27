import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./cargos.module.css";

export default function Cargos() {
  const [cargos, setCargos] = useState([]);
  const [nuevoCargo, setNuevoCargo] = useState("");
  const [editId, setEditId] = useState(null);
  const [editCargo, setEditCargo] = useState("");
  const [errorCargo, setErrorCargo] = useState("");
  const [errorEdit, setErrorEdit] = useState("");

  // Obtener todos los cargos
  const fetchCargos = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/tipos");
      setCargos(res.data);
    } catch (err) {
      alert("Error al obtener cargos");
    }
  };

  useEffect(() => {
    fetchCargos();
  }, []);

  // Agregar un nuevo cargo
  const handleAdd = async (e) => {
    e.preventDefault();
    setErrorCargo("");
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
    if (!nuevoCargo.trim()) {
      setErrorCargo("El cargo es obligatorio");
      return;
    }
    if (!soloLetras.test(nuevoCargo.trim())) {
      setErrorCargo("El cargo solo debe contener letras");
      return;
    }
    try {
      await axios.post("http://localhost:8080/api/tipos", { cargo: nuevoCargo });
      setNuevoCargo("");
      fetchCargos();
    } catch (err) {
      alert("Error al agregar cargo");
    }
  };

  // Eliminar cargo
  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este cargo?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/tipos/${id}`);
      fetchCargos();
    } catch (err) {
      alert("Error al eliminar cargo");
    }
  };

  // Editar cargo
  const handleEdit = (id, cargo) => {
    setEditId(id);
    setEditCargo(cargo);
  };

  // Guardar edición
  const handleSaveEdit = async (id) => {
    setErrorEdit("");
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
    if (!editCargo.trim()) {
      setErrorEdit("El cargo es obligatorio");
      return;
    }
    if (!soloLetras.test(editCargo.trim())) {
      setErrorEdit("El cargo solo debe contener letras");
      return;
    }
    try {
      await axios.put(`http://localhost:8080/api/tipos/${id}`, { cargo: editCargo });
      setEditId(null);
      setEditCargo("");
      fetchCargos();
    } catch (err) {
      alert("Error al editar cargo");
    }
  };

  // Cancelar edición
  const handleCancelEdit = () => {
    setEditId(null);
    setEditCargo("");
  };

  return (
    <div className={styles.cargosContainer}>
      <h1>Cargos</h1>
      <form onSubmit={handleAdd} className={styles.formAdd}>
        <input
          type="text"
          placeholder="Nuevo cargo"
          value={nuevoCargo}
          onChange={e => setNuevoCargo(e.target.value)}
          className={styles.inputAdd}
        />
        <button type="submit" className={styles.btnAdd}>Agregar</button>
      </form>
      {errorCargo && <div className={styles.error}>{errorCargo}</div>}
      <table className={styles.cargosTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Cargo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {cargos.map((tipo) => (
            <tr key={tipo.id}>
              <td>{tipo.id}</td>
              <td>
                {editId === tipo.id ? (
                  <>
                    <input
                      type="text"
                      value={editCargo}
                      onChange={e => setEditCargo(e.target.value)}
                      className={styles.inputEdit}
                    />
                    {errorEdit && <div className={styles.error}>{errorEdit}</div>}
                  </>
                ) : (
                  tipo.cargo
                )}
              </td>
              <td>
                {editId === tipo.id ? (
                  <>
                    <button onClick={() => handleSaveEdit(tipo.id)} className={styles.btnAction + ' ' + styles.btnSave}>Guardar</button>
                    <button onClick={handleCancelEdit} className={styles.btnAction + ' ' + styles.btnCancel}>Cancelar</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(tipo.id, tipo.cargo)} className={styles.btnAction + ' ' + styles.btnEdit}>Editar</button>
                    <button onClick={() => handleDelete(tipo.id)} className={styles.btnAction + ' ' + styles.btnDelete}>Eliminar</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
