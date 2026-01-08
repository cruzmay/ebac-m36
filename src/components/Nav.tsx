import { Link, useLocation } from 'react-router-dom'
import { StyledNav } from '../styles/styled'

function Nav() {
  const location = useLocation()

  const isActive = (path: string): boolean => {
    return location.pathname === path
  }

  return (
    <StyledNav role="navigation" aria-label="Navegación principal">
      <ul>
        <li>
          <Link 
            to="/" 
            aria-current={isActive('/') ? 'page' : undefined}
          >
            Inicio
          </Link>
        </li>
        <li>
          <Link 
            to="/productos"
            aria-current={isActive('/productos') ? 'page' : undefined}
          >
            Productos
          </Link>
        </li>
        <li>
          <Link 
            to="/contacto"
            aria-current={isActive('/contacto') ? 'page' : undefined}
          >
            Contacto
          </Link>
        </li>
      </ul>
    </StyledNav>
  )
}

export default Nav

