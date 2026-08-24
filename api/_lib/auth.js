/* Google Identity Services verification.

   The browser gets an ID token from Google's button and sends it with each
   request. We verify the signature and audience server-side — the token is the
   only thing that establishes who the player is, so nothing else the client
   sends about identity is trusted. There is no client secret in this flow, so
   GOOGLE_CLIENT_ID is safe to expose to the browser. */

const { OAuth2Client } = require('google-auth-library');

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const client = new OAuth2Client(CLIENT_ID);

/* Returns { sub, name, picture } or null. Never throws to the caller. */
async function verify(credential){
  if (!CLIENT_ID || !credential || typeof credential !== 'string') return null;
  try {
    const ticket = await client.verifyIdToken({ idToken: credential, audience: CLIENT_ID });
    const p = ticket.getPayload();
    if (!p || !p.sub) return null;
    if (p.email && p.email_verified === false) return null;
    return {
      sub: p.sub,
      name: (p.name || p.given_name || 'Player').slice(0, 40),
      picture: typeof p.picture === 'string' ? p.picture : ''
    };
  } catch {
    return null;                       // expired, wrong audience, bad signature
  }
}

/* Pull the credential from an Authorization header or a JSON body. */
function credentialFrom(req){
  const h = req.headers && (req.headers.authorization || req.headers.Authorization);
  if (h && h.startsWith('Bearer ')) return h.slice(7);
  if (req.body && typeof req.body.credential === 'string') return req.body.credential;
  return null;
}

async function requireUser(req, res){
  const user = await verify(credentialFrom(req));
  if (!user){
    res.status(401).json({ error: 'sign in with Google to play ranked' });
    return null;
  }
  return user;
}

module.exports = { verify, credentialFrom, requireUser, CLIENT_ID };
