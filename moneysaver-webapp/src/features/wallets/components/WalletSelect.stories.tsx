import type { Meta, StoryObj } from '@storybook/react';
import { http, HttpResponse, delay } from 'msw';
import { WalletSelect } from './WalletSelect';

const WALLETS_URL = '**/api/users/me/wallets';

const meta: Meta<typeof WalletSelect> = {
  title: 'Features/Wallets/WalletSelect',
  component: WalletSelect,
  decorators: [
    (Story) => (
      <div className="max-w-md mx-auto p-8">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    onChange: { action: 'wallet changed' },
  },
};

export default meta;
type Story = StoryObj<typeof WalletSelect>;

const mockWallets = [
  {
    walletId: '1',
    name: 'Konto Główne',
    currentBalance: 5200.0,
    colorHex: '#2563eb',
    iconKey: 'Wallet',
    currency: { code: 'PLN', symbol: 'zł' },
  },
  {
    walletId: '2',
    name: 'Oszczędności',
    currentBalance: 15000.0,
    colorHex: '#16a34a',
    iconKey: 'PiggyBank',
    currency: { code: 'PLN', symbol: 'zł' },
  },
];

export const Default: Story = {
  args: {
    placeholder: 'Wybierz portfel do transakcji',
  },
  parameters: {
    msw: {
      handlers: [
        http.get(WALLETS_URL, () => HttpResponse.json({ wallets: mockWallets })),
      ],
    },
  },
};

export const Selected: Story = {
  args: {
    value: '2',
    placeholder: 'Wybierz portfel',
  },
  parameters: {
    msw: {
      handlers: [
        http.get(WALLETS_URL, () => HttpResponse.json({ wallets: mockWallets })),
      ],
    },
  },
};

export const ValidationError: Story = {
  args: {
    error: true,
    placeholder: 'Wybierz portfel',
  },
  parameters: {
    msw: {
      handlers: [
        http.get(WALLETS_URL, () => HttpResponse.json({ wallets: mockWallets })),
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

export const Empty: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get(WALLETS_URL, () => HttpResponse.json({ wallets: [] })),
      ],
    },
  },
};