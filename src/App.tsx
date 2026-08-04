import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LoadingScreen } from './components/LoadingScreen';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { CustomCursor } from './components/CustomCursor';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { Project } from './types';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {!isLoading && (
        <>
          <BackgroundCanvas />
          <CustomCursor />
          
          <HomePage onSelectProject={(project) => setSelectedProject(project)} />

          <AnimatePresence>
            {selectedProject && (
              <ProjectDetailPage
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
                onSelectProject={(proj) => setSelectedProject(proj)}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </>
  );
};

export default App;
