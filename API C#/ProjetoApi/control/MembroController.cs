// Importa namespaces necessários para o projeto
using Microsoft.AspNetCore.Mvc; // Permite o uso de funcionalidades relacionadas ao ASP.NET Core MVC
using ProjetoApi.Model; // Importa os modelos usados pela API

// Define o namespace do controlador
namespace ProjetoApi.Control
{
    // Indica que esta classe é um controlador de API
    [ApiController]
    // Define a rota base para este controlador
    [Route("/[controller]")]
    public class MembroController : ControllerBase // Classe que herda de ControllerBase, usada para criar APIs RESTful
    {
        // Define um endpoint HTTP GET para obter todos os cargos
        [HttpGet("/membros/")]
        public IActionResult Get_Membros() // Método que lida com solicitações GET para "/cargos/"
        {
            try
            {
                Membro objMembro = new Membro();
                // Cria uma resposta com os dados de cargos
                object resposta = new
                {
                    cod = 1,
                    msg = "Executado com sucesso", // Mensagem de sucesso
                    membros = objMembro.Read() // Chama o método Read() que retorna a lista de cargos
                };
                // Retorna a resposta com status 200 OK
                return Ok(resposta);

        } catch (Exception e) // Captura qualquer exceção que possa ocorrer
            {
                // Cria uma resposta de erro com a mensagem da exceção
                object resposta = new
                {
                    cod = 2,
                    status = false,
                    msg = e.Message // Mensagem de erro
                };
                // Retorna uma resposta 400 Bad Request
                return BadRequest(resposta);
            }
        }

        // Define um endpoint HTTP GET para obter cargo por ID
        [HttpGet("/membros/{idMembro}/")]
        public IActionResult Get_Membros_by_Id(uint idMembro) // Método que lida com solicitações GET para "/cargos/{idCargo}/"
        {
            try
            {
                // Cria uma nova instância do objeto Cargo
                Membro objMembro = new Membro();
                // Atribui o ID do cargo que foi passado pela rota
                objMembro.IdMembro = idMembro;
                // Cria uma resposta contendo o cargo retornado pelo método ReadById()
                object resposta = new
                {
                    cod = 1,
                    msg = "Executado com sucesso",
                    membro = objMembro.ReadById() // Obtém os dados do cargo pelo ID
                };

                // Retorna a resposta com status 200 OK
                return Ok(resposta);
            } catch (Exception e) // Captura qualquer exceção que possa ocorrer
            {
                // Cria uma resposta de erro com a mensagem da exceção
                object resposta = new
                {
                    cod = 2,
                    status = false,
                    msg = e.Message // Mensagem de erro
                };
                // Retorna uma resposta 400 Bad Request
                return BadRequest(resposta);
            }
        }

        // Define um endpoint HTTP POST para criar um novo cargo
        [HttpPost("/membros/")]
        public IActionResult Post_Membros([FromBody] Dictionary<string, Dictionary<string, object>> jsonData) // Método que lida com solicitações POST para "/cargos/"
        {
            try
            {
                // Cria uma instância de middleware para validar curso
                MembroMiddleware MembroMiddleware = new MembroMiddleware();
                // Valida o nome do curso no corpo da requisição
                MembroMiddleware.ValidarNomeMembro(jsonData);

                // Extrai os dados do cargo a partir do JSON fornecido
                Dictionary<string, object> membroData = jsonData["membro"];
                // Obtém o nome do cargo
                string nomeMembro = membroData["nomeMembro"].ToString();
                string email = membroData["email"].ToString();
                // Verifica se o nome fornecido não é um nome de cargo inválido
                MembroMiddleware.IsMembro(email, nomeMembro);
                MembroMiddleware.ValidarEmailMembro(email);
                // Cria uma nova instância do objeto Cargo e atribui o nome do cargo
                Membro membro = new Membro();
                membro.NomeMembro = nomeMembro;
                membro.Email = email;
                // Tenta criar o novo cargo chamando o método Create()
                if (membro.Create() == false) // Verifica se o método Create() falhou
                {
                    // Cria uma resposta de erro
                    object resposta = new
                    {
                        cod = 2,
                        status = false,
                        msg = "Erro ao salvar membro" // Mensagem de erro
                    };
                    // Retorna uma resposta de erro 500 Internal Server Error
                    return StatusCode(500, resposta);
                }
                else
                {
                    // Cria uma resposta de sucesso
                    object resposta = new
                    {
                        cod = 1,
                        status = true,
                        msg = "Membro criado com sucesso", // Mensagem de sucesso
                        membro = membro // Inclui o cargo criado na resposta
                    };

                    // Retorna a resposta com status 200 OK
                    return Ok(resposta);
                }
            }
            catch (Exception e) // Captura qualquer exceção que possa ocorrer
            {
                // Cria uma resposta de erro com a mensagem da exceção
                object resposta = new
                {
                    cod = 3,
                    status = false,
                    msg = e.Message // Mensagem de erro
                };
                // Retorna uma resposta 400 Bad Request
                return BadRequest(resposta);
            }
        }


