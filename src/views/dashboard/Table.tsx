// ** MUI Imports
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import { useEffect, useState } from 'react'; // Importando useEffect e useState
// ** Types Imports
import { ThemeColor } from 'src/@core/layouts/types';

interface RowType {
  age: number;
  name: string;
  date: string;
  email: string;
  salary: string;
  status: string;
  designation: string;
}

interface StatusObj {
  [key: string]: {
    color: ThemeColor;
  };
}

const rows: RowType[] = [
  {
    age: 27,
    status: 'current',
    date: '09/27/2018',
    name: 'Sally Quinn',
    salary: '',
    email: 'eebsworth2m@sbwire.com',
    designation: 'Human Resources Assistant'
  }
];

// Definição dos arquivos e impressoras
const files = [
  { name: 'Master Remote', path: '/arquivos/SuporteLogicboxInstaller.exe' },
  { name: 'TeamViewer 12', path: '/arquivos/TeamViewer_Setup.exe' },
  { name: 'TeamViewer 12 Portable', path: '/arquivos/TeamViewerPortable.rar' },
  { name: 'TeamViewer 12 Quick support', path: '/arquivos/TeamViewerQS.exe' },
  { name: 'AnyDesk ', path: '/arquivos/AnyDesk2).exe' },
  { name: 'FISCAL Limpa 02/10/25', path: '/arquivos/Fiscal.rar' },
  { name: 'Banco Cep Novo', path: '/arquivos/CEP.rar' },
  { name: 'Balança teste', path: '/arquivos/BalancaTeste.exe' },
  { name: 'Balança teste Toledo ', path: '/arquivos/TestaBalancaToledo.exe' },
  { name: 'Logidoc API data 14/04/2025', path: '/arquivos/Logidoc_API.zip' },
  { name: 'Coletor APK 2.4.2 ', path: '/arquivos/coletor_2_4_2.apk' },
  { name: 'Força de vendas APK 3.4.1 ', path: '/arquivos/fdv_3_4_1.apk' },
  { name: 'Banco Limpo ', path: '/arquivos/LOGICBOXMULTI.FDB' },
  { name: 'Winrar 64 Bits ', path: '/arquivos/2winrar-x64-621br.exe' },
  { name: 'Winrar 32 Bits ', path: '/arquivos/winrar-x32-622.exe' }


]

const impressoras = [
  { name: 'ELGIN I 9 DRIVER', path: '/arquivos/ELGIN Printer Driver_v-1.7.6.rar' },
  { name: 'ELGIN I 9 UTILITY', path: '/arquivos/ELGIN_i9_Utility_Setup V1.2.2.31.rar' },
  { name: 'BEMATECH 4200', path: '/arquivos/1ºPrimeiroBematechUserSoftware v2.7.0.zip' },
  { name: 'BEMATECH 4200 spooler', path: '/arquivos/BematechSpoolerDrivers_x64_v5.0.0.4.exe' },
  { name: 'EPSON TMT20X', path: '/arquivos/EpsonTM20X.rar' },
  { name: 'EPSON TMT20', path: '/arquivos/TMUSB400c.rar' },
  { name: 'DR800', path: '/arquivos/INSTALAÇÃODR800.rar' },
  { name: 'ARGOX', path: '/arquivos/@Argox_Driver_USB_2020.4_M-0.rar' },
  { name: 'Elgin L42', path: '/arquivos/ELGIN_2020.2.exe' },
  { name: 'Elgin L42 pro full ', path: '/arquivos/imgCardL42PROFULL.exe' },
  { name: 'Driver Elgin L42 DT ', path: '/arquivos/DriverLD42dt.exe' },
  { name: 'Software Elgin L42 DT ', path: '/arquivos/software-elgin-utility-l42-dt.zip' },


]

const pinpads = [
  { name: 'GERTEC PPC930', path: '/arquivos/@Gertec-Full-Installer_2.2.2.0homologadoppc930.zip' },
  { name: 'Sagat Gertec Teste', path: '/arquivos/SoftwareTestedeComunicaçãoSAGAT.exe' },
  { name: 'LANE 3000', path: '/arquivos/Ingenico_USB_DRIVERS_3.32.zip' },
  { name: 'Ingenico IPP320', path: '/arquivos/driver-pinpad-ingenico-ipp320.zip' }

]

const outros = [
  { name: 'OFFICE 2013', path: '/arquivos/pt_office_professional_plus_2013_x64_VL.zip' },
  { name: 'Ativador Senha:brasil2010', path: '/arquivos/KMSpico_Setup.rar' },
  { name: 'OpenVpn', path: '/arquivos/openvpn-install-2.3.6-I603-x86_64-Installer (64-bit)-WindowsVistaandlater.exe' },
  { name: 'K-LITE CODEC', path: '/arquivos/K-Lite_Codec_Pack_1785_Mega.exe' },
  { name: 'Crystal Info', path: '/arquivos/CrystalDiskInfo9_2_2 (1).exe' },
  { name: 'Windows Defender Disable password sordum ', path: '/arquivos/8xyz8.rar' },

]
const statusObj: StatusObj = {
  applied: { color: 'info' },
  rejected: { color: 'error' },
  current: { color: 'primary' },
  resigned: { color: 'warning' },
  professional: { color: 'success' }
};

