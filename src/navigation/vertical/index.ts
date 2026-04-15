// ** Icon imports
import HomeOutline from 'mdi-material-ui/HomeOutline'
import InformationOutline from 'mdi-material-ui/InformationOutline'

// ** Type import
import { VerticalNavItemsType } from 'src/@core/layouts/types'
import { Video } from 'mdi-material-ui'

const navigation = (): VerticalNavItemsType => {
  return [
    {
      title: 'Home',
      icon: HomeOutline,
      path: '/'
    },
    {
      title: 'Videos',
      icon: Video,
      path: '/typography'
    },
    {
      title: 'Sobre',
      icon: InformationOutline,
      path: '/sobre'
    }
  ]
}

export default navigation
