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

// Rota para lidar com requisições GET para buscar dados do banco de dados
router.get('/buscarDados', (req, res) => {
    console.log("chegou getRoutes");
    connectToDatabase((err, db) => {
        if (err) {
            console.error("Erro ao conectar ao banco de dados:", err);
            res.status(500).send('Erro ao conectar ao banco de dados');
            return;
        }

        // Consulta SQL para buscar os dados do banco de dados
        const sql = `SELECT * FROM SSHLIST`;

        db.query(sql, (err, result) => {
            if (err) {
                console.error("Erro ao buscar dados:", err);
                res.status(500).send('Erro ao buscar dados');
            } else {
                // Transformação dos dados
                const formattedData = result.map(item => ({
                    id: item.ID,
                    cliente: item.CLIENTE.trim(),
                    porta: item.PORTA,
                    tecnico: item.TECNICO.trim(),
                    data: new Date(item.DATA).toLocaleDateString(),
                }));

                res.status(200).json(formattedData); // Envia os dados de volta para o front-end como JSON
            }

            // Fecha a conexão com o banco de dados
            db.detach();
        });
    });
});

// Rota para incrementar a contagem de visualizações
router.post('/incrementarContagem/:pageName', (req, res) => {
    const pageName = req.params.pageName;

    connectToDatabase((err, db) => {
        if (err) {
            console.error("Erro ao conectar ao banco de dados:", err);
            res.status(500).send('Erro ao conectar ao banco de dados');
            return;
        }

        // Consulta SQL para incrementar a contagem de visualizações
        const sql = `
            INSERT INTO page_views (page_name, view_count)
            VALUES (?, 1)
            ON CONFLICT (page_name)
            DO UPDATE SET view_count = view_count + 1;
        `;

        db.query(sql, [pageName], (err) => {
            if (err) {
                console.error("Erro ao incrementar contagem:", err);
                res.status(500).send('Erro ao incrementar contagem');
            } else {
                res.status(200).send('Contagem de visualizações incrementada com sucesso');
            }

            // Fecha a conexão com o banco de dados
            db.detach();
        });
    });
});

// Rota para obter a contagem de visualizações
router.get('/contagem/:pageName', (req, res) => {
    const pageName = req.params.pageName; // Recebe o nome da página a partir da URL
    console.log(`Consultando contagem para a página: ${pageName}`);

    connectToDatabase((err, db) => {
        if (err) {
            console.error("Erro ao conectar ao banco de dados:", err);
            res.status(500).send('Erro ao conectar ao banco de dados');
            return;
        }

        // Consulta SQL para obter a contagem de visualizações
        const sql = `SELECT view_count FROM page_views WHERE id = 1`; // Aqui você pode ajustar se precisar usar o nome da página

        console.log(`Executando SQL: ${sql}`);

        db.query(sql, (err, result) => {
            if (err) {
                console.error("Erro ao buscar contagem:", err);
                res.status(500).send('Erro ao buscar contagem');
            } else {
                console.log(`Resultado da consulta: ${JSON.stringify(result)}`);
                if (result.length > 0) {
                    res.status(200).json({ view_count: result[0].VIEW_COUNT }); // Ajuste para retornar o campo correto
                } else {
                    res.status(404).send('Página não encontrada');
                }
            }

            // Fecha a conexão com o banco de dados
            db.detach();
        });
    });
});




module.exports = router;
