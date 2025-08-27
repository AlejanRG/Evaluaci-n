import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./usuarios.module.css";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [personas, setPersonas] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [nuevo, setNuevo] = useState({ usuario: "", pass: "", idPersona: "", idTipo: "" });
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ usuario: "", pass: "", idPersona: "", idTipo: "" });

  // Fetch usuarios, personas y tipos
  const fetchAll = async () => {
    try {
      const [usuariosRes, personasRes, tiposRes] = await Promise.all([
        axios.get("http://localhost:8080/api/usuarios"),
        axios.get("http://localhost:8080/api/personas"),
        axios.get("http://localhost:8080/api/tipos")
      ]);
      setUsuarios(usuariosRes.data);
      setPersonas(personasRes.data);
      setTipos(tiposRes.data);
    } catch (err) {
      alert("Error al obtener datos");
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  // Agregar usuario
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!nuevo.usuario || !nuevo.pass || !nuevo.idPersona || !nuevo.idTipo) return;
    try {
      await axios.post("http://localhost:8080/api/usuarios", {
        usuario: nuevo.usuario,
        pass: nuevo.pass,
        idPersona: { id: nuevo.idPersona },
        idTipo: { id: nuevo.idTipo }
      });
      setNuevo({ usuario: "", pass: "", idPersona: "", idTipo: "" });
      fetchAll();
    } catch (err) {
      alert("Error al agregar usuario");
    }
  };

  // Eliminar usuario
  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/usuarios/${id}`);
      fetchAll();
    } catch (err) {
      alert("Error al eliminar usuario");
    }
  };

  // Editar usuario
  const handleEdit = (usuario) => {
    setEditId(usuario.id);
    setEditData({
      usuario: usuario.usuario,
      pass: usuario.pass,
      idPersona: usuario.idPersona.id,
      idTipo: usuario.idTipo.id
    });
  };

  // Guardar edición
  const handleSaveEdit = async (id) => {
    if (!editData.usuario || !editData.pass || !editData.idPersona || !editData.idTipo) return;
    try {
      await axios.put(`http://localhost:8080/api/usuarios/${id}`,
        {
          usuario: editData.usuario,
          pass: editData.pass,
          idPersona: { id: editData.idPersona },
          idTipo: { id: editData.idTipo }
        }
      );
      setEditId(null);
      setEditData({ usuario: "", pass: "", idPersona: "", idTipo: "" });
      fetchAll();
    } catch (err) {
      alert("Error al editar usuario");
    }
  };

  // Cancelar edición
  const handleCancelEdit = () => {
    setEditId(null);
    setEditData({ usuario: "", pass: "", idPersona: "", idTipo: "" });
  };

  return (
    <div className={styles.usuariosContainer}>
      <h1>Usuarios</h1>
      <form onSubmit={handleAdd} className={styles.formAdd}>
        <input
          type="text"
          placeholder="Usuario"
          value={nuevo.usuario}
          onChange={e => setNuevo({ ...nuevo, usuario: e.target.value })}
          className={styles.inputAdd}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={nuevo.pass}
          onChange={e => setNuevo({ ...nuevo, pass: e.target.value })}
          className={styles.inputAdd}
        />
        <select
          value={nuevo.idPersona}
          onChange={e => setNuevo({ ...nuevo, idPersona: e.target.value })}
          className={styles.inputAdd}
        >
          <option value="">Persona</option>
          {personas.map(p => (
            <option key={p.id} value={p.id}>{p.nombre} {p.apellido}</option>
          ))}
        </select>
        <select
          value={nuevo.idTipo}
          onChange={e => setNuevo({ ...nuevo, idTipo: e.target.value })}
          className={styles.inputAdd}
        >
          <option value="">Cargo</option>
          {tipos.map(t => (
            <option key={t.id} value={t.id}>{t.cargo}</option>
          ))}
        </select>
        <button type="submit" className={styles.btnAdd}>Agregar</button>
      </form>
      <table className={styles.usuariosTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Contraseña</th>
            <th>Persona</th>
            <th>Cargo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>
                {editId === u.id ? (
                  <input
                    type="text"
                    value={editData.usuario}
                    onChange={e => setEditData({ ...editData, usuario: e.target.value })}
                    className={styles.inputEdit}
                  />
                ) : (
                  u.usuario
                )}
              </td>
              <td>
                {editId === u.id ? (
                  <input
                    type="password"
                    value={editData.pass}
                    onChange={e => setEditData({ ...editData, pass: e.target.value })}
                    className={styles.inputEdit}
                  />
                ) : (
                  "••••••••"
                )}
              </td>
              <td>
                {editId === u.id ? (
                  <select
                    value={editData.idPersona}
                    onChange={e => setEditData({ ...editData, idPersona: e.target.value })}
                    className={styles.inputEdit}
                  >
                    <option value="">Persona</option>
                    {personas.map(p => (
                      <option key={p.id} value={p.id}>{p.nombre} {p.apellido}</option>
                    ))}
                  </select>
                ) : (
                  u.idPersona && (u.idPersona.nombre + " " + u.idPersona.apellido)
                )}
              </td>
              <td>
                {editId === u.id ? (
                  <select
                    value={editData.idTipo}
                    onChange={e => setEditData({ ...editData, idTipo: e.target.value })}
                    className={styles.inputEdit}
                  >
                    <option value="">Cargo</option>
                    {tipos.map(t => (
                      <option key={t.id} value={t.id}>{t.cargo}</option>
                    ))}
                  </select>
                ) : (
                  u.idTipo && u.idTipo.cargo
                )}
              </td>
              <td>
                {editId === u.id ? (
                  <>
                    <button onClick={() => handleSaveEdit(u.id)} className={styles.btnAction + ' ' + styles.btnSave}>Guardar</button>
                    <button onClick={handleCancelEdit} className={styles.btnAction + ' ' + styles.btnCancel}>Cancelar</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(u)} className={styles.btnAction + ' ' + styles.btnEdit}>Editar</button>
                    <button onClick={() => handleDelete(u.id)} className={styles.btnAction + ' ' + styles.btnDelete}>Eliminar</button>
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
