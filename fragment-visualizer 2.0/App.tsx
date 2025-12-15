

import React, { useState, useMemo } from 'react';
import { PeptideInputData, ProcessedAminoAcid, ProcessedFragment, FragmentIons } from './types';
import { DEFAULT_PEPTIDE_INPUT } from './constants';
import { InputPanel } from './components/InputPanel';
import { PeptideVisualizer } from './components/PeptideVisualizer';

const parseNumbers = (str: string): number[] => {
  if (!str) return [];
  return str.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
};

function App() {
  const [inputData, setInputData] = useState<PeptideInputData>(DEFAULT_PEPTIDE_INPUT);

  const processedData = useMemo(() => {
    const { pepSequence, repeatingUnit, fragmentSets, ptms, highlights } = inputData;
    const IPL = pepSequence.length;
    
    if (IPL === 0) {
      return { rows: [] };
    }

    const allAcids: ProcessedAminoAcid[] = pepSequence.split('').map((char, index) => ({
      char,
      highlightColor: null,
      fragments: [],
      ptms: [],
      index,
    }));
    
    highlights.forEach((h) => {
        if (!h.positions) return;
        parseNumbers(h.positions).forEach(pos => {
            const index = pos - 1;
            if (index >= 0 && index < IPL) {
                allAcids[index].highlightColor = h.color;
            }
        });
    });

    ptms.forEach((ptm) => {
        if(!ptm.positions) return;
        parseNumbers(ptm.positions).forEach(pos => {
            const index = pos - 1;
            if(index >=0 && index < IPL) {
                allAcids[index].ptms.push({ symbol: ptm.symbol, color: ptm.color });
            }
        });
    });

    fragmentSets.forEach((set, setIndex) => {
        Object.entries(set).forEach(([key, value]) => {
            if (key === 'color' || !value) return;
            
            const type = key as keyof Omit<FragmentIons, 'color'>;
            const positions = parseNumbers(value as string);
            
            positions.forEach(pos => {
              const isNTerm = ['a', 'b', 'c'].includes(type);

              if (pos > 0 && pos <= IPL) {
                  const fragment: ProcessedFragment = { type, color: set.color, setIndex };
                  
                  const attachIndex = isNTerm ? pos - 1 : IPL - pos;
                  if (attachIndex >= 0 && attachIndex < IPL) {
                      allAcids[attachIndex].fragments.push(fragment);
                  }
              }
            });
        });
    });

    const rows: ProcessedAminoAcid[][] = [];
    for (let i = 0; i < IPL; i += repeatingUnit) {
      rows.push(allAcids.slice(i, i + repeatingUnit));
    }

    return { rows };
  }, [inputData]);

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen bg-stone-100 text-gray-800">
      <header className="md:hidden p-4 bg-white border-b border-[#ceb888]">
        <h1 className="text-xl font-bold text-[#782f40]">Peptide Fragment Visualizer</h1>
      </header>
      <InputPanel data={inputData} setData={setInputData} />
      <PeptideVisualizer processedData={processedData} fragmentSets={inputData.fragmentSets} />
    </div>
  );
}

export default App;