const DashboardTable = () => {
  const [contadorAcessos, setContadorAcessos] = useState<number>(0); // Estado para o contador
  const [viewCount, setViewCount] = useState<number>(0); // Estado para a contagem de visualizações

  useEffect(() => {
    const incrementarAcessos = async () => {
      try {
        const response = await fetch('http://185.21.252.205:3010/api/incrementarAcessos', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Erro ao incrementar acessos');
        }

        // Atualiza o contador após a chamada da API
        const data = await response.json(); // Supondo que a API retorna o novo valor do contador
        setContadorAcessos(data.contador); // Atualiza o estado com o valor do contador
        console.log('Contador de acessos incrementado com sucesso');
      } catch (error) {
        console.error(error);
      }
    };

    const obterContagemDeVisualizacoes = async () => {
      try {
        const response = await fetch('http://185.21.252.205:3010/api/contagem/home'); // Altere 'home' para o nome da página conforme necessário
        if (!response.ok) {
          throw new Error('Erro ao obter contagem de visualizações');
        }
        const data = await response.json();
        setViewCount(data.view_count); // Atualiza o estado com a contagem de visualizações
      } catch (error) {
        console.error(error);
      }
    };

    incrementarAcessos(); // Chamada para incrementar acessos
    obterContagemDeVisualizacoes(); // Chamada para obter a contagem de visualizações
  }, []); // O array vazio garante que a função seja chamada apenas uma vez ao montar o componente

  return (
    <Card>
      <TableContainer>
        <Table sx={{ minWidth: 950 }} aria-label='table in dashboard'>
          <TableHead>
            <h1>   Bem Vindo</h1>
            <h5 style={{ margin: '25px' }}>Usuario Numero: {viewCount}</h5> {/* Exibindo a contagem de visualizações */}
            <h3 style={{ margin: '25px' }}>422 985 451</h3>          
            <br />
            <a href='https://www.dwservice.net/'>    DWSService</a>
            <a href='https://github.com/rustdesk/rustdesk/releases/download/1.3.1/rustdesk-1.3.1-x86_64.exe'>    RustDesk</a>
            <h2>   Arquivos para Download</h2>
            <ul>
              {files.map(file => (
                <li key={file.name}>
                  <a href={file.path} download>
                    {file.name}
                  </a>
                  
                </li>
              ))}
            </ul>
            <h2 style={{ margin: '25px' }}>Impressoras</h2>
            <ul>
              {impressoras.map(impressora => (
                <li key={impressora.name}>
                  <a href={impressora.path} download>
                    {impressora.name}
                  </a>
                </li>
              ))}
            </ul>
            <h2 style={{ margin: '25px' }}>Pinpad</h2>
            <ul>
              {pinpads.map(pinpad => (
                <li key={pinpad.name}>
                  <a href={pinpad.path} download>
                    {pinpad.name}
                  </a>
                </li>
              ))}
              <br />
              <br></br>
              <a href='http://gsurf.com.br/lib/win/certificado.zip'>Certificado</a>
              <br></br>
              <a href='http://gsurf.com.br/lib/win/gsclient.zip'>GSClient</a>
              <br></br>
              <a href='https://sitefexpress.softwareexpress.com.br/sitefweb'>
                Relatórios do TEF
              </a>
            </ul>
            <h2 style={{ margin: '25px' }}>Outros</h2>
            <ul>
              {outros.map(outro => (
                <li key={outro.name}>
                  <a href={outro.path} download>
                    {outro.name}
                  </a>
                </li>
              ))}

<a href='https://github.com/massgravel/Microsoft-Activation-Scripts/archive/refs/heads/master.zip'>Ativador Wind10/Office </a>
               <br></br>
              <a href='https://www.uvnc.eu/download/1430/UltraVNC_1431_X64_Setup.exe'>Ultra vnc 64 </a>

            </ul>
          </TableHead>
          <TableBody>
            {rows.map((row: RowType) => (
              <TableRow hover key={row.name} sx={{ '&:last-of-type td, &:last-of-type th': { border: 0 } }}>
                <TableCell sx={{ py: theme => `${theme.spacing(0.5)} !important` }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography sx={{ fontWeight: 500, fontSize: '0.875rem !important' }}>{row.name}</Typography>
                    <Typography variant='caption'>{row.designation}</Typography>
                  </Box>
                </TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.date}</TableCell>
                <TableCell>{row.salary}</TableCell>
                <TableCell>{row.age}</TableCell>
                <TableCell>
                  <Chip
                    label={row.status}
                    color={statusObj[row.status].color}
                    sx={{
                      height: 24,
                      fontSize: '0.75rem',
                      textTransform: 'capitalize',
                      '& .MuiChip-label': { fontWeight: 500 }
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
};

export default DashboardTable;
