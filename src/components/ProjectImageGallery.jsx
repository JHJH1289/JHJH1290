import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

export function ProjectImageGallery({ images = [], title }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const hasMultipleImages = images.length > 1

  const showPreviousImage = () => {
    setActiveImageIndex((currentIndex) =>
      currentIndex === 0 ? images.length - 1 : currentIndex - 1,
    )
  }

  const showNextImage = () => {
    setActiveImageIndex((currentIndex) =>
      currentIndex === images.length - 1 ? 0 : currentIndex + 1,
    )
  }

  return (
    <div className="project-gallery">
      {images.length > 0 ? (
        <img
          src={images[activeImageIndex]}
          alt={`${title} 프로젝트 화면 ${activeImageIndex + 1}`}
        />
      ) : (
        <div className="project-image-placeholder">
          <span>Project preview</span>
          <strong>{title}</strong>
        </div>
      )}

      {hasMultipleImages ? (
        <>
          <button
            aria-label="이전 프로젝트 이미지"
            className="project-image-control project-image-control-prev"
            onClick={showPreviousImage}
            type="button"
          >
            <ChevronLeft aria-hidden="true" size={22} />
          </button>
          <button
            aria-label="다음 프로젝트 이미지"
            className="project-image-control project-image-control-next"
            onClick={showNextImage}
            type="button"
          >
            <ChevronRight aria-hidden="true" size={22} />
          </button>
          <div className="project-image-pagination" aria-label="프로젝트 이미지 선택">
            {images.map((image, index) => (
              <button
                aria-label={`${index + 1}번째 이미지 보기`}
                aria-current={index === activeImageIndex ? 'true' : undefined}
                className={index === activeImageIndex ? 'active' : ''}
                key={image}
                onClick={() => setActiveImageIndex(index)}
                type="button"
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
