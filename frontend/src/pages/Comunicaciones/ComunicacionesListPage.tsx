import React, { useEffect, useState } from 'react';
import apiClient from '../../api/apiClient';
import styles from './Comunicaciones.module.css';

interface Comunicacion {
  id: number;
  tipo: string;
  canal: string;
  asunto: string;
  cuerpo: string;
  enviadoPor: string;
  enviadoEn: string;
  participanteId?: number | null;
  actividadId?: number | null;
}

export const ComunicacionesListPage: React.FC = () => {
  const [comunicaciones, setComunicaciones] = useState<Comunicacion[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await apiClient.get<Comunicacion[]>('/comunicaciones');
        setComunicaciones(data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Error al cargar comunicaciones');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p className={styles.info}>Cargando comunicaciones...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.container}>
      <h2>Comunicaciones</h2>
      <table>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Asunto</th>
            <th>Tipo</th>
            <th>Canal</th>
            <th>Enviado por</th>
          </tr>
        </thead>
        <tbody>
          {comunicaciones.map((c) => (
            <tr key={c.id}>
              <td>{new Date(c.enviadoEn).toLocaleString()}</td>
              <td>{c.asunto}</td>
              <td>{c.tipo}</td>
              <td>{c.canal}</td>
              <td>{c.enviadoPor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
