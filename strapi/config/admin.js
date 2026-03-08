module.exports = ({ env }) => ({
  // Admin panel: JWT-based auth. Token issued on login, sent in Authorization header.
  auth: {
    secret: env('ADMIN_JWT_SECRET', 'default-secret-change-in-production'),
    // Optional: shorten JWT lifetime (default ~30 days)
    // options: { expiresIn: '7d' },
  },
  apiToken: {
    salt: env('API_TOKEN_SALT', 'default-salt-change-in-production'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT', 'default-transfer-salt'),
    },
  },
  url: env('ADMIN_URL', '/admin'),
});
