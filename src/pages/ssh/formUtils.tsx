import { useState } from 'react';

const useFormSubmit = () => {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [portaEmUso, setPortaEmUso] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (clients, newClient, fetchClients) => {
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
  
      const response = await fetch('http://10.1.4.194:3010/api/adicionarDados', {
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

  return { handleSubmit, showSuccessMessage, portaEmUso, errorMessage };
};

export default useFormSubmit;
