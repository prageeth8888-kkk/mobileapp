import { loginSchema } from './schemas';

describe('loginSchema', () => {
  it('accepts a valid username and password', () => {
    const result = loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' });
    expect(result.success).toBe(true);
  });

  it('rejects an empty username', () => {
    const result = loginSchema.safeParse({ username: '   ', password: 'emilyspass' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe('Username is required');
  });

  it('rejects a password shorter than 6 characters', () => {
    const result = loginSchema.safeParse({ username: 'emilys', password: '123' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe('Password must be at least 6 characters');
  });
});
