import React from 'react';

const GlossaryTerm = ({ term, tip }) => (
  <span className="glossary-term" tabIndex={0}>
    {term}
    <span className="glossary-term__tip">{tip}</span>
  </span>
);

export default GlossaryTerm;
