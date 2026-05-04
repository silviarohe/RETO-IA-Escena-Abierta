import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const { usuario, logout } = useAuth();

  return (
    <nav className="ea-navbar">
      <div className="ea-navbar-left">
        <span className="ea-navbar-brand">Escena Abierta</span>
        {usuario && (
          <>
            <Link to="/">Dashboard</Link>
            <Link to="/participantes">Participantes</Link>
            <Link to="/actividades">Actividades</Link>
            <Link to="/inscripciones">Inscripciones</Link>
            <Link to="/pagos">Pagos</Link>
            <Link to="/comunicaciones">Comunicaciones</Link>
          </>
        )}
      </div>
      <div className="ea-navbar-right">
        {usuario ? (
          <>
            <span>
              {usuario.nombre} ({usuario.rol})
            </span>
            <button type="button" onClick={logout}>
              Salir
            </button>
          </>
        ) : (
          <Link to="/login">Entrar</Link>
        )}
      </div>
    </nav>
  );
};
