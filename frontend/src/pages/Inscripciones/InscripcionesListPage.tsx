import React, { useEffect, useState } from 'react';
import apiClient from '../../api/apiClient';
import styles from './Inscripciones.module.css';

interface Inscripcion {
  id: number;
  estado: 'PENDIENTE' | 'CONFIRMADA' | 'CANCELADA' | 'EN_ESPERA';
  fechaInscripcion: string;
  participante: { id: number; nombre: string; apellidos: string; email: string };
  actividad: { id: number; titulo: string };
}

export const InscripcionesListPage: React.FC = () => {
  const [inscripciones, setInscripciones] = useState<Inscripcion[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState<number | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await apiClient.get<Inscripcion[]>('/inscripciones');
        setInscripciones(data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Error al cargar inscripciones');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const cancelar = async (id: number) => {
    if (!window.confirm('¿Cancelar esta inscripción?')) return;
    setCancelling(id);
    try {
      await apiClient.patch(`/inscripciones/${id}/cancelar`, {});
      setInscripciones((prev) =>
        prev.map((i) => (i.id === id ? { ...i, estado: 'CANCELADA' } : i))
      );
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error al cancelar la inscripción');
    } finally {
      setCancelling(null);
    }
  };

  if (loading) return <p className={styles.info}>Cargando inscripciones...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.container}>
      <h2>Inscripciones</h2>
      <table>
        <thead>
          <tr>
            <th>Actividad</th>
            <th>Participante</th>
            <th>Estado</th>
            <th>Fecha inscripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {inscripciones.map((i) => (
            <tr key={i.id}>
              <td>{i.actividad.titulo}</td>
              <td>
                {i.participante.nombre} {i.participante.apellidos}
              </td>
              <td>{i.estado}</td>
              <td>{new Date(i.fechaInscripcion).toLocaleString()}</td>
              <td>
                {i.estado !== 'CANCELADA' && (
                  <button
                    type="button"
                    onClick={() => cancelar(i.id)}
                    disabled={cancelling === i.id}
                  >
                    {cancelling === i.id ? 'Cancelando...' : 'Cancelar'}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
