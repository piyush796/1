import 'dotenv/config';

export const config = {
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  corsOrigin: process.env.CORS_ORIGIN || '*',
  adzuna: {
    appId: process.env.ADZUNA_APP_ID,
    appKey: process.env.ADZUNA_APP_KEY,
    country: process.env.ADZUNA_COUNTRY || 'gb'
  },
  paralleldots: {
    apiKey: process.env.PARALLELDOTS_API_KEY
  },
  fullcontact: {
    apiKey: process.env.FULLCONTACT_API_KEY
  }
};
