import jwt from 'jsonwebtoken';

// Middleware factory: auth(requiredRole?)
const auth = (requiredRole) => {
  return (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      // payload: { id, role, customId, iat, exp }
      req.user = payload;

      if (requiredRole && payload.role !== requiredRole) {
        return res.status(403).json({ error: 'Unauthorized' });
      }

      next();
    } catch (err) {
      console.error(err);
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
  };
};

export default auth;


