import React, { useEffect, useState } from 'react';
import apiClient from '../../api/apiClient';
import styles from './Inscripciones.module.css';

interface Participante {
  id: number;
  nombre: string;
  apellidos: string;
}

interface Actividad {
  id: number;
  titulo: string;
}

interface FormData {
  participanteId: number | '';
  actividadId: number | '';
}

export const InscripcionesFormPage: React.FC = () => {
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const [form, setForm] = useState<FormData>({ participanteId: '', actividadId: '' });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([apiClient.get('/participantes'), apiClient.get('/actividades')])
      .then(([pRes, aRes]) => {
        setParticipantes(pRes.data);
        setActividades(aRes.data);
      })
      .catch((err) =>
        setError(err.response?.data?.message || 'Error al cargar datos auxiliares')
      );
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value === '' ? '' : Number(value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.participanteId || !form.actividadId) {
      setError('Debe seleccionar participante y actividad');
      return;
    }

    setSaving(true);
    try {
      await apiClient.post('/inscripciones', {
        participanteId: form.participanteId,
        actividadId: form.actividadId
      });
      alert('Inscripción creada correctamente (confirmada o en espera según plazas)');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al crear la inscripción');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Nueva inscripción</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Participante
          <select
            name="participanteId"
            value={form.participanteId}
            onChange={handleChange}
            required
          >
            <option value="">-- Selecciona participante --</option>
            {participantes.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre} {p.apellidos}
              </option>
            ))}
          </select>
        </label>
        <label>
          Actividad
          <select
            name="actividadId"
            value={form.actividadId}
            onChange={handleChange}
            required
          >
            <option value="">-- Selecciona actividad --</option>
            {actividades.map((a) => (
              <option key={a.id} value={a.id}>
                {a.titulo}
              </option>
            ))}
          </select>
        </label>
        {error && <div className={styles.error}>{error}</div>}
        <button type="submit" disabled={saving}>
          {saving ? 'Guardando...' : 'Crear inscripción'}
        </button>
      </form>
    </div>
  );
};
