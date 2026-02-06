import type { Preview } from '@storybook/react-vite';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { initialize, mswLoader } from 'msw-storybook-addon';
import '../src/index.css';

// 1. Inicjalizacja MSW
initialize();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: Infinity, // Avoid refetches during Storybook usage
    },
  },
});

const preview: Preview = {
  parameters: {
    /* 2. Enable Next.js App Router context mocking */
    nextjs: {
      appDirectory: true,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
  // 3. Dodanie loadera MSW
  loaders: [mswLoader],
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <Toaster position="bottom-right" />
        <div style={{ padding: '1rem' }}>
          <Story />
        </div>
      </QueryClientProvider>
    ),
  ],
};

export default preview;