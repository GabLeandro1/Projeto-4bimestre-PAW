
const express = require('express');
const EmprestimoControl = require('../control/EmprestimoControl');
const EmprestimoMiddleware = require('../middleware/EmprestimoMiddleware');
const JWTMiddleware = require('../middleware/JWTMiddleware');

module.exports = class EmprestimoRouter {
    constructor() {
        this._router = express.Router();
        this._jwtMiddleware = new JWTMiddleware();
        this._emprestimoControl = new EmprestimoControl();
        this._emprestimoMiddleware = new EmprestimoMiddleware();
    }

    createRoutes() {
/*        const multer = require('multer');
        const upload = multer({ dest: 'uploads/' }); // Configura o multer para armazenar os arquivos na pasta 'uploads'
        this.router.post('/csv',
            this.jwtMiddleware.validate,
           // upload.single('variavelArquivo'),//nome da variavel definida no javascript ou no insominia
            this.emprestimoControl.createByCSV
        ); */

        this._router.get('/',
            this.jwtMiddleware.validate,
            this._emprestimoControl.readAll
        );

        this._router.get('/:id_emprestimo',
            this.jwtMiddleware.validate,
            this._emprestimoControl.readById
        );

        this._router.post('/',
            this._emprestimoMiddleware.validar_Emprestimo_idLivro_vazio,
            this._emprestimoMiddleware.validar_Emprestimo_idMembro_vazio,
            this._emprestimoMiddleware.validar_Emprestimo_email,
            this._emprestimoMiddleware.validar_Emprestimo_email_formato,
            this._emprestimoMiddleware.validar_Emprestimo_dataEmprestimo,
            this._emprestimoMiddleware.validar_Emprestimo_dataDevolucao,
            this._emprestimoMiddleware.isEmprestimo,
            this._emprestimoMiddleware.validar_Emprestimo_idMembro,
            this._emprestimoMiddleware.validar_Emprestimo_idLivro,
            this._emprestimoControl.create,
        );

        this._router.delete('/:id_emprestimo',
            this.jwtMiddleware.validate,
            this._emprestimoControl.delete
        );

        this._router.put('/:id_emprestimo',
            this.jwtMiddleware.validate,
            this._emprestimoMiddleware.validar_Emprestimo_idLivro_vazio,
            this._emprestimoMiddleware.validar_Emprestimo_email,
            this._emprestimoMiddleware.validar_Emprestimo_idMembro_vazio,
            this._emprestimoMiddleware.validar_Emprestimo_email_formato,
            this._emprestimoMiddleware.validar_Emprestimo_dataEmprestimo,
            this._emprestimoMiddleware.validar_Emprestimo_dataDevolucao,
            this._emprestimoMiddleware.isEmprestimo,
            this._emprestimoMiddleware.validar_Emprestimo_idMembro,
            this._emprestimoMiddleware.validar_Emprestimo_idLivro,
            this._emprestimoControl.update
        );

        this._router.post('/login',
            this._emprestimoMiddleware.validar_Emprestimo_email,
            this._emprestimoMiddleware.validar_Emprestimo_email_formato,
            this._emprestimoMiddleware.isEmprestimo,
            this._emprestimoControl.login
        );

        return this._router;
    }

    get router() {
        return this._router;
    }

    // Setter para _router
    set router(newRouter) {
        this._router = newRouter;
    }

    // Getter para _jwtMiddleware
    get jwtMiddleware() {
        return this._jwtMiddleware;
    }

    // Setter para _jwtMiddleware
    set jwtMiddleware(newJwtMiddleware) {
        this._jwtMiddleware = newJwtMiddleware;
    }

    // Getter para _cargoControl
    get emprestimoControl() {
        return this._emprestimoControl;
    }

    // Setter para _cargoControl
    set emprestimoControl(newEmprestimoControl) {
        this._emprestimoControl = newEmprestimoControl;
    }

    // Getter para _cargoMiddleware
    get emprestimoMiddleware() {
        return this._emprestimoMiddleware;
    }

    // Setter para _cargoMiddleware
    set emprestimoMiddleware(newEmprestimoMiddleware) {
        this._emprestimoMiddleware = newEmprestimoMiddleware;
    }
}