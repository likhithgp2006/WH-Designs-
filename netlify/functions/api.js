const serverless = require('../../server/node_modules/serverless-http');
const app = require('../../server/src/server');

const serverlessHandler = serverless(app);

exports.handler = async (event, context) => {
  // Normalize Netlify function path prefix so Express routes (/auth, /designs, /team, /stats) match
  if (event && typeof event.path === 'string') {
    event.path = event.path.replace(/^\/\.netlify\/functions\/api/, '') || '/';
  }
  if (event && typeof event.rawUrl === 'string') {
    event.rawUrl = event.rawUrl.replace('/.netlify/functions/api', '');
  }
  return serverlessHandler(event, context);
};
