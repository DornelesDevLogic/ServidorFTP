import React, { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { handleDeleteClient } from './api';

const MUITable = () => {
  interface Client {
    id: number;
    cliente: string;
    porta: number;
    tecnico: string;
    data: string;
  }

  const [clients, setClients] = useState<Client[]>([]);
  const [newClient, setNewClient] = useState<Client>({
    id: 0,
    cliente: '',
    porta: 0,
    tecnico: '',
    data: ''
  });
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [portaEmUso, setPortaEmUso] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const fetchClients = async () => {
    try {
      const response = await fetch('http://185.21.252.205:3010/api/buscarDados');
      const data = await response.json();
      setClients(data);
    } catch (error) {
      console.error('Erro ao carregar clientes:', error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewClient(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleDateChange = (date: Date | null) => {
    const formattedDate = date ? date.toISOString().split('T')[0] : '';
    setNewClient(prevState => ({
      ...prevState,
      data: formattedDate
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      // Verifica se a porta já está em uso na lista de clientes atual
      const portaEmUso = clients.some(client => client.porta === newClient.porta);
      console.log('Porta em uso:', portaEmUso);
      if (portaEmUso) {
        setPortaEmUso(true);
        setErrorMessage('A porta já está em uso. Escolha outra porta.');
        return;
      }

      // Atualiza a lista de clientes
      await fetchClients();

      const response = await fetch('http://185.21.252.205:3010/api/adicionarDados', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newClient)
      });
      if (response.ok) {
        setNewClient({
          id: 0,
          cliente: '',
          porta: 0,
          tecnico: '',
          data: ''
        });
        setShowSuccessMessage(true);
        setTimeout(() => {
          setShowSuccessMessage(false);
        }, 4000);
        fetchClients(); // Busca os novos dados do banco de dados
      } else {
        console.error('Erro ao enviar novo cliente:', response.statusText);
        setErrorMessage('Erro ao enviar novo cliente: ' + response.statusText);
      }
    } catch (error) {
      console.error('Erro ao enviar novo cliente:', error);
      setErrorMessage('Erro ao enviar novo cliente: ' + error.message);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const deleted = await handleDeleteClient(id); // Chama a função de exclusão
      if (deleted) {
        // Se a exclusão for bem-sucedida, atualize a lista de clientes
        await fetchClients();
      } else {
        // Caso contrário, mostre uma mensagem de erro ou trate o erro de outra forma
        console.error('Erro ao excluir cliente');
      }
    } catch (error) {
      console.error('Erro ao excluir cliente:', error);
    }
  };

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Typography variant='h5'>
          Lista de clientes SSH
        </Typography>
        <Typography variant='body2'>Aqui estão os clientes SSH registrados:</Typography>

        <ul>
          {clients.sort((a, b) => a.porta - b.porta).map(client => (
            <li key={client.id}>
              <div className="clientItem">
                <span>
                  Porta {client.porta} - Cliente: {client.cliente} - Técnico: {client.tecnico} - Data {client.data}
                </span>
                <button onClick={() => handleDelete(client.id)}>Excluir</button>
              </div>
            </li>
          ))}
        </ul>

        <form onSubmit={handleSubmit}>
          <input type="number" name="porta" value={newClient.porta} onChange={handleInputChange} placeholder="Porta" />
          <input type="text" name="cliente" value={newClient.cliente} onChange={handleInputChange} placeholder="Cliente" />
          <input type="text" name="tecnico" value={newClient.tecnico} onChange={handleInputChange} placeholder="Técnico" />
          <DatePicker
            selected={newClient.data ? new Date(newClient.data) : null}
            onChange={date => handleDateChange(date)}
            dateFormat="yyyy-MM-dd"
            placeholderText="Data"
          />
          {portaEmUso && <p> A porta já está em uso. Escolha outra porta.</p>}
          {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
          <button type="submit">Adicionar Porta</button>
        </form>

        {/* Estilizando a mensagem de sucesso */}
        {showSuccessMessage && (
          <div style={{
            backgroundColor: 'green',
            borderRadius: '5px',
            padding: '10px',
            fontSize: '1.2rem',
            margin: '10px 0',
            textAlign: 'center'
          }}>
            Porta cadastrada com sucesso!
          </div>
        )}
      </Grid>
    </Grid>
  );
};

export default MUITable;
