const User = require('../models/User');

const adminAuth = async (req, res, next) => {
  try {
    // Get user from database using the userId set by the auth middleware
    const user = await User.findById(req.user.userId);

    if (!user || !user.is_admin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    next();
  } catch (error) {
    res.status(401).json({ message: 'Admin authentication failed' });
  }
};

module.exports = adminAuth;