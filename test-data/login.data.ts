const requiredEnv = (name: 'PRACTICE_USERNAME' | 'PRACTICE_PASSWORD'): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

export const loginData = {
  validUser: {
    email: requiredEnv('PRACTICE_USERNAME'),
    password: requiredEnv('PRACTICE_PASSWORD'),
  },
};