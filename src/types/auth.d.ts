export interface iAuthContext {
  readonly login: (loginStr: string, passwordStr: string) => Promise<void>;
  readonly logout: () => void;
  readonly isAuthenticated: boolean;
  readonly isLoading: boolean;
  readonly token: string | null;
}
