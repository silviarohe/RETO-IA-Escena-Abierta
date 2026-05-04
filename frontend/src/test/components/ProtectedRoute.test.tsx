import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { ProtectedRoute } from '../../components/common/ProtectedRoute';
import type { Rol } from '../../api/auth.api';   // <-- importar el tipo

function renderRoute(user: any, allowedRoles?: Rol[]) {  // <-- usar Rol[] aquí
  return render(
    <AuthContext.Provider
      value={{
        usuario: user,
        token: null,
        login: vi.fn(),
        logout: vi.fn(),
        isAuthorized: (roles?: Rol[]) => {          // <-- también Rol[] aquí
          if (!user) return false;
          if (!roles || roles.length === 0) return true;
          return roles.includes(user.rol);
        },
      }}
    >
      <MemoryRouter initialEntries={['/privado']}>
        <Routes>
          <Route
            path="/privado"
            element={
              <ProtectedRoute roles={allowedRoles}>
                <div>Contenido Privado</div>
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<div>Pantalla Login</div>} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );
}

describe('ProtectedRoute', () => {
  it('redirige a login si no hay usuario', () => {
    renderRoute(null);

    expect(screen.getByText(/Pantalla Login/i)).toBeInTheDocument();
  });

  it('muestra contenido si el usuario tiene rol permitido', () => {
    renderRoute({ rol: 'ADMINISTRACION' }, ['ADMINISTRACION', 'DIRECCION'] as Rol[]);
    // o mejor:
    // renderRoute({ rol: 'ADMINISTRACION' }, [Rol.ADMINISTRACION, Rol.DIRECCION]);

    expect(screen.getByText(/Contenido Privado/i)).toBeInTheDocument();
  });

  it('redirige si el usuario no tiene rol permitido', () => {
    renderRoute({ rol: 'COLABORADOR' }, ['ADMINISTRACION'] as Rol[]);
    // o [Rol.ADMINISTRACION]

    expect(screen.queryByText(/Contenido Privado/i)).toBeNull();
  });
});
