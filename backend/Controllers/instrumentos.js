import {db} from "../db.js";

// GET todos os instrumentos
export const getInstrumentos = (req, res) => {
    const query = 'SELECT * FROM instrumentos';
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro ao buscar os instrumentos'})
        }
        res.json(results);
    });
};

// GET buscar por id
export const getInstrumentosById = (req, res) => {
    const { idinstrumentos } = req.params;
    const query = 'SELECT * FROM instrumentos where idinstrumentos = ?';

    db.query(query, [idinstrumentos], (err, results) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro ao buscar o instrumento.'});
        }
        if (results.length === 0) {
            return res.status(404).json({ mensagem: 'Instrumento não encontrado'});
        }
        res.json(results[0]);
    });
};

// POST adicionar um novo instrumento
export const postInstrumentos = (req, res) => {
    const { tipo, marca, modelo, ano_fabricacao, estado_conservacao, data_ultima_revisao } = req.body;

    if (!tipo || !marca || !modelo) {
        return res.status(400).json({ erro: 'Os campos tipo, marca e modelo são obrigatórios.'});
    }

    const query = `
        INSERT INTO instrumentos
        (tipo, marca, modelo, ano_fabricacao, estado_conservacao, data_ultima_revisao)
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    const valores = [tipo, marca, modelo, ano_fabricacao, estado_conservacao, data_ultima_revisao];

    db.query(query, valores, (err, results) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro ao cadastrar o instrumento.'})
        }
        res.status(201).json({
            mensagem: 'Instrumento cadastrado com sucesso!!',
            idinstrumentos: results.insertId
        });
    });
};

// PUT atualizar um instrumento
export const putInstrumentos = (req, res) => {
    const { idinstrumentos } = req.params;
    const { tipo, marca, modelo, ano_fabricacao, estado_conservacao, data_ultima_revisao } = req.body;

    const query = `
        UPDATE instrumentos
        SET tipo = ?, marca = ?, modelo = ?, ano_fabricacao = ?, estado_conservacao = ?, data_ultima_revisao = ?
        WHERE idinstrumentos = ?
    `;
    const valores = [tipo, marca, modelo, ano_fabricacao, estado_conservacao, data_ultima_revisao, idinstrumentos];

    db.query(query, valores, (err, results) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro ao atualizar o instrumento.'});
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Instrumento não encontrado.'});
        }
        res.json({ mensagem: 'Instrumento atualizado com sucesso!! '});
    });
};

// DELETE remover um instrumento
export const deleteInstrumentos = (req, res) => {
    const { idinstrumentos } = req.params;
    const query = 'DELETE FROM instrumentos WHERE idinstrumentos = ?';

    db.query(query, [idinstrumentos], (err, results) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro ao deletar instrumento.'});
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Instrumento não encontrado.'});
        }
        res.json({ mensagem: 'Instrumento removido com sucesso!!'});
    });
};