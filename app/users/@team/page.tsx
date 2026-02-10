import React from 'react'

interface Post {
  userId: number
  id: number
  title: string
  body: string
}

async function getPosts(): Promise<Post[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    cache: 'no-store', // always fresh (optional)
  })

  if (!res.ok) {
    throw new Error('Failed to fetch posts')
  }

  return res.json()
}

export default async function Page() {
  const posts = await getPosts()

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">
          Posts
        </h1>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="rounded-lg bg-slate-800 p-4 border border-slate-700 hover:border-amber-400 transition"
            >
              <h2 className="text-amber-400 font-semibold text-sm mb-2 line-clamp-2">
                {post.title}
              </h2>

              <p className="text-slate-300 text-sm line-clamp-4">
                {post.body}
              </p>

              <div className="mt-4 text-xs text-slate-400">
                User ID: {post.userId} • Post #{post.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
