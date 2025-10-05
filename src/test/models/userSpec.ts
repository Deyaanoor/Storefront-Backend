import { UserStore, User, SafeUser } from '../../models/user';
import { pool } from '../helpers/test_helper';

const store = new UserStore();

describe('User Model', () => {
  beforeAll(async () => {
    await pool.query('DELETE FROM users');
  });

  afterEach(async () => {
    await pool.query('DELETE FROM users');
  });

  it('should create a user', async () => {
    const user: User = {
      firstName: 'deyaa',
      lastName: 'noor',
      password: 'password123',
    };

    const result: SafeUser = await store.create(user);

    expect(result).toEqual({
      id: jasmine.any(Number),
      firstName: 'deyaa',
      lastName: 'noor',
    });
  });

  it('should authenticate a user', async () => {
    const user: User = {
      firstName: 'deyaa',
      lastName: 'noor',
      password: 'password123',
    };

    await store.create(user);
    const authenticatedUser: SafeUser | null = await store.authenticate('Test', 'password123');

    expect(authenticatedUser).toEqual({
      id: jasmine.any(Number),
      firstName: 'deyaa',
      lastName: 'noor',
    });
  });

  it('should return null for wrong password', async () => {
    const user: User = {
      firstName: 'deyaa',
      lastName: 'noor',
      password: 'password123',
    };

    await store.create(user);
    const authenticatedUser: SafeUser | null = await store.authenticate('Test', 'wrongpassword');

    expect(authenticatedUser).toBeNull();
  });

  it('should get all users', async () => {
    const user1: User = {
      firstName: 'deyaa',
      lastName: 'noor',
      password: 'password123',
    };

    const user2: User = {
      firstName: 'ali',
      lastName: 'ahmad',
      password: 'password123',
    };

    await store.create(user1);
    await store.create(user2);

    const users: SafeUser[] = await store.index();

    expect(users.length).toBe(2);
    expect(users[0].firstName).toBe('deyaa');
    expect(users[1].firstName).toBe('ali');
  });

  it('should get user by id', async () => {
    const user: User = {
      firstName: 'deyaa',
      lastName: 'noor',
      password: 'password123',
    };

    const newUser: SafeUser = await store.create(user);
    const foundUser: SafeUser = await store.show(newUser.id as number);

    expect(foundUser).toEqual({
      id: newUser.id,
      firstName: 'deyaa',
      lastName: 'noor',
    });
  });
});
