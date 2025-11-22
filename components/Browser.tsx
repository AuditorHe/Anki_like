import React from 'react';
import { Card, Deck } from '../types';
import { Search, Filter, Trash2 } from 'lucide-react';

interface BrowserProps {
  cards: Card[];
  decks: Deck[];
}

export const Browser: React.FC<BrowserProps> = ({ cards, decks }) => {
  return (
    <div className="flex h-[calc(100vh-56px)]">
      {/* Sidebar */}
      <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 hidden md:block overflow-y-auto">
        <h3 className="font-semibold text-gray-600 mb-4 text-sm uppercase tracking-wider">Collections</h3>
        <ul className="space-y-1">
            <li className="bg-blue-100 text-blue-700 px-3 py-2 rounded cursor-pointer text-sm font-medium">Whole Collection</li>
            <li className="hover:bg-gray-200 px-3 py-2 rounded cursor-pointer text-sm text-gray-700">Current Deck</li>
        </ul>

        <h3 className="font-semibold text-gray-600 mt-6 mb-4 text-sm uppercase tracking-wider">Decks</h3>
        <ul className="space-y-1">
            {decks.map(d => (
                 <li key={d.id} className="hover:bg-gray-200 px-3 py-2 rounded cursor-pointer text-sm text-gray-700 truncate">{d.name}</li>
            ))}
        </ul>

         <h3 className="font-semibold text-gray-600 mt-6 mb-4 text-sm uppercase tracking-wider">Card State</h3>
        <ul className="space-y-1">
            <li className="hover:bg-gray-200 px-3 py-2 rounded cursor-pointer text-sm text-gray-700">New</li>
            <li className="hover:bg-gray-200 px-3 py-2 rounded cursor-pointer text-sm text-gray-700">Learning</li>
            <li className="hover:bg-gray-200 px-3 py-2 rounded cursor-pointer text-sm text-gray-700">Review</li>
            <li className="hover:bg-gray-200 px-3 py-2 rounded cursor-pointer text-sm text-gray-700">Suspended</li>
        </ul>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-200 p-3 flex gap-3 items-center">
            <div className="relative flex-1 max-w-xl">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={16} className="text-gray-400" />
                </div>
                <input 
                    type="text" 
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Search cards..."
                />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50">
                <Filter size={16} /> Filter
            </button>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto bg-white">
            <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 sticky top-0 z-10">
                    <tr>
                        <th className="border-b border-gray-200 px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/3">Sort Field</th>
                        <th className="border-b border-gray-200 px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/3">Card</th>
                        <th className="border-b border-gray-200 px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">Due</th>
                        <th className="border-b border-gray-200 px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">Deck</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {cards.map(card => (
                        <tr key={card.id} className="hover:bg-blue-50 cursor-pointer text-sm">
                            <td className="px-4 py-3 text-gray-900 truncate max-w-[200px]">{card.front}</td>
                            <td className="px-4 py-3 text-gray-500 truncate max-w-[200px]">{card.back}</td>
                            <td className="px-4 py-3 text-gray-500">{new Date(card.due).toLocaleDateString()}</td>
                            <td className="px-4 py-3 text-gray-500">{decks.find(d => d.id === card.deckId)?.name || 'Default'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        
        {/* Selection Info Footer */}
        <div className="bg-gray-50 border-t border-gray-200 p-2 text-xs text-gray-500 flex justify-between items-center">
            <span>{cards.length} cards shown</span>
            <button className="text-red-600 hover:bg-red-50 px-2 py-1 rounded flex items-center gap-1">
                <Trash2 size={12} /> Delete
            </button>
        </div>
      </div>
    </div>
  );
};
