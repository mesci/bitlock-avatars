import { useEffect, useRef } from 'react'



function BullCanvas({ state }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    const loadAndDrawImages = async () => {
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const loadImage = (src) => {
        return new Promise((resolve, reject) => {
          if (!src) resolve(null)
          const img = new Image()
          img.onload = () => resolve(img)
          img.onerror = reject
          img.src = src
        })
      }

      try {
        // Load all images including background
        const [background, body, clothes, hat, glasses, misc] = await Promise.all([
          loadImage(state.backgroundColor),
          loadImage(state.body),
          loadImage(state.clothes),
          loadImage(state.hat),
          loadImage(state.glasses),
          loadImage(state.misc)
        ])

        // Draw in correct order: background first (en arkaya), then character parts
        if (background) ctx.drawImage(background, 0, 0, canvas.width, canvas.height)
        if (body) ctx.drawImage(body, 0, 0, canvas.width, canvas.height)
        if (clothes) ctx.drawImage(clothes, 0, 0, canvas.width, canvas.height)
        if (hat) ctx.drawImage(hat, 0, 0, canvas.width, canvas.height)
        if (glasses) ctx.drawImage(glasses, 0, 0, canvas.width, canvas.height)
        if (misc) ctx.drawImage(misc, 0, 0, canvas.width, canvas.height)
      } catch (error) {
        console.error('Error loading images:', error)
      }
    }

    loadAndDrawImages()
  }, [state])

  return (
    <canvas 
      ref={canvasRef}
      width={500}
      height={500}
      style={{
        border: '2px solid #ccc',
        borderRadius: '8px'
      }}
    />
  )
}

export default BullCanvas