import { useApp } from './context/AppContext';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeScreen } from './screens/HomeScreen';
import { WorkoutScreen } from './screens/WorkoutScreen';
import { DietScreen } from './screens/DietScreen';
import { ExercisesScreen } from './screens/ExercisesScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { CalendarScreen } from './screens/CalendarScreen';
import { SettingsScreen } from './screens/SettingsScreen';

function App() {
  const { currentScreen } = useApp();

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen />;
      case 'workout':
        return <WorkoutScreen />;
      case 'diet':
        return <DietScreen />;
      case 'exercises':
        return <ExercisesScreen />;
      case 'progress':
        return <ProgressScreen />;
      case 'calendar':
        return <CalendarScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <>
      {/* Dynamic Screen viewport */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {renderActiveScreen()}
      </main>

      {/* Persistent Navigation Bar */}
      <BottomNavBar />
    </>
  );
}

export default App;
