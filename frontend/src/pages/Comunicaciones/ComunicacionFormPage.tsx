import React, { useState } from 'react';
import apiClient from '../../api/apiClient';
import styles from './Comunicaciones.module.css';

interface FormData {
  asunto: string;
  cuerpo: string;
  tipo: string;
  canal: string;
  participanteId?: number | '';
  actividadId?: number | '';
}

export const ComunicacionFormPage: React.FC = () => {
  const [form, setForm] = useState<FormData>({
    asunto: '',
    cuerpo: '',
    tipo: 'GENERAL',
    canal: 'EMAIL',
    participanteId: '',
    actividadId: ''
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === 'participanteId' || name === 'actividadId') {
      setForm((prev) => ({
        ...prev,
        [name]: value === '' ? '' : Number(value)
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.asunto || !form.cuerpo) {
      setError('Asunto y cuerpo son obligatorios');
      return;
    }
    setSaving(true);
    try {
      await apiClient.post('/comunicaciones', {
        ...form,
        participanteId: form.participanteId || null,
        actividadId: form.actividadId || null
      });
      alert('Comunicación registrada y simulada (ver logs backend)');
      setForm({
        asunto: '',
        cuerpo: '',
        tipo: 'GENERAL',
        canal: 'EMAIL',
        participanteId: '',
        actividadId: ''
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al registrar comunicación');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Nueva comunicación</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Asunto
          <input name="asunto" value={form.asunto} onChange={handleChange} required />
        </label>
        <label>
          Cuerpo
          <textarea
            name="cuerpo"
            value={form.cuerpo}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Tipo
          <input name="tipo" value={form.tipo} onChange={handleChange} />
        </label>
        <label>
          Canal
          <input name="canal" value={form.canal} onChange={handleChange} />
        </label>
        <label>
          ID Participante (opcional)
          <input
            name="participanteId"
            type="number"
            value={form.participanteId}
            onChange={handleChange}
          />
        </label>
        <label>
          ID Actividad (opcional)
          <input
            name="actividadId"
            type="number"
            value={form.actividadId}
            onChange={handleChange}
          />
        </label>
        {error && <div className={styles.error}>{error}</div>}
        <button type="submit" disabled={saving}>
          {saving ? 'Guardando...' : 'Enviar comunicación'}
        </button>
      </form>
    </div>
  );
};
