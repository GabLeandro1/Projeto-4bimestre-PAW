import mysql.connector
from mysql.connector import Error

class Banco:
    HOST = '127.0.0.1'
    USER = 'root'
    PWD = ''
    DB = 'Biblioteca2'
    PORT = 3306
    CONEXAO = None
    
    @staticmethod
    def conectar():
        if Banco.CONEXAO is None:
            try:
                Banco.CONEXAO = mysql.connector.connect(
                    host=Banco.HOST,
                    user=Banco.USER,
                    password=Banco.PWD,
                    database=Banco.DB,
                    port=Banco.PORT
                )
                print("Conexão com o banco de dados estabelecida")
            except Error as err:
                obj_resposta = {
                    'cod': 1,
                    'msg': "Erro ao conectar no banco",
                    'erro': str(err)
                }
                print(obj_resposta) 
                exit(1) 

    @staticmethod
    def getConexao():
        if Banco.CONEXAO is None:
            Banco.conectar()
        return Banco.CONEXAO

