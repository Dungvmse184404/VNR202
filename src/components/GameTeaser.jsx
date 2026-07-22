import React from 'react';
import { ExternalLink } from 'lucide-react';

const GameTeaser = () => {
  return (
    <div className="game-embed">
      <div className="game-embed__frame-wrap">
        <iframe
          src="/game.html"
          title="Minigame: Tham nhũng hay không?"
          className="game-embed__frame"
          loading="lazy"
        />
      </div>
      <div className="game-embed__footer">
        <p>Thử thách nhanh: phân biệt hành vi tham nhũng và những tình huống dễ gây nhầm lẫn, dựa trên 3 đặc điểm nhận diện đã học ở mục 1.</p>
        <a href="/game.html" target="_blank" rel="noopener noreferrer" className="game-embed__link">
          Mở toàn màn hình <ExternalLink size={13} />
        </a>
      </div>
    </div>
  );
};

export default GameTeaser;
