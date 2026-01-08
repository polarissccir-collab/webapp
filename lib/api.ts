const BASE_URL = "https://jsonplaceholder.typicode.com"

export interface Post {
  id: number
  userId: number
  title: string
  body: string
}

export interface Comment {
  id: number
  postId: number
  name: string
  email: string
  body: string
}

export async function getPosts(): Promise<Post[]> {
  const response = await fetch(`${BASE_URL}/posts`)
  if (!response.ok) throw new Error("Failed to fetch posts")
  return response.json()
}

export async function getPostComments(postId: number): Promise<Comment[]> {
  const response = await fetch(`${BASE_URL}/comments?postId=${postId}`)
  if (!response.ok) throw new Error("Failed to fetch comments")
  return response.json()
}

export async function createPost(post: Omit<Post, "id">): Promise<Post> {
  const response = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  })
  if (!response.ok) throw new Error("Failed to create post")
  return response.json()
}

export async function updatePost(id: number, post: Partial<Post>): Promise<Post> {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  })
  if (!response.ok) throw new Error("Failed to update post")
  return response.json()
}

export async function deletePost(id: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: "DELETE",
  })
  if (!response.ok) throw new Error("Failed to delete post")
}
