'use client';

import { useEffect, useState } from 'react';
import { WellDataPoint } from '@/types';
import RockCompositionChart from './RockCompositionChart';
import DTChart from './DTChart';
import GRChart from './GRChart';
import styles from '@/styles/components/DataVisualization.module.css';

interface DataVisualizationProps {
  wellId: number | null;
  wellName?: string;
}

export default function DataVisualization({ wellId, wellName }: DataVisualizationProps) {
  const [data, setData] = useState<WellDataPoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (wellId) {
      fetchData();
    }
  }, [wellId]);

  const fetchData = async () => {
    if (!wellId) return;
    
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`/api/data/${wellId}`);
      const result = await response.json();
      
      if (response.ok) {
        setData(result.data);
      } else {
        setError(result.error || 'Failed to fetch data');
      }
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!wellId) {
    return (
      <div className={styles.container}>
        <div className={styles.placeholder}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M3 15v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4M17 8l-5-5-5 5M12 3v12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p>Upload a well data file to visualize</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className="spinner"></div>
          <p>Loading data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.placeholder}>
          <p>No data available for this well</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>{wellName || 'Well Data'}</h2>
        <p className={styles.dataInfo}>
          {data.length} data points • Depth range: {data[0]?.depth.toFixed(0)} - {data[data.length - 1]?.depth.toFixed(0)} ft
        </p>
      </div>
      <div className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <h3>Rock Composition</h3>
          <RockCompositionChart data={data} />
        </div>
        <div className={styles.chartCard}>
          <h3>DT</h3>
          <DTChart data={data} />
        </div>
        <div className={styles.chartCard}>
          <h3>GR</h3>
          <GRChart data={data} />
        </div>
      </div>
    </div>
  );
}
