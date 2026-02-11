const express = require('express');
const Livro = require('../model/Livro');
const MeuTokenJWT = require('../model/MeuTokenJWT');

module.exports = class LivroControl {
    async login(request, response) {

        const livro = new Livro();

        const email = request.body.livro.email;
        const senha = request.body.livro.senha;
        
        livro.email = email;
        livro.idLivro = senha;
        
        const logou = await livro.verificarLivro();

        if (logou == true) {
            const payloadToken = {
                email: livro.email,
                password: livro.idLivro,
            }
            const jwt = new MeuTokenJWT();
            const token_string = jwt.gerarToken(payloadToken);
            const objResposta = {
                cod: 1,
                status: true,
                msg: "Login efetuado com sucesso",
                token: token_string
            };
            response.status(200).send(objResposta);
        } else {
            const objResposta = {
                cod: 2,
                status: false,
                msg: "Login inválido"
            };
            response.status(401).send(objResposta);
        }
    }

    async readAll(request, response) {
        const livro = new Livro();
        const dadosLivros = await livro.readAll();
        dadosLivros.forEach(dadosLivros => {
            if (dadosLivros.ano_publicacao) {
                dadosLivros.ano_publicacao = new Date(dadosLivros.ano_publicacao).toISOString().split('T')[0];
            }
          });
        console.log(dadosLivros);
        const objResposta = {
            cod: 1,
            status: true,
            livros: dadosLivros
        }
        response.status(200).send(objResposta);

    }

    async readById(request, response) {
        const livro = new Livro();
        const idLivro = request.params.id_livro
        livro.idLivro = idLivro;
        const dadosLivro = await livro.readByID(idLivro);
        dadosLivro.forEach(dadosLivro => {
            if (dadosLivro.ano_publicacao) {
                dadosLivro.ano_publicacao = new Date(dadosLivro.ano_publicacao).toISOString().split('T')[0];
            }
          });
        const objResposta = {
            cod: 1,
            status: true,
            livros: dadosLivro
        }
        response.status(200).send(objResposta);
    }

    async create(request, response) {
        const livro = new Livro();

        livro.titulo = request.body.livro.titulo;
        livro.email = request.body.livro.email;
        livro.autor = request.body.livro.autor;
        livro.anoPublicacao = request.body.livro.ano_publicacao;

        const cadastrou = await livro.create();
        if (cadastrou == true) {
            const objResposta = {
                cod: 1,
                status: true,
                livros: [{
                    "livro": {
                            "titulo": livro.titulo,
                            "email": livro.email,
                            "autor": livro.autor,
                            "ano_publicacao": livro.anoPublicacao  
                        }       
                }]
            }
            response.status(201).send(objResposta);
        } else {
            const objResposta = {
                cod: 1,
                status: false,
                msg: "Falha ao cadastrar livro",
                livros: [{
                    "livro": {
                        "titulo": livro.titulo,
                        "email": livro.email,
                        "autor": livro.autor,
                        "ano_publicacao": livro.anoPublicacao  
                    }       
                }]
            }
            response.status(200).send(objResposta);
        }
    }

    async update(request, response) {

        const livro = new Livro();

        const idLivro = request.params.id_livro;
        const tituloLivro = request.body.livro.titulo;
        const emailAutor = request.body.livro.email;
        const nomeAutor = request.body.livro.autor;
        const anoPublicacao = request.body.livro.ano_publicacao;

        livro.idLivro = idLivro;
        livro.titulo = tituloLivro;
        livro.email = emailAutor;
        livro.autor = nomeAutor;
        livro.anoPublicacao = anoPublicacao;

        const atualizou = await livro.update();
        if (atualizou == true) {
            const objResposta = {
                cod: 1,
                status: true,
                livros: [{
                    "livro": {
                        "titulo": livro.titulo,
                        "email": livro.email,
                        "autor": livro.autor,
                        "ano_publicacao": livro.anoPublicacao  
                    }     
                }]
            }
            response.status(200).send(objResposta);
        } else {
            const objResposta = {
                cod: 1,
                status: false,
                msg: "Falha ao atualizar livro",
                livros: [{
                    "livro": {
                        "titulo": livro.titulo,
                        "email": livro.email,
                        "autor": livro.autor,
                        "ano_publicacao": livro.anoPublicacao  
                    }    
                }]
            }
            response.status(200).send(objResposta);
        }
    }


    async delete(request, response) {
        const livro = new Livro();
        livro.idLivro = request.params.id_livro
        const excluiu = await livro.delete();
        if (excluiu == true) {
            const objResposta = {
                cod: 1,
                status: true,
                msg: "Excluido com sucesso"
            }
            response.status(200).send(objResposta);
        } else {
            const objResposta = {
                cod: 1,
                status: false,
                msg: "Não é possível deletar o livro, pois o livro está ligado a tabela emprestimo"
            }
            response.status(200).send(objResposta);
        }
    }
};
