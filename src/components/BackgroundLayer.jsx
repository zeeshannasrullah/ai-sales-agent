import { useEffect, useState } from 'react'

const images = [
  '/backgrounds/bg-1.webp',
  '/backgrounds/bg-2.webp',
  '/backgrounds/bg-3.webp',
  '/backgrounds/bg-4.webp',
]

function BackgroundLayer() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="bg-photo-layer" aria-hidden="true">
      {images.map((src, i) => (
        <div
          key={src}
          className="bg-photo"
          style={{
            backgroundImage: `url(${src})`,
            opacity: i === index ? 1 : 0,
          }}
        />
      ))}
    </div>
  )
}

export default BackgroundLayer
