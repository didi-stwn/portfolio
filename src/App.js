import React, { useState, useMemo, useEffect, useCallback } from 'react';
import projects from './projects';
import Sidebar from './components/Sidebar';
import ProjectDetail from './components/ProjectDetail';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState(projects[0]?.id || null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (!searchQuery.trim()) return projects;
    const q = searchQuery.toLowerCase().trim();
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const activeProject = filteredProjects.find((p) => p.id === activeId) || filteredProjects[0] || null;

  // Reset activeId if the currently active project is filtered out
  useEffect(() => {
    if (!filteredProjects.find((p) => p.id === activeId)) {
      setActiveId(filteredProjects[0]?.id || null);
    }
  }, [filteredProjects, activeId]);

  // Update browser tab title dynamically
  useEffect(() => {
    if (activeProject) {
      document.title = `Portfolio - ${activeProject.title}`;
    } else {
      document.title = 'Portfolio';
    }
  }, [activeProject]);

  const handleSelect = useCallback((id) => {
    setActiveId(id);
    setSidebarOpen(false);
  }, []);

  return (
    <div className="app-layout">
      {/* Mobile header */}
      <header className="mobile-header">
        <h1 className="mobile-header-title">Portfolio</h1>
        <button
          className="mobile-header-menu"
          onClick={() => setSidebarOpen((o) => !o)}
          aria-label="Toggle project list"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="5" r="1.5" />
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="12" cy="19" r="1.5" />
          </svg>
        </button>
      </header>

      {/* Backdrop */}
      {sidebarOpen && (
        <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}

      <Sidebar
        projects={filteredProjects}
        activeId={activeId}
        onSelect={handleSelect}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(false)}
      />
      <main className="content">
        <ProjectDetail project={activeProject} />
      </main>
    </div>
  );
}

export default App;
