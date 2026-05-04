import React, { createContext, useContext, useEffect, useState } from 'react';
import { loginRequest, Rol, Usuario } from '../api/auth.api';

interface AuthContextValue {
  usuario: Usuario | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthorized: (roles?: Rol[]) => boolean;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('ea_token');
    const storedUser = localStorage.getItem('ea_usuario');
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUsuario(JSON.parse(storedUser) as Usuario);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const res = await loginRequest(email, password);
    setToken(res.token);
    setUsuario(res.usuario);
    localStorage.setItem('ea_token', res.token);
    localStorage.setItem('ea_usuario', JSON.stringify(res.usuario));
  };

  const logout = () => {
    setToken(null);
    setUsuario(null);
    localStorage.removeItem('ea_token');
    localStorage.removeItem('ea_usuario');
  };

  const isAuthorized = (roles?: Rol[]) => {
    if (!usuario) return false;
    if (!roles || roles.length === 0) return true;
    return roles.includes(usuario.rol);
  };

  return (
    <AuthContext.Provider value={{ usuario, token, login, logout, isAuthorized }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return ctx;
};
