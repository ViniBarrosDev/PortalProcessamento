const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Servidor funcionando!' });
});

app.post('/api/execute-script', (req, res) => {
  console.log('Recebida requisição para executar script');
  const scriptPath = path.join(__dirname, 'src', 'import', 'EnvioT.py');
  console.log('Caminho do script:', scriptPath);

  exec(`python "${scriptPath}"`, { encoding: 'utf8' }, (error, stdout, stderr) => {
    console.log('Execução concluída');
    console.log('Error:', error);
    console.log('Stdout length:', stdout.length);
    console.log('Stderr:', stderr);

    if (error) {
      console.error(`Erro ao executar script: ${error}`);
      return res.status(500).json({
        success: false,
        error: error.message,
        output: stdout || stderr
      });
    }

    res.json({
      success: true,
      output: stdout
    });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
