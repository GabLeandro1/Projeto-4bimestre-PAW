from flask import jsonify
from model.Membro import Membro
class MembroController:
    def __init__(self):
        self._membro = Membro()
    def validar_nomeMembro(self):
        if len(self._membro.nomeMembro) == 0:
            raise ValueError("O nome do membro não pode ser vazio")
        if len(self._membro.nomeMembro) < 3:
            raise ValueError("O nome do membro não pode ser vazio e deve ter pelo menos 3 caracteres")

    def validar_emailMembro(self):
        if len(self._membro.email) == 0:
            raise ValueError("O email do membro não pode ser vazio")
    def isMembro(self):
        if self._membro.isMembro() == True:
            raise ValueError(f"Já existe membro cadastrado com o email ou nome fornecido")
    def read_all(self):
        membros = self._membro.readAll()
        if membros is not None:
            objResposta = {
                'cod' : 1,
                'status': True,
                'msg' : "Membros encontrados com sucesso",
                'membros' : membros
            }
            return jsonify(objResposta), 200
        else:
            objResposta = {
                'cod' : 2,
                'status': False,
                'msg' : "Não foi possível obter os membros"
            }
            return jsonify({objResposta}), 500  
    def read_by_id(self):
        membro_data = self._membro.readMembroById()
        if membro_data:
            objResposta = {
                'cod' : 1,
                'status': True,
                'msg' : "Membros com o id específico encontrado com sucesso",
                'membros' : membro_data
            }
            return jsonify(objResposta), 200
        else:
            objResposta = {
                'cod' : 2,
                'status': False,
                'msg' : "Não foi possível obter o membro com o id específico"
            }
            return jsonify(objResposta), 404
    def create_control(self):
        self.validar_nomeMembro()  
        self.validar_emailMembro()
        self.isMembro()
        id_novo_membro = self._membro.create()  
        if id_novo_membro:
            objResposta = {
                'cod' : 1,
                'status': True,
                'msg' : "Membro cadastrado com sucesso"
            }
            return jsonify(objResposta), 201
        else:
            objResposta = {
                'cod' : 2,
                'status': False,
                'msg' : "Não foi possível cadastrar o membro"
            }
            return jsonify(objResposta), 500
    def update(self):
        self.validar_emailMembro()
        self.validar_nomeMembro() 
        self.isMembro()
        id_novo_membro = self._membro.update() 
        if id_novo_membro:
            objResposta = {
                'cod' : 1,
                'status': True,
                'msg' : "Membro atualizado com sucesso"
            }
            return jsonify(objResposta), 200
        else:
            objResposta = {
                'cod' : 2,
                'status': False,
                'msg' : "Não foi possivel atualizar o membro"
            }
            return jsonify(objResposta), 500


    def delete(self):
        linhas_afetadas = self._membro.delete()  
        if linhas_afetadas:
            objResposta = {
                'cod' : 1,
                'status': True,
                'msg' : "Membro excluído com sucesso"
            }
            return jsonify(objResposta), 200
        else:
            objResposta = {
                'cod' : 2,
                'status': False,
                'msg' : "Membro não encontrado"
            }
            return jsonify(objResposta), 404

    @property
    def membro(self):
        return self._membro

    @membro.setter
    def membro(self, value):
        self._membro = value
