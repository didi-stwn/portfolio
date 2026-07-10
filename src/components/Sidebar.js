import React from 'react';

function Sidebar({ projects, activeId, onSelect, searchQuery, onSearchChange }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Portfolio</h1>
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
