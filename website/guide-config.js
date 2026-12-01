// The Pages workflow sets this public URL when GUIDE_API_URL is configured.
const guideApiUrl = ['localhost', '127.0.0.1'].includes(location.hostname)
  ? 'http://' + location.hostname + ':8787/api/guide'
  : '';
