

import { PeptideInputData } from './types';

export const DEFAULT_PEPTIDE_INPUT: PeptideInputData = {
  pepSequence: "RELEELNVPGEIVESLSSSEESITRINKKIEKFQSEEQQQTEDELQDKIHPFAQTQSLVYPFPGPIPNSLPQNIPPLTQTPVVVPPFLQPEVMGVSKVKEAMAPKHKEMPFPKYPVEPFTESQSLTLTDVENLHLPLPLLQSWMHQPHQPLPPTVMFPPQSVLSLSQSKVLPVPQKAVPYPQRDMPIQAFLLYQEPVLGPVRGPFPIIV",
  repeatingUnit: 40,
  highlights: [
    { id: 'default-1', positions: '3', color: '#ef4444' }, // Red
  ],
  fragmentSets: [
    { a: "", b: "1,2,3,4,5,6", c: "", x: "", y: "1,2,3,4,5,6", z: "", color: "#dc2626" }, // Red
    { a: "", b: "", c: "", x: "", y: "", z: "", color: "#2563eb" }, // Blue
    { a: "", b: "", c: "", x: "", y: "", z: "", color: "#16a34a" },       // Green
    { a: "", b: "", c: "", x: "", y: "", z: "", color: "#ca8a04" },       // Gold
    { a: "", b: "", c: "", x: "", y: "", z: "", color: "#9333ea" },       // Purple
    { a: "", b: "", c: "", x: "", y: "", z: "", color: "#f97316" },       // Orange
  ],
  ptms: [
    { id: '1', positions: '5', symbol: 'dot', color: '#000000' },
  ]
};

export const PTM_SYMBOLS: { [key: string]: { symbol: string, name: string } } = {
  dot: { symbol: '•', name: 'Dot' },
  square: { symbol: '■', name: 'Square' },
  open_square: { symbol: '□', name: 'Open Square' },
  diamond: { symbol: '♦', name: 'Diamond' },
  open_diamond: { symbol: '◇', name: 'Open Diamond' },
  triangle: { symbol: '▲', name: 'Triangle' },
};

export const DEFAULT_COLORS = ["#dc2626", "#2563eb", "#16a34a", "#ca8a04", "#9333ea", "#f97316", "#1f2937", "#6b7280"];

export const SVG_CONSTANTS = {
  CHAR_WIDTH: 40,
  LINE_HEIGHT: 100,
  FONT_SIZE: 40,
  FONT_FAMILY: "'Courier New', Courier, monospace",
  PTM_FONT_SIZE: 14,
  LABEL_FONT_SIZE: 18,
  TOP_MARGIN: 60,
  LEFT_MARGIN: 60,
  PTM_OFFSET_Y_TOP: 10,
  PTM_STAGGER_X: 12, // Horizontal distance between multiple PTMs on the same residue
};