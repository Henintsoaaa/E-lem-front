export type AuthUser = {
  id: string;
  prenom: string;
  role: string;
};

export type AuthSession = {
  token: string;
  utilisateur: AuthUser;
};

export type MessageResponse = {
  message: string;
};

export type LoginPayload = {
  email: string;
  motDePasse: string;
};

export type RegisterPayload = {
  email: string;
  motDePasse: string;
  prenom: string;
  nom: string;
  dateNaissance: string;
};

export type ResetPasswordPayload = {
  token: string;
  motDePasse: string;
};
