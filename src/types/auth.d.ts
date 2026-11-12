export interface iAuthContext {
  readonly login: (loginStr: string, passwordStr: string) => Promise<void>;
  readonly logout: () => Promise<void>;
  readonly isAuthenticated: boolean;
  readonly isLoading: boolean;
  readonly token: string | null;
  readonly currentUser: User | null;
  readonly getAvatarUrl: () => string;
}
