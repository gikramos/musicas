const express = require('express');
const app =express();
const PORT =3000;

const musicaRoutes =require('./routes/musicaRoutes');

app.use(express.json());
app.use('/musicas', musicaRoutes);

app.listen(PORT,()=> {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});