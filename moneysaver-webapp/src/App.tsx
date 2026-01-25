import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CurrencyList } from './components/CurrencyList';

// Inicjalizacja klienta poza komponentem, aby uniknąć re-kreacji przy renderowaniu
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Opcjonalnie: wyłącza odświeżanie przy zmianie okna
      retry: 1, // Liczba prób po błędzie
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50 py-8">
        <CurrencyList />
      </div>
    </QueryClientProvider>
  );
}

export default App;