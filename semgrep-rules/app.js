app.get('/user', (req, res) => {
  // BAD: user input glued into SQL
  db.query("SELECT * FROM users WHERE id = " + req.query.id);

  // GOOD: parameterized query
  db.query("SELECT * FROM users WHERE id = ?", [req.query.id]);
});
db.query(`SELECT * FROM users WHERE id = ${req.query.id}`);
