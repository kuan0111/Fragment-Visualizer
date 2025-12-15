
import React from 'react';
import { PeptideInputData, FragmentIons, Ptm, Highlight } from '../types';
import { DEFAULT_COLORS, PTM_SYMBOLS } from '../constants';

interface InputPanelProps {
  data: PeptideInputData;
  setData: React.Dispatch<React.SetStateAction<PeptideInputData>>;
}

const Card: React.FC<{ title: string; children: React.ReactNode; defaultOpen?: boolean }> = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  return (
    <div className="bg-white border border-[#ceb888] rounded-lg overflow-hidden mb-4 shadow-sm">
      <h3
        className="text-lg font-semibold bg-[#ceb888] text-[#782f40] px-4 py-2 cursor-pointer flex justify-between items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        <span>{isOpen ? '−' : '+'}</span>
      </h3>
      {isOpen && <div className="p-4">{children}</div>}
    </div>
  );
};

const LabeledInput: React.FC<{ label: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string }> = ({ label, value, onChange, type = "text" }) => (
  <div className="flex flex-col">
    <label className="text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      className="bg-white border border-[#ceb888] rounded-md px-3 py-1.5 focus:ring-2 focus:ring-[#782f40] focus:outline-none transition h-8"
    />
  </div>
);

const LabeledTextarea: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; rows?: number }> = ({ label, value, onChange, rows = 3 }) => (
    <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">{label}</label>
        <textarea
            value={value}
            onChange={onChange}
            rows={rows}
            className="w-full bg-white border border-[#ceb888] rounded-md px-3 py-1.5 focus:ring-2 focus:ring-[#782f40] focus:outline-none transition font-mono text-sm"
            spellCheck="false"
        />
    </div>
);

const ColorPalette: React.FC<{ selectedColor: string; onColorChange: (color: string) => void; }> = ({ selectedColor, onColorChange }) => {
    const isCustom = !DEFAULT_COLORS.includes(selectedColor);

    return (
        <div className="flex items-center gap-1.5 flex-wrap">
            {DEFAULT_COLORS.map(color => (
                <button
                    key={color}
                    onClick={() => onColorChange(color)}
                    className={`w-6 h-6 rounded-full border-2 transition-all ${selectedColor === color ? 'border-[#782f40] ring-2 ring-offset-1 ring-[#782f40]/50' : 'border-stone-300'}`}
                    style={{ backgroundColor: color }}
                    title={color}
                />
            ))}
            <div className="relative w-6 h-6">
                <input
                    type="color"
                    value={isCustom ? selectedColor : '#000000'}
                    onChange={e => onColorChange(e.target.value)}
                    className="w-full h-full p-0 border-0 rounded-full cursor-pointer opacity-0 absolute inset-0"
                    title="Select custom color"
                />
                <div
                    className={`w-full h-full rounded-full border-2 pointer-events-none ${isCustom ? 'border-[#782f40] ring-2 ring-offset-1 ring-[#782f40]/50' : 'border-stone-300'}`}
                    style={{
                        background: isCustom ? selectedColor : 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)',
                    }}
                />
            </div>
        </div>
    );
};

const FragmentInputGroup: React.FC<{ fragmentSet: FragmentIons; onChange: (updatedSet: FragmentIons) => void; index: number }> = ({ fragmentSet, onChange, index }) => {
    const handleIonChange = (ion: keyof Omit<FragmentIons, 'color'>, value: string) => {
        onChange({ ...fragmentSet, [ion]: value });
    };
    
    return (
        <Card title={`Fragment Set ${index + 1}`} defaultOpen={index < 2}>
            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Color</label>
                    <ColorPalette
                      selectedColor={fragmentSet.color}
                      onColorChange={(color) => onChange({...fragmentSet, color: color})}
                    />
                </div>
                <div className="grid grid-cols-3 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2 col-span-3">
                         <span className="font-semibold text-gray-800">N-Terminus Ions</span>
                    </div>
                    <LabeledInput label="a-ions" value={fragmentSet.a} onChange={(e) => handleIonChange('a', e.target.value)} />
                    <LabeledInput label="b-ions" value={fragmentSet.b} onChange={(e) => handleIonChange('b', e.target.value)} />
                    <LabeledInput label="c-ions" value={fragmentSet.c} onChange={(e) => handleIonChange('c', e.target.value)} />
                     <div className="col-span-3 border-t border-[#ceb888] my-2"></div>
                     <div className="flex items-center gap-2 col-span-3">
                        <span className="font-semibold text-gray-800">C-Terminus Ions</span>
                    </div>
                    <LabeledInput label="x-ions" value={fragmentSet.x} onChange={(e) => handleIonChange('x', e.target.value)} />
                    <LabeledInput label="y-ions" value={fragmentSet.y} onChange={(e) => handleIonChange('y', e.target.value)} />
                    <LabeledInput label="z-ions" value={fragmentSet.z} onChange={(e) => handleIonChange('z', e.target.value)} />
                </div>
            </div>
        </Card>
    );
};

