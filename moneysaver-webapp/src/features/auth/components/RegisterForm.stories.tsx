// src/features/auth/components/RegisterForm.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { BrowserRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { RegisterForm } from './RegisterForm';

const meta: Meta<typeof RegisterForm> = {
  title: 'Features/Auth/RegisterForm',
  component: RegisterForm,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <div className="max-w-md mx-auto mt-8">
          <Story />
        </div>
      </BrowserRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RegisterForm>;

export const Default: Story = {
  parameters: {
    msw: {
      handlers: [
        // Mockowanie listy walut
        http.get('*/api/currencies', () => {
          return HttpResponse.json({
            currencies: [
              { code: 'PLN', description: 'Polish Złoty', symbol: 'zł' },
              { code: 'USD', description: 'US Dollar', symbol: '$' },
              { code: 'EUR', description: 'Euro', symbol: '€' },
            ],
          });
        }),
      ],
    },
  },
};

export const LoadingCurrencies: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('*/api/currencies', async () => {
          await new Promise(resolve => setTimeout(resolve, 5000));
          return HttpResponse.json({ currencies: [] });
        }),
      ],
    },
  },
};