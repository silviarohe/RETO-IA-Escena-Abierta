import React, { useEffect, useState } from 'react';
import apiClient from '../../api/apiClient';
import styles from './Pagos.module.css';

interface Inscripcion {
  id: number;
  participante: { nombre: string; apellidos: string };
  actividad: { titulo: string };
}

interface FormData {
  inscripcionId: number | '';
  importe: number;
  metodo: string;
  referenciaExterna: string;
}

export const PagoFormPage: React.FC = () => {
  const [inscripciones, setInscripciones] = useState<Inscripcion[]>([]);
  const [form, setForm] = useState<FormData>({
    inscripcionId: '',
    importe: 0,
    metodo: '',
    referenciaExterna: ''
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiClient
      .get<Inscripcion[]>('/inscripciones')
      .then((res) => setInscripciones(res.data))
      .catch((err) =>
        setError(err.response?.data?.message || 'Error al cargar inscripciones')
      );
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === 'importe'
          ? Number(value)
          : name === 'inscripcionId'
          ? value === '' ? '' : Number(value)
          : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.inscripcionId || !form.importe) {
      setError('Debe seleccionar una inscripción y un importe válido');
      return;
    }
    setSaving(true);
    try {
      await apiClient.post('/pagos', form);
      alert('Pago registrado');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al registrar el pago');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Registrar pago</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Inscripción
          <select
            name="inscripcionId"
            value={form.inscripcionId}
            onChange={handleChange}
            required
          >
            <option value="">-- Selecciona inscripción --</option>
            {inscripciones.map((i) => (
              <option key={i.id} value={i.id}>
                #{i.id} - {i.participante.nombre} {i.participante.apellidos} /{' '}
                {i.actividad.titulo}
              </option>
            ))}
          </select>
        </label>
        <label>
          Importe (€)
          <input
            type="number"
            name="importe"
            min={0}
            step={0.01}
            value={form.importe}
            onChange={handleChange}
          />
        </label>
        <label>
          Método
          <input
            name="metodo"
            value={form.metodo}
            onChange={handleChange}
            placeholder="Efectivo, transferencia..."
          />
        </label>
        <label>
          Referencia externa
          <input
            name="referenciaExterna"
            value={form.referenciaExterna}
            onChange={handleChange}
            placeholder="ID transacción, número recibo..."
          />
        </label>
        {error && <div className={styles.error}>{error}</div>}
        <button type="submit" disabled={saving}>
          {saving ? 'Guardando...' : 'Registrar pago'}
        </button>
      </form>
    </div>
  );
};
