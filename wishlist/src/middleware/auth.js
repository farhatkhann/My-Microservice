const jwt = require("jsonwebtoken");

const UserAuth = async (
  req,
  res,
  next
) => {

  try {

    const authHeader =
      req.headers.authorization;

    if (!authHeader) {

      return res.status(401).json({
        message:
          "Authorization header missing",
      });

    }

    const token =
      authHeader.split(" ")[1];

    const payload =
      jwt.verify(
        token,
        process.env.JWT_SECRET
      );

    req.user = payload;

    next();

  } catch (err) {

    return res.status(401).json({
      message: "Invalid token",
    });

  }

};

module.exports = UserAuth;