import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { postsApi } from '../services/postsApi';

export function usePosts(page = 1, limit = 10) {
  return useQuery({
    queryKey: ['posts', page, limit],
    queryFn: () => postsApi.getAll(page, limit),
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: postsApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: postsApi.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  });
}
