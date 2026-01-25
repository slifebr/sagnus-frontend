import { create } from 'zustand';
import type { AuthSession, AuthStatus, AuthUser } from './auth.types';
import { clearSession, loadSession, saveSession } from './auth.storage';

type AuthState = {
  status: AuthStatus;
  accessToken: string | null;
  user: AuthUser | null;
  roles: string[];

  // actions
  setSession: (session: AuthSession) => void;
  logout: () => void;
  restoreSession: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  status: 'anonymous',
  accessToken: null,
  user: null,
  roles: [],

  setSession: (session) => {
    saveSession(session);
    set({
      status: 'authenticated',
      accessToken: session.accessToken,
      user: session.user,
      roles: session.roles ?? [],
    });
  },

  logout: () => {
    clearSession();
    set({
      status: 'anonymous',
      accessToken: null,
      user: null,
      roles: [],
    });
  },

  restoreSession: () => {
    set({ status: 'restoring' });
    const session = loadSession();

    if (!session?.accessToken) {
      set({
        status: 'anonymous',
        accessToken: null,
        user: null,
        roles: [],
      });
      return;
    }

    set({
      status: 'authenticated',
      accessToken: session.accessToken,
      user: session.user ?? null,
      roles: session.roles ?? [],
    });
  },
}));

// helpers sem hook (para uso fora de React, ex: http client)
export const authSelectors = {
  getAccessToken: () => useAuthStore.getState().accessToken,
  logout: () => useAuthStore.getState().logout(),
  getStatus: () => useAuthStore.getState().status,
};
