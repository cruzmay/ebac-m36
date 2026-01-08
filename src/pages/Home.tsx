import { useEffect } from 'react'
import {
  StyledMain,
  StyledH2,
  StyledP,
  StyledSection,
  StyledUl,
  Banner,
  BannerOverlay,
  BannerContent,
} from '../styles/styled'
import ProductCardComponent from '../components/ProductCard'

function Home() {
  useEffect(() => {
    document.title = 'EcoTienda - Inicio'
  }, [])

  return (
    <>
      <Banner aria-labelledby="banner-heading" role="banner" tabIndex={0}>
        <BannerOverlay>
          <BannerContent>
            <h1 id="banner-heading">Bienvenido a EcoTienda</h1>
            <p>Tu tienda de productos ecológicos y sostenibles</p>
          </BannerContent>
        </BannerOverlay>
      </Banner>

      <StyledMain role="main" tabIndex={-1}>
        <StyledSection aria-labelledby="hero-heading" tabIndex={0}>
        <StyledP>Cuidamos el planeta mientras cuidamos de ti.</StyledP>
        <StyledP lang="en">We believe in <span lang="es">un futuro mejor</span> for everyone.</StyledP>
      </StyledSection>

      <StyledSection aria-labelledby="about-heading" tabIndex={0}>
        <StyledH2 id="about-heading">Sobre Nosotros</StyledH2>
        <StyledP>En EcoTienda nos dedicamos a ofrecer productos ecológicos de alta calidad que ayudan a reducir el impacto ambiental. Todos nuestros productos son seleccionados cuidadosamente para garantizar su sostenibilidad.</StyledP>
        <StyledP lang="en">Our mission is to make sustainable living accessible to everyone.</StyledP>
      </StyledSection>

      <StyledSection aria-labelledby="products-heading" variant="grid" tabIndex={0}>
        <ProductCardComponent
          image="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop"
          title="Botella Reutilizable"
          description="Botella de acero inoxidable de 500ml. Libre de BPA y perfecta para el día a día."
          price="299"
          alt="Botella de agua reutilizable de acero inoxidable con diseño moderno, perfecta para llevar agua durante todo el día de forma sostenible"
          width={400}
          height={300}
        />
        <ProductCardComponent
          image="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop"
          title="Bolsa de Tela Ecológica"
          description="Bolsa reutilizable de algodón orgánico. Resistente y lavable."
          price="149"
          alt="Bolsa de tela ecológica de color beige con asas largas, ideal para hacer la compra de forma sostenible y reducir el uso de plásticos"
          width={400}
          height={300}
        />
        <ProductCardComponent
          image="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop"
          title="Cepillo de Dientes de Bambú"
          description="Cepillo dental biodegradable hecho de bambú. Cerdas suaves y mango ergonómico."
          price="99"
          alt="Cepillo de dientes de bambú con cerdas naturales, alternativa ecológica a los cepillos de plástico tradicionales"
          width={400}
          height={300}
        />
      </StyledSection>

      <StyledSection aria-labelledby="features-heading" tabIndex={0}>
        <StyledH2 id="features-heading">¿Por qué elegirnos?</StyledH2>
        <StyledUl>
          <li>Productos 100% ecológicos certificados</li>
          <li>Envío sostenible</li>
          <li>Compromiso con el medio ambiente</li>
          <li>Precios competitivos</li>
        </StyledUl>
      </StyledSection>
      </StyledMain>
    </>
  )
}

export default Home

