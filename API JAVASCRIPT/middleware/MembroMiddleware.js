// Importa o modelo Cargo para verificar se o nome já existe no banco de dados.
const Membro = require('../model/Membro');
// Exporta a classe CargoMiddleware, que contém funções de validação para as requisições.
module.exports = class MembroMiddleware {
    // Método para validar o nome do cargo antes de prosseguir com a criação ou atualização.
    async validar_Membro_nomeMembro(request, response, next) {
        const nomeMembro = request.body.membro.nomeMembro;
        if (nomeMembro.length < 3) {
            const objResposta = {
                cod: 1,
                status: false,
                msg: "O nome do membro não pode ter menos do que 3 caracteres"
            }           
            response.status(400).send(objResposta);
        } else {
            // Caso o nome seja válido, chama o próximo middleware ou a rota definida.
            next(); // Chama o próximo middleware ou rota
        }
    }

    async validar_Membro_email_formato(request, response, next) {

        const email = request.body.membro.email;

        // Verifica se o e-mail contém "@" e "."
        const atIndex = email.indexOf('@');
        const dotIndex = email.lastIndexOf('.');

        // Verifica se o "@" vem antes do ".", se ambos existem e se há caracteres suficientes antes e depois
        if (atIndex < 1 || dotIndex < atIndex + 2 || dotIndex + 2 >= email.length) {
            const objResposta = {
                status: false,
                msg: "E-mail inválido. Por favor, insira um e-mail válido."
            };
            return response.status(400).send(objResposta);
        }
        next();
    }


    async validar_Membro_email(request, response, next) {
        const email = request.body.membro.email;
        if (email.length == 0) {
            const objResposta = {
                cod: 2,
                status: false,
                msg: "O email do membro nao pode ser vazio"
            }           
            response.status(400).send(objResposta);
        } else {
            // Caso o nome seja válido, chama o próximo middleware ou a rota definida.
            next(); // Chama o próximo middleware ou rota
        }
    }

    async isMembro(request, response, next) {
        const objMembro = new Membro();
        const nomeMembro = request.body.membro.nomeMembro; 
        const email = request.body.membro.email;
        objMembro.email = email;
        objMembro.nomeMembro = nomeMembro;
        const membroExiste = await objMembro.isMembro();
        // Se o cargo já existir no banco de dados, cria um objeto de resposta com o status falso e uma mensagem de erro.
        if (membroExiste == false) {
            next(); // Chama o próximo middleware ou rota
        } else {
            const objResposta = {
                cod: 3,
                status: false,
                msg: "Já existe membro cadastrado com o email ou nome fornecido"
            }
            response.status(400).send(objResposta);
        }
    }
}

/*  membro: {
        nomeMembro: NomeMembro,
        email: Email
    }                             */