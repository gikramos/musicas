const musicas = require('../models/musicaModel')

//Get- listar todas as musicas
exports.listarMusicas=(req, res)=> {
    res.json(musicas);
};
//get- listar musica por id
exports.buscarPorId=(req, res) =>{
    const id= parseInt(req.params.id);
    const musica = musicas.find(m=> m.id=== id);
    if(!musica) {
        return res.status(404).json({mensagem:"Musica não encontrada"});
    }
    res.json(musica);
};

//get listar musica por nome
exports.buscarPorNome=(req, res) => {
    const nome = req.query.titulo;

    const resultado= musicas.filter(m=>
        m.titulo.toLowerCase().includes(nome.toLowerCase())
    );
    res.json(resultado);
};

//post- adicionar nova musica
exports.adicionarMusica=(req, res) =>{
    const novaMusica = {
        id: musicas.lenght +1,
        titulo: req.body.titulo,
        autor: req.body.link
    };

    musicas.push(novaMusica);
    res.status(201).json(novaMusica);
};

//put - atualizar musica or id
exports.atualizarMusica =(req, res) =>{
    const id= parseInt(req.params.id);
    const musica= musica.find(m=> m.id ===id);

    if(!musica){
        return res.status(404).json({mensagem: "musica não encontrada"});
    }
    musica.titulo = req.body.titulo || musica.titulo;
    musica.autor = req.body.autor || musica.autor;
    musica.link = req.body.link || musica.link;

    res.json(musica);
};

// delete - Remover música por id
exports.removerMusica = (req, res) => {
    const id = parseInt(req.params.id);
    const index = musicas.findIndex(m => m.id === id);

    if (index === -1) {
        return res.status(404).json({ mensagem: "Música não encontrada" });
    }

    const removida = musicas.splice(index, 1);
    res.json(removida);
}; 
