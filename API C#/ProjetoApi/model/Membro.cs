// Importa o namespace necessário para usar MySQL em .NET
using MySql.Data.MySqlClient;

namespace ProjetoApi.Model
{
    // Classe Cargo que representa a entidade "Cargo" no banco de dados
    public class Membro
    {
        // Propriedades públicas que representam as colunas da tabela Cargo
        public uint IdMembro { get; set; }  // Armazena o ID do cargo
        public string NomeMembro { get; set; }  // Armazena o nome do cargo
        public string Email { get; set; }  // Armazena o nome do cargo

        // Método para criar um novo registro na tabela Cargo
        public bool Create()
        {
            try
            {
                // Cria um comando SQL para inserir um novo cargo na tabela
                MySqlCommand mysqlCommand = new MySqlCommand("INSERT INTO Membro (nome, email) VALUES(@nomeMembro, @emailMembro)", Banco.GetConnection());

                // Adiciona o valor da propriedade NomeCargo como parâmetro para a consulta SQL
                mysqlCommand.Parameters.AddWithValue("@nomeMembro", this.NomeMembro);
                mysqlCommand.Parameters.AddWithValue("@emailMembro", this.Email);

                // Executa a consulta e retorna o número de linhas afetadas
                int itensInseridos = mysqlCommand.ExecuteNonQuery();

                // Verifica se algum item foi inserido
                if (itensInseridos > 0)
                {
                    // Recupera o último ID inserido no banco de dados
                    uint idMembroInserido = Convert.ToUInt32(mysqlCommand.LastInsertedId);

                    // Atribui o ID recuperado à propriedade IdCargo do objeto
                    this.IdMembro = idMembroInserido;
                    return true; // Retorna true se a inserção foi bem-sucedida
                }

            }
            catch (Exception ex)
            {
                // Captura qualquer exceção e imprime a mensagem de erro no console
                Console.WriteLine("Erro ao criar membro: " + ex.Message);
                return false;  // Retorna false se ocorrer um erro
            }
            return false;  // Retorna false se não houve inserção
        }

        // Método para ler todos os registros da tabela Cargo
        public List<Membro> Read()
        {
            // Cria uma lista para armazenar os objetos Cargo
            List<Membro> membros = new List<Membro>();

            try
            {
                // Cria um comando SQL para selecionar todos os registros da tabela Cargo
                MySqlCommand mysqlCommand = new MySqlCommand("SELECT * FROM Membro", Banco.GetConnection());

                // Executa a consulta e obtém o resultado na forma de um MySqlDataReader
                MySqlDataReader matrizRegistros = mysqlCommand.ExecuteReader();

                // Percorre todos os registros obtidos
                while (matrizRegistros.Read())
                {
                    // Cria um novo objeto Cargo e popula suas propriedades
                    Membro membro = new Membro();
                    membro.IdMembro = matrizRegistros.GetUInt32("id_membro");
                    membro.NomeMembro = matrizRegistros.GetString("nome");
                    membro.Email = matrizRegistros.GetString("email");
                    // Adiciona o objeto Cargo à lista
                    membros.Add(membro);
                }

                // Fecha o leitor de dados
                matrizRegistros.Close();
            }
            catch (Exception ex)
            {
                // Captura qualquer exceção e imprime a mensagem de erro no console
                Console.WriteLine("Erro ao ler membros: " + ex.Message);
                return [];
            }
            return membros;  // Retorna a lista de cargos
        }

        // Método para ler um registro específico pelo Id
        public Membro ReadById()
        {
            Membro membro = new Membro();  // Cria um novo objeto Cargo
            try
            {
                // Cria um comando SQL para selecionar um cargo específico pelo Id
                MySqlCommand mySqlCommand = new MySqlCommand("SELECT * FROM Membro WHERE id_membro = @idMembro", Banco.GetConnection());

                // Adiciona o IdCargo como parâmetro para a consulta
                mySqlCommand.Parameters.AddWithValue("@idMembro", this.IdMembro);
                Console.WriteLine(IdMembro);

                // Executa a consulta e obtém o resultado na forma de um MySqlDataReader
                MySqlDataReader matrizRegistros = mySqlCommand.ExecuteReader();

                // Verifica se algum registro foi encontrado
                if (matrizRegistros.Read())
                {
                    // Popula o objeto Cargo com os dados do registro
                    membro = new Membro();
                    membro.IdMembro = matrizRegistros.GetUInt32("id_membro");
                    membro.NomeMembro = matrizRegistros.GetString("nome");
                    membro.Email = matrizRegistros.GetString("email");
                }

                // Fecha o leitor de dados
                matrizRegistros.Close();
            }
            catch (Exception ex)
            {
                // Captura qualquer exceção e imprime a mensagem de erro no console
                Console.WriteLine("Erro ao ler membro por ID: " + ex.Message);
                return null;
            }
            return membro;  // Retorna o objeto Cargo
        }

