//realizar un endpoint que me devuelva "Hello world!"
//npm run dev
import express from 'express';
import dotenv from 'dotenv';

const app = express();
app.use(express.json());
dotenv.config();

const PORT = process.env.PORT || 3000;
const USER = process.env.USER;
const PASSWORD = process.env.PASSWORD;

console.log(`
    Usuario : ${USER}
    Password : ${PASSWORD}
    `);

app.get('/Datos', (req, res) => {
  res.send(`
    Usuario : ${USER}
    Password : ${PASSWORD}
    `);
});

app.listen(3000, () => {
  console.log(`Servidor corriendo en el puerto a ${PORT}`);
});
