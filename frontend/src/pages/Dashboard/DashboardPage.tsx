import React from 'react';
import styles from './DashboardPage.module.css';
import { useAuth } from '../../context/AuthContext';

export const DashboardPage: React.FC = () => {
  const { usuario } = useAuth();

  return (
    <div className={styles.container}>
      <h2>Panel de inicio</h2>
      <p>
        Bienvenido/a {usuario?.nombre}. Desde este panel puedes gestionar participantes,
        actividades, inscripciones, pagos y comunicaciones de Escena Abierta.
      </p>
      <ul>
        <li>Accede a Participantes para gestionar la base de datos de personas.</li>
        <li>En Actividades puedes abrir/cerrar actividades y ver la ocupación.</li>
        <li>En Inscripciones controlas plazas y lista de espera.</li>
        <li>En Pagos registras y validas pagos asociados a inscripciones.</li>
        <li>En Comunicaciones registras notificaciones enviadas.</li>
      </ul>
    </div>
  );
};
