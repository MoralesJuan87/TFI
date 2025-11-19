import React, { useState, useEffect } from "react";

const PerfilProfesor = () => {
  const [profesor, setProfesor] = useState(null);
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState({});
  const [foto, setFoto] = useState(null);

  const API_URL = "http://localhost:8000/api/profesores"; // Ajusta según tu backend
  const idProfesor = localStorage.getItem("id_usuario"); // o el ID real del profesor logueado

  useEffect(() => {
    obtenerDatosProfesor();
  }, []);

  const obtenerDatosProfesor = async () => {
    try {
      const res = await fetch(`${API_URL}/${idProfesor}`);
      const data = await res.json();
      setProfesor(data);
      setFormData(data);
    } catch (error) {
      console.error("Error al obtener perfil:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFotoChange = (e) => {
    setFoto(e.target.files[0]);
  };

  const actualizarPerfil = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    for (const key in formData) {
      formDataToSend.append(key, formData[key]);
    }
    if (foto) {
      formDataToSend.append("foto", foto);
    }

    try {
      const res = await fetch(`${API_URL}/${idProfesor}`, {
        method: "PUT",
        body: formDataToSend,
      });

      if (res.ok) {
        alert("Perfil actualizado correctamente ✅");
        setEditando(false);
        obtenerDatosProfesor();
      } else {
        alert("Error al actualizar el perfil ❌");
      }
    } catch (error) {
      console.error("Error al actualizar:", error);
    }
  };

  if (!profesor) return <p>Cargando perfil...</p>;

  return (
    <div className="p-6 bg-gray-100 rounded-xl shadow-md max-w-2xl mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4 text-center text-indigo-700">Perfil del Profesor</h2>

      <div className="flex flex-col items-center mb-4">
        <img
          src={profesor.foto_url || "/default-profile.png"}
          alt="Foto del profesor"
          className="w-32 h-32 rounded-full object-cover shadow"
        />
        {editando && (
          <input type="file" accept="image/*" onChange={handleFotoChange} className="mt-2" />
        )}
      </div>

      <form onSubmit={actualizarPerfil} className="space-y-3">
        <div>
          <label className="block font-semibold">Nombre:</label>
          {editando ? (
            <input
              name="nombre"
              value={formData.nombre || ""}
              onChange={handleChange}
              className="border p-2 rounded w-full"
            />
          ) : (
            <p>{profesor.nombre}</p>
          )}
        </div>

        <div>
          <label className="block font-semibold">Apellido:</label>
          {editando ? (
            <input
              name="apellido"
              value={formData.apellido || ""}
              onChange={handleChange}
              className="border p-2 rounded w-full"
            />
          ) : (
            <p>{profesor.apellido}</p>
          )}
        </div>

        <div>
          <label className="block font-semibold">Email:</label>
          <p>{profesor.email}</p>
        </div>

        <div>
          <label className="block font-semibold">Teléfono:</label>
          {editando ? (
            <input
              name="telefono"
              value={formData.telefono || ""}
              onChange={handleChange}
              className="border p-2 rounded w-full"
            />
          ) : (
            <p>{profesor.telefono}</p>
          )}
        </div>

        {editando ? (
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Guardar cambios
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setEditando(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Editar perfil
          </button>
        )}
      </form>
    </div>
  );
};

export default PerfilProfesor;
