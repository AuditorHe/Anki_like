import React, { useState } from 'react';
import { Deck } from '../types';
import { Save, Tag, Layers } from 'lucide-react';

interface AddCardProps {
  decks: Deck[];
}

export const AddCard: React.FC<AddCardProps> = ({ decks }) => {
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [selectedDeck, setSelectedDeck] = useState(decks[0]?.id || '');

  const handleAdd = () => {
    // In a real app, this would dispatch to a store
    console.log("Adding card", { front, back, deckId: selectedDeck });
    setFront('');
    setBack('');
    // Focus front input logic would go here
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Layers size={24} className="text-blue-600"/> 
            Add Card
        </h2>

        <div className="space-y-6">
            {/* Deck Selection */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deck</label>
                <select 
                    value={selectedDeck}
                    onChange={(e) => setSelectedDeck(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                    {decks.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
            </div>

            {/* Type Selection (Mock) */}
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select 
                    disabled
                    className="w-full p-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 text-gray-500 cursor-not-allowed"
                >
                    <option>Basic</option>
                    <option>Cloze</option>
                </select>
            </div>

            <hr className="border-gray-200" />

            {/* Front Field */}
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Front</label>
                <textarea
                    value={front}
                    onChange={(e) => setFront(e.target.value)}
                    className="w-full h-32 p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none font-serif text-lg"
                    placeholder="The question or prompt..."
                />
            </div>

            {/* Back Field */}
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Back</label>
                <textarea
                    value={back}
                    onChange={(e) => setBack(e.target.value)}
                    className="w-full h-32 p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none font-serif text-lg"
                    placeholder="The answer..."
                />
            </div>

            {/* Tags */}
            <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Tag size={16} className="text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="w-full pl-10 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        placeholder="chemistry science (space separated)"
                    />
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-medium">History</button>
                <button 
                    onClick={handleAdd}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 font-medium shadow-sm"
                >
                    <Save size={18} />
                    Add
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
