require("dotenv").config()

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000
app.get('/', (req, res)=>{
    res.send("servidor rodando localmente")

})

app.get('/info', (req, res)=>{

    res.json({
    escola:     process.env.ESCOLA,
    curso:      process.env.CURSO,
    professor:  process.env.PROFESSOR,
    ambiente:   process.env.AMBIRENTE,


    })
})
app.get('alunos', (req,res)=>{
    req.json(
        [
            { nome: "Joao"},
            { nome: "Maria"},
            { nome: "Pedro"}

        ]
    )
})


























//aq e para rodar o serve
app.listen(PORT, ()=>{
    console.log(`Rodando em http://localhost:${PORT}`)
})


