export const AppRoles = {
  ASSOCIATE: 'associate',
  CLIENT: 'client',
  ADMIN: 'admin',
} as const;

export type AppRole =
  typeof AppRoles[keyof typeof AppRoles];