
const express = require('express');

const LivroControl = require('../control/LivroControl');

const LivroMiddleware = require('../middleware/LivroMiddleware');
const JWTMiddleware = require('../middleware/JWTMiddleware');

module.exports = class LivroRouter {
    constructor() {
        this._router = express.Router();
        this._jwtMiddleware = new JWTMiddleware();
        this._livroControl = new LivroControl();
        this._livroMiddleware = new LivroMiddleware();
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
            this._livroControl.readAll
        );

        this.router.get('/:id_livro',
            this.jwtMiddleware.validate,
            this._livroControl.readById
        );

        this.router.post('/',
            this._livroMiddleware.validar_Livro_titulo,
            this._livroMiddleware.validar_Livro_autor,
            this._livroMiddleware.isLivro,
            this._livroMiddleware.validar_Livro_email_formato,
            this._livroMiddleware.validar_Livro_anoPublicacao,
            this._livroControl.create
        );

        this.router.delete('/:id_livro',
            this.jwtMiddleware.validate,
            this._livroControl.delete
        );

        this.router.put('/:id_livro',
            this.jwtMiddleware.validate,
            this._livroMiddleware.validar_Livro_titulo,
            this._livroMiddleware.validar_Livro_autor,
            this._livroMiddleware.validar_Livro_email_formato,
            this._livroMiddleware.isLivro,
            this._livroMiddleware.validar_Livro_anoPublicacao,
            this._livroControl.update
        );

        this.router.post('/login',
            this._livroMiddleware.isLivro,
            this._livroMiddleware.validar_Livro_email_formato,
            this._livroControl.login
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
    get livroControl() {
        return this._livroControl;
    }

    // Setter para _cargoControl
    set livroControl(newLivroControl) {
        this._livroControl = newLivroControl;
    }

    // Getter para _cargoMiddleware
    get livroMiddleware() {
        return this._livroMiddleware;
    }

    // Setter para _cargoMiddleware
    set livroMiddleware(newLivroMiddleware) {
        this._livroMiddleware = newLivroMiddleware;
    }
}