        // Define um endpoint HTTP PUT para atualizar um cargo existente
        [HttpPut("/membros/{id}")]
        public IActionResult Put_Membros(int id, [FromBody] Dictionary<string, Dictionary<string, object>> jsonData) // Método que lida com solicitações PUT para "/cargos/{id}"
        {
            try
            {
                // Obtém o cabeçalho de autorização da requisição
                // Cria uma instância de middleware para validar curso
                MembroMiddleware MembroMiddleware = new MembroMiddleware();
                // Valida o nome do curso no corpo da requisição
                MembroMiddleware.ValidarNomeMembro(jsonData);

                // Extrai os dados do cargo a partir do JSON fornecido
                Dictionary<string, object> membroData = jsonData["membro"];
                // Obtém o nome do cargo
                string nomeMembro = membroData["nomeMembro"].ToString();
                string email = membroData["email"].ToString();

                // Verifica se o nome fornecido não é um nome de cargo inválido
                MembroMiddleware.IsMembro(email, nomeMembro);
                MembroMiddleware.ValidarEmailMembro(email);

                // Cria uma nova instância do objeto Cargo e atribui o nome do cargo
                Membro membro = new Membro();
                membro.IdMembro = (uint)id; // Define o ID do cargo a ser atualizado
                membro.NomeMembro = nomeMembro; // Atribui o nome do cargo
                membro.Email = email;
                // Tenta atualizar o cargo chamando o método Update()
                if (membro.Update() == false) // Verifica se o método Update() falhou
                {
                    object resposta = new
                    {
                        cod = 2,
                        status = false,
                        msg = "Erro ao atualizar membro."   
                    };
                    // Retorna uma resposta de erro 500 Internal Server Error
                    return StatusCode(500, resposta);
                }
                else
                {
                    // Cria uma resposta de sucesso
                    object resposta = new
                    {
                        cod = 1,
                        status = true,
                        msg = "Membro atualizado com sucesso", // Mensagem de sucesso
                        membro = membro // Inclui o cargo atualizado na resposta
                    };

                    // Retorna a resposta com status 200 OK
                    return Ok(resposta);
                }
            }
            catch (Exception e) // Captura qualquer exceção que possa ocorrer
            {
                // Cria uma resposta de erro com a mensagem da exceção
                object resposta = new
                {
                    cod = 3,
                    status = false,
                    msg = e.Message // Mensagem de erro
                };
                // Retorna uma resposta 400 Bad Request
                return BadRequest(resposta);
            }
        }
         [HttpDelete("/membros/{idMembro}")]
        public IActionResult Delete_Membros(uint idMembro) // Método que lida com solicitações GET para "/cargos/{idCargo}/"
        {
            try
            {
                // Cria uma nova instância do objeto Cargo
                Membro objMembro = new Membro();
                // Atribui o ID do cargo que foi passado pela rota
                objMembro.IdMembro = idMembro;
                bool podeExcluir = objMembro.Delete();
                if (podeExcluir == true){
                // Cria uma resposta contendo o cargo retornado pelo método ReadById()
                    object resposta = new
                    {
                        cod = 1,
                        msg = "Membro excluido com sucesso",
                        status = true
                    };
                    // Retorna a resposta com status 200 OK
                    return Ok(resposta);
                } else {
                    object resposta = new
                    {
                        cod = 2,
                        msg = "Não foi possível excluir membro",
                        status = false
                    };
                    // Retorna a resposta com status 200 OK
                    return Ok(resposta);
                }
            } catch (Exception e) // Captura qualquer exceção que possa ocorrer
            {
                // Cria uma resposta de erro com a mensagem da exceção
                object resposta = new
                {
                    cod = 3,
                    status = false,
                    msg = e.Message // Mensagem de erro
                };
                return BadRequest(resposta);
            }
        }
    }
}