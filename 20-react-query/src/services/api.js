function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const allPosts = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  title: `Post #${i + 1}: ${['Introducción', 'Guía', 'Tutorial', 'Análisis', 'Opinión'][i % 5]} sobre React Query`,
  body: `Este es el contenido del post número ${i + 1}. Aquí se explica cómo usar React Query para manejar el estado del servidor de manera eficiente en aplicaciones React.`,
  author: ['Ana', 'Luis', 'Sofía', 'Carlos', 'Elena'][i % 5],
  createdAt: new Date(2024, 0, 1 + i).toISOString().split('T')[0],
  likes: Math.floor(Math.random() * 100),
}));

let nextId = 101;

export async function fetchPosts({ page = 1, pageSize = 10 } = {}) {
  await delay(500 + Math.random() * 400);
  const start = (page - 1) * pageSize;
  const data = allPosts.slice(start, start + pageSize);
  return { data, total: allPosts.length, page, pageSize, totalPages: Math.ceil(allPosts.length / pageSize) };
}

export async function fetchPostsInfinite({ pageParam = 1 }) {
  await delay(600 + Math.random() * 400);
  const pageSize = 10;
  const start = (pageParam - 1) * pageSize;
  const data = allPosts.slice(start, start + pageSize);
  return { data, nextPage: data.length === pageSize ? pageParam + 1 : undefined, page: pageParam };
}

export async function createPost(post) {
  await delay(800 + Math.random() * 400);
  const newPost = { ...post, id: nextId++, createdAt: new Date().toISOString().split('T')[0], likes: 0 };
  allPosts.unshift(newPost);
  return newPost;
}
