import type { Meta, StoryObj } from "@storybook/react";
import { AddTransactionForm } from "./AddTransactionForm";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";

// Inicjalizacja QueryClient dla Storybooka
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
  },
});

const meta: Meta<typeof AddTransactionForm> = {
  title: "Features/Transactions/AddTransactionForm",
  component: AddTransactionForm,
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <div className="max-w-md mx-auto p-6 bg-background border rounded-lg shadow-sm">
          <Story />
          <Toaster />
        </div>
      </QueryClientProvider>
    ),
  ],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    onSuccess: { action: "onSuccess" },
  },
};

export default meta;
type Story = StoryObj<typeof AddTransactionForm>;

export const Default: Story = {
  args: {
    defaultWalletId: "wallet-123",
  },
};

export const Empty: Story = {
  args: {
    defaultWalletId: undefined,
  },
};