import React, { useEffect, useState } from 'react';
import apiClient from '../../api/apiClient';
import styles from './Participantes.module.css';
import { Link } from 'react-router-dom';

interface Participante {
  id: number;
  nombre: string;
  apellidos: string;
  email: string;
  telefono?: string | null;
}

export const ParticipantesListPage: React.FC = () => {
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await apiClient.get<Participante[]>('/participantes');
        setParticipantes(data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Error al cargar participantes');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p className={styles.info}>Cargando participantes...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Participantes</h2>
        <Link to="/participantes/nuevo" className={styles.buttonPrimary}>
          Nuevo participante
        </Link>
      </div>
      <table>
        <thead>
          <tr>
            <th>Nombre completo</th>
            <th>Email</th>
            <th>Teléfono</th>
          </tr>
        </thead>
        <tbody>
          {participantes.map((p) => (
            <tr key={p.id}>
              <td>
                <Link to={`/participantes/${p.id}`}>
                  {p.nombre} {p.apellidos}
                </Link>
              </td>
              <td>{p.email}</td>
              <td>{p.telefono || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
