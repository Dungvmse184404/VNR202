import React from 'react';
import GlossaryTerm from '../components/GlossaryTerm';

// Mini markup dùng trong courseData.js:
//   **text**            -> in đậm
//   {{term::tooltip}}    -> term có gạch chấm, hover ra tooltip (kiểu Wikipedia)
const PATTERN = /\*\*(.+?)\*\*|\{\{(.+?)::(.+?)\}\}/g;

const renderRich = (text) => {
  if (!text) return text;

  const nodes = [];
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[1] !== undefined) {
      nodes.push(<strong key={`b${key++}`}>{match[1]}</strong>);
    } else {
      nodes.push(<GlossaryTerm key={`g${key++}`} term={match[2]} tip={match[3]} />);
    }

    lastIndex = PATTERN.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
};

export default renderRich;
