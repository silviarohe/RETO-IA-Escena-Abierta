import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import apiClient from '../../api/apiClient';
import styles from './Actividades.module.css';

type EstadoActividad = 'BORRADOR' | 'ABIERTA' | 'CERRADA' | 'CANCELADA';

interface ActividadForm {
  titulo: string;
  descripcion: string;
  fechaInicio: string;
  fechaFin: string;
  aforoMaximo: number;
  estado: EstadoActividad;
}

export const ActividadFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const editMode = Boolean(id);

  const [form, setForm] = useState<ActividadForm>({
    titulo: '',
    descripcion: '',
    fechaInicio: '',
    fechaFin: '',
    aforoMaximo: 10,
    estado: 'BORRADOR'
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editMode) {
      apiClient
        .get(`/actividades/${id}`)
        .then((res) => {
          const a = res.data;
          setForm({
            titulo: a.titulo,
            descripcion: a.descripcion || '',
            fechaInicio: a.fechaInicio.slice(0, 10),
            fechaFin: a.fechaFin.slice(0, 10),
            aforoMaximo: a.aforoMaximo,
            estado: a.estado
          });
        })
        .catch((err) =>
          setError(err.response?.data?.message || 'Error al cargar la actividad')
        );
    }
  }, [editMode, id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'aforoMaximo' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const payload = {
        ...form,
        fechaInicio: new Date(form.fechaInicio).toISOString(),
        fechaFin: new Date(form.fechaFin).toISOString()
      };
      if (editMode) {
        await apiClient.put(`/actividades/${id}`, payload);
      } else {
        await apiClient.post('/actividades', payload);
      }
      navigate('/actividades');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar la actividad');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>{editMode ? 'Editar actividad' : 'Nueva actividad'}</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Título
          <input name="titulo" value={form.titulo} onChange={handleChange} required />
        </label>
        <label>
          Descripción
          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
          />
        </label>
        <label>
          Fecha inicio
          <input
            type="date"
            name="fechaInicio"
            value={form.fechaInicio}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Fecha fin
          <input
            type="date"
            name="fechaFin"
            value={form.fechaFin}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Aforo máximo
          <input
            type="number"
            min={1}
            name="aforoMaximo"
            value={form.aforoMaximo}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Estado
          <select name="estado" value={form.estado} onChange={handleChange}>
            <option value="BORRADOR">Borrador</option>
            <option value="ABIERTA">Abierta</option>
            <option value="CERRADA">Cerrada</option>
            <option value="CANCELADA">Cancelada</option>
          </select>
        </label>
        {error && <div className={styles.error}>{error}</div>}
        <button type="submit" disabled={saving}>
          {saving ? 'Guardando...' : 'Guardar'}
        </button>
      </form>
    </div>
  );
};
