import React from 'react';
import { Deck } from '../types';
import { Settings } from 'lucide-react';

interface DeckListProps {
  decks: Deck[];
  onSelectDeck: (deckId: string) => void;
}

export const DeckList: React.FC<DeckListProps> = ({ decks, onSelectDeck }) => {
  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
      <h2 className="text-2xl font-bold mb-6 text-slate-800">Decks</h2>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-12 bg-gray-50 p-3 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
          <div className="col-span-6 sm:col-span-7">Deck Name</div>
          <div className="col-span-2 sm:col-span-1 text-center text-blue-600">New</div>
          <div className="col-span-2 sm:col-span-1 text-center text-red-600">Learn</div>
          <div className="col-span-2 sm:col-span-1 text-center text-green-600">Due</div>
          <div className="hidden sm:block sm:col-span-2 text-right">Options</div>
        </div>

        {decks.map((deck) => (
          <div 
            key={deck.id} 
            className="grid grid-cols-12 items-center p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer group"
            onClick={() => onSelectDeck(deck.id)}
          >
            <div className="col-span-6 sm:col-span-7">
              <h3 className="font-medium text-slate-900 text-lg">{deck.name}</h3>
              {deck.description && <p className="text-sm text-slate-500 truncate">{deck.description}</p>}
            </div>
            <div className="col-span-2 sm:col-span-1 text-center font-mono text-blue-600 font-medium bg-blue-50 rounded py-1 mx-1">
              {deck.counts.new}
            </div>
            <div className="col-span-2 sm:col-span-1 text-center font-mono text-red-600 font-medium bg-red-50 rounded py-1 mx-1">
              {deck.counts.learning}
            </div>
            <div className="col-span-2 sm:col-span-1 text-center font-mono text-green-600 font-medium bg-green-50 rounded py-1 mx-1">
              {deck.counts.review}
            </div>
            <div className="hidden sm:flex sm:col-span-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full" onClick={(e) => { e.stopPropagation(); alert('Deck options'); }}>
                <Settings size={18} />
              </button>
            </div>
          </div>
        ))}
        
        {decks.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No decks found. Create one to get started!
          </div>
        )}
      </div>

      <div className="mt-8 text-center">
        <button className="bg-gray-800 text-white px-6 py-2 rounded-md hover:bg-gray-700 font-medium shadow-sm transition-all">
          Create Deck
        </button>
        <button className="ml-4 bg-white text-gray-700 border border-gray-300 px-6 py-2 rounded-md hover:bg-gray-50 font-medium shadow-sm transition-all">
          Import File
        </button>
      </div>
    </div>
  );
};
