import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true, // Return rate limit info in the headers
  legacyHeaders: false, // Disable the X-RateLimit-* headers
  message: JSON.stringify({ // Return a JSON message for React Native
    success: false,
    error: 'Too many requests from this IP, please try again after 15 minutes'
  }),
  statusCode: 429 // Standard HTTP status code for rate limiting
});

export default limiter;