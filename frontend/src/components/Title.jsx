import React from 'react';

const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex gap-3 items-center mb-8">
      <h2 className="text-3xl sm:text-4xl tracking-tight text-ink font-serif">
        <span className="font-light italic text-accent">{text1}</span>{' '}
        <span className="font-medium">{text2}</span>
      </h2>
      <div className="w-12 h-[1px] bg-ink/20 mt-2"></div>
    </div>
  );
};

export default Title;
