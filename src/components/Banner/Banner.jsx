import React, { useState, useEffect } from 'react';
import styles from './Banner.module.css';

// Import slider images
import slider from '../../assets/slider.webp';
import slider1 from '../../assets/slider1.webp';
import slider2 from '../../assets/slider2.webp';
import slider3 from '../../assets/slider3.webp';
import slider4 from '../../assets/slider4.webp';

const Banner = () => {
  const slides = [
    {
      id: 1,
      image: slider,
      title: 'Premium Audio Experience',
      subtitle: 'Immerse Yourself in Sound',
      description: 'Discover our latest collection of premium audio products',
      buttonText: 'Shop Now',
      buttonLink: '/products'
    },
    {
      id: 2,
      image: slider1,
      title: 'Wireless Freedom',
      subtitle: 'Cut the Cord',
      description: 'Experience true wireless audio with cutting-edge technology',
      buttonText: 'Explore',
      buttonLink: '/products'
    },
    {
      id: 3,
      image: slider2,
      title: 'Style Meets Performance',
      subtitle: 'Fashion Forward',
      description: 'Premium design that complements your lifestyle',
      buttonText: 'Discover',
      buttonLink: '/products'
    },
    {
      id: 4,
      image: slider3,
      title: 'Next Generation Audio',
      subtitle: 'Innovation First',
      description: 'Revolutionary sound technology for the modern era',
      buttonText: 'Learn More',
      buttonLink: '/products'
    },
    {
      id: 5,
      image: slider4,
      title: 'Elevate Your Sound',
      subtitle: 'Premium Quality',
      description: 'Where exceptional audio meets exceptional design',
      buttonText: 'Shop Collection',
      buttonLink: '/products'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  // Pause auto-play on hover
  const handleMouseEnter = () => {
    setIsAutoPlaying(false);
  };

  const handleMouseLeave = () => {
    setIsAutoPlaying(true);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 8 seconds
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <div 
      className={styles.banner}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.sliderContainer}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`${styles.slide} ${index === currentSlide ? styles.active : ''} ${
              index === currentSlide - 1 || (currentSlide === 0 && index === slides.length - 1)
                ? styles.prev
                : ''
            } ${
              index === currentSlide + 1 || (currentSlide === slides.length - 1 && index === 0)
                ? styles.next
                : ''
            }`}
          >
            <div className={styles.slideImage}>
              <img src={slide.image} alt={slide.title} />
            </div>
            <div className={styles.slideContent}>
              <div className={styles.contentWrapper}>
                <p className={styles.subtitle}>{slide.subtitle}</p>
                <h1 className={styles.title}>{slide.title}</h1>
                <p className={styles.description}>{slide.description}</p>
                <a href={slide.buttonLink} className={styles.ctaButton}>
                  {slide.buttonText}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          className={`${styles.navButton} ${styles.prevButton}`}
          onClick={goToPrevious}
          aria-label="Previous slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          className={`${styles.navButton} ${styles.nextButton}`}
          onClick={goToNext}
          aria-label="Next slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dot Indicators */}
        <div className={styles.dotsContainer}>
          {slides.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{
            animation: isAutoPlaying
              ? `progress ${5000}ms linear infinite`
              : 'none',
            animationPlayState: isAutoPlaying ? 'running' : 'paused'
          }}
        />
      </div>
    </div>
  );
};

export default Banner;

