const User = require('../models/User');

function publicUser(u) {
  return { id: u._id, name: u.name, email: u.email, role: u.role, createdAt: u.createdAt };
}

exports.getLogin = (req, res) => {
  if (req.session.user) return res.redirect('/');
  res.render('login', { title: 'Login' });
};

exports.getRegister = (req, res) => {
  if (req.session.user) return res.redirect('/');
  res.render('register', { title: 'Register' });
};

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      req.session.flash = { type: 'error', message: 'Name, email and password are required.' };
      return res.redirect('/register');
    }
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      req.session.flash = { type: 'error', message: 'An account with that email already exists.' };
      return res.redirect('/register');
    }
    // First registered user becomes the admin.
    const count = await User.countDocuments();
    const role = count === 0 ? 'admin' : 'user';
    const user = await User.create({ name, email, password, role });
    req.session.user = publicUser(user);
    req.session.flash = {
      type: 'success',
      message: role === 'admin' ? 'Admin account created. Welcome to MovieHub!' : 'Account created. Welcome to MovieHub!'
    };
    res.redirect('/');
  } catch (err) {
    req.session.flash = { type: 'error', message: err.message };
    res.redirect('/register');
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').toLowerCase() });
    if (!user || !(await user.comparePassword(password || ''))) {
      req.session.flash = { type: 'error', message: 'Invalid email or password.' };
      return res.redirect('/login');
    }
    req.session.user = publicUser(user);
    res.redirect(req.session.returnTo || '/');
  } catch (err) {
    next(err);
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/'));
};

// ---------- API ----------

exports.apiRegister = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
    }
    if (await User.findOne({ email: email.toLowerCase() })) {
      return res.status(409).json({ success: false, message: 'Email already registered.' });
    }
    const role = (await User.countDocuments()) === 0 ? 'admin' : 'user';
    const user = await User.create({ name, email, password, role });
    res.status(201).json({ success: true, user: publicUser(user) });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.apiLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').toLowerCase() });
    if (!user || !(await user.comparePassword(password || ''))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }
    req.session.user = publicUser(user);
    res.json({ success: true, user: publicUser(user) });
  } catch (err) {
    next(err);
  }
};

exports.apiLogout = (req, res) => {
  req.session.destroy(() => res.json({ success: true, message: 'Logged out.' }));
};

exports.apiMe = (req, res) => {
  if (!req.session.user) return res.status(401).json({ success: false, message: 'Not authenticated.' });
  res.json({ success: true, user: req.session.user });
};
