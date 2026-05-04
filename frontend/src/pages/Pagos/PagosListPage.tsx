import React, { useEffect, useState } from 'react';
import apiClient from '../../api/apiClient';
import styles from './Pagos.module.css';

interface Pago {
  id: number;
  importe: number;
  estado: 'PENDIENTE' | 'REGISTRADO' | 'VALIDADO';
  fechaPago?: string | null;
  inscripcion: {
    id: number;
    participante: { nombre: string; apellidos: string };
    actividad: { titulo: string };
  };
}

export const PagosListPage: React.FC = () => {
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await apiClient.get<Pago[]>('/pagos');
        setPagos(data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Error al cargar pagos');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const validarPago = async (id: number) => {
    try {
      await apiClient.patch(`/pagos/${id}/validar`, {});
      setPagos((prev) => prev.map((p) => (p.id === id ? { ...p, estado: 'VALIDADO' } : p)));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error al validar el pago');
    }
  };

  if (loading) return <p className={styles.info}>Cargando pagos...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.container}>
      <h2>Pagos</h2>
      <table>
        <thead>
          <tr>
            <th>Actividad</th>
            <th>Participante</th>
            <th>Importe</th>
            <th>Estado</th>
            <th>Fecha pago</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pagos.map((p) => (
            <tr key={p.id}>
              <td>{p.inscripcion.actividad.titulo}</td>
              <td>
                {p.inscripcion.participante.nombre} {p.inscripcion.participante.apellidos}
              </td>
              <td>{p.importe.toFixed(2)} €</td>
              <td>{p.estado}</td>
              <td>{p.fechaPago ? new Date(p.fechaPago).toLocaleDateString() : '-'}</td>
              <td>
                {p.estado !== 'VALIDADO' && (
                  <button type="button" onClick={() => validarPago(p.id)}>
                    Validar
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
