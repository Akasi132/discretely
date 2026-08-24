/* Public config for the browser. The Google client ID is not a secret in the
   Identity Services flow — it is bound to the authorized origins you set in the
   Google Cloud console. The Mongo URI is never exposed here. */

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.status(200).json({
    googleClientId: process.env.GOOGLE_CLIENT_ID || null,
    ranked: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.MONGODB_URI)
  });
};
