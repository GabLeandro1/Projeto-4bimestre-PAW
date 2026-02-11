// Importa o modelo Cargo para verificar se o nome já existe no banco de dados.
const Emprestimo = require('../model/Emprestimo');
// Exporta a classe CargoMiddleware, que contém funções de validação para as requisições.
module.exports = class EmprestimoMiddleware {
    // Método para validar o nome do cargo antes de prosseguir com a criação ou atualização.
    async validar_Emprestimo_idLivro_vazio(request, response, next) {
        // Recupera o nome do cargo enviado no corpo da requisição (request body).
        const idLivro = request.body.emprestimo.Livro_idLivro;
        // Verifica se o nome do cargo tem menos de 3 caracteres.
        if (idLivro.length == '') {
            const objResposta = {
                cod: 1,
                status: false,
                msg: "O id do livro não pode ser vazio"
            }           
            response.status(400).send(objResposta);
        } else {
            // Caso o nome seja válido, chama o próximo middleware ou a rota definida.
            next(); // Chama o próximo middleware ou rota
        }
    }

    async validar_Emprestimo_idMembro_vazio(request, response, next) {
        const idMembro = request.body.emprestimo.Membro_idMembro;
        // Verifica se o nome do cargo tem menos de 3 caracteres.
        if (idMembro.length == 0) {
            const objResposta = {
                cod: 2,
                status: false,
                msg: "O id do membro não pode ser vazio"
            }           
            response.status(400).send(objResposta);
        } else {
            // Caso o nome seja válido, chama o próximo middleware ou a rota definida.
            next(); // Chama o próximo middleware ou rota
        }
    }

    async validar_Emprestimo_email(request, response, next) {
        console.log(request.body.emprestimo.email);
        const email = request.body.emprestimo.email;
        if (email.length == 0) {
            const objResposta = {
                cod: 4,
                status: false,
                msg: "O email da biblioteca não pode ser vazio"
            }    
            response.status(400).send(objResposta);
        } else {
            // Caso o nome seja válido, chama o próximo middleware ou a rota definida.
            next(); // Chama o próximo middleware ou rota
        }
    }

    async validar_Emprestimo_dataEmprestimo(request, response, next) {
        const data_emprestimo = request.body.emprestimo.data_emprestimo;
        if (data_emprestimo.length == 0) {
            const objResposta = {
                cod: 5,
                status: false,
                msg: "A data de empréstimo não pode ser vazia"
            }    
            response.status(400).send(objResposta);
        } else {
            // Caso o nome seja válido, chama o próximo middleware ou a rota definida.
            next(); // Chama o próximo middleware ou rota
        }
    }
    
    async validar_Emprestimo_dataDevolucao(request, response, next) {
        const data_devolucao = request.body.emprestimo.data_devolucao;
        if (data_devolucao.length == 0) {
            const objResposta = {
                cod: 5,
                status: false,
                msg: "A data de devolução não pode ser vazia"
            }    
            response.status(400).send(objResposta);
        } else {
            // Caso o nome seja válido, chama o próximo middleware ou a rota definida.
            next(); // Chama o próximo middleware ou rota
        }
    }

    async validar_Emprestimo_email_formato(request, response, next) {

        const email = request.body.emprestimo.email;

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

    // Método assíncrono para verificar se já existe um cargo com o mesmo nome cadastrado.
    async isEmprestimo(request, response, next) {
        const objEmprestimo = new Emprestimo();
        const idLivro = request.body.emprestimo.Livro_idLivro;
        const idMembro = request.body.emprestimo.Membro_idMembro;
        objEmprestimo.idMembro = idMembro;
        objEmprestimo.idLivro = idLivro;
        const emprestimoExiste = await objEmprestimo.isEmprestimo();
        // Se o cargo já existir no banco de dados, cria um objeto de resposta com o status falso e uma mensagem de erro.
        if (emprestimoExiste == false) {
            next(); // Chama o próximo middleware ou rota
        } else {
            const objResposta = {
                cod: 6,
                status: false,
                msg: "Já existe emprestimo com o id membro: " + objEmprestimo.idMembro + ", e com o id livro: " + objEmprestimo.idLivro
            }
            response.status(400).send(objResposta);
        }
    }
    async validar_Emprestimo_idMembro(request, response, next) {

        const objEmprestimo = new Emprestimo();
        const idMembro = request.body.emprestimo.Membro_idMembro;
        objEmprestimo.idMembro = idMembro;
        const membroExiste = await objEmprestimo.verificarIdMembro();
        if (membroExiste == true) {
            next();
        } else {
            const objResposta = {
                cod: 7,
                status: false,
                msg: "Não existe membro com o id correspondente"
            }
            response.status(400).send(objResposta);
        }
    }
    async validar_Emprestimo_idLivro(request, response, next) {

        const objEmprestimo = new Emprestimo();
        const idLivro = request.body.emprestimo.Livro_idLivro
        objEmprestimo.idLivro = idLivro;
        const livroExiste = await objEmprestimo.verificarIdLivro();

        if (livroExiste == true) {
            next();
        } else {
            const objResposta = {
                cod: 7,
                status: false,
                msg: "Não existe livro com o id correspondente"
            }
            response.status(400).send(objResposta);
        }
    }
}

/* emprestimo: {
    Livro_idLivro: IdLivro,
    Membro_idMembro: IdMembro,
    email: Email,
    data_emprestimo: DataEmprestimo,
    data_devolucao: DataDevolucao
} */