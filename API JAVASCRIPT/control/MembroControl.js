const express = require('express');
const Membro = require('../model/Membro');
const MeuTokenJWT = require('../model/MeuTokenJWT');

module.exports = class MembroControl {
    async login(request, response) {

        const membro = new Membro();
        const email = request.body.membro.email;
        const senha = request.body.membro.senha;
        membro.email = email;
        membro.idMembro = senha;
        const logou = await membro.verificarMembro();

        if (logou == true) {
            const payloadToken = {
                email: membro.email,
                password: membro.idMembro,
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
        const membro = new Membro();
        const dadosMembros = await membro.readAll();
        const objResposta = {
            cod: 1,
            status: true,
            membros: dadosMembros
        }
        response.status(200).send(objResposta);

    }

    async readById(request, response) {
        const membro = new Membro();
        const idMembro = request.params.id_membro;
        membro.idMembro = idMembro;
        const dadosMembro = await membro.readByID(idMembro);
        const objResposta = {
            cod: 1,
            status: true,
            membros: dadosMembro
        }
        response.status(200).send(objResposta);
    }

    async create(request, response) {
        const membro = new Membro();

        membro.nomeMembro = request.body.membro.nomeMembro;
        membro.email = request.body.membro.email;

        const cadastrou = await membro.create();
        if (cadastrou == true) {
            const objResposta = {
                cod: 1,
                status: true,
                membros: [{
                    "membro": {
                        "nomeMembro": membro.nomeMembro,
                        "email": membro.email
                    }       
                }]
            }
            response.status(201).send(objResposta);
        } else {
            const objResposta = {
                cod: 1,
                status: false,
                msg: "Falha ao cadastrar membro",
                membros: [{
                    "membro": {
                        "nomeMembro": membro.nomeMembro,
                        "email": membro.email
                    }
                }]
            }
            response.status(200).send(objResposta);
        }
    }

    async update(request, response) {

        const membro = new Membro();
        const idMembro = request.params.id_membro;
        const nomeMembro = request.body.membro.nomeMembro;
        const email = request.body.membro.email;
        membro.idMembro = idMembro;
        membro.nomeMembro = nomeMembro;
        membro.email = email;
        const atualizou = await membro.update();
        if (atualizou == true) {
            const objResposta = {
                cod: 1,
                status: true,
                membros: [{
                    "membro": {
                        "nomeMembro": membro.nomeMembro,
                        "email": membro.email
                    }   
                }]
            }
            response.status(200).send(objResposta);
        } else {
            const objResposta = {
                cod: 1,
                status: false,
                msg: "Falha ao atualizar membro",
                membros: [{
                    "membro": {
                        "nomeMembro": membro.nomeMembro,
                        "email": membro.email
                    }   
                }]
            }
            response.status(200).send(objResposta);
        }
    }


    async delete(request, response) {

        const membro = new Membro();
        membro.idMembro = request.params.id_membro;
        const excluiu = await membro.delete();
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
                msg: "Não é possível deletar o membro, pois o membro está ligado a tabela emprestimo"
            }
            response.status(200).send(objResposta);
        }
    }
};
