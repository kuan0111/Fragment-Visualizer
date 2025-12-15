export interface FragmentIons {
  a: string;
  b: string;
  c: string;
  x: string;
  y: string;
  z: string;
  color: string;
}

export interface Ptm {
  id: string;
  positions: string;
  color:string;
  symbol: string;
}

export interface Highlight {
  id: string;
  positions: string;
  color: string;
}

export interface PeptideInputData {
  pepSequence: string;
  highlights: Highlight[];
  repeatingUnit: number;
  fragmentSets: FragmentIons[];
  ptms: Ptm[];
}

export interface ProcessedFragment {
  type: 'a' | 'b' | 'c' | 'x' | 'y' | 'z';
  color: string;
  setIndex: number;
}

export interface ProcessedPtm {
  symbol: string;
  color: string;
}

export interface ProcessedAminoAcid {
  char: string;
  highlightColor: string | null;
  fragments: ProcessedFragment[];
  ptms: ProcessedPtm[];
  index: number;
}