    // Importa o módulo Banco para realizar conexões com o banco de dados.
const Banco = require('./Banco');

// Define a classe Cargo para representar a entidade Cargo.
class Emprestimo {
    // Construtor da classe Cargo que inicializa as propriedades.
    constructor() {
        this._idEmprestimo = null;  // ID do cargo, inicialmente nulo.
        this._idLivro = null;  // Nome do cargo, inicialmente uma string vazia.
        this._idMembro = null;  // ID do cargo, inicialmente nulo.    
        this._dataEmprestimo = null;  // Nome do cargo, inicialmente uma string vazia.
        this._dataDevolucao = null;  // ID do cargo, inicialmente nulo.
        this._email = null;  // Nome do cargo, inicialmente uma string vazia.
    }

    // Método assíncrono para criar um novo cargo no banco de dados.
    async create() {
        const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
        const SQL = 'INSERT INTO Emprestimo (email, id_livro, id_membro, data_emprestimo, data_devolucao) VALUES(?, ?, ?, ?, ?);';  // Query SQL para inserir o nome do cargo.
        try {
            const [result] = await conexao.promise().execute(SQL, [this._email, this._idLivro, this._idMembro, this._dataEmprestimo, this._dataDevolucao]);  // Executa a query.
            this._idEmprestimo = result.insertId;  // Armazena o ID gerado pelo banco de dados.
            return result.affectedRows > 0;  // Retorna true se a inserção afetou alguma linha.
        } catch (error) {
            console.error('Erro ao criar o cargo:', error);  // Exibe erro no console se houver falha.
            return false;  // Retorna false caso ocorra um erro.
        }
    }

    // Método assíncrono para excluir um cargo do banco de dados.
    async delete() {
        const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
        const SQL = 'DELETE FROM Emprestimo WHERE id_emprestimo = ?;';  // Query SQL para deletar um cargo pelo ID.
        try {
            const [result] = await conexao.promise().execute(SQL, [this._idEmprestimo]);  // Executa a query de exclusão.
            return result.affectedRows > 0;  // Retorna true se alguma linha foi afetada (cargo deletado).
        } catch (error) {
            console.error('Erro ao excluir o emprestimo:', error);  // Exibe erro no console se houver falha.
            return false;  // Retorna false caso ocorra um erro.
        }
    }

    // Método assíncrono para atualizar os dados de um cargo no banco de dados.
    async update() {
        const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
        const SQL = 'UPDATE Emprestimo SET id_livro = ?, id_membro = ?, email = ?, data_emprestimo = ?, data_devolucao = ? WHERE id_emprestimo = ?';  // Query SQL para atualizar o nome de um cargo.

        try {
            const [result] = await conexao.promise().execute(SQL, [this._idLivro, this._idMembro, this._email, this._dataEmprestimo, this._dataDevolucao, this._idEmprestimo]);  // Executa a query de atualização.
            return result.affectedRows > 0;  // Retorna true se a atualização afetou alguma linha.
        } catch (error) {
            console.error('Erro ao atualizar o emprestimo:', error);  // Exibe erro no console se houver falha.
            return false;  // Retorna false caso ocorra um erro.
        }
    }

    // Método assíncrono para verificar se um cargo já existe no banco de dados.
    async isEmprestimo() {
        const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
        const SQL = 'SELECT COUNT(*) AS qtd FROM Emprestimo WHERE id_livro = ? AND id_membro = ?;';  // Query SQL para contar cargos com o mesmo nome.

        try {
            const [rows] = await conexao.promise().execute(SQL, [this._idLivro, this._idMembro]);  // Executa a query.
            return rows[0].qtd >= 1;  // Retorna true se houver algum cargo com o mesmo nome.
        } catch (error) {
            console.error('Erro ao verificar o emprestimo:', error);  // Exibe erro no console se houver falha.
            return false;  // Retorna false caso ocorra um erro.
        }
    }

