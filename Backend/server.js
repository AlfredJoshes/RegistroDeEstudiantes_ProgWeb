// backend/server.js
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Base de datos temporal (en memoria)
let students = [];
let id = 1;

// Rutas CRUD
app.get('/students', (req, res) => res.json(students));

app.post('/students', (req, res) => {
  const student = { id: id++, ...req.body };
  students.push(student);
  res.status(201).json(student);
});

app.put('/students/:id', (req, res) => {
  const { id } = req.params;
  const index = students.findIndex((s) => s.id === parseInt(id));
  if (index !== -1) {
    students[index] = { ...students[index], ...req.body };
    res.json(students[index]);
  } else {
    res.status(404).json({ message: 'Estudiante no encontrado' });
  }
});

app.delete('/students/:id', (req, res) => {
  const { id } = req.params;
  students = students.filter((s) => s.id !== parseInt(id));
  res.json({ message: 'Estudiante eliminado' });
});

app.listen(4000, () =>
  console.log('✅ Servidor corriendo en http://localhost:4000')
);
