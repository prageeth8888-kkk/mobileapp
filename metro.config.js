// Only used when running the app in a web browser on localhost.
// The REST Countries API blocks browser requests from localhost, so the dev
// server forwards /restcountries/... to the real API instead (no browser involved).
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
const PREFIX = '/restcountries';

config.server = {
  ...config.server,
  enhanceMiddleware: (middleware) => async (req, res, next) => {
    if (!/^\/restcountries(\/|\?|$)/.test(req.url)) return middleware(req, res, next);

    try {
      const target = 'https://api.restcountries.com/countries/v5' + req.url.slice(PREFIX.length);
      const response = await fetch(target, {
        headers: { Authorization: req.headers.authorization ?? '' },
      });
      res.statusCode = response.status;
      res.setHeader('Content-Type', 'application/json');
      res.end(await response.text());
    } catch {
      res.statusCode = 502;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ errors: [{ message: 'Could not reach the countries API.' }] }));
    }
  },
};

module.exports = config;
