const posts = [
  {
    author: 'Ravi Patil',
    message: 'Anyone tried drip irrigation for tomatoes this season?',
  },
  {
    author: 'Meera Joshi',
    message: 'My wheat crop yield improved after soil testing and micronutrients.',
  },
  {
    author: 'Arjun Singh',
    message: 'Looking for pest control tips for cotton in humid weather.',
  },
]

function CommunitySection() {
  return (
    <section id="community" className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">Community</h2>
      <div className="mt-4 grid gap-3">
        {posts.map((post) => (
          <article
            key={post.author}
            className="rounded-lg border border-slate-200 bg-slate-50 p-4"
          >
            <p className="text-sm font-semibold text-slate-800">{post.author}</p>
            <p className="mt-1 text-sm text-slate-600">{post.message}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default CommunitySection
