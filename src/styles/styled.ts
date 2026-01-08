import styled, { css } from 'styled-components'

export const colors = {
  primary: '#2d5016',
  primaryHover: '#3d7016',
  primaryActive: '#1f380f',
  primaryLight: '#4a8a1f',
  text: '#1a1a1a',
  textLight: '#4a4a4a',
  background: '#ffffff',
  error: '#d32f2f',
  white: '#ffffff',
  border: '#d0d0d0',
  borderDark: '#666666',
}

export const StyledHeader = styled.header`
  background-color: ${colors.primary};
  color: ${colors.white};
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`

export const StyledNav = styled.nav`
  ul {
    list-style: none;
    display: flex;
    justify-content: center;
    gap: 2rem;
    flex-wrap: wrap;
  }

  a {
    color: ${colors.white};
    text-decoration: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    transition: background-color 0.3s;
    font-weight: 500;
  }

  a:hover,
  a:focus {
    background-color: ${colors.primaryHover};
    outline: 2px solid ${colors.white};
    outline-offset: 2px;
  }

  a[aria-current="page"] {
    background-color: ${colors.primaryLight};
    font-weight: 600;
  }

  @media (max-width: 768px) {
    ul {
      flex-direction: column;
      gap: 0.5rem;
    }
  }
`

export const StyledMain = styled.main`
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem 1rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`

export const StyledH1 = styled.h1`
  color: ${colors.primary};
  margin-bottom: 1.5rem;
  font-size: 2.5rem;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

export const StyledH2 = styled.h2`
  color: ${colors.primary};
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-size: 2rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`

export const StyledH3 = styled.h3`
  color: ${colors.text};
  margin-top: 1rem;
  margin-bottom: 0.5rem;
`

export const StyledP = styled.p`
  margin-bottom: 1rem;
  color: ${colors.text};
`

export const StyledSection = styled.section <{ variant?: 'grid' }>`
  margin-bottom: 3rem;
  ${({ variant }) => variant === 'grid' && css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
  `}

  &:focus {
    outline: 3px solid ${colors.primary};
    outline-offset: 4px;
    border-radius: 4px;
  }
`

export const Banner = styled.section`
  width: 100%;
  margin: 0 0 3rem 0;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  min-height: 500px;
  max-height: 600px;
  background-image: url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=600&fit=crop');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
  }

  &:focus {
    outline: 4px solid ${colors.primary};
    outline-offset: 4px;
    border-radius: 4px;
  }

  @media (max-width: 768px) {
    margin: 0 0 2rem 0;
    min-height: 350px;
    max-height: 400px;
  }
`

export const BannerOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(45, 80, 22, 0.3) 0%,
    rgba(45, 80, 22, 0.6) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`

export const BannerContent = styled.div`
  text-align: center;
  color: ${colors.white};
  z-index: 1;

  h1 {
    color: ${colors.white};
    font-size: 3rem;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);

    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }

  p {
    color: ${colors.white};
    font-size: 1.25rem;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);

    @media (max-width: 768px) {
      font-size: 1rem;
    }
  }
`

export const StyledUl = styled.ul`
  margin-left: 2rem;
  margin-bottom: 1rem;

  li {
    margin-bottom: 0.5rem;
    color: ${colors.text};
  }
`

export const ProductCard = styled.article`
  border: 1px solid ${colors.border};
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  background-color: ${colors.background};
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;

  img {
    width: 100%;
    max-width: 400px;
    height: auto;
    border-radius: 4px;
    margin-bottom: 1rem;
    display: block;
  }

  &:focus {
    outline: 3px solid ${colors.primary};
    outline-offset: 4px;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }

  &:focus-visible {
    outline: 3px solid ${colors.primary};
    outline-offset: 4px;
  }
`

export const Price = styled.p`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${colors.primary};
  margin-top: 1rem;
`

export const StyledForm = styled.form`
  max-width: 600px;
  margin: 2rem 0;
`

export const StyledFieldset = styled.fieldset`
  border: 2px solid ${colors.primary};
  border-radius: 4px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
`

export const StyledLegend = styled.legend`
  color: ${colors.primary};
  font-weight: bold;
  padding: 0 0.5rem;
  font-size: 1.2rem;
`

export const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`

export const StyledLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: ${colors.text};
`

export const Required = styled.span`
  color: ${colors.error};
  font-weight: bold;
`

export const StyledInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid ${colors.borderDark};
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
  color: ${colors.text};
  background-color: ${colors.background};

  &:focus {
    outline: 3px solid ${colors.primary};
    outline-offset: 2px;
    border-color: ${colors.primary};
  }

  &:invalid:not(:focus):not(:placeholder-shown) {
    border-color: ${colors.error};
  }

  &[type="checkbox"] {
    width: auto;
    margin-top: 0.25rem;
    cursor: pointer;
  }
`

export const StyledSelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid ${colors.borderDark};
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
  color: ${colors.text};
  background-color: ${colors.background};

  &:focus {
    outline: 3px solid ${colors.primary};
    outline-offset: 2px;
    border-color: ${colors.primary};
  }
`

export const StyledTextarea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid ${colors.borderDark};
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
  color: ${colors.text};
  background-color: ${colors.background};

  &:focus {
    outline: 3px solid ${colors.primary};
    outline-offset: 2px;
    border-color: ${colors.primary};
  }
`

export const HelpText = styled.span`
  display: block;
  font-size: 0.875rem;
  color: ${colors.textLight};
  margin-top: 0.25rem;
`

export const CheckboxLabel = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  cursor: pointer;
`

export const SubmitButton = styled.button`
  background-color: ${colors.primary};
  color: ${colors.white};
  padding: 1rem 2rem;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
  width: 100%;
  max-width: 300px;

  &:hover,
  &:focus {
    background-color: ${colors.primaryHover};
    outline: 3px solid ${colors.primary};
    outline-offset: 2px;
  }

  &:active {
    background-color: ${colors.primaryActive};
  }

  &:disabled {
    background-color: ${colors.border};
    color: ${colors.textLight};
    cursor: not-allowed;
    opacity: 0.6;
  }
`

export const StyledAddress = styled.address`
  font-style: normal;
  margin: 1rem 0;

  p {
    margin-bottom: 0.5rem;
  }

  a {
    color: ${colors.primary};
    text-decoration: underline;

    &:hover,
    &:focus {
      color: ${colors.primaryHover};
      outline: 2px solid ${colors.primary};
      outline-offset: 2px;
    }
  }
`

export const StyledFooter = styled.footer`
  background-color: ${colors.primary};
  color: ${colors.white};
  text-align: center;
  padding: 1.5rem;
  margin-top: auto;

  p {
    color: ${colors.white};
    margin-bottom: 0.5rem;
  }
`

