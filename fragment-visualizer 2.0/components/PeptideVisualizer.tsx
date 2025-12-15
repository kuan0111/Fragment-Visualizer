import React, { useRef, useMemo } from 'react';
import { ProcessedAminoAcid, FragmentIons } from '../types';
import { SVG_CONSTANTS, PTM_SYMBOLS } from '../constants';

interface PeptideVisualizerProps {
  processedData: {
    rows: ProcessedAminoAcid[][];
  };
  fragmentSets: FragmentIons[];
}

const getFragmentPath = (
  type: 'a' | 'b' | 'c' | 'x' | 'y' | 'z'
): string => {
  const isNTerm = ['a', 'b', 'c'].includes(type);
  const { CHAR_WIDTH } = SVG_CONSTANTS;

  const labelYCoords = { a: -25, b: -15, c: -5, x: 45, y: 55, z: 65 };

  const endY = labelYCoords[type];
  const startY = 30; // Vertical center of amino acid character

  if (isNTerm) {
    const startX = CHAR_WIDTH; // Positioned on the right boundary of the character cell
    const h = -15; // Short horizontal line pointing left
    return `M ${startX},${startY} V ${endY} h ${h}`;
  } else { // C-Terminus
    const startX = 0; // Positioned on the left boundary of the character cell
    const h = 15; // Short horizontal line pointing right
    return `M ${startX},${startY} V ${endY} h ${h}`;
  }
};


