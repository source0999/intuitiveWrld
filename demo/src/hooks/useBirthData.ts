import { useState, useEffect } from 'react';
import { BirthData } from '../types';

export function useBirthData() {
  const [data, setData] = useState<BirthData>(() => {
    const saved = localStorage.getItem('birth_data');
    return saved ? JSON.parse(saved) : {
      name: 'Seeker',
      birthDate: '1990-01-01',
      birthTime: '12:00',
      birthLocation: 'Global'
    };
  });

  useEffect(() => {
    localStorage.setItem('birth_data', JSON.stringify(data));
  }, [data]);

  const updateData = (newData: Partial<BirthData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  return { data, updateData };
}
