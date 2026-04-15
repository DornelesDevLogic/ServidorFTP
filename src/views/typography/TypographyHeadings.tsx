// ** MUI Imports
import Card from '@mui/material/Card'
import { styled } from '@mui/material/styles'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import Grid, { GridProps } from '@mui/material/Grid'





const DemoGrid = styled(Grid)<GridProps>(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    paddingTop: `${theme.spacing(1)} !important`
  }
}))




const TypographyHeadings = () => {



  return (
    <Card>
    <CardHeader
    title='Videos de Treinamentos'
  titleTypographyProps={{ variant: 'h6', style: { fontSize: '30px' } }}
    />

      <CardContent>
        <Grid container spacing={6}>
          <Grid item xs={12} sm={8} sx={{ display: 'flex', alignItems: 'center' }}>

          <Typography  variant='h6'>
          <a href='https://youtu.be/ICwf0wlzvXg'> • Conferencia a cegas com aplicativo do coletor </a>
          <br></br>
          <a href='https://youtu.be/dS8Nha_n7Lc'> • Inventario utilizando o coletor </a>
          <br></br>
          <a href='https://youtu.be/cIzQ9u1jIo4'>• Ajuste de Seções e grupos  </a>
          <br></br>
          <a href='https://youtu.be/YOV0v6gvbpc'>• Utilização de Vasilhames </a>
          <br></br>
          <a href='https://youtu.be/Z3Nj80ZGK8Q'>• Demonstrativo  módulo de trocas para fornecedor. </a>
          <br></br>
          <a href='https://youtu.be/auc1Z7Uhxno'>• Controle de devoluções e vales </a>
          <br></br>
          <a href='https://youtu.be/o6Wxp7Rr8l4'>• Acesso aos relatórios do TEF   </a>
          <br></br>
          <a href='https://youtu.be/FJJUSNaBJ5c'>• Atualização do aplicativo do Coletor </a>
          <br></br>
          <a href='https://youtu.be/Oedms6_kuk0'>• Gerar Grade Cor Tamanho  </a>
          <br></br>
          <a href='https://youtu.be/KFlrTXiPJLc'>• Inventario de produtos pelo coletor 2 </a>
          <br></br>
          <a href='https://youtu.be/A3VfstHvUrs'>• Importação da nota de Compra </a>
          <br></br>
          <a href='https://youtu.be/JuldIZ3Xsa0'>• Formação de Preço </a>
          <br></br>
          <a href='https://youtu.be/SaDQy-d2s6U'>• Orçamento  </a>
          <br></br>
          <a href='https://youtu.be/oVfjchcOEAE'>• Entrada e saída de estoque Manual </a>
          <br></br>
          <a href='https://youtu.be/-LpaPMlReF8'>• Baixa de Parcela no financeiro</a>
          <br></br>
          <a href='https://youtu.be/MLyutnfTpD8'>• Vincular itens </a>
          <br></br>
          <a href='https://youtu.be/gzB_gkqkzD8'>• Agendamento de contas a pagar </a>
          <br></br>
          <a href='https://youtu.be/2ignIdFA_d8'>• Cadastro Kit - Cesta Básica </a>
          <br></br>
          <a href='https://youtu.be/l0WeqZQvbpo'>• Petshop - Criar Agenda </a>
          <br></br>
          <a href='https://youtu.be/y3kLFSTawi8'>• Emissão Nota de serviço e recebimento no Frente de caixa </a>
          <br></br>
          <a href='https://youtu.be/v246-mSSPkQ'>• Consulta veterinaria </a>
          <br></br>
          <a href='https://youtu.be/ioldNK1M6dw'>• Prontuário Veterinário </a>

          
          
          
          

          </Typography>
          </Grid>
          <DemoGrid item xs={12} sm={10}>
          <Typography variant='h6' sx={{ marginBottom: 2 }}>

            </Typography>

          </DemoGrid>

          <Grid item xs={12} sm={2} sx={{ display: 'flex', alignItems: 'center' }}>

          </Grid>
          <DemoGrid item xs={12} sm={10}>


          </DemoGrid>

          <Grid item xs={12} sm={2} sx={{ display: 'flex', alignItems: 'center' }}>

          </Grid>
          <DemoGrid item xs={12} sm={10}>


          </DemoGrid>

          <Grid item xs={12} sm={2} sx={{ display: 'flex', alignItems: 'center' }}>

          </Grid>
          <DemoGrid item xs={12} sm={10}>

          </DemoGrid>

          <Grid item xs={12} sm={2} sx={{ display: 'flex', alignItems: 'center' }}>

          </Grid>
          <DemoGrid item xs={12} sm={10}>


          </DemoGrid>

          <Grid item xs={12} sm={2} sx={{ display: 'flex', alignItems: 'center' }}>

          </Grid>
          <DemoGrid item xs={12} sm={10}>


          </DemoGrid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default TypographyHeadings
