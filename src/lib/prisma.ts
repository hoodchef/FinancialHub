// Temporary mock for development
// We'll use local state instead of a database for now

export const prisma = {
  user: {
    findFirst: async () => null,
    create: async (data: any) => ({ id: '1', ...data }),
  },
  portfolio: {
    findFirst: async () => null,
    create: async (data: any) => ({ id: '1', ...data }),
  },
  holding: {
    create: async (data: any) => ({ id: '1', ...data }),
  },
};
