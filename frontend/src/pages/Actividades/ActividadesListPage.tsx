import React, { useEffect, useState } from 'react';
import apiClient from '../../api/apiClient';
import styles from './Actividades.module.css';
import { Link } from 'react-router-dom';

interface Actividad {
  id: number;
  titulo: string;
  fechaInicio: string;
  fechaFin: string;
  aforoMaximo: number;
  estado: 'BORRADOR' | 'ABIERTA' | 'CERRADA' | 'CANCELADA';
}

export const ActividadesListPage: React.FC = () => {
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await apiClient.get<Actividad[]>('/actividades');
        setActividades(data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Error al cargar actividades');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p className={styles.info}>Cargando actividades...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Actividades</h2>
        <Link to="/actividades/nueva" className={styles.buttonPrimary}>
          Nueva actividad
        </Link>
      </div>

      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>Inicio</th>
            <th>Fin</th>
            <th>Aforo</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {actividades.map((a) => (
            <tr key={a.id}>
              <td>
                <Link to={`/actividades/${a.id}`}>{a.titulo}</Link>
              </td>
              <td>{new Date(a.fechaInicio).toLocaleDateString()}</td>
              <td>{new Date(a.fechaFin).toLocaleDateString()}</td>
              <td>{a.aforoMaximo}</td>
              <td>{a.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
