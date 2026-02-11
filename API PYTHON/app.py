from flask import Flask, jsonify, request
from control.MembroController import MembroController
from model.Membro import Membro 
app = Flask("rest_api")

def handle_validation_error(e):
    return jsonify({"status" : False, "erro": str(e)}), 400

@app.route('/membros/', methods=['GET'])
def readAll():
    try:
        membroController = MembroController()
        return membroController.read_all()
    except ValueError as e:
        return handle_validation_error(e)
@app.route('/membros/<int:id>', methods=['GET'])
def readById(id):
    try:
        objMembroController = MembroController()
        objMembroController.membro.idMembro = id
        return objMembroController.read_by_id()
    except ValueError as e:
        return handle_validation_error(e)
@app.route('/membros/', methods=['POST'])
def create():
    try:
        body = request.get_json()
        objMembroController = MembroController()
        objMembroController.membro.nomeMembro = body['membro']['nomeMembro']
        objMembroController.membro.email = body['membro']['email']
        return objMembroController.create_control()
    except ValueError as e:
        return handle_validation_error(e)

@app.route('/membros/<int:id>', methods=['PUT'])
def update(id):
    try:
        body = request.get_json()
        objMembroController = MembroController()
        objMembroController.membro.nomeMembro = body['membro']['nomeMembro']
        objMembroController.membro.email = body['membro']['email']
        objMembroController.membro.idMembro = id
        return objMembroController.update()
    except ValueError as e:
        return handle_validation_error(e)
    
@app.route('/membros/<int:id>', methods=['DELETE'])
def delete(id):
    try:
        objMembroController = MembroController()
        objMembroController.membro.idMembro = id
        membrosExcluidos = objMembroController.delete()
        if membrosExcluidos:
            return jsonify({"msg": "Membro deletado com sucesso"}), 200
        else:
            return jsonify({"msg": "Membro não encontrado"}), 404
    except ValueError as e:
        return handle_validation_error(e)

app.run(host='0.0.0.0', port=8080)