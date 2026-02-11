// Importa o namespace necessário para utilizar a classe MySqlConnection e outras funcionalidades relacionadas ao MySQL
using MySql.Data.MySqlClient;

namespace ProjetoApi.Model
{
    // Define uma classe estática chamada Banco, responsável por gerenciar a conexão com o banco de dados
    public static class Banco
    {
        // Constantes privadas que armazenam os dados da conexão com o banco de dados
        private const string Host = "127.0.0.1";  // Endereço do servidor MySQL (neste caso, localhost)
        private const string User = "root";       // Nome de usuário para conectar ao banco de dados
        private const string Password = "";       // Senha para o usuário especificado
        private const string DatabaseName = "Biblioteca2"; // Nome do banco de dados a ser utilizado
        private const string Port = "3306";       // Porta do servidor MySQL (padrão é 3306)

        // Variável estática privada que armazena a conexão MySQL
        private static MySqlConnection? CONEXAO;

        // Método privado responsável por estabelecer a conexão com o banco de dados
        private static void Connect()
        {
            // Monta a string de conexão usando as constantes definidas acima
            string connectionString = $"Server={Host};Database={DatabaseName};User ID={User};Password={Password};Port={Port};";
            
            // Inicializa a conexão MySQL com a string de conexão
            CONEXAO = new MySqlConnection(connectionString);
            
            // Abre a conexão com o banco de dados
            CONEXAO.Open();
        }

        // Método público que retorna a conexão com o banco de dados
        public static MySqlConnection GetConnection()
        {
            // Verifica se a conexão não foi criada ou se não está aberta
            if (CONEXAO == null || CONEXAO.State != System.Data.ConnectionState.Open)
            {
                // Se a conexão não existir ou estiver fechada, chama o método Connect para abrir a conexão
                Banco.Connect();
            }
            // Retorna a conexão MySQL ativa
            return CONEXAO;
        }
    }
}
