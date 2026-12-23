export const environments = {
  demo: {
    baseURL: process.env.BASE_URL ?? 'https://www.demoblaze.com'
  }
} as const;