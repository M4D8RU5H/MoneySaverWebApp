import type { Meta, StoryObj } from '@storybook/react';
import { TransactionFilterBar } from './TransactionFilterBar';
import { NuqsAdapter } from 'nuqs/adapters/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const meta: Meta<typeof TransactionFilterBar> = {
  title: 'Features/Transactions/TransactionFilterBar',
  component: TransactionFilterBar,
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <NuqsAdapter>
          <div className="p-8 max-w-5xl border rounded-lg bg-background">
            <Story />
          </div>
        </NuqsAdapter>
      </QueryClientProvider>
    ),
  ],
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof TransactionFilterBar>;

/**
 * Full view - all filters active by default.
 */
export const Default: Story = {
  args: {},
};

/**
 * Wallet Context:
 * Includes everything except the wallet selector.
 */
export const WalletContext: Story = {
  args: {
    include: ['date', 'date:month', 'date:presets', 'date:range', 'budget', 'category', 'type', 'amount'],
  },
};

/**
 * Budget Context:
 * Focuses on date, wallet, and amount, hiding budget/category relations.
 */
export const BudgetContext: Story = {
  args: {
    include: ['date', 'date:month', 'date:presets', 'date:range', 'wallet', 'type', 'amount'],
  },
};

/**
 * Only Date Presets:
 * Locks view to presets only. Mode selector should disappear.
 */
export const OnlyDatePresets: Story = {
  args: {
    include: ['date', 'date:presets'],
  },
};

/**
 * Only Month Stepper:
 * Useful for accounting or monthly billing views.
 */
export const OnlyMonthStepper: Story = {
  args: {
    include: ['date', 'date:month'],
  },
};

/**
 * Analytics Context:
 * Simplifies view to date and amount range only.
 */
export const AnalyticsContext: Story = {
  args: {
    include: ['date', 'date:month', 'date:presets', 'date:range', 'amount'],
  },
};