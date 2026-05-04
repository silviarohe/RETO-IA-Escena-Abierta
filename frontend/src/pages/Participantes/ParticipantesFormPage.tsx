import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import apiClient from '../../api/apiClient';
import styles from './Participantes.module.css';

interface ParticipanteForm {
  nombre: string;
  apellidos: string;
  email: string;
  telefono?: string;
  notas?: string;
}

export const ParticipantesFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const editMode = Boolean(id);

  const [form, setForm] = useState<ParticipanteForm>({
    nombre: '',
    apellidos: '',
    email: '',
    telefono: '',
    notas: ''
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editMode) {
      apiClient
        .get(`/participantes/${id}`)
        .then((res) => setForm(res.data))
        .catch((err) =>
          setError(err.response?.data?.message || 'Error al cargar el participante')
        );
    }
  }, [editMode, id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      if (editMode) {
        await apiClient.put(`/participantes/${id}`, form);
      } else {
        await apiClient.post('/participantes', form);
      }
      navigate('/participantes');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar el participante');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>{editMode ? 'Editar participante' : 'Nuevo participante'}</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Nombre
          <input name="nombre" value={form.nombre} onChange={handleChange} required />
        </label>
        <label>
          Apellidos
          <input
            name="apellidos"
            value={form.apellidos}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            disabled={editMode}
          />
        </label>
        <label>
          Teléfono
          <input name="telefono" value={form.telefono} onChange={handleChange} />
        </label>
        <label>
          Notas
          <textarea name="notas" value={form.notas} onChange={handleChange} />
        </label>
        {error && <div className={styles.error}>{error}</div>}
        <button type="submit" disabled={saving}>
          {saving ? 'Guardando...' : 'Guardar'}
        </button>
      </form>
    </div>
  );
};
