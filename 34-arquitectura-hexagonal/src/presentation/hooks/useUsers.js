import { useState, useEffect, useCallback } from 'react';
import { InMemoryUserRepository } from '../../infrastructure/repositories/InMemoryUserRepository';
import { MockEmailService } from '../../infrastructure/email/MockEmailService';
import { CreateUserUseCase } from '../../application/use-cases/CreateUserUseCase';

const userRepo = new InMemoryUserRepository();
const emailService = new MockEmailService();
const createUserUseCase = new CreateUserUseCase(userRepo, emailService);

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await userRepo.findAll();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const createUser = async (data) => {
    setError(null);
    try {
      const saved = await createUserUseCase.execute(data);
      setUsers(prev => [...prev, saved]);
      return saved;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return { users, loading, error, createUser };
}
