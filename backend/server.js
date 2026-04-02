//importação das bibliotecas

//framework para criar o servidor e gerenciar as rotas 
const express = require("express");

//driver para permitir a comunicação com o banco MYSQL 
const mysql = require("mysql2");

//liberação de acesso de frontend ao backend 
const cors = require("cors");

const app = express();
//Ativa o CORS para evitar bloqueios de segurança entre portas diferentes
app.use(cors());

//confgura o servidor para entender os dados enviados no formato JSON 
app.use(express.json());
//Configuração da conexão de Banco de dados
const mysql = require("mysql2")

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "sistema_auth"
})

db.connect(err => {
    if(err){
        console.log("Erro:", err)
    } else {
        console.log("Banco conectado")
    }
})

//Estabelecer a conexão com o banco de dados 
db.connect(err => {
    if(err){
        console.error("Erro ao conectar ao MYSQL :", err);
        return;
    }
    console.log("Conectado ao MYSQL com sucesso ");
});

//ROTAS DO SISTEMA

//ROTA: Listar usuarios
app.get(' /usuarios', (req, res) => {  
    // Comando SQL para buscar todos os usarios
  db.query("SELECT * FROM usuarios", (err, result) => {
    //Retorna o erro se  houver falha no SQL 
    if(err) return res.status(500).send (err);
    //Encia a lista de usuarios em formato JSON para frontend
    res.json(result);
  });   
});

//ROTA: Cadrastrar usuario (MÉTODO POST)
app.post('/usuarios', (req, res)=> {
    //Captura os dados enviados pelo formulário
    const {nome, email} = req.body;
//O ponto de interrogação evita os ataques de SQL Injection, tornando o código mais seguro 
    const sql= "INSERT INTO usuarios(nome, email) VALUES (?, ?)";
    db.query(sql, [nome, email], (err) => {
        if(err) return res.status(500).send (err);
        //Mensagen exibida de cadrastro 
        res.json ({ message: " Cadrastro concluido com sucesso"});
    });
});

//Rota: Listrar tarefas com JOIN (Método Get)
app.get(' /tarefas', (req, res) => { 
    const sql = `SELECT  t.*,  u.nome as usuario_nome FROM tarefas t JOIN usuarios u ON t.id_usuario = u.id_usuario`;
    db.query(sql, (err, result )=> {
     if(err) return res.status(500).send (err);
      res.json(result);   
    }) ;
  }); 
  //Cadrastrar Tarefas (Metodo POST)
  app.post('/tarefas', (req, res)=> {
    const {id_usuario, descricao, setor, prioridade} = req.body;
    // Por padrao , toda tarefa nova começa com status "a fazer"
    const sql= "INSERT INTO tarefas(id_usuario, descricao, setor, prioridade, status_tarefa) VALUES (?, ?, ?, ? , 'a fazer')";
    db.query(sql, [id_usuario, descricao, setor, prioridade], (err) => {
        if(err) return res.status(500).send(err);
    
        res.json ({ message: " Cadrastro concluido com sucesso"});
    });
});
// roTa: Atualizar Status da tarefa (metodo PUT)
app.put('/tarefas/:id', (req, res)=> {
    const {status} = req.body;
    //captura do ID da tarefa vindo pelo URL
    const id = req.params.id;
    db.query("UPDATE tarefas SET status_tarefa = ? WHERE id_tarefa = ?", [status, id], (err)=> {
        if(err) return res.status(500).send(err);
           res.json ({ message: "Status Atualizado"});
    });

});


// rota: Excluir tarefa (Metodo delete)
app.put("/tarefas/:id", (req, res)=> {
const id_usuario = req.params.id_usuario;
db.query("DELETE FROM tarefas WHERE id_tarefa = ?", [id_usuario], (err) => {
     if(err) return res.status(500).send(err);
           res.json ({ message: "Excluido com sucesso"});
}); 
});
//Define em qual porta o servidor vai "escutar" as requisições
app.listen(3000, () => console.log("Servidor rodando em http:localhost:3000"));