export const PeptideVisualizer: React.FC<PeptideVisualizerProps> = ({ processedData, fragmentSets }) => {
  const { rows } = processedData;
  const svgRef = useRef<SVGSVGElement>(null);
  
  const handleExportSVG = () => {
    if (svgRef.current) {
      const svgData = new XMLSerializer().serializeToString(svgRef.current);
      const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'peptide-visualization.svg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  if (!rows || rows.length === 0) {
    return (
      <div className="flex-grow flex items-center justify-center bg-white">
        <p className="text-gray-500">Enter peptide data to see visualization.</p>
      </div>
    );
  }
  
  const repeatingUnit = rows[0]?.length || 1;
  const svgWidth = SVG_CONSTANTS.LEFT_MARGIN + (repeatingUnit * SVG_CONSTANTS.CHAR_WIDTH) + 60;
  const svgHeight = SVG_CONSTANTS.TOP_MARGIN + (rows.length * SVG_CONSTANTS.LINE_HEIGHT) + 20;

  return (
    <div className="flex-grow p-4 bg-white flex flex-col relative">
       <div className="flex-shrink-0 mb-4 flex justify-between items-center">
         <div>
            <h1 className="text-3xl font-bold text-[#782f40]">Fragment Visualizer</h1>
            <p className="text-sm text-gray-500 italic mt-1">
              Produced by Kuan-Lu Wu.<br />
              Inspired by Dr. Steven A. DeFiglia.
            </p>
         </div>
         <button
            onClick={handleExportSVG}
            className="bg-[#782f40] hover:bg-[#5c2532] text-white font-bold py-2 px-4 rounded-lg inline-flex items-center transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!svgRef.current}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            <span>Export as SVG</span>
        </button>
       </div>
       <div className="flex-grow overflow-auto">
        <svg ref={svgRef} width={svgWidth} height={svgHeight} className="bg-white border border-[#ceb888] rounded-md">
          <defs>
            <style>
              {`
                .amino-acid { font-family: ${SVG_CONSTANTS.FONT_FAMILY}; font-size: ${SVG_CONSTANTS.FONT_SIZE}px; font-weight: bold; }
                .ptm-symbol { font-family: 'Segoe UI Symbol', sans-serif; font-size: ${SVG_CONSTANTS.PTM_FONT_SIZE}px; }
                .axis-label { font-family: 'Arial', sans-serif; font-size: ${SVG_CONSTANTS.LABEL_FONT_SIZE}px; }
              `}
            </style>
          </defs>
          <g transform={`translate(${SVG_CONSTANTS.LEFT_MARGIN}, ${SVG_CONSTANTS.TOP_MARGIN})`}>
            {rows.map((row, rowIndex) => {
              const rowWidth = row.length * SVG_CONSTANTS.CHAR_WIDTH;
              const rowActiveIons = new Set<string>();
              row.forEach(acid => {
                  acid.fragments.forEach(frag => {
                      rowActiveIons.add(frag.type);
                  });
              });

              return (
              <g key={rowIndex} transform={`translate(0, ${rowIndex * SVG_CONSTANTS.LINE_HEIGHT})`}>
                {/* N-Terminus Axis Labels (Top Left) */}
                <g className="axis-label" fill="black">
                  {rowActiveIons.has('a') && <text x={-45} y={-25}>a</text>}
                  {rowActiveIons.has('b') && <text x={-35} y={-15}>b</text>}
                  {rowActiveIons.has('c') && <text x={-25} y={-5}>c</text>}
                </g>
                
                {/* C-Terminus Axis Labels (Bottom Right) */}
                <g className="axis-label" fill="black">
                  {rowActiveIons.has('x') && <text x={rowWidth + 15} y={45}>x</text>}
                  {rowActiveIons.has('y') && <text x={rowWidth + 25} y={55}>y</text>}
                  {rowActiveIons.has('z') && <text x={rowWidth + 35} y={65}>z</text>}
                </g>

                {/* Residue Numbers */}
                {row.length > 0 && (
                  <>
                    <text
                      x={-10}
                      y={30}
                      className="axis-label"
                      fill="grey"
                      textAnchor="end"
                      fontSize={SVG_CONSTANTS.LABEL_FONT_SIZE * 1.2}
                      fontWeight="bold"
                      dominantBaseline="middle"
                    >
                      {row[0].index + 1}
                    </text>
                    <text
                      x={rowWidth + 5}
                      y={30}
                      className="axis-label"
                      fill="grey"
                      textAnchor="start"
                      fontSize={SVG_CONSTANTS.LABEL_FONT_SIZE * 1.2}
                      fontWeight="bold"
                      dominantBaseline="middle"
                    >
                      {row[row.length - 1].index + 1}
                    </text>
                  </>
                )}

                {row.map((acid, colIndex) => {
                  const x = colIndex * SVG_CONSTANTS.CHAR_WIDTH;
                  const y = 0;

                  return (
                    <g key={`${rowIndex}-${colIndex}`} transform={`translate(${x}, ${y})`}>
                      {/* Fragments */}
                      {acid.fragments.map((frag, fragIndex) => (
                         <path 
                           key={fragIndex}
                           d={getFragmentPath(frag.type)}
                           fill="none"
                           stroke={frag.color}
                           strokeWidth="3.5"
                         />
                      ))}

                      {/* Amino Acid */}
                      <text 
                        x={SVG_CONSTANTS.CHAR_WIDTH / 2} 
                        y="30" 
                        className="amino-acid" 
                        fill={acid.highlightColor || 'black'}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {acid.char}
                      </text>
                      
                      {/* PTMs */}
                      {acid.ptms.length > 0 && (() => {
                          const numPtms = acid.ptms.length;
                          const totalPtmWidth = (numPtms - 1) * SVG_CONSTANTS.PTM_STAGGER_X;
                          const ptmBlockStartX = (SVG_CONSTANTS.CHAR_WIDTH / 2) - totalPtmWidth / 2;
                          
                          return acid.ptms.map((ptm, ptmIndex) => {
                              const ptmInfo = PTM_SYMBOLS[ptm.symbol];
                              const symbol = ptmInfo ? ptmInfo.symbol : '';
                              const ptmX = ptmBlockStartX + (ptmIndex * SVG_CONSTANTS.PTM_STAGGER_X);
                              const ptmY = SVG_CONSTANTS.PTM_OFFSET_Y_TOP;
                              return (
                                  <text 
                                      key={ptmIndex} 
                                      x={ptmX} 
                                      y={ptmY} 
                                      className="ptm-symbol" 
                                      fill={ptm.color}
                                      textAnchor="middle"
                                      dominantBaseline="middle"
                                  >
                                      {symbol}
                                  </text>
                              );
                          });
                      })()}
                    </g>
                  );
                })}
              </g>
            );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
};