    async verificarIdMembro() {
        const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
        const SQL = 'SELECT COUNT(*) AS qtd FROM Membro WHERE id_membro = ?;';  // Query SQL para contar cargos com o mesmo nome.
        try {
            const [rows] = await conexao.promise().execute(SQL, [this._idMembro]);  // Executa a query.
            return rows[0].qtd == 1;
        } catch (error) {
            console.error('Erro ao verificar o id do membro:', error);  // Exibe erro no console se houver falha.
            return false;  // Retorna false caso ocorra um erro.
        }
    }

    async verificarIdLivro() {
        const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
        const SQL = 'SELECT COUNT(*) AS qtd FROM Livro WHERE id_livro = ?;';  // Query SQL para contar cargos com o mesmo nome.
        try {
            const [rows] = await conexao.promise().execute(SQL, [this._idLivro]);  // Executa a query.
        return rows[0].qtd == 1;
        } catch (error) {
            console.error('Erro ao verificar o id do livro:', error);  // Exibe erro no console se houver falha.
            return false;  // Retorna false caso ocorra um erro.
        }
    }

    async verificarEmprestimo() {
        const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
        const SQL = 'SELECT COUNT(*) AS qtd, email, id_livro, id_membro, data_emprestimo, data_devolucao, id_emprestimo FROM Emprestimo WHERE email = ? AND id_emprestimo = ?';  // Query SQL para contar cargos com o mesmo nome.
        try {
            const [rows] = await conexao.promise().execute(SQL, [this._email, this._idEmprestimo]);  // Executa a query.
            return rows[0].qtd == 1;
        } catch (error) {
            console.error('Erro ao verificar o livro:', error);  // Exibe erro no console se houver falha.
            return false;  // Retorna false caso ocorra um erro.
        }
    }

    // Método assíncrono para ler todos os cargos do banco de dados.
    async readAll() {
        const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
        const SQL = 'SELECT * FROM Emprestimo ORDER BY id_emprestimo';  // Query SQL para selecionar todos os cargos ordenados pelo nome.
        try {
            const [rows] = await conexao.promise().execute(SQL);  // Executa a query de seleção.
            return rows;  // Retorna a lista de cargos.
        } catch (error) {
            console.error('Erro ao ler emprestimos:', error);  // Exibe erro no console se houver falha.
            return [];  // Retorna uma lista vazia caso ocorra um erro.
        }
    }

    // Método assíncrono para ler um cargo pelo seu ID.
    async readByID() {
        const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
        const SQL = 'SELECT * FROM Emprestimo WHERE id_emprestimo = ?;';  // Query SQL para selecionar um cargo pelo ID.
        try {
            const [rows] = await conexao.promise().execute(SQL, [this._idEmprestimo]);  // Executa a query de seleção.
            return rows;  // Retorna o cargo correspondente ao ID.
        } catch (error) {
            console.error('Erro ao ler emprestimo pelo ID:', error);  // Exibe erro no console se houver falha.
            return null;  // Retorna null caso ocorra um erro.
        }
    }

    get idEmprestimo()
    {
        return this._idEmprestimo;
    }
    set idEmprestimo(id_emprestimo)
    {
        this._idEmprestimo = id_emprestimo;
        return this;
    }
    get idLivro()
    {
        return this._idLivro;
    }
    set idLivro(idLivro)
    {
        this._idLivro = idLivro;
        return this;
    }
    get idMembro()
    {
        return this._idMembro;
    }
    set idMembro(id_membro)
    {
        this._idMembro = id_membro;
        return this;
    }
    get email()
    {
        return this._idMembro;
    }
    set email(Email)
    {
        this._email = Email;
        return this;
    }
    get dataEmprestimo()
    {
        return this._dataEmprestimo;
    }
    set dataEmprestimo(data_emprestimo)
    {
        this._dataEmprestimo = data_emprestimo;
        return this;
    }
    get dataDevolucao()
    {
        return this._dataDevolucao;
    }
    set dataDevolucao(data_devolucao)
    {
        this._dataDevolucao = data_devolucao;
        return this;
    }
}

// Exporta a classe Cargo para que possa ser utilizada em outros módulos.
module.exports = Emprestimo;
