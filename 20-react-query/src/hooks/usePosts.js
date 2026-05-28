import { useQuery, useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { fetchPosts, fetchPostsInfinite } from '../services/api';

export function usePosts(page, pageSize = 10) {
  return useQuery({
    queryKey: ['posts', 'paginated', page, pageSize],
    queryFn: () => fetchPosts({ page, pageSize }),
    placeholderData: keepPreviousData,
  });
}

export function useInfinitePosts() {
  return useInfiniteQuery({
    queryKey: ['posts', 'infinite'],
    queryFn: fetchPostsInfinite,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}
