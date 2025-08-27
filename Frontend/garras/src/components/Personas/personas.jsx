import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./personas.module.css";

export default function Personas() {
  const [personas, setPersonas] = useState([]);
  const [nuevaPersona, setNuevaPersona] = useState({ nombre: "", apellido: "" });
  const [editId, setEditId] = useState(null);
  const [editPersona, setEditPersona] = useState({ nombre: "", apellido: "" });
  const [errorAdd, setErrorAdd] = useState("");
  const [errorEdit, setErrorEdit] = useState("");

  // Obtener todas las personas
  const fetchPersonas = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/personas");
      setPersonas(res.data);
    } catch (err) {
      alert("Error al obtener personas");
    }
  };

  useEffect(() => {
    fetchPersonas();
  }, []);

  // Agregar una nueva persona
  const handleAdd = async (e) => {
    e.preventDefault();
    setErrorAdd("");
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
    if (!nuevaPersona.nombre.trim() || !nuevaPersona.apellido.trim()) {
      setErrorAdd("Nombre y apellido son obligatorios");
      return;
    }
    if (!soloLetras.test(nuevaPersona.nombre.trim()) || !soloLetras.test(nuevaPersona.apellido.trim())) {
      setErrorAdd("Nombre y apellido solo deben contener letras");
      return;
    }
    try {
      await axios.post("http://localhost:8080/api/personas", nuevaPersona);
      setNuevaPersona({ nombre: "", apellido: "" });
      fetchPersonas();
    } catch (err) {
      alert("Error al agregar persona");
    }
  };

  // Eliminar persona
  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta persona?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/personas/${id}`);
      fetchPersonas();
    } catch (err) {
      alert("Error al eliminar persona");
    }
  };

  // Editar persona
  const handleEdit = (id, nombre, apellido) => {
    setEditId(id);
    setEditPersona({ nombre, apellido });
  };

  // Guardar edición
  const handleSaveEdit = async (id) => {
    setErrorEdit("");
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
    if (!editPersona.nombre.trim() || !editPersona.apellido.trim()) {
      setErrorEdit("Nombre y apellido son obligatorios");
      return;
    }
    if (!soloLetras.test(editPersona.nombre.trim()) || !soloLetras.test(editPersona.apellido.trim())) {
      setErrorEdit("Nombre y apellido solo deben contener letras");
      return;
    }
    try {
      await axios.put(`http://localhost:8080/api/personas/${id}`, editPersona);
      setEditId(null);
      setEditPersona({ nombre: "", apellido: "" });
      fetchPersonas();
    } catch (err) {
      alert("Error al editar persona");
    }
  };

  // Cancelar edición
  const handleCancelEdit = () => {
    setEditId(null);
    setEditPersona({ nombre: "", apellido: "" });
  };

  return (
    <div className={styles.personasContainer}>
      <h1>Personas</h1>
      <form onSubmit={handleAdd} className={styles.formAdd}>
        <input
          type="text"
          placeholder="Nombre"
          value={nuevaPersona.nombre}
          onChange={e => setNuevaPersona({ ...nuevaPersona, nombre: e.target.value })}
          className={styles.inputAdd}
        />
        <input
          type="text"
          placeholder="Apellido"
          value={nuevaPersona.apellido}
          onChange={e => setNuevaPersona({ ...nuevaPersona, apellido: e.target.value })}
          className={styles.inputAdd}
        />
        <button type="submit" className={styles.btnAdd}>Agregar</button>
      </form>
      {errorAdd && <div className={styles.error}>{errorAdd}</div>}
      <table className={styles.personasTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {personas.map((persona) => (
            <tr key={persona.id}>
              <td>{persona.id}</td>
              <td>
                {editId === persona.id ? (
                  <>
                    <input
                      type="text"
                      value={editPersona.nombre}
                      onChange={e => setEditPersona({ ...editPersona, nombre: e.target.value })}
                      className={styles.inputEdit}
                    />
                    {errorEdit && <div className={styles.error}>{errorEdit}</div>}
                  </>
                ) : (
                  persona.nombre
                )}
              </td>
              <td>
                {editId === persona.id ? (
                  <input
                    type="text"
                    value={editPersona.apellido}
                    onChange={e => setEditPersona({ ...editPersona, apellido: e.target.value })}
                    className={styles.inputEdit}
                  />
                ) : (
                  persona.apellido
                )}
              </td>
              <td>
                {editId === persona.id ? (
                  <>
                    <button onClick={() => handleSaveEdit(persona.id)} className={styles.btnAction + ' ' + styles.btnSave}>Guardar</button>
                    <button onClick={handleCancelEdit} className={styles.btnAction + ' ' + styles.btnCancel}>Cancelar</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(persona.id, persona.nombre, persona.apellido)} className={styles.btnAction + ' ' + styles.btnEdit}>Editar</button>
                    <button onClick={() => handleDelete(persona.id)} className={styles.btnAction + ' ' + styles.btnDelete}>Eliminar</button>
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
