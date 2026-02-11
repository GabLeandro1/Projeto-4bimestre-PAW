// Importa o namespace contendo os modelos, incluindo o modelo Cargo
using ProjetoApi.Model;

// Define a classe CursoMiddleware, responsável por validações relacionadas a cursos e cargos
public class MembroMiddleware
{
    // Método para validar o nome do cargo, recebe um dicionário de dados JSON
    public bool ValidarNomeMembro(Dictionary<string, Dictionary<string, object>> jsonData)
    {
        // Verifica se o JSON contém a chave "cargo"
        if (!jsonData.ContainsKey("membro"))
        {
            // Lança uma exceção se a chave "cargo" não estiver presente
            throw new Exception("Membro não fornecido");
        }
        
        // Obtém os dados do cargo a partir do JSON
        var membroData = jsonData["membro"];

        // Verifica se o objeto cargo contém a chave "nomeCargo"
        if (!membroData.ContainsKey("nomeMembro"))
        {
            // Lança uma exceção se o campo "nomeCargo" não estiver presente
            throw new Exception("Nome do membro não fornecido");
        }
        
        // Converte o valor de "nomeCargo" para string
        string nomeMembro = membroData["nomeMembro"].ToString();

        // Verifica se o nome do cargo possui pelo menos 5 caracteres
        if (nomeMembro.Length < 3)
        {
            // Lança uma exceção se o nome do cargo for muito curto
            throw new Exception("nome do membro deve possuir pelo menos 3 caracteres");
        }

        // Se todas as validações forem bem-sucedidas, retorna true
        return true;
    }

    // Método para verificar se já existe um cargo com o mesmo nome
        public bool ValidarEmailMembro(string email)
    {
        // Cria uma nova instância de Cargo para realizar a verificação
        Membro membro = new Membro();

        // Chama o método IsCargoByNomeCargo para verificar se o cargo já existe
        if (email.Length < 0)
        {
            // Lança uma exceção se o nome do cargo já estiver registrado
            throw new Exception("O email do membro não pode ser vázio");
        }
        return true;
    }
    public bool IsMembro(string email, string nomeMembro)
    {
        // Cria uma nova instância de Cargo para realizar a verificação
        Membro membro = new Membro();
        membro.Email = email;
        membro.NomeMembro = nomeMembro;
        // Chama o método IsCargoByNomeCargo para verificar se o cargo já existe
        if (membro.IsMembro() == true)
        {
            // Lança uma exceção se o nome do cargo já estiver registrado
            throw new Exception("Já existe um membro cadastrado com o email ou nome fornecido");
        }

        // Retorna true se não houver um cargo com o nome informado
        return true;
    }
}








/*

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
        const email = request.body.membro.email;
        objMembro.email = email;
        const membroExiste = await objMembro.isMembro();
        // Se o cargo já existir no banco de dados, cria um objeto de resposta com o status falso e uma mensagem de erro.
        if (membroExiste == false) {
            next(); // Chama o próximo middleware ou rota
        } else {
            const objResposta = {
                cod: 3,
                status: false,
                msg: "Já existe membro cadastrado com o email: " + objMembro.email
            }
            response.status(400).send(objResposta);
        }
    }
}

/*  membro: {
        nomeMembro: NomeMembro,
        email: Email
    }                             */