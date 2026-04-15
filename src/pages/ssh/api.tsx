const handleDeleteClient = async (id) => {
    try {
      const response = await fetch(`http://185.21.252.205:3010/api/excluirDados/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        return true; // Indica que a exclusão foi bem-sucedida
      } else {
        console.error('Erro ao excluir cliente:', response.statusText);
        return false; // Indica que houve um erro na exclusão
      }
    } catch (error) {
      console.error('Erro ao excluir cliente:', error);
      return false; // Indica que houve um erro na exclusão
    }
  };
  
  export { handleDeleteClient };
  