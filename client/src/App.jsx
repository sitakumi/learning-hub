import { useEffect, useState } from 'react';
import { api } from './api';

export default function App() {
  const [user, setUser] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [books, setBooks] = useState([]);
  const [library, setLibrary] = useState(null);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [error, setError] = useState('');

  const run = async (task) => {
    setError('');
    try { await task(); } catch (e) { setError(e.message); }
  };
  const refresh = async () => setLibrary(await api('/reading-list'));
  const change = (path, method, body) => run(async () => {
    await api(path, method, body);
    await refresh();
  });
  const logout = () => { localStorage.removeItem('token'); setUser(null); setLibrary(null); };

  useEffect(() => {
    run(async () => setBooks(await api('/books')));
    if (localStorage.getItem('token')) {
      api('/auth/me').then(async (u) => { setUser(u); await refresh(); }).catch(logout);
    }
  }, []);

  const submitAuth = (e) => {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    run(async () => {
      const res = await api(isNew ? '/auth/register' : '/auth/login', 'POST', form);
      localStorage.setItem('token', res.accessToken);
      setUser(res.user);
      await refresh();
    });
  };

  const genres = [...new Set(books.map((b) => b.genre))];
  const shown = books.filter((b) =>
    (!genre || b.genre === genre) &&
    `${b.title} ${b.author}`.toLowerCase().includes(search.toLowerCase()));
  const saved = new Set(library?.items.map((i) => i.bookId));

  return (
    <main>
      <header>
        <h1>Learning Hub</h1>
        {user && <p>Hi, {user.name} <button onClick={logout}>Log out</button></p>}
      </header>
      {error && <p className="error" role="alert">{error}</p>}

      {!user && (
        <form className="panel" onSubmit={submitAuth}>
          <h2>{isNew ? 'Create account' : 'Log in'}</h2>
          {isNew && <input name="name" placeholder="Name" required />}
          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password (8+ characters)" minLength="8" required />
          <button>{isNew ? 'Register' : 'Log in'}</button>
          <button type="button" className="link" onClick={() => setIsNew(!isNew)}>
            {isNew ? 'I have an account' : 'Create an account'}
          </button>
        </form>
      )}

      {library && (
        <section className="panel">
          <h2>My reading list</h2>
          <p>Goal: {library.completed} of {library.goal} books completed</p>
          <progress value={library.completed} max={library.goal} />
          <form onSubmit={(e) => { e.preventDefault(); change('/goal', 'PATCH', { goal: Number(e.target.goal.value) }); }}>
            <input name="goal" type="number" min="1" max="365" defaultValue={library.goal} aria-label="Reading goal" />
            <button>Set goal</button>
          </form>
          {library.items.length === 0 && <p>Add a book from the catalog below.</p>}
          {library.items.map((item) => (
            <div className="item" key={item.id}>
              <strong>{item.book.title}</strong> · {item.status.replaceAll('_', ' ').toLowerCase()}
              <progress value={item.currentPage} max={item.book.totalPages} />
              <form onSubmit={(e) => { e.preventDefault(); change(`/reading-list/${item.id}`, 'PATCH', { currentPage: Number(e.target.page.value) }); }}>
                <input name="page" type="number" min="0" max={item.book.totalPages} defaultValue={item.currentPage} aria-label="Current page" />
                <span>/ {item.book.totalPages}</span>
                <button>Save</button>
                <button type="button" onClick={() => change(`/reading-list/${item.id}`, 'DELETE')}>Remove</button>
              </form>
            </div>
          ))}
        </section>
      )}

      <h2>Catalog</h2>
      <div className="filters">
        <input placeholder="Search title or author" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">All genres</option>
          {genres.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>
      {!books.length && !error && <p>Loading books…</p>}
      <div className="grid">
        {shown.map((b) => (
          <article key={b.id}>
            <img src={b.coverUrl} alt={`Cover of ${b.title}`} />
            <h3>{b.title}</h3>
            <p>{b.author}</p>
            {user && (
              <button disabled={saved.has(b.id)} onClick={() => change('/reading-list', 'POST', { bookId: b.id })}>
                {saved.has(b.id) ? 'Added' : 'Add to list'}
              </button>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}