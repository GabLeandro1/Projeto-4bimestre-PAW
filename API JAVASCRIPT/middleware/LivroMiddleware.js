// Importa o modelo Cargo para verificar se o nome já existe no banco de dados.
const Livro = require('../model/Livro');
// Exporta a classe CargoMiddleware, que contém funções de validação para as requisições.
module.exports = class LivroMiddleware {
    // Método para validar o nome do cargo antes de prosseguir com a criação ou atualização.
    async validar_Livro_titulo(request, response, next) {

        // Recupera o nome do cargo enviado no corpo da requisição (request body).
        const tituloLivro = request.body.livro.titulo;
        // Verifica se o nome do cargo tem menos de 3 caracteres.
        if (tituloLivro.length < 3) {
            const objResposta = {
                cod: 1,
                status: false,
                msg: "O titulo do livro não pode ter menos do que 3 caracteres"
            }           
            response.status(400).send(objResposta);
        } else {
            // Caso o nome seja válido, chama o próximo middleware ou a rota definida.
            next(); // Chama o próximo middleware ou rota
        }
    }

    async validar_Livro_autor(request, response, next) {
        const autorLivro = request.body.livro.autor;
        if (autorLivro.length == 0) {
            const objResposta = {
                cod: 2,
                status: false,
                msg: "O nome do autor não pode ser vazio"
            }           
            response.status(400).send(objResposta);
        } else {
            // Caso o nome seja válido, chama o próximo middleware ou a rota definida.
            next(); // Chama o próximo middleware ou rota
        }
    }

    async isLivro(request, response, next) {
        const objLivro = new Livro();
        const tituloLivro = request.body.livro.titulo;
        objLivro.titulo = tituloLivro;
        const livroExiste = await objLivro.isLivro();
        // Se o cargo já existir no banco de dados, cria um objeto de resposta com o status falso e uma mensagem de erro.
        if (livroExiste == false) {
            next(); // Chama o próximo middleware ou rota
        } else {
            const objResposta = {
                cod: 6,
                status: false,
                msg: "Já existe livro cadastrado com o titulo: " + objLivro.titulo
            }
            response.status(400).send(objResposta);
        }
    }

    async validar_Livro_email_formato(request, response, next) {

        const email = request.body.livro.email;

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

    async validar_Livro_anoPublicacao(request, response, next) {
        const ano_publicacao = request.body.livro.ano_publicacao;
        if (ano_publicacao.length == 0) {
            const objResposta = {
                cod: 5,
                status: false,
                msg: "O ano de publicação do livro não pode ser vazio"
            }    
            response.status(400).send(objResposta);
        } else {
            // Caso o nome seja válido, chama o próximo middleware ou a rota definida.
            next(); // Chama o próximo middleware ou rota
        }
    }
}

/*  livro: {
        titulo: TituloLivro,
        email: Email,
        autor: NomeAutor,
        ano_publicacao: AnoPublicacao
    }                                   */