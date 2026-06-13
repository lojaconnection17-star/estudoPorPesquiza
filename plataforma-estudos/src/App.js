import React, { useState } from 'react';
import YouTube from 'react-youtube';

export default function App() {
  const [currentVideoId, setCurrentVideoId] = useState('dQw4w9WgXcQ'); // Vídeo inicial padrão
  
  // Aqui você pode mudar os títulos e os IDs dos vídeos do YouTube depois
  const [modules] = useState([
    {
      id: 1,
      title: 'Módulo 1: Introdução ao React',
      videos: [
        { id: 'dQw4w9WgXcQ', title: '1.1 - O que é React?' },
        { id: 'Ke90Tje7VS0', title: '1.2 - Criando as primeiras páginas' },
      ],
    },
    {
      id: 2,
      title: 'Módulo 2: Recursos Avançados',
      videos: [
        { id: 'FXqX7O_ZLa8', title: '2.1 - Entendendo Componentes' },
        { id: 'YQr71f30_wA', title: '2.2 - Deixando o app dinâmico' },
      ],
    },
  ]);

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
    },
  };

  return (
    <div style={styles.container}>
      {/* Cabeçalho */}
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>Plataforma de Estudos Gratuita</h1>
      </header>

      {/* Conteúdo Principal */}
      <div style={styles.content}>
        {/* Barra Lateral / Menu de Vídeos */}
        <aside style={styles.sidebar}>
          {modules.map((module) => (
            <div key={module.id} style={styles.moduleSection}>
              <h3 style={styles.moduleTitle}>{module.title}</h3>
              <ul style={styles.videoList}>
                {module.videos.map((video) => (
                  <li
                    key={video.id}
                    onClick={() => setCurrentVideoId(video.id)}
                    style={{
                      ...styles.videoItem,
                      backgroundColor: currentVideoId === video.id ? '#e2e8f0' : 'transparent',
                      fontWeight: currentVideoId === video.id ? 'bold' : 'normal',
                    }}
                  >
                    {video.title}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        {/* Player de Vídeo Principal */}
        <main style={styles.videoContainer}>
          <div style={styles.responsiveVideoWrapper}>
            <YouTube videoId={currentVideoId} opts={opts} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
          </div>
          <div style={styles.instructions}>
            <h2>Bons estudos!</h2>
            <p>Selecione as aulas na barra lateral para navegar pelo conteúdo.</p>
          </div>
        </main>
      </div>
    </div>
  );
}

// Estilos embutidos para garantir a responsividade (Celular e PC)
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f8fafc',
    color: '#334155',
  },
  header: {
    backgroundColor: '#1e3a8a',
    color: '#ffffff',
    padding: '20px',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  headerTitle: {
    margin: 0,
    fontSize: '24px',
  },
  content: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap', // Permite que a barra lateral vá para baixo no celular
  },
  sidebar: {
    flex: '1 1 300px', // Ocupa 300px ou se adapta ao espaço
    backgroundColor: '#ffffff',
    borderRight: '1px solid #e2e8f0',
    padding: '20px',
    boxSizing: 'border-box',
  },
  moduleSection: {
    marginBottom: '20px',
  },
  moduleTitle: {
    margin: '0 0 10px 0',
    fontSize: '18px',
    color: '#1e3a8a',
  },
  videoList: {
    listStyleType: 'none',
    padding: 0,
    margin: 0,
  },
  videoItem: {
    padding: '10px 12px',
    cursor: 'pointer',
    borderRadius: '6px',
    marginBottom: '5px',
    transition: 'background 0.2s',
    fontSize: '14px',
  },
  videoContainer: {
    flex: '3 1 600px', // Dá prioridade de espaço para o vídeo
    padding: '20px',
    boxSizing: 'border-box',
  },
  responsiveVideoWrapper: {
    position: 'relative',
    paddingBottom: '56.25%', // Proporção 16:9 perfeita do YouTube
    height: 0,
    overflow: 'hidden',
    backgroundColor: '#000',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  },
  instructions: {
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  },
};