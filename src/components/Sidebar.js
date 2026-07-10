import React from 'react';

function Sidebar({ projects, activeId, onSelect, searchQuery, onSearchChange, sidebarOpen, onToggleSidebar }) {
  return (
    <aside className={`sidebar${sidebarOpen ? ' open' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-header-row">
          <h1>Portfolio</h1>
          <button className="sidebar-close" onClick={onToggleSidebar} aria-label="Close project list">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <p>{projects.length} project{projects.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="sidebar-search">
        <input
          type="text"
          className="sidebar-search-input"
          placeholder="Search by name or tag..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <nav className="sidebar-nav">
        {projects.length === 0 ? (
          <div className="sidebar-empty">No projects match your search</div>
        ) : (
          projects.map((project) => (
            <button
              key={project.id}
              className={`sidebar-item${activeId === project.id ? ' active' : ''}`}
              onClick={() => onSelect(project.id)}
            >
              <span className={`sidebar-badge ${project.type}`}>
                {project.type}
              </span>
              <span className="sidebar-item-title">{project.title}</span>
              {project.description && (
                <span className="sidebar-item-desc">{project.description}</span>
              )}
            </button>
          ))
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;
