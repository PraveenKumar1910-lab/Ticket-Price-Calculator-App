import HomeScreen from './components/HomeScreen';
import MuseumSelectScreen from './components/MuseumSelectScreen';
import TicketScreen from './components/TicketScreen';
import SummaryScreen from './components/SummaryScreen';
import { useTicketCalculator } from './hooks/useTicketCalculator';

export default function App() {
  const {
    screen,
    setScreen,
    selection,
    selectedMuseum,
    priceSummary,
    errors,
    selectMuseum,
    updateTicketCount,
    setVisitDate,
    validateAndProceed,
    resetAll,
    goBack,
  } = useTicketCalculator();

  return (
    <div className="min-h-screen bg-slate-50">
      {screen === 'home' && (
        <HomeScreen onGetStarted={() => setScreen('select')} />
      )}

      {screen === 'select' && (
        <MuseumSelectScreen onSelect={selectMuseum} onBack={goBack} />
      )}

      {screen === 'tickets' && selectedMuseum && (
        <TicketScreen
          museum={selectedMuseum}
          selection={selection}
          priceSummary={priceSummary}
          errors={errors}
          onUpdateCount={updateTicketCount}
          onDateChange={setVisitDate}
          onProceed={validateAndProceed}
          onBack={goBack}
        />
      )}

      {screen === 'summary' && selectedMuseum && (
        <SummaryScreen
          museum={selectedMuseum}
          selection={selection}
          priceSummary={priceSummary}
          onBack={goBack}
          onReset={resetAll}
        />
      )}
    </div>
  );
}
