// apps/cms/config/plugins.js
module.exports = ({ env }) => ({
  'users-permissions': { enabled: true },
  upload: {
    config: { sizeLimit: 5 * 1024 * 1024 },
  },
  'import-export-entries': {
    enabled: true,
    config: {},
  },
});