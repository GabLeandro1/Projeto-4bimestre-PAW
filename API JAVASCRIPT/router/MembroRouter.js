
const express = require('express');

const MembroControl = require('../control/MembroControl');

const MembroMiddleware = require('../middleware/MembroMiddleware');
const JWTMiddleware = require('../middleware/JWTMiddleware');

module.exports = class MembroRouter {

    constructor() {
        this._router = express.Router();
        this._jwtMiddleware = new JWTMiddleware();
        this._membroControl = new MembroControl();
        this._membroMiddleware = new MembroMiddleware();
    }

    createRoutes() {
 /*        const multer = require('multer');
        const upload = multer({ dest: 'uploads/' }); // Configura o multer para armazenar os arquivos na pasta 'uploads'
        this.router.post('/csv',
            this.jwtMiddleware.validate,
           // upload.single('variavelArquivo'),//nome da variavel definida no javascript ou no insominia
            this.emprestimoControl.createByCSV
        ); */

        this.router.get('/',
            this.jwtMiddleware.validate,
            this._membroControl.readAll
        );

        this.router.get('/:id_membro',
            this.jwtMiddleware.validate,
            this._membroControl.readById
        );

        this.router.post('/',
            this._membroMiddleware.validar_Membro_nomeMembro,
            this._membroMiddleware.validar_Membro_email_formato,
            this._membroMiddleware.isMembro,
            this._membroMiddleware.validar_Membro_email,
            this._membroControl.create
        );

        this.router.delete('/:id_membro',
            this.jwtMiddleware.validate,
            this._membroControl.delete
        );

        this.router.put('/:id_membro',
            this.jwtMiddleware.validate,
            this._membroMiddleware.validar_Membro_nomeMembro,
            this._membroMiddleware.validar_Membro_email_formato,
            this._membroMiddleware.isMembro,
            this._membroMiddleware.validar_Membro_email,
            this._membroControl.update
        );

        this.router.post('/login',
            this._membroMiddleware.isMembro,
            this._membroMiddleware.validar_Membro_email_formato,
            this._membroMiddleware.validar_Membro_email,
            this._membroControl.login
        );

        this.router.post('/json',
            this._membroMiddleware.validar_Membro_nomeMembro,
            this._membroMiddleware.validar_Membro_email_formato,
            this._membroMiddleware.isMembro,
            this._membroMiddleware.validar_Membro_email,
            this._membroControl.create
        );

        return this.router;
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
    get membroControl() {
        return this._membroControl;
    }

    // Setter para _cargoControl
    set membroControl(newMembroControl) {
        this._membroControl = newMembroControl;
    }

    // Getter para _cargoMiddleware
    get membroMiddleware() {
        return this._membroMiddleware;
    }

    // Setter para _cargoMiddleware
    set membroMiddleware(newMembroMiddleware) {
        this._membroMiddleware = newMembroMiddleware;
    }
}
