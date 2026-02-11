const express = require('express');
const path = require('path');  // Módulo para manipular caminhos de arquivo
const EmprestimoRouter = require('./router/EmprestimoRouter.js');
const MembroRouter = require('./router/MembroRouter.js');
const LivroRouter = require('./router/LivroRouter.js');

const app = express();

const portaServico = 8080;

app.use(express.json());

app.use(express.static(path.join(__dirname, 'view'))); // Configura a pasta 'view' como estática

const emprestimoRoteador = new EmprestimoRouter();
const membroRouter = new MembroRouter();
const livroRouter = new LivroRouter();

app.use('/livros',
    livroRouter.createRoutes()
);

app.use('/membros',
    membroRouter.createRoutes()
);

app.use('/emprestimos',
    emprestimoRoteador.createRoutes()
);

// Inicia o servidor, escutando na porta definida, e exibe uma mensagem no console com a URL onde o servidor está rodando.
app.listen(portaServico, function() {
    console.log(`API rodando no endereço: http://localhost:${portaServico}/`);
});

