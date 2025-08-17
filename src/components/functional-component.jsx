import React, { useState } from 'react';

function FunctionalComponent() {
  const [showText, setShowText] = useState(false);
  const [changeColor, setChangeColor] = useState(false);
  const [count, setCount] = useState(0);
  const [changeCountStyle, setChangeCountStyle] = useState(false);

  const handleClick = () => {
    setShowText(prevShowText => !prevShowText);
    setChangeColor(prevChangeColor => !prevChangeColor);
  };

  const handleCount = () => {
    setCount(prevCount => prevCount + 1);
  };

  const handleCountStyle = () => {
    setChangeCountStyle(prevChangeCountStyle => !prevChangeCountStyle);
  };

  return (
    <div>
      {showText ? (
        <h4 style={{ color: changeColor ? 'red' : 'green' }}>
          Functional Component
        </h4>
      ) : null}

      {/* The style of this h2 will now change based on the state */}
      <h2 style={{ color: changeCountStyle ? 'blue' : 'black' }}>
        Count: {count}
      </h2>

      <button onClick={handleClick}>Toggle Text</button>
      <button onClick={handleCount}>Increase the count</button>
      {/* This new button will toggle the count's style */}
      <button onClick={handleCountStyle}>Toggle Count Style</button>
    </div>
  );
}

export default FunctionalComponent;