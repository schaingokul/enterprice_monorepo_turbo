export const AppPermissions = {
  MEMORIES_READ: 'memories.read',
  MEMORIES_WRITE: 'memories.write',
} as const;

export type AppPermission =
  typeof AppPermissions[keyof typeof AppPermissions];