const requireRealUser = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  if (req.user.role === "GUEST") {
    return res.status(403).json({
      message: "You must create a real account to perform this action.",
    });
  }

  next();
};
module.exports = requireRealUser;
