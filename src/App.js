import React, { useState, useMemo, useEffect } from 'react';
import projects from './projects';
import Sidebar from './components/Sidebar';
import ProjectDetail from './components/ProjectDetail';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState(projects[0]?.id || null);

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

  return (
    <div className="app-layout">
      <Sidebar
        projects={filteredProjects}
        activeId={activeId}
        onSelect={setActiveId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main className="content">
        <ProjectDetail project={activeProject} />
      </main>
    </div>
  );
}

export default App;
