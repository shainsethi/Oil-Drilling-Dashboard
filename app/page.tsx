'use client';

import { useState } from 'react';
import WellList from '@/components/WellList';
import DataVisualization from '@/components/DataVisualization';
import Chatbot from '@/components/Chatbot';
import FileUpload from '@/components/FileUpload';
import { Well } from '@/types';
import styles from '@/styles/page.module.css';

export default function Home() {
  const [selectedWell, setSelectedWell] = useState<Well | null>(null);

  const handleWellSelect = (well: Well) => {
    setSelectedWell(well);
  };

  const handleUploadSuccess = (data: any) => {
    console.log('Upload successful:', data);
  };

  return (
    <div className={styles.app}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.logo}>
            <h1 >Drill AI Intelligence Platform</h1>
          </div>
        </div>
        <div className={styles.headerRight}>
          <button className={styles.filterButton}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M3 6h18M7 12h10M11 18h2" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Filter
          </button>
          <FileUpload onUploadSuccess={handleUploadSuccess} />
        </div>
      </header>

      {/* Main Content */}
      <div className={styles.main}>
        {/* Left Sidebar - Well List */}
        <aside className={styles.sidebar}>
          <WellList
            onWellSelect={handleWellSelect}
            selectedWellId={selectedWell?.id}
          />
        </aside>

        {/* Center - Data Visualization */}
        <main className={styles.content}>
          <div className={styles.tabs}>
            <button className={`${styles.tab} ${styles.active}`}>
              Drilling Monitoring
            </button>
            <button className={styles.tab} disabled>
              Offset Wells Map
            </button>
            <button className={styles.tab} disabled>
              Bit Summary
            </button>
          </div>
          <DataVisualization
            wellId={selectedWell?.id || null}
            wellName={selectedWell?.name}
          />
        </main>

        {/* Right Sidebar - Chatbot */}
        <aside className={styles.chatSidebar}>
          <Chatbot wellId={selectedWell?.id || null} />
        </aside>
      </div>
    </div>
  );
}
