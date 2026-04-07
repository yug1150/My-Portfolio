import React, { useRef, useEffect, useState } from 'react';

const FRAME_COUNT = 75;

const preloadImages = () => {
  const images = [];
  for (let i = 0; i < FRAME_COUNT; i++) {
    const img = new Image();
    const indexStr = String(i).padStart(2, '0');
    // We assume the images are directly accessible from the "public/sequence" directory in Vite
    img.src = `/sequence/frame_${indexStr}_delay-0.066s.png`;
    images.push(img);
  }
  return images;
};

const ScrollSequenceBackground = () => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  
  useEffect(() => {
    // Start preloading out of main thread, store when done
    const loadedImages = preloadImages();
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    if (!images || images.length === 0) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    
    const renderFrame = () => {
      // Calculates how far the user has scrolled
      const html = document.documentElement;
      
      // Calculate viewable scroll progress (0.0 to 1.0)
      const scrollTop = Math.max(0, window.scrollY || html.scrollTop);
      const maxScrollTop = Math.max(0, html.scrollHeight - window.innerHeight);
      
      const scrollFraction = maxScrollTop > 0 ? (scrollTop / maxScrollTop) : 0;
      
      // Select the corresponding image frame
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(scrollFraction * FRAME_COUNT)
      );

      const img = images[frameIndex];
      
      if (img && img.complete) {
        // We use an "object-fit: cover" drawing strategy on the canvas natively
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;
        
        // Clear old frame
        context.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw new scaled frame
        context.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    // Keep aspect ratio dynamically on browser resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(); // Redraw immediately
    };
    
    // Efficient event listeners handling
    let ticking = false;
    const scrollListener = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          renderFrame();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', scrollListener, { passive: true });
    
    // Initial paint
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', scrollListener);
    };
  }, [images]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: -1, // Keep behind all interactive content
      backgroundColor: '#0a0a0e', // Primary fallback
    }}>
      <canvas 
        ref={canvasRef} 
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
        }}
      />
      {/* Overlay a strong dark tint to ensure text remains clearly readable over detailed images */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(10, 10, 14, 0.75)'
      }}></div>
    </div>
  );
};

export default ScrollSequenceBackground;
