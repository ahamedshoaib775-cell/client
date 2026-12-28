import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Slides from './Slides.jsx';
import { items, categories, visit, photos } from './data.js';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [cart, setCart] = useState({});
  const dialog = useRef(null);
  const [photo, setPhoto] = useState(null);

  const q = query.trim().toLowerCase();
  const shown = items.filter(([n, d, c]) =>
    (category === 'all' || c === category) && `${n} ${d} ${c}`.toLowerCase().includes(q));
  const total = Object.values(cart).reduce((a, b) => a + b, 0);
  const add = (name) => setCart((c) => ({ ...c, [name]: (c[name] || 0) + 1 }));

  return (
    <>
      <main id="top">
        <header>
          <h1>BRIDGE</h1>
          <p><span lang="ta">பிரிட்ஜ்</span> · SPECIALTY COFFEE</p>
        </header>

        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search coffee, food and more" aria-label="Search the menu" />

        <Slides />

        <div className="cats">
          {categories.map(([key, label]) => (
            <button key={key} aria-pressed={category === key} onClick={() => setCategory(key)}>
              <i><Icon name={key} /></i>{label}
            </button>
          ))}
        </div>

        <h2 id="menu">Menu</h2>
        <div className="grid">
          {shown.map(([name, desc, cat], i) => (
            <article className="item" key={name} style={{ animationDelay: `${i * 50}ms` }}>
              <div className="pic"><Icon name={cat} /></div>
              <div>
                <b>{name}</b>
                <small>{desc}</small>
                <div className="row">
                  <span />
                  <button className="add" aria-label={`Add ${name}`} onClick={() => add(name)}>+</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {shown.length === 0 && <p>Nothing matches. Try another word.</p>}
        <small style={{ display: 'block', color: 'var(--mute)', marginTop: 10 }}>
          Sample menu. Ask at the counter for today's items and prices.
        </small>

        <div className="offer">
          <img src="tree.jpg" alt="Christmas tree inside Bridge" />
          <div><b>Happy holidays</b>Come see the tree and the lights.</div>
        </div>

        <h2 id="photos">Around Bridge</h2>
        <div className="gallery">
          {photos.map(([src, alt]) => (
            <button key={src} onClick={() => setPhoto([src, alt])}><img src={src} alt={alt} /></button>
          ))}
        </div>

        <h2 id="wall">The wall</h2>
        <img className="wall" src="wall.jpg" alt="Framed hand-drawn film and TV posters on an orange wall" />

        <h2 id="visit">Visit us</h2>
        <div className="box">
          {visit.map(([k, v]) => <p key={k}>{k}<span>{v}</span></p>)}
        </div>
      </main>

      <nav>
        <a href="#top"><Icon name="home" />Home</a>
        <a href="#menu"><Icon name="all" />Menu</a>
        <button className="order" onClick={() => dialog.current.showModal()}>
          <Icon name="coffee" />Order
          {total > 0 && <span className="count" key={total}>{total}</span>}
        </button>
        <a href="#wall"><Icon name="wall" />Wall</a>
        <a href="#visit"><Icon name="pin" />Visit</a>
      </nav>

      {photo && (
        <button className="viewer" onClick={() => setPhoto(null)} aria-label="Close photo">
          <img src={photo[0]} alt={photo[1]} />
        </button>
      )}

      <dialog ref={dialog}>
        <h2 style={{ marginTop: 0 }}>Your list</h2>
        {total === 0 && <p>Tap + on the menu to add items.</p>}
        {Object.entries(cart).map(([n, count]) => <p key={n}>{count} × {n}</p>)}
        <p><small>Show this at the counter. Nothing is sent online.</small></p>
        <form method="dialog" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button onClick={() => setCart({})}>Clear list</button>
          <button className="pill">Close</button>
        </form>
      </dialog>
    </>
  );
}