export const InputPanel: React.FC<InputPanelProps> = ({ data, setData }) => {

    const handleFragmentChange = (index: number, updatedSet: FragmentIons) => {
        const newSets = [...data.fragmentSets];
        newSets[index] = updatedSet;
        setData({ ...data, fragmentSets: newSets });
    };
    
    const handleHighlightChange = (id: string, field: keyof Omit<Highlight, 'id'>, value: string) => {
        setData(prevData => ({
            ...prevData,
            highlights: prevData.highlights.map(h => h.id === id ? { ...h, [field]: value } : h)
        }));
    };

    const handleAddHighlight = () => {
        const newHighlight: Highlight = {
            id: Date.now().toString(),
            positions: '',
            color: '#ceb888',
        };
        setData(prevData => ({...prevData, highlights: [...prevData.highlights, newHighlight]}));
    };
    
    const handleRemoveHighlight = (id: string) => {
        setData(prevData => ({
            ...prevData,
            highlights: prevData.highlights.filter(h => h.id !== id)
        }));
    };


    const handlePtmChange = (id: string, field: keyof Omit<Ptm, 'id'>, value: string) => {
        setData(prevData => ({
            ...prevData,
            ptms: prevData.ptms.map(ptm => ptm.id === id ? { ...ptm, [field]: value } : ptm)
        }));
    };

    const handleAddPtm = () => {
        const newPtm: Ptm = {
            id: Date.now().toString(),
            positions: '',
            symbol: 'dot',
            color: '#782f40',
        };
        setData(prevData => ({...prevData, ptms: [...prevData.ptms, newPtm]}));
    };
    
    const handleRemovePtm = (id: string) => {
        setData(prevData => ({
            ...prevData,
            ptms: prevData.ptms.filter(ptm => ptm.id !== id)
        }));
    };

    return (
        <div className="w-full md:w-[550px] lg:w-[650px] h-full flex-shrink-0 bg-stone-50 border-r border-[#ceb888] p-4 overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4 text-[#782f40]">Peptide Settings</h2>

            <Card title="Sequence & Display" defaultOpen={true}>
                <div className="space-y-4">
                    <LabeledTextarea label="Peptide Sequence (Pep)" value={data.pepSequence} onChange={e => setData({...data, pepSequence: e.target.value})} rows={5} />
                    <LabeledInput label="Repeating Unit (Wrap length)" type="number" value={data.repeatingUnit} onChange={e => setData({...data, repeatingUnit: Math.max(1, parseInt(e.target.value, 10) || 1)})} />
                </div>
            </Card>
            
            <Card title="Highlights" defaultOpen={true}>
                <div className="space-y-4">
                    {data.highlights.map((h) => (
                        <div key={h.id} className="p-2 border border-[#ceb888]/50 rounded-md space-y-3">
                           <div className="flex gap-2 items-end">
                               <div className="flex-grow">
                                  <LabeledInput label="Positions" value={h.positions} onChange={e => handleHighlightChange(h.id, 'positions', e.target.value)} />
                               </div>
                                <button onClick={() => handleRemoveHighlight(h.id)} className="flex-shrink-0 w-8 bg-[#782f40] hover:bg-[#5c2532] text-white font-bold h-8 rounded-md transition-colors flex items-center justify-center">
                                    −
                                </button>
                           </div>
                           <div>
                                <label className="text-sm font-medium text-gray-700 mb-1 block">Color</label>
                                <ColorPalette selectedColor={h.color} onColorChange={color => handleHighlightChange(h.id, 'color', color)} />
                           </div>
                        </div>
                    ))}
                    <button onClick={handleAddHighlight} className="w-full bg-[#ceb888] hover:bg-[#b9a57e] text-[#782f40] font-bold py-2 px-4 rounded-lg transition-colors">
                        Add Highlight
                    </button>
                </div>
            </Card>

            <Card title="Fragment Sets">
                {data.fragmentSets.map((fs, index) => (
                    <FragmentInputGroup key={index} fragmentSet={fs} onChange={(updated) => handleFragmentChange(index, updated)} index={index} />
                ))}
            </Card>
            
            <Card title="Post-Translational Modifications (PTMs)">
                <div className="space-y-4">
                    {data.ptms.map((ptm) => (
                        <div key={ptm.id} className="p-2 border border-[#ceb888]/50 rounded-md space-y-3">
                           <div className="flex gap-2 items-end">
                               <div className="flex-grow">
                                  <LabeledInput label="Positions" value={ptm.positions} onChange={e => handlePtmChange(ptm.id, 'positions', e.target.value)} />
                               </div>
                               <div className="w-1/3">
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Symbol</label>
                                    <select
                                        value={ptm.symbol}
                                        onChange={e => handlePtmChange(ptm.id, 'symbol', e.target.value)}
                                        className="w-full bg-white border border-[#ceb888] rounded-md px-2 py-1.5 h-8 focus:ring-2 focus:ring-[#782f40] focus:outline-none transition"
                                    >
                                        {Object.entries(PTM_SYMBOLS).map(([key, { symbol, name }]) => (
                                            <option key={key} value={key}>
                                                {symbol} {name}
                                            </option>
                                        ))}
                                    </select>
                               </div>
                               <button onClick={() => handleRemovePtm(ptm.id)} className="flex-shrink-0 w-8 bg-[#782f40] hover:bg-[#5c2532] text-white font-bold h-8 rounded-md transition-colors flex items-center justify-center">
                                    −
                                </button>
                           </div>
                           <div>
                                <label className="text-sm font-medium text-gray-700 mb-1 block">Color</label>
                                <ColorPalette selectedColor={ptm.color} onColorChange={color => handlePtmChange(ptm.id, 'color', color)} />
                           </div>
                        </div>
                    ))}
                    <button onClick={handleAddPtm} className="w-full bg-[#ceb888] hover:bg-[#b9a57e] text-[#782f40] font-bold py-2 px-4 rounded-lg transition-colors">
                        Add PTM
                    </button>
                </div>
            </Card>
        </div>
    );
};