// delete.js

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

// Rota para lidar com requisições DELETE para excluir dados do banco de dados
router.delete('/excluirDados/:id', (req, res) => {
    const id = req.params.id;

    connectToDatabase((err, db) => {
        if (err) {
            console.error("Erro ao conectar ao banco de dados:", err);
            res.status(500).send('Erro ao conectar ao banco de dados');
            return;
        }

        // Consulta SQL para excluir os dados do banco de dados
        const sql = `DELETE FROM SSHLIST WHERE ID = ?`;

        db.query(sql, [id], (err, result) => {
            if (err) {
                console.error("Erro ao excluir dados:", err);
                res.status(500).send('Erro ao excluir dados');
            } else {
                res.status(200).send('Dados excluídos com sucesso');
                console.log("o ID "+id+" Foi excluido")
            }

            // Fecha a conexão com o banco de dados
            db.detach();
        });
    });
});

module.exports = router;
