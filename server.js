const express = require('express');
const notesRouter = require('./routes/notes');

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.send('API running'));
app.use('/notes', notesRouter);

app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.status || 500;
  res.status(status).json({ error: status === 500 ? 'Server error' : err.message });
});

app.listen(3000, () => console.log('Server on http://localhost:3000'));