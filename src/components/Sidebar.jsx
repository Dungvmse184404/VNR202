import React from 'react';
import {
  BookOpen,
  CheckCircle,
  Lock,
  Circle,
  Landmark,
  Menu,
  X,
  Gamepad2
} from 'lucide-react';
import '../styles/sidebar.css';

const Sidebar = ({
  modules,
  activeModuleId,
  onModuleClick,
  isOpen,
  onToggle
}) => {
  const contentModules = modules.filter(m => m.id !== 'welcome' && m.id !== 'module-ai');
  const completedCount = contentModules.filter(m => m.status === 'completed').length;
  const progressPercent = (completedCount / contentModules.length) * 100;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} className="module-item__status--completed" />;
      case 'locked':
        return <Lock size={16} className="module-item__status--locked" />;
      case 'current':
        return <Circle size={16} className="module-item__status--current" />;
      default:
        return <Circle size={16} className="module-item__status--current" />;
    }
  };

  const getModuleClass = (module) => {
    let classes = 'module-item';
    if (module.id === activeModuleId) classes += ' module-item--active';
    if (module.status === 'completed') classes += ' module-item--completed';
    if (module.status === 'locked') classes += ' module-item--locked';
    return classes;
  };

  const getBadge = (module, index) => {
    if (index === 0) return '★';
    if (module.id === 'module-end') return '🎓';
    if (module.id === 'module-ai') return 'AI';
    return index;
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="sidebar__mobile-toggle"
        onClick={onToggle}
        aria-label="Toggle sidebar"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      <div
        className={`sidebar__overlay ${isOpen ? 'sidebar__overlay--visible' : ''}`}
        onClick={onToggle}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        {/* Header */}
        <div className="sidebar__header">
          <div className="sidebar__logo">
            <div className="sidebar__logo-icon">
              <Landmark size={22} />
            </div>
            <div>
              <div className="sidebar__logo-text">VNR202 · Chương 3</div>
              <div className="sidebar__logo-subtitle">Phòng, chống tham nhũng</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar__nav">
          <div className="sidebar__nav-title">
            <BookOpen size={14} style={{ display: 'inline', marginRight: '6px' }} />
            Nội dung bài thuyết trình
          </div>

          {modules.map((module, index) => (
            <button
              key={module.id}
              className={getModuleClass(module)}
              onClick={() => module.status !== 'locked' && onModuleClick(module.id)}
              disabled={module.status === 'locked'}
            >
              <div className="module-item__number">
                {getBadge(module, index)}
              </div>
              <div className="module-item__content">
                <div className="module-item__title">{module.title}</div>
                <div className="module-item__description">{module.description}</div>
              </div>
              <div className="module-item__status">
                {getStatusIcon(module.status)}
              </div>
            </button>
          ))}
        </nav>

        {/* Minigame link */}
        <button
          type="button"
          className="sidebar__game-link"
          onClick={() => onModuleClick('module-5')}
        >
          <div className="sidebar__game-link-icon">
            <Gamepad2 size={20} />
          </div>
          <div className="sidebar__game-link-content">
            <div className="sidebar__game-link-title">Minigame củng cố kiến thức</div>
            <div className="sidebar__game-link-desc">Chơi ngay trong mục Tác hại</div>
          </div>
        </button>

        {/* Progress */}
        <div className="sidebar__progress">
          <div className="sidebar__progress-label">
            <span>Tiến độ xem</span>
            <span>{completedCount}/{contentModules.length} hoàn thành</span>
          </div>
          <div className="sidebar__progress-bar">
            <div
              className="sidebar__progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
