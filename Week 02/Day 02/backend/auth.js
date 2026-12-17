const jwt = require("jsonwebtoken");

const SECRET_KEY = "shh_secretse";

const users = [
  {
    name: "Bushra",
    email: "admin@test.com",
    password: "admin123",
    permissions: ["manage_cars"],
  },
  {
    name: "Guest",
    email: "viewer@test.com",
    password: "viewer123",
    permissions: [],
  },
];

// Login
const login = (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: "Wrong email or password" });
  }

  const accessToken = jwt.sign(
    {
      name: user.name,
      permissions: user.permissions,
    },
    SECRET_KEY,
    { expiresIn: "3m" },
  );

  const refreshToken = jwt.sign({ name: user.name }, SECRET_KEY, {
    expiresIn: "30m",
  });

  res.json({
    accessToken,
    refreshToken,
    user: {
      name: user.name,
      permissions: user.permissions,
    },
  });
};

// refresh Token
const refresh = (req, res) => {
  try {
    const user = jwt.verify(req.body.refreshToken, SECRET_KEY);

    const savedUser = users.find((u) => u.name === user.name);

    if (!savedUser) {
      return res.status(401).json({ error: "Please login again" });
    }

    const accessToken = jwt.sign(
      {
        name: savedUser.name,
        permissions: savedUser.permissions,
      },
      SECRET_KEY,
      { expiresIn: "1m" },
    );

    res.json({ accessToken });
  } catch (error) {
    res.status(401).json({ error: "Please login again" });
  }
};

// middieware
const checkUser = (req, res, next) => {
  const token = req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ error: "Please login" });
  }

  try {
    const user = jwt.verify(token, SECRET_KEY);

    req.user = user;

    if (req.method !== "GET" && !user.permissions.includes("manage_cars")) {
      return res.status(403).json({ error: "You are not allowed to do this" });
    }

    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid or expired token" });
  }
};

module.exports = { login, refresh, checkUser };
