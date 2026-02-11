    // Importa o módulo Banco para realizar conexões com o banco de dados.
    const Banco = require('./Banco');

    // Define a classe Cargo para representar a entidade Cargo.
    class Membro {
        // Construtor da classe Cargo que inicializa as propriedades.
        constructor() {
            this._idMembro = null;  // ID do cargo, inicialmente nulo.
            this._nomeMembro = null;  // Nome do cargo, inicialmente uma string vazia.
            this._email = null;  // ID do cargo, inicialmente nulo.    
        }
    
        // Método assíncrono para criar um novo cargo no banco de dados.
        async create() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'INSERT INTO Membro (nome, email) VALUES(?, ?);';  // Query SQL para inserir o nome do cargo.
            try {
                const [result] = await conexao.promise().execute(SQL, [this._nomeMembro, this._email]);  // Executa a query.
                this._idLivro = result.insertId;  // Armazena o ID gerado pelo banco de dados.
                return result.affectedRows > 0;  // Retorna true se a inserção afetou alguma linha.
            } catch (error) {
                console.error('Erro ao criar o membro:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        // Método assíncrono para excluir um cargo do banco de dados.
        async delete() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'DELETE FROM Membro WHERE id_membro = ?;';  // Query SQL para deletar um cargo 
    
            try {
                const [result] = await conexao.promise().execute(SQL, [this._idMembro]);  // Executa a query de exclusão.
                return result.affectedRows > 0;  // Retorna true se alguma linha foi afetada (cargo deletado).
            } catch (error) {
                console.error('Erro ao excluir o membro:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        // Método assíncrono para atualizar os dados de um cargo no banco de dados.
        async update() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'UPDATE Membro SET nome = ?, email = ? WHERE id_membro = ?;';  // Query SQL para atualizar o nome de um cargo.
            try {
                console.log(this.idMembro);
                const [result] = await conexao.promise().execute(SQL, [this._nomeMembro, this._email, this._idMembro]);  // Executa a query de atualização.
                return result.affectedRows > 0;  // Retorna true se a atualização afetou alguma linha.
            } catch (error) {
                console.error('Erro ao atualizar o membro:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        // Método assíncrono para verificar se um cargo já existe no banco de dados.
        async isMembro() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'SELECT count(*) qtd FROM Membro WHERE email = ? OR nome = ?';  // Query SQL para contar cargos com o mesmo nome.
            try {
                const [rows] = await conexao.promise().execute(SQL, [this._email, this._nomeMembro]);  // Executa a query.
                return rows[0].qtd >= 1;  // Retorna true se houver algum cargo com o mesmo nome.
            } catch (error) {
                console.error('Erro ao verificar o membro:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        async verificarMembro() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'SELECT COUNT(*) AS qtd, id_membro, nome, email FROM Membro WHERE email = ? AND id_membro = ?';  // Query SQL para contar cargos com o mesmo nome.
            try {
                const [rows] = await conexao.promise().execute(SQL, [this._email, this._idMembro]);  // Executa a query.
                return rows[0].qtd == 1;  // Retorna true se houver algum cargo com o mesmo nome.
            } catch (error) {
                console.error('Erro ao verificar o membro:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        async canDelete() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'SELECT COUNT(*) AS qtd FROM Emprestimo a INNER JOIN Membro b WHERE a.id_membro = ?;';  // Query SQL para contar cargos com o mesmo nome.
            try {
                const [rows] = await conexao.promise().execute(SQL, [this._idMembro]);  // Executa a query.
                return rows[0].qtd > 0;  // Retorna true se houver algum cargo com o mesmo nome.
            } catch (error) {
                console.error('Não é possível deletar um membro que tenha um emprestimo:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        // Método assíncrono para ler todos os cargos do banco de dados.
        async readAll() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'SELECT * FROM Membro ORDER BY nome;';  // Query SQL para selecionar todos os cargos ordenados pelo nome. 
            try {
                const [rows] = await conexao.promise().execute(SQL);  // Executa a query de seleção.
                return rows;  // Retorna a lista de cargos.
            } catch (error) {
                console.error('Erro ao ler membros:', error);  // Exibe erro no console se houver falha.
                return [];  // Retorna uma lista vazia caso ocorra um erro.
            }
        }
    
        // Método assíncrono para ler um cargo pelo seu ID.
        async readByID() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'SELECT * FROM Membro WHERE id_membro = ?;';  // Query SQL para selecionar um cargo pelo ID.
            try {
                const [rows] = await conexao.promise().execute(SQL, [this._idMembro]);  // Executa a query de seleção.
                return rows;  // Retorna o cargo correspondente ao ID.
            } catch (error) {
                console.error('Erro ao ler membro pelo ID:', error);  // Exibe erro no console se houver falha.
                return null;  // Retorna null caso ocorra um erro.
            }
        }
    
        get idMembro()
        {
            return this._idMembro;
        }
        set idMembro(idDoMembro)
        {
            this._idMembro = idDoMembro;
            return this;
        }
        get nomeMembro()
        {
            return this._nomeMembro;
        }
        set nomeMembro(nomeDoMembro)
        {
            this._nomeMembro = nomeDoMembro;
            return this;
        }
        get email()
        {
            return this._email;
        }
        set email(emailMembro)
        {
            this._email = emailMembro;
            return this;
        }
    }
    
    // Exporta a classe Cargo para que possa ser utilizada em outros módulos.
    module.exports = Membro;
    