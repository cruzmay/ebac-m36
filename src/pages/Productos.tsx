import { useEffect } from "react";
import {
  StyledMain,
  StyledH1,
  StyledH2,
  StyledP,
  StyledSection,
  StyledUl,
} from "../styles/styled";
import ProductCardComponent from "../components/ProductCard";

function Productos() {
  useEffect(() => {
    document.title = "EcoTienda - Productos";
  }, []);

  return (
    <StyledMain role="main">
      <StyledH1>Nuestros Productos</StyledH1>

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

      <StyledSection aria-labelledby="benefits-heading" tabIndex={0}>
        <StyledH2 id="benefits-heading">
          Beneficios de Nuestros Productos
        </StyledH2>
        <StyledP lang="en">
          All our products are <span lang="es">certificados</span> and tested
          for quality.
        </StyledP>
        <StyledUl>
          <li>Materiales sostenibles</li>
          <li>Producción ética</li>
          <li>Durabilidad garantizada</li>
        </StyledUl>
      </StyledSection>
    </StyledMain>
  );
}

export default Productos;
