const jwt = require("jsonwebtoken");

const SECRET = "MY_SECRET_KEY";

module.exports.generateToken = (user) => {
    return jwt.sign(
        { userId: user.id, email: user.email },
        SECRET,
        { expiresIn: "1h" }
    );
};

module.exports.verifyToken = (token) => {
    try {
        return jwt.verify(token, SECRET);
    } catch {
        return null;
    }
};
