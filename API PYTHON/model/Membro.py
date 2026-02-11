from model.Banco import Banco
from mysql.connector import Error

class Membro:
    def __init__(self):
     
        self._idMembro = None
        self._nomeMembro = None
        self._email = None

    def create(self):
        conexao = Banco.getConexao()
        if conexao:
            try:
                cursor = conexao.cursor()
                sql = "INSERT INTO Membro (nome, email) VALUES(%s, %s)"
                cursor.execute(sql, (self.nomeMembro, self.email))
                conexao.commit()
                self.idMembro = cursor.lastrowid  
                return self.idMembro
            except Error as e:
                print(f"Erro ao criar membro: {e}")
                raise ValueError("Ocorreu um erro ao cadastrar o membro")
            finally:
                cursor.close()

    def readAll(self):
        conexao = Banco.getConexao()
        if conexao:
            try:
                cursor = conexao.cursor(dictionary=True)
                sql = "SELECT * FROM Membro ORDER BY nome"
                cursor.execute(sql)
                return cursor.fetchall()
            except Error as e:
                print(f"Erro ao obter membros: {e}")
                raise ValueError("Ocorreu um erro ao selecionar todos os membros")
            finally:
                cursor.close()

    def readMembroById(self):
        conexao = Banco.getConexao()
        if conexao:
            try:
                cursor = conexao.cursor(dictionary=True)
                sql = "SELECT * FROM Membro WHERE id_membro = %s"
                cursor.execute(sql, (self.idMembro,))
                linhaRespostaSQL = cursor.fetchone()
                if linhaRespostaSQL:
                    self.idCargo = linhaRespostaSQL['id_membro']
                    self.nomeCargo = linhaRespostaSQL['nome']
                    self.email = linhaRespostaSQL['email']
                return linhaRespostaSQL
            except Error as e:
                print(f"Erro ao obter membro por ID: {e}")
                return None
            finally:
                cursor.close()

    def update(self):
        conexao = Banco.getConexao()
        if conexao:
            try:
                cursor = conexao.cursor()
                sql = "UPDATE Membro SET nome = %s, email = %s WHERE id_membro = %s"
                cursor.execute(sql, (self.nomeMembro, self.email, self.idMembro))
                conexao.commit()
                return cursor.rowcount
            except Error as e:
                print(f"Erro ao atualizar membro: {e}")
                raise ValueError("Erro ao atualizar o membro.")
            finally:
                cursor.close()
                
    def isMembro(self):
        conexao = Banco.getConexao()
        if conexao:
            try:
                cursor = conexao.cursor(dictionary=True)
                sql = "SELECT count(*) as qtd FROM Membro WHERE email = %s OR nome = %s"
                cursor.execute(sql, (self.email, self.nomeMembro))
                linhaRespostaSQL = cursor.fetchone()
                if 'qtd' in linhaRespostaSQL:
                    return linhaRespostaSQL['qtd'] >= 1
                else:
                    print("Erro: 'qtd' não encontrado na resposta SQL.")
                    return False
            except Error as e:
                print(f"Erro ao verificar membro: {e}")
                raise ValueError("Erro ao verificar o membro.")
            finally:
                cursor.close()

    def delete(self):
        conexao = Banco.getConexao()
        if conexao:
            try:
                cursor = conexao.cursor()
                sql = "DELETE FROM Membro WHERE id_membro = %s"
                cursor.execute(sql, (self.idMembro,))
                conexao.commit()
                qtdExcluidos = cursor.rowcount
                return qtdExcluidos
            except Error as e:
                print(f"Erro ao deletar membros: {e}")
                return None
            finally:
                cursor.close()

    @property
    def idMembro(self):
        return self._idMembro

    @idMembro.setter
    def idMembro(self, value):
        self._idMembro = value

    @property
    def nomeMembro(self):
        return self._nomeMembro

    @nomeMembro.setter
    def nomeMembro(self, value):
        self._nomeMembro = value

    @property
    def email(self):
        return self._email

    @email.setter
    def email(self, value):
        self._email = value