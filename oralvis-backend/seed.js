const bcrypt = require('bcryptjs');
const db = require('./database');

const users = [
  {
    email: 'technician@oralvis.com',
    password: bcrypt.hashSync('password123', 10),
    role: 'Technician'
  },
  {
    email: 'dentist@oralvis.com',
    password: bcrypt.hashSync('password123', 10),
    role: 'Dentist'
  }
];

db.serialize(() => {
  db.run('DELETE FROM users');
  users.forEach(user => {
    db.run(
      'INSERT INTO users (email, password, role) VALUES (?, ?, ?)',
      [user.email, user.password, user.role]
    );
  });
  console.log('Default users seeded.');
  db.close();
});