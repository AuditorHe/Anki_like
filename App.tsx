import React, { useState } from 'react';
import { Header } from './components/Header';
import { DeckList } from './components/DeckList';
import { StudySession } from './components/StudySession';
import { AddCard } from './components/AddCard';
import { Browser } from './components/Browser';
import { Stats } from './components/Stats';
import { Deck, Card, View, CardState } from './types';

// Mock Data
const INITIAL_DECKS: Deck[] = [
  { id: '1', name: 'Japanese Core 2000', description: 'Essential vocabulary for beginners', counts: { new: 20, learning: 5, review: 12 } },
  { id: '2', name: 'Web Development', description: 'React, CSS, HTML interview questions', counts: { new: 10, learning: 0, review: 45 } },
  { id: '3', name: 'European Geography', description: 'Capitals and flags', counts: { new: 0, learning: 2, review: 105 } },
];

const INITIAL_CARDS: Card[] = [
  { id: 'c1', deckId: '1', front: '猫 (Neko)', back: 'Cat', tags: ['animal'], due: Date.now(), state: CardState.Review },
  { id: 'c2', deckId: '1', front: '犬 (Inu)', back: 'Dog', tags: ['animal'], due: Date.now(), state: CardState.Review },
  { id: 'c3', deckId: '2', front: 'What is a closure in JavaScript?', back: 'A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment).', tags: ['js', 'programming'], due: Date.now(), state: CardState.Review },
  { id: 'c4', deckId: '2', front: 'Explain the Virtual DOM', back: 'A programming concept where an ideal, or "virtual", representation of a UI is kept in memory and synced with the "real" DOM by a library such as ReactDOM.', tags: ['react'], due: Date.now(), state: CardState.New },
  { id: 'c5', deckId: '3', front: 'Capital of France', back: 'Paris', tags: ['geo'], due: Date.now(), state: CardState.Learning },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('decks');
  const [decks] = useState<Deck[]>(INITIAL_DECKS);
  const [cards] = useState<Card[]>(INITIAL_CARDS);
  const [activeDeckId, setActiveDeckId] = useState<string | null>(null);

  const handleSelectDeck = (deckId: string) => {
    setActiveDeckId(deckId);
    setCurrentView('study');
  };

  const handleExitStudy = () => {
    setActiveDeckId(null);
    setCurrentView('decks');
  };

  const renderView = () => {
    switch (currentView) {
      case 'decks':
        return <DeckList decks={decks} onSelectDeck={handleSelectDeck} />;
      case 'study':
        const activeDeck = decks.find(d => d.id === activeDeckId);
        // Filter cards for this deck (mocking a due query)
        const deckCards = cards.filter(c => c.deckId === activeDeckId);
        
        if (!activeDeck) return <DeckList decks={decks} onSelectDeck={handleSelectDeck} />;
        
        return (
          <StudySession 
            deck={activeDeck} 
            cards={deckCards} 
            onExit={handleExitStudy} 
          />
        );
      case 'add':
        return <AddCard decks={decks} />;
      case 'browse':
        return <Browser cards={cards} decks={decks} />;
      case 'stats':
        return <Stats decks={decks} />;
      default:
        return <DeckList decks={decks} onSelectDeck={handleSelectDeck} />;
    }
  };

  // The StudySession has its own internal header logic or hides the main header
  // We hide the main header only during active study session to emulate immersion
  // But usually Anki keeps a top bar. We will keep it for navigation ease unless immersive.
  // For this clone, let's hide the main header only in 'study' mode to maximize space, 
  // as StudySession implements its own back button.
  
  return (
    <div className="min-h-screen flex flex-col">
      {currentView !== 'study' && (
        <Header currentView={currentView} setCurrentView={setCurrentView} />
      )}
      <main className="flex-1">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
