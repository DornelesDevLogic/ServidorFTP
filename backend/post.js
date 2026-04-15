const express = require('express');
const router = express.Router();
const firebird = require('node-firebird');

// Configurações do banco de dados
const options = {
    host: '10.1.4.194',
    port: 3050,
    database: 'D:\\Projetos\\ServidorFTP\\materio-mui-react-nextjs-admin-template-free-main\\typescript-version\\backend\\LOGICBOXMULTI.FDB',
    user: 'SYSDBA',
    password: 'masterkey'
};

// Função para conectar ao banco de dados
function connectToDatabase(callback) {
    firebird.attach(options, (err, db) => {
        if (err) {
            callback(err, null);
        } else {
            callback(null, db);
        }
    });
}

// Função para incrementar o contador de acessos
function incrementarAcessos(callback) {
    console.log("Chegou no incrementarAcessos")
    connectToDatabase((err, db) => {
        if (err) {
            callback(err);
            return;
        }

        const sql = `UPDATE page_views SET view_count = view_count + 1 WHERE id = 1`; // id pode ser ajustado conforme necessário

        db.query(sql, (err, result) => {
            if (err) {
                callback(err);
            } else {
                callback(null, result);
            }

            db.detach();
        });
    });
}

// Função para encontrar o último ID usado (sua função existente)
function findLastId(callback) {
    connectToDatabase((err, db) => {
        if (err) {
            callback(err, null);
            return;
        }
        const sql = `SELECT MAX(ID) AS LAST_ID FROM SSHLIST`;

        db.query(sql, (err, result) => {
            if (err) {
                callback(err, null);
            } else {
                const lastId = result[0].LAST_ID || 0; 
                callback(null, lastId);
            }

            db.detach();
        });
    });
}

// Função para inserir um novo registro na tabela SSHLIST (sua função existente)
function insertData(cliente, data, porta, tecnico, id, callback) {
    connectToDatabase((err, db) => {
        if (err) {
            callback(err);
            return;
        }

        const sql = `INSERT INTO SSHLIST (ID, CLIENTE, DATA, PORTA, TECNICO) VALUES (?, ?, ?, ?, ?)`;
        const params = [id, cliente, data, porta, tecnico];

        db.query(sql, params, (err, result) => {
            if (err) {
                callback(err);
            } else {
                callback(null, result);
            }

            db.detach();
        });
    });
}

// Função para verificar se a porta já está em uso (sua função existente)
function checkPortExists(porta, callback) {
    connectToDatabase((err, db) => {
        if (err) {
            callback(err, null);
            return;
        }

        const sql = `SELECT COUNT(*) AS PORTAS_EXISTENTES FROM SSHLIST WHERE PORTA = ?`;
        const params = [porta];

        db.query(sql, params, (err, result) => {
            if (err) {
                callback(err, null);
            } else {
                const portasExistentes = result[0].PORTAS_EXISTENTES;
                callback(null, portasExistentes > 0); 
            }

            db.detach();
        });
    });
}

// Rota para incrementar o contador de acessos
router.post('/incrementarAcessos', (req, res) => {
    incrementarAcessos((err, result) => {
        if (err) {
            console.error("Erro ao incrementar acessos:", err);
            res.status(500).send('Erro ao incrementar acessos');
        } else {
            res.status(200).send('Contador de acessos incrementado com sucesso');
        }
    });
});

// Rota para lidar com requisições POST de dados do frontend (sua rota existente)
router.post('/adicionarDados', express.json(), (req, res) => {
    const { cliente, data, porta, tecnico } = req.body;

    checkPortExists(porta, (err, portaEmUso) => {
        if (err) {
            console.error("Erro ao verificar porta:", err);
            res.status(500).send('Erro ao verificar porta');
            return;
        }

        if (portaEmUso) {
            console.log("A porta já está em uso");
            res.status(400).send('Porta em uso');
            return;
        }

        findLastId((err, lastId) => {
            if (err) {
                console.error("Erro ao buscar último ID:", err);
                res.status(500).send('Erro ao buscar último ID');
                return;
            }

            const nextId = lastId + 1;
            
            insertData(cliente, data, porta, tecnico, nextId, (err, result) => {
                if (err) {
                    console.error("Erro ao inserir dados:", err);
                    res.status(500).send('Erro ao inserir dados');
                } else {
                    res.status(200).send('Dados inseridos com sucesso');
                    console.log(lastId);
                }
            });
        });
    });
});

module.exports = router;
