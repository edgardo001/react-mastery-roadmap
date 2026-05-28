import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createPost } from '../services/api';

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPost,
    onMutate: async (newPost) => {
      await queryClient.cancelQueries({ queryKey: ['posts'] });
      const previousQueries = queryClient.getQueriesData({ queryKey: ['posts'] });
      queryClient.setQueriesData({ queryKey: ['posts'], type: 'active' }, old => {
        if (!old?.data) return old;
        return { ...old, data: [{ ...newPost, id: `temp-${Date.now()}`, createdAt: new Date().toISOString().split('T')[0], likes: 0 }, ...old.data] };
      });
      return { previousQueries };
    },
    onError: (_err, _newPost, context) => {
      if (context?.previousQueries) {
        context.previousQueries.forEach(([key, data]) => queryClient.setQueryData(key, data));
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}
