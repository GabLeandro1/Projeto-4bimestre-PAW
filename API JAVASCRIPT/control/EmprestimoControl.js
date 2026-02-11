const express = require('express');
const Emprestimo = require('../model/Emprestimo');
const MeuTokenJWT = require('../model/MeuTokenJWT');

module.exports = class EmprestimoControl {

    async login(request, response) {
        
        const emprestimo = new Emprestimo();
        const email = request.body.emprestimo.email
        const idEmprestimo = request.body.emprestimo.senha;
        emprestimo.email = email;
        emprestimo.idEmprestimo = idEmprestimo;
        const logou = await emprestimo.verificarEmprestimo();
        if (logou == true) {
            const payloadToken = {
                email: emprestimo.email,
                password: emprestimo.idEmprestimo,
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
        const emprestimo = new Emprestimo();
        const dadosEmprestimos = await emprestimo.readAll();
        // convertendo as datas de UTC para o formato padrão do MySQL (YYYY-MM-DD)
        dadosEmprestimos.forEach(dadosEmprestimos => {
            if (dadosEmprestimos.data_emprestimo && dadosEmprestimos.data_devolucao) {
                dadosEmprestimos.data_emprestimo = new Date(dadosEmprestimos.data_emprestimo).toISOString().split('T')[0];
                dadosEmprestimos.data_devolucao = new Date(dadosEmprestimos.data_devolucao).toISOString().split('T')[0];
            }
          });
        const objResposta = {
            cod: 1,
            status: true,
            emprestimos: dadosEmprestimos
        }
        response.status(200).send(objResposta);

    }

    async readById(request, response) {
        const emprestimo = new Emprestimo();
        const idEmprestimo = request.params.id_emprestimo;
        emprestimo.idEmprestimo = idEmprestimo;
        const dadosEmprestimo = await emprestimo.readByID();
        // convertendo as datas de UTC para o formato padrão do MySQL (YYYY-MM-DD)
        dadosEmprestimo.forEach(dadosEmprestimo => {
            if (dadosEmprestimo.data_emprestimo && dadosEmprestimo.data_devolucao) {
                dadosEmprestimo.data_emprestimo = new Date(dadosEmprestimo.data_emprestimo).toISOString().split('T')[0];
                dadosEmprestimo.data_devolucao = new Date(dadosEmprestimo.data_devolucao).toISOString().split('T')[0];
            }
          });
        const objResposta = {
            cod: 1,
            status: true,
            livros: dadosEmprestimo
        }
        response.status(200).send(objResposta);
    }

    async create(request, response) {
        const emprestimo = new Emprestimo();
        const idLivro = request.body.emprestimo.Livro_idLivro;
        const email = request.body.emprestimo.email;
        const idMembro = request.body.emprestimo.Membro_idMembro;
        const dataEmprestimo = request.body.emprestimo.data_emprestimo;
        const dataDevolucao = request.body.emprestimo.data_devolucao;
        emprestimo.setIdLivro = idLivro;
        emprestimo.setEmail = email;
        emprestimo.setIdMembro = idMembro;
        emprestimo.setDataEmprestimo = dataEmprestimo;
        emprestimo.setDataDevolucao = dataDevolucao;

        emprestimo.idLivro = request.body.emprestimo.Livro_idLivro;
        emprestimo.email = request.body.emprestimo.email;
        emprestimo.idMembro = request.body.emprestimo.Membro_idMembro;
        emprestimo.dataEmprestimo = request.body.emprestimo.data_emprestimo;
        emprestimo.dataDevolucao = request.body.emprestimo.data_devolucao;

        const cadastrou = await emprestimo.create();
        if (cadastrou == true) {
            const objResposta = {
                cod: 1,
                status: true,
                emprestimos: [{
                    "emprestimo": {
                        "Livro_idLivro": emprestimo.idLivro,
                        "email": emprestimo.email,
                        "Membro_idMembro": emprestimo.idMembro,
                        "data_emprestimo": emprestimo.dataEmprestimo,
                        "data_devolucao": emprestimo.dataDevolucao
                    }       
                }]
            }
            response.status(201).send(objResposta);
        } else {
            const objResposta = {
                cod: 1,
                status: false,
                msg: "Falha ao cadastrar emprestimo",
                emprestimos: [{
                    "emprestimo": {
                        "Livro_idLivro": emprestimo.idLivro,
                        "email": emprestimo.email,
                        "Membro_idMembro": emprestimo.idMembro,
                        "data_emprestimo": emprestimo.dataEmprestimo,
                        "data_devolucao": emprestimo.dataDevolucao
                    }  
                }]
            }
            response.status(200).send(objResposta);
        }
    }

    async update(request, response) {
        const emprestimo = new Emprestimo();

        const idEmprestimo = request.params.id_emprestimo
        const idLivro = request.body.emprestimo.Livro_idLivro;
        const email = request.body.emprestimo.email;
        const idMembro = request.body.emprestimo.Membro_idMembro;
        const dataEmprestimo = request.body.emprestimo.data_emprestimo;
        const dataDevolucao = request.body.emprestimo.data_devolucao;

        emprestimo.idEmprestimo = idEmprestimo;
        emprestimo.idLivro = idLivro;
        emprestimo.email = email;
        emprestimo.idMembro = idMembro;
        emprestimo.dataEmprestimo = dataEmprestimo;
        emprestimo.dataDevolucao = dataDevolucao;

        const atualizou = await emprestimo.update();
        if (atualizou == true) {
            const objResposta = {
                cod: 1,
                status: true,
                emprestimos: [{
                    "emprestimo": {
                        "Livro_idLivro": emprestimo.idLivro,
                        "email": emprestimo.email,
                        "Membro_idMembro": emprestimo.idMembro,
                        "data_emprestimo": emprestimo.dataEmprestimo,
                        "data_devolucao": emprestimo.dataDevolucao
                    }      
                }]
            }
            response.status(200).send(objResposta);
        } else {
            const objResposta = {
                cod: 1,
                status: false,
                msg: "Falha ao atualizar livro",
                cod: 1,
                status: true,
                emprestimos: [{
                    "emprestimo": {
                        "Livro_idLivro": emprestimo.idLivro,
                        "email": emprestimo.email,
                        "Membro_idMembro": emprestimo.idMembro,
                        "data_emprestimo": emprestimo.dataEmprestimo,
                        "data_devolucao": emprestimo.dataDevolucao
                    }  
                }]
            }
            response.status(200).send(objResposta);
        }
    }


    async delete(request, response) {
        const emprestimo = new Emprestimo();
        const idEmprestimo = request.params.id_emprestimo;
        emprestimo.idEmprestimo = idEmprestimo;
        const excluiu = await emprestimo.delete();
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
                msg: "Falha ao excluir emprestimo"
            }
            response.status(200).send(objResposta);
        }
    }
};
