/* Mongo connection, cached across warm serverless invocations.
   Without the cache every request would open a new pool and exhaust Atlas. */

const { MongoClient } = require('mongodb');

const URI = process.env.MONGODB_URI;
const DB_NAME = process.env.MONGODB_DB || 'discretely';

let cached = global.__discretelyMongo;
if (!cached) cached = global.__discretelyMongo = { client: null, promise: null };

async function getDb(){
  if (!URI) throw new Error('MONGODB_URI is not set');
  if (cached.client) return cached.client.db(DB_NAME);
  if (!cached.promise){
    cached.promise = new MongoClient(URI, { maxPoolSize: 10 }).connect();
  }
  cached.client = await cached.promise;
  return cached.client.db(DB_NAME);
}

/* Called once on first use; both indexes are idempotent.
   The unique index on solves is what makes a problem score only once — it is
   enforced by the database, not by a read-then-write race in the handler. */
let indexed = false;
async function collections(){
  const db = await getDb();
  const users = db.collection('users');
  const solves = db.collection('solves');
  if (!indexed){
    await Promise.all([
      users.createIndex({ points: -1 }),
      users.createIndex({ weekPoints: -1 }),
      solves.createIndex({ user: 1, problemId: 1 }, { unique: true })
    ]);
    indexed = true;
  }
  return { db, users, solves };
}

module.exports = { getDb, collections };
