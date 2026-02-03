import type { Meta, StoryObj } from '@storybook/react';
import { http, HttpResponse, delay } from 'msw';
import { WalletList } from './WalletList';

// Stała dla URL, aby uniknąć literówek w przyszłości
const WALLETS_URL = '**/api/users/me/wallets';

const meta: Meta<typeof WalletList> = {
  title: 'Features/Wallets/WalletList',
  component: WalletList,
  decorators: [
    (Story) => (
      <div className="max-w-6xl mx-auto p-8 bg-slate-50 min-h-screen">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof WalletList>;

export const Default: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get(WALLETS_URL, () => {
          return HttpResponse.json({
            wallets: [
              {
                walletId: '1',
                name: 'Konto Główne',
                currentBalance: 12500.50,
                colorHex: '#2563eb',
                iconKey: 'Wallet',
                currency: { code: 'PLN', symbol: 'zł' }
              },
              {
                walletId: '2',
                name: 'Oszczędności',
                currentBalance: 4500.00,
                colorHex: '#16a34a',
                iconKey: 'PiggyBank',
                currency: { code: 'PLN', symbol: 'zł' }
              }
            ]
          });
        }),
      ],
    },
  },
};

export const Loading: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get(WALLETS_URL, async () => {
          await delay('infinite');
          return HttpResponse.json({ wallets: [] });
        }),
      ],
    },
  },
};

export const ErrorState: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get(WALLETS_URL, () => {
          return new HttpResponse(null, { status: 500 });
        }),
      ],
    },
  },
};

export const Empty: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get(WALLETS_URL, () => {
          return HttpResponse.json({ wallets: [] });
        }),
      ],
    },
  },
};