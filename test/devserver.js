/* Local dev server for the ranked loop — no Google, no Mongo.

     node test/devserver.js      →  http://localhost:8137

   Serves the static site and routes /api/* to the real handlers, with two
   modules swapped out before they load:

     _lib/auth  every Bearer token is accepted as one fixed dev player
     _lib/db    an in-memory stand-in for the two collections

   The grading path, the point rules and the "score once per problem" rule are
   the real code. Only identity and storage are faked. Never used in production —
   Vercel only runs files under api/. */

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DEV_USER = { sub:'dev-user-1', name:'Dev Player', picture:'' };

/* ------------------------------------------------------- fake collections */
const store = { users: new Map(), solves: new Map() };

function applyUpdate(doc, update){
  const d = Object.assign({}, doc);
  if (update.$set) Object.assign(d, update.$set);
  if (update.$inc) for (const k in update.$inc) d[k] = (d[k] || 0) + update.$inc[k];
  return d;
}
function matches(doc, filter){
  return Object.keys(filter || {}).every(k => {
    const want = filter[k];
    if (want && typeof want === 'object' && '$gt' in want) return (doc[k] || 0) > want.$gt;
    return doc[k] === want;
  });
}
function cursor(rows){
  const c = {
    _rows: rows,
    project(){ return c; },
    sort(spec){
      const k = Object.keys(spec)[0], dir = spec[k];
      c._rows = c._rows.slice().sort((a, b) => ((a[k] || 0) - (b[k] || 0)) * dir);
      return c;
    },
    limit(n){ c._rows = c._rows.slice(0, n); return c; },
    toArray(){ return Promise.resolve(c._rows); }
  };
  return c;
}
function fakeCollection(map){
  return {
    createIndex: async () => 'ok',
    findOne: async filter => {
      if (filter._id !== undefined) return map.get(filter._id) || null;
      return [...map.values()].find(d => matches(d, filter)) || null;
    },
    find: filter => cursor([...map.values()].filter(d => matches(d, filter))),
    countDocuments: async filter => [...map.values()].filter(d => matches(d, filter)).length,
    insertOne: async doc => {
      if (map.has(doc._id)){ const e = new Error('duplicate key'); e.code = 11000; throw e; }
      map.set(doc._id, doc);
      return { insertedId: doc._id };
    },
    updateOne: async (filter, update, opts) => {
      const id = filter._id;
      let doc = map.get(id);
      if (!doc){
        if (!(opts && opts.upsert)) return { matchedCount: 0 };
        doc = Object.assign({ _id: id }, update.$setOnInsert || {});
      }
      map.set(id, applyUpdate(doc, update));
      return { matchedCount: 1 };
    }
  };
}

/* ------------------------------------------------ swap the modules in place */
function stub(relPath, exports){
  const full = require.resolve(relPath);
  require.cache[full] = { id: full, filename: full, loaded: true, exports };
}
stub('../api/_lib/auth', {
  verify: async cred => (cred ? DEV_USER : null),
  credentialFrom: req => {
    const h = req.headers && req.headers.authorization;
    if (h && h.startsWith('Bearer ')) return h.slice(7);
    if (req.body && req.body.credential) return req.body.credential;
    return null;
  },
  requireUser: async (req, res) => {
    const h = req.headers && req.headers.authorization;
    const ok = (h && h.startsWith('Bearer ')) || (req.body && req.body.credential);
    if (!ok){ res.status(401).json({ error: 'sign in with Google to play ranked' }); return null; }
    return DEV_USER;
  },
  CLIENT_ID: 'dev-client-id'
});
stub('../api/_lib/db', {
  getDb: async () => ({}),
  collections: async () => ({
    db: {},
    users: fakeCollection(store.users),
    solves: fakeCollection(store.solves)
  })
});

process.env.MONGODB_URI = 'memory://dev';
process.env.GOOGLE_CLIENT_ID = 'dev-client-id';

const handlers = {
  '/api/config':      require('../api/config.js'),
  '/api/me':          require('../api/me.js'),
  '/api/problems':    require('../api/problems.js'),
  '/api/attempt':     require('../api/attempt.js'),
  '/api/leaderboard': require('../api/leaderboard.js')
};

/* --------------------------------------------------------------- plumbing */
const TYPES = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css',
                '.json':'application/json', '.svg':'image/svg+xml' };

function shim(req, res, query, body){
  req.query = query; req.body = body;
  res.status = c => { res.statusCode = c; return res; };
  res.json = obj => {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(obj));
    return res;
  };
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const route = handlers[url.pathname];

  if (route){
    const query = Object.fromEntries(url.searchParams.entries());
    let raw = '';
    req.on('data', c => raw += c);
    req.on('end', async () => {
      let body = {};
      if (raw) { try { body = JSON.parse(raw); } catch { body = {}; } }
      shim(req, res, query, body);
      try { await route(req, res); }
      catch (e){ console.error(e); res.status(500).json({ error: String(e.message) }); }
    });
    return;
  }

  const file = url.pathname === '/' ? '/index.html' : url.pathname;
  const full = path.join(ROOT, file);
  if (!full.startsWith(ROOT)) { res.statusCode = 403; return res.end('no'); }
  fs.readFile(full, (err, data) => {
    if (err){ res.statusCode = 404; return res.end('not found'); }
    res.setHeader('Content-Type', TYPES[path.extname(full)] || 'application/octet-stream');
    res.end(data);
  });
});

const PORT = process.env.PORT || 8137;
server.listen(PORT, () => {
  console.log('dev server (stub auth + in-memory store) on http://localhost:' + PORT);
  console.log('every request counts as "' + DEV_USER.name + '" — no sign-in needed');
});
