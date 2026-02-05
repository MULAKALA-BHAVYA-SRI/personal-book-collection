const authMiddleware = (req, res, next) => {
  // No real authentication without session/JWT
  // Placeholder for future protected routes
  next();
};

export default authMiddleware;
