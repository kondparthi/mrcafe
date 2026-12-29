import { useEffect, useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight, FaMagnifyingGlassPlus, FaXmark } from 'react-icons/fa6'
import { gallery as c } from '../data/content.js'
import { galleryPhotos } from '../data/images.js'
import { Heading } from './ui.jsx'

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const total = galleryPhotos.length
  const move = (step) => setIndex((i) => (i + step + total) % total)
  const photo = index === null ? null : galleryPhotos[index]

  useEffect(() => {
    if (index !== null && !dialog.current.open) dialog.current.showModal()
  }, [index])

  return (
    <section id="gallery" className="default-padding">
      <div className="container">
        <Heading eyebrow={c.eyebrow} title={c.title} text={c.text} />
        <div className="mc-gallery">
          {galleryPhotos.map((p, i) => (
            <button type="button" key={p.src} className={p.tall ? 'mc-tall' : ''} onClick={() => setIndex(i)} aria-label={`View photo: ${p.alt}`}>
              <img src={p.src} alt="" loading="lazy" />
              <FaMagnifyingGlassPlus aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="mc-lightbox"
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        {photo && (
          <>
            <img src={photo.src} alt={photo.alt} />
            <button type="button" className="mc-lb-close" aria-label="Close" onClick={() => dialog.current.close()}><FaXmark /></button>
            <button type="button" className="mc-lb-prev" aria-label="Previous photo" onClick={() => move(-1)}><FaChevronLeft /></button>
            <button type="button" className="mc-lb-next" aria-label="Next photo" onClick={() => move(1)}><FaChevronRight /></button>
          </>
        )}
      </dialog>
    </section>
  )
}
