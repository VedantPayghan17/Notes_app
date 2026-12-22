const router = require('express').Router();
const db = require('../db');

const isValidTitle = (t) =>
  typeof t === 'string' && t.trim() !== '' && t.length <= 255;

const findNote = async (id) => {
  const [rows] = await db.query('SELECT * FROM notes WHERE id = ?', [id]);
  return rows[0];
};

router.post('/', async (req, res) => {
  const { title, content = null } = req.body ?? {};
  if (!isValidTitle(title)) return res.status(400).json({ error: 'Valid title is required' });

  const [result] = await db.query(
    'INSERT INTO notes (title, content) VALUES (?, ?)', [title, content]
  );
  res.status(201).json(await findNote(result.insertId));
});

router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM notes ORDER BY id DESC');
  res.json(rows);
});

router.get('/:id', async (req, res) => {
  const note = await findNote(req.params.id);
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

router.put('/:id', async (req, res) => {
  const { title, content = null } = req.body ?? {};
  if (!isValidTitle(title)) return res.status(400).json({ error: 'Valid title is required' });

  const [result] = await db.query(
    'UPDATE notes SET title = ?, content = ? WHERE id = ?',
    [title, content, req.params.id]
  );
  if (!result.affectedRows) return res.status(404).json({ error: 'Note not found' });
  res.json(await findNote(req.params.id));
});

router.delete('/:id', async (req, res) => {
  const [result] = await db.query('DELETE FROM notes WHERE id = ?', [req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ error: 'Note not found' });
  res.sendStatus(204);
});

module.exports = router;