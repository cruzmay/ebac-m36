import { useEffect, useState, ChangeEvent, FormEvent } from 'react'
import {
  StyledMain,
  StyledH1,
  StyledH2,
  StyledP,
  StyledSection,
  StyledForm,
  StyledFieldset,
  StyledLegend,
  FormGroup,
  StyledLabel,
  Required,
  StyledInput,
  StyledSelect,
  StyledTextarea,
  HelpText,
  CheckboxLabel,
  SubmitButton,
  StyledAddress,
} from '../styles/styled'

interface FormData {
  nombre: string
  email: string
  telefono: string
  asunto: string
  mensaje: string
  acepto: boolean
}

function Contacto() {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: '',
    acepto: false
  })

  useEffect(() => {
    document.title = 'EcoTienda - Contacto'
  }, [])

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData((prev: FormData) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Formulario enviado:', formData)
    alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.')
  }

  return (
    <StyledMain role="main" tabIndex={-1}>
      <StyledH1>Contacta con Nosotros</StyledH1>
      
      <StyledSection aria-labelledby="contact-heading" tabIndex={0}>
        <StyledH2 id="contact-heading">Formulario de Contacto</StyledH2>
        <StyledP>¿Tienes alguna pregunta? <span lang="en">We are here to help!</span> Completa el formulario y nos pondremos en contacto contigo lo antes posible.</StyledP>
        
        <StyledForm onSubmit={handleSubmit} aria-label="Formulario de contacto">
          <StyledFieldset>
            <StyledLegend>Información Personal</StyledLegend>
            
            <FormGroup>
              <StyledLabel htmlFor="nombre">
                Nombre completo <Required aria-label="Campo obligatorio">*</Required>
              </StyledLabel>
              <StyledInput 
                type="text" 
                id="nombre" 
                name="nombre" 
                value={formData.nombre}
                onChange={handleChange}
                required 
                aria-required="true"
                aria-describedby="nombre-help"
              />
              <HelpText id="nombre-help">Ingresa tu nombre completo</HelpText>
            </FormGroup>

            <FormGroup>
              <StyledLabel htmlFor="email">
                Correo electrónico <Required aria-label="Campo obligatorio">*</Required>
              </StyledLabel>
              <StyledInput 
                type="email" 
                id="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                required 
                aria-required="true"
                aria-describedby="email-help"
              />
              <HelpText id="email-help">Ingresa un correo electrónico válido</HelpText>
            </FormGroup>

            <FormGroup>
              <StyledLabel htmlFor="telefono">Teléfono</StyledLabel>
              <StyledInput 
                type="tel" 
                id="telefono" 
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                aria-describedby="telefono-help"
              />
              <HelpText id="telefono-help">Opcional: número de teléfono de contacto</HelpText>
            </FormGroup>
          </StyledFieldset>

          <StyledFieldset>
            <StyledLegend>Mensaje</StyledLegend>
            
            <FormGroup>
              <StyledLabel htmlFor="asunto">
                Asunto <Required aria-label="Campo obligatorio">*</Required>
              </StyledLabel>
              <StyledSelect 
                id="asunto" 
                name="asunto" 
                value={formData.asunto}
                onChange={handleChange}
                required 
                aria-required="true"
                aria-describedby="asunto-help"
              >
                <option value="">Selecciona un asunto</option>
                <option value="consulta">Consulta general</option>
                <option value="pedido">Consulta sobre pedido</option>
                <option value="producto">Información de producto</option>
                <option value="otro">Otro</option>
              </StyledSelect>
              <HelpText id="asunto-help">Selecciona el motivo de tu consulta</HelpText>
            </FormGroup>

            <FormGroup>
              <StyledLabel htmlFor="mensaje">
                Mensaje <Required aria-label="Campo obligatorio">*</Required>
              </StyledLabel>
              <StyledTextarea 
                id="mensaje" 
                name="mensaje" 
                rows={5} 
                value={formData.mensaje}
                onChange={handleChange}
                required 
                aria-required="true"
                aria-describedby="mensaje-help"
              />
              <HelpText id="mensaje-help">Escribe tu mensaje aquí (mínimo 10 caracteres)</HelpText>
            </FormGroup>
          </StyledFieldset>

          <FormGroup>
            <CheckboxLabel htmlFor="acepto">
              <StyledInput 
                type="checkbox" 
                id="acepto" 
                name="acepto" 
                checked={formData.acepto}
                onChange={handleChange}
                required 
                aria-required="true"
              />
              Acepto la <a href="#" lang="es">política de privacidad</a> y el tratamiento de mis datos personales.
            </CheckboxLabel>
          </FormGroup>

          <SubmitButton type="submit" aria-label="Enviar formulario de contacto">
            Enviar Mensaje
          </SubmitButton>
        </StyledForm>
      </StyledSection>

      <StyledSection aria-labelledby="info-heading" tabIndex={0}>
        <StyledH2 id="info-heading">Información de Contacto</StyledH2>
        <StyledAddress>
          <p><strong>Dirección:</strong> Calle Ecológica 123, 28001 Guadalajara, México</p>
          <p><strong>Email:</strong> <a href="mailto:info@ecotienda.com">info@ecotienda.com</a></p>
          <p><strong>Teléfono:</strong> <a href="tel:+34900123456">+34 900 123 456</a></p>
        </StyledAddress>
        <StyledP>Estamos disponibles de lunes a viernes de 9:00 a 18:00.</StyledP>
      </StyledSection>
    </StyledMain>
  )
}

export default Contacto

