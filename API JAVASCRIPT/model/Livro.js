    // Importa o módulo Banco para realizar conexões com o banco de dados.
    const Banco = require('./Banco');

    // Define a classe Cargo para representar a entidade Cargo.
    class Livro {
        // Construtor da classe Cargo que inicializa as propriedades.
        constructor() {
            this._idLivro = null;  // ID do cargo, inicialmente nulo.
            this._titulo = null;  // Nome do cargo, inicialmente uma string vazia.
            this._autor = null;  // ID do cargo, inicialmente nulo.    
            this._anoPublicacao = null;  // Nome do cargo, inicialmente uma string vazia.
            this._email = null;  // ID do cargo, inicialmente nulo.
        }
    
        // Método assíncrono para criar um novo cargo no banco de dados.
        async create() {
            console.log(this.email);
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'INSERT INTO Livro (titulo, autor, ano_publicacao, email) VALUES(?, ?, ?, ?);';  // Query SQL para inserir o nome do cargo.
    
            try {
                const [result] = await conexao.promise().execute(SQL, [this._titulo, this._autor, this._anoPublicacao, this._email]);  // Executa a query.
                this._idLivro = result.insertId;  // Armazena o ID gerado pelo banco de dados.
                return result.affectedRows > 0;  // Retorna true se a inserção afetou alguma linha.
            } catch (error) {
                console.error('Erro ao criar o livro:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        // Método assíncrono para excluir um cargo do banco de dados.
        async delete() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'DELETE FROM Livro WHERE id_livro = ?;';  // Query SQL para deletar um cargo pelo ID.
    
            try {
                const [result] = await conexao.promise().execute(SQL, [this._idLivro]);  // Executa a query de exclusão.
                return result.affectedRows > 0;  // Retorna true se alguma linha foi afetada (cargo deletado).
            } catch (error) {
                console.error('Erro ao excluir o livro:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        // Método assíncrono para atualizar os dados de um cargo no banco de dados.
        async update() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'UPDATE Livro SET titulo = ?, autor = ?, ano_publicacao = ?, email = ? WHERE id_livro = ?';  // Query SQL para atualizar o nome de um cargo.
    
            try {
                const [result] = await conexao.promise().execute(SQL, [this._titulo, this._autor, this._anoPublicacao, this._email, this._idLivro]);  // Executa a query de atualização.
                return result.affectedRows > 0;  // Retorna true se a atualização afetou alguma linha.
            } catch (error) {
                console.error('Erro ao atualizar o livro:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        // Método assíncrono para verificar se um cargo já existe no banco de dados.
        async isLivro() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'SELECT COUNT(*) AS qtd FROM Livro WHERE titulo = ?;';  // Query SQL para contar cargos com o mesmo nome.
    
            try {
                console.log(this._titulo);
                const [rows] = await conexao.promise().execute(SQL, [this._titulo]);  // Executa a query.
                return rows[0].qtd >= 1;  // Retorna true se houver algum cargo com o mesmo nome.
            } catch (error) {
                console.error('Erro ao verificar o livro:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        async verificarLivro() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'SELECT COUNT(*) AS qtd, id_livro, titulo, autor, email FROM Livro WHERE email = ? AND id_livro = ?;';  // Query SQL para contar cargos com o mesmo nome.
            try {
                const [rows] = await conexao.promise().execute(SQL, [this._email, this._idLivro]);  // Executa a query.
                return rows[0].qtd == 1;  // Retorna true se houver algum cargo com o mesmo nome.
            } catch (error) {
                console.error('Erro ao verificar o livro:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        async canDelete() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'SELECT COUNT(*) AS qtd FROM Emprestimo a INNER JOIN Livro b WHERE a.id_livro = ?;';  // Query SQL para contar cargos com o mesmo nome.
            try {
                const [rows] = await conexao.promise().execute(SQL, [this._idLivro]);  // Executa a query.
                return rows[0].qtd > 0;  // Retorna true se houver algum cargo com o mesmo nome.
            } catch (error) {
                console.error('Não é possível deletar um livro que tenha um emprestimo:', error);  // Exibe erro no console se houver falha.
                return false;  // Retorna false caso ocorra um erro.
            }
        }
    
        // Método assíncrono para ler todos os cargos do banco de dados.
        async readAll() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'SELECT * FROM Livro ORDER BY titulo;';  // Query SQL para selecionar todos os cargos ordenados pelo nome.
    
            try {
                const [rows] = await conexao.promise().execute(SQL);  // Executa a query de seleção.
                return rows;  // Retorna a lista de cargos.
            } catch (error) {
                console.error('Erro ao ler livros:', error);  // Exibe erro no console se houver falha.
                return [];  // Retorna uma lista vazia caso ocorra um erro.
            }
        }
    
        // Método assíncrono para ler um cargo pelo seu ID.
        async readByID() {
            const conexao = Banco.getConexao();  // Obtém a conexão com o banco de dados.
            const SQL = 'SELECT * FROM Livro WHERE id_livro = ?;';  // Query SQL para selecionar um cargo pelo ID.
    
            try {
                const [rows] = await conexao.promise().execute(SQL, [this._idLivro]);  // Executa a query de seleção.
                return rows;  // Retorna o cargo correspondente ao ID.
            } catch (error) {
                console.error('Erro ao ler livro pelo ID:', error);  // Exibe erro no console se houver falha.
                return null;  // Retorna null caso ocorra um erro.
            }
        }
    

        get idLivro()
        {
            return this._idLivro;
        }
        set idLivro(id_livro)
        {
            this._idLivro = id_livro;
            return this;
        }
        get email()
        {
            return this._email;
        }
        set email(emailAutor)
        {
            this._email = emailAutor;
            return this;
        }
        get titulo()
        {
            return this._titulo;
        }
        set titulo(tituloLivro)
        {
            this._titulo = tituloLivro;
            return this;
        }
        get autor()
        {
            return this._autor;
        }
        set autor(autorLivro)
        {
            this._autor = autorLivro;
            return this;
        }
        get anoPublicacao()
        {
            return this._anoPublicacao;
        }
        set anoPublicacao(ano_publicacaoLivro)
        {
            this._anoPublicacao = ano_publicacaoLivro;
            return this;
        }
    }
    
    // Exporta a classe Cargo para que possa ser utilizada em outros módulos.
    module.exports = Livro;
    