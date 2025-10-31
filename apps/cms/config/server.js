module.exports = ({ env }) => ({
  url: env('URL', 'http://localhost:1337'),
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),

  // 👇 This is the important part
  app: {
    keys: env.array('APP_KEYS'),
  },

  admin: {
    auth: { secret: env('ADMIN_JWT_SECRET') },
    path: env('ADMIN_PATH', '/admin-9f3c6b'),
  },
})
