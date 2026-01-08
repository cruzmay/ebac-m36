import { StyledFooter } from '../styles/styled'

function Footer() {
  return (
    <StyledFooter role="contentinfo" tabIndex={0}>
      <p>&copy; {new Date().getFullYear()} EcoTienda. Todos los derechos reservados.</p>
      <p lang="en">Made with <span lang="es">amor</span> for the planet.</p>
    </StyledFooter>
  )
}

export default Footer

