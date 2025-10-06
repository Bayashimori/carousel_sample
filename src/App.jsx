import React, { useState, useEffect } from 'react';
import img1 from './a1.jpg';
import img2 from './a2.jpg';
import img3 from './a3.jpg';

const images = [img1, img2, img3];

const CustomCarousel = () => {
  const [current, setCurrent] = useState(0);
  const length = images.length;

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + length) % length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 20000);//切替ミリ秒
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f5f5f5',
      position: 'relative'
    }}>
      {/* ← ボタン */}
      <button style={arrowStyle('left')} onClick={prevSlide}>←</button>

      {/* カルーセル本体 */}
      <div style={{
        width: '600px',
        height: '300px',
        overflow: 'hidden',
        position: 'relative',
      }}>
        <div style={{
          display: 'flex',
          width: `${600 * length}px`,
          transform: `translateX(-${current * 600}px)`,
          transition: 'transform 0.6s ease-in-out',
        }}>
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Slide ${index}`}
              style={{ width: '600px', height: '300px', objectFit: 'cover' }}
            />
          ))}
        </div>
      </div>

      {/* → ボタン */}
      <button style={arrowStyle('right')} onClick={nextSlide}>→</button>

      {/* ドットインジケーター */}
      <div style={{ display: 'flex', marginTop: '20px', gap: '8px' }}>
        {images.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: index === current ? '#333' : '#bbb',
              transition: 'background-color 0.3s',
            }}
          />
        ))}
      </div>
    </div>
  );
};

const arrowStyle = (direction) => ({
  position: 'absolute',
  top: '50%',
  [direction]: 'calc(50% - 340px)',
  transform: 'translateY(-50%)',
  background: 'rgba(0,0,0,0.5)',
  color: 'white',
  border: 'none',
  padding: '10px',
  cursor: 'pointer',
  borderRadius: '50%',
  zIndex: 10,
});

export default CustomCarousel;