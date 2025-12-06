'use client';

import { useEffect, useState } from 'react';
import { Well } from '@/types';
import styles from '@/styles/components/WellList.module.css';

interface WellListProps {
  onWellSelect: (well: Well) => void;
  selectedWellId?: number;
}

export default function WellList({ onWellSelect, selectedWellId }: WellListProps) {
  const [wells, setWells] = useState<Well[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWells();
  }, []);

  const fetchWells = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/wells');
      const data = await response.json();
      
      if (response.ok) {
        setWells(data.wells);
        // Auto-select first well if none selected
        if (data.wells.length > 0 && !selectedWellId) {
          onWellSelect(data.wells[0]);
        }
      } else {
        setError(data.error || 'Failed to fetch wells');
      }
    } catch (err) {
      setError('Failed to fetch wells');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Refresh wells list (called after upload)
  const refreshWells = () => {
    fetchWells();
  };

  // Expose refresh function to parent
  useEffect(() => {
    (window as any).refreshWellsList = refreshWells;
    return () => {
      delete (window as any).refreshWellsList;
    };
  }, []);

  if (loading) {
    return (
      <div className={styles.container}>
        <h3 className={styles.title}>Well List</h3>
        <div className={styles.loading}>
          <div className="spinner"></div>
          <p>Loading wells...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <h3 className={styles.title}>Well List</h3>
        <div className={styles.error}>{error}</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Well List</h3>
      <div className={styles.wellList}>
        {wells.map((well) => (
          <div
            key={well.id}
            className={`${styles.wellItem} ${selectedWellId === well.id ? styles.selected : ''}`}
            onClick={() => onWellSelect(well)}
          >
            <div className={styles.wellName}>{well.name}</div>
            <div className={styles.wellDepth}>Depth: {well.depth.toLocaleString()} ft</div>
          </div>
        ))}
      </div>
    </div>
  );
}
