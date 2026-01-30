export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
};

export type RoleName = (typeof ROLES)[keyof typeof ROLES];
