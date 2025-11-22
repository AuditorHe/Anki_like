import React, { useState, useEffect, useCallback } from 'react';
import { Card, Deck } from '../types';
import { ChevronLeft, Clock, MoreVertical } from 'lucide-react';

interface StudySessionProps {
  deck: Deck;
  cards: Card[];
  onExit: () => void;
}

export const StudySession: React.FC<StudySessionProps> = ({ deck, cards, onExit }) => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionStats, setSessionStats] = useState({ reviewed: 0, correct: 0 });

  // Mock getting current card
  const currentCard = cards[currentCardIndex];

  const handleNextCard = () => {
    setIsFlipped(false);
    // Loop for demo purposes
    setCurrentCardIndex((prev) => (prev + 1) % cards.length);
    setSessionStats(prev => ({ ...prev, reviewed: prev.reviewed + 1 }));
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault(); // Prevent scrolling
        if (!isFlipped) {
          setIsFlipped(true);
        } else {
          handleNextCard(); // Default to "Good" on space if flipped
        }
      }
      // Number keys for rating
      if (isFlipped) {
        if (['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
           handleNextCard();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFlipped]); // isFlipped dependency to handle space bar context

  if (!currentCard) {
    return (
      <div className="max-w-2xl mx-auto mt-12 text-center p-8">
        <h2 className="text-2xl font-bold mb-4">Deck Complete!</h2>
        <p className="text-gray-600 mb-8">You have finished studying this deck for now.</p>
        <button onClick={onExit} className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
          Return to Decks
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col bg-gray-100">
      {/* Study Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
            <button onClick={onExit} className="text-gray-500 hover:text-gray-800 flex items-center gap-1 text-sm font-medium">
                <ChevronLeft size={16} /> Decks
            </button>
            <h2 className="font-semibold text-gray-800">{deck.name}</h2>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="text-blue-600 font-mono">{deck.counts.new}</span>
            <span className="text-red-600 font-mono">{deck.counts.learning}</span>
            <span className="text-green-600 font-mono">{deck.counts.review}</span>
            <div className="h-4 w-px bg-gray-300"></div>
            <button className="hover:bg-gray-100 p-1 rounded"><MoreVertical size={16} /></button>
        </div>
      </div>

      {/* Card Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-3xl bg-white rounded-xl shadow-md min-h-[400px] flex flex-col relative overflow-hidden border border-gray-200">
            
            {/* Front */}
            <div className="flex-1 p-8 sm:p-12 flex flex-col items-center justify-center text-center border-b border-gray-100">
                <div className="prose prose-lg text-slate-900">
                    {currentCard.front}
                </div>
            </div>

            {/* Back (Conditional) */}
            {isFlipped && (
                <div className="flex-1 p-8 sm:p-12 flex flex-col items-center justify-center text-center bg-slate-50">
                    <div className="w-full border-t border-gray-200 mb-8"></div>
                    <div className="prose prose-lg text-slate-900">
                        {currentCard.back}
                    </div>
                </div>
            )}
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="max-w-3xl mx-auto">
            {!isFlipped ? (
                <button 
                    onClick={() => setIsFlipped(true)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium py-3 rounded-lg shadow-sm transition-colors"
                >
                    Show Answer <span className="text-blue-200 text-sm font-normal ml-2">(Space)</span>
                </button>
            ) : (
                <div className="grid grid-cols-4 gap-2 sm:gap-4">
                    <button onClick={handleNextCard} className="flex flex-col items-center justify-center p-2 rounded-lg border border-gray-200 hover:bg-red-50 hover:border-red-200 group transition-all">
                        <span className="text-xs font-medium text-slate-500 mb-1">&lt;1m</span>
                        <span className="font-bold text-red-600 group-hover:scale-110 transition-transform">Again</span>
                        <span className="text-xs text-gray-400 mt-1">1</span>
                    </button>
                    <button onClick={handleNextCard} className="flex flex-col items-center justify-center p-2 rounded-lg border border-gray-200 hover:bg-orange-50 hover:border-orange-200 group transition-all">
                        <span className="text-xs font-medium text-slate-500 mb-1">10m</span>
                        <span className="font-bold text-orange-600 group-hover:scale-110 transition-transform">Hard</span>
                        <span className="text-xs text-gray-400 mt-1">2</span>
                    </button>
                    <button onClick={handleNextCard} className="flex flex-col items-center justify-center p-2 rounded-lg border border-gray-200 hover:bg-green-50 hover:border-green-200 group transition-all">
                        <span className="text-xs font-medium text-slate-500 mb-1">1d</span>
                        <span className="font-bold text-green-600 group-hover:scale-110 transition-transform">Good</span>
                        <span className="text-xs text-gray-400 mt-1">3</span>
                    </button>
                    <button onClick={handleNextCard} className="flex flex-col items-center justify-center p-2 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-200 group transition-all">
                        <span className="text-xs font-medium text-slate-500 mb-1">4d</span>
                        <span className="font-bold text-blue-600 group-hover:scale-110 transition-transform">Easy</span>
                        <span className="text-xs text-gray-400 mt-1">4</span>
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};