        // Método para atualizar um registro existente
        public bool Update()
        {
            try
            {
                // Cria um comando SQL para atualizar um registro na tabela Cargo
                MySqlCommand mySqlCommand = new MySqlCommand("UPDATE Membro SET nome = @nomeMembro, email = @emailMembro WHERE id_membro = @idMembro;", Banco.GetConnection());

                // Adiciona os parâmetros IdCargo e NomeCargo à consulta
                mySqlCommand.Parameters.AddWithValue("@idMembro", this.IdMembro);
                mySqlCommand.Parameters.AddWithValue("@nomeMembro", this.NomeMembro);
                mySqlCommand.Parameters.AddWithValue("@emailMembro", this.Email);

                // Executa a consulta e retorna o número de linhas afetadas
                int qtdMembrosAtualizados = mySqlCommand.ExecuteNonQuery();

                // Retorna true se pelo menos um registro foi atualizado
                return qtdMembrosAtualizados > 0;
            }
            catch (Exception ex)
            {
                // Captura qualquer exceção e imprime a mensagem de erro no console
                Console.WriteLine("Erro ao atualizar membro: " + ex.Message);
                return false;  // Retorna false se ocorrer um erro
            }
        }

        // Método para excluir um registro existente
        public bool Delete()
        {
            try
            {
                // Cria um comando SQL para excluir um cargo pelo Id
                MySqlCommand command = new MySqlCommand("DELETE FROM Membro WHERE id_membro = @idMembro", Banco.GetConnection());

                // Adiciona o IdCargo como parâmetro para a consulta
                command.Parameters.AddWithValue("@idMembro", this.IdMembro);

                // Executa a consulta e retorna o número de linhas afetadas
                int qtdMembrosExcluidos = command.ExecuteNonQuery();

                // Retorna true se pelo menos um registro foi excluído
                return qtdMembrosExcluidos > 0;
            }
            catch (Exception ex)
            {
                // Captura qualquer exceção e imprime a mensagem de erro no console
                Console.WriteLine("Erro ao excluir membro: " + ex.Message);
                return false;  // Retorna false se ocorrer um erro
            }
        }

        // Método para verificar se um cargo com o mesmo nome já existe no banco de dados
        public bool IsMembro()
        {
            bool existe = false;  // Variável que indica se o cargo já existe
            try
            {
                // Cria um comando SQL para contar quantos cargos existem com o nome fornecido
                MySqlCommand mySqlCommand = new MySqlCommand("SELECT count(*) qtd FROM Membro WHERE email = @emailMembro OR nome = @nomeMembro;", Banco.GetConnection());

                // Adiciona o nome do cargo como parâmetro para a consulta
                mySqlCommand.Parameters.AddWithValue("@nomeMembro", NomeMembro);
                mySqlCommand.Parameters.AddWithValue("@emailMembro", Email);

                // Executa a consulta e obtém o resultado (campo qtd do SELECT)
                object resultado = mySqlCommand.ExecuteScalar();  // ExecuteScalar retorna o primeiro valor da primeira linha do resultado

                // Verifica se o resultado não é nulo e o converte para inteiro
                if (resultado != null)
                {
                    int qtd = Convert.ToInt32(resultado);  // Converte o valor retornado para inteiro
                    existe = qtd > 0;
                }
            }
            catch (Exception ex)
            {
                // Captura qualquer exceção e imprime a mensagem de erro no console
                Console.WriteLine("Erro ao verificar se o membro já existe: " + ex.Message);
            }
            return existe;  // Retorna true se o cargo já existe, false caso contrário
        }

    }
}
