import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import {Navbar} from '../../components/layout/Navbar';

function renderWithUser(user: any) {
  return render(
    <AuthContext.Provider
      value={{
        usuario: user,
        token: null,
        login: vi.fn(),
        logout: vi.fn(),
        isAuthorized: vi.fn().mockReturnValue(true),
      }}
    >
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    </AuthContext.Provider>
  );
}

describe('Navbar por rol', () => {
  it('muestra todas las secciones para ADMINISTRACION', () => {
    renderWithUser({ rol: 'ADMINISTRACION', nombre: 'Admin', email: 'admin@escenaabierta.org' });

    expect(screen.getByText(/Participantes/i)).toBeInTheDocument();
    expect(screen.getByText(/Actividades/i)).toBeInTheDocument();
    expect(screen.getByText(/Inscripciones/i)).toBeInTheDocument();
    expect(screen.getByText(/Pagos/i)).toBeInTheDocument();
    expect(screen.getByText(/Comunicaciones/i)).toBeInTheDocument();
  });
});
