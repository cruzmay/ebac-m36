import { useState } from 'react'
import { ProductCard, StyledP, Price } from '../styles/styled'

interface ProductCardProps {
  image: string
  title: string
  description: string
  price: string
  alt: string
  width: number
  height: number
}

export default function ProductCardComponent(props: ProductCardProps) {
  const [imgError, setImgError] = useState(false)
  const fallbackImage = `https://placehold.co/${props.width}x${props.height}/2d5016/ffffff?text=${encodeURIComponent(props.title)}`

  return (
    <ProductCard tabIndex={0}>
      <img 
        src={imgError ? fallbackImage : props.image} 
        alt={props.alt} 
        width={props.width} 
        height={props.height}
        onError={() => setImgError(true)}
        loading="lazy"
      />
      <h3>{props.title}</h3>
      <StyledP>{props.description}</StyledP>
      <Price>${props.price} MXN</Price>
    </ProductCard>
  )
}