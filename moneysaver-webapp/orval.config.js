module.exports = {
  moneySaver: {
    output: {
      mode: 'tags-split',
      target: './src/api/generated/moneySaver.ts',
      schemas: './src/api/generated/model',
      client: 'react-query',
      httpClient: 'axios', // <--- WYMUSZENIE AXIOSA
      clean: true,
      override: {
        useOperationId: true, // <--- UŻYWA TWOICH NAZW (np. GetCurrencies)
        mutator: {
          path: './src/api/axios-instance.ts',
          name: 'axiosInstance',
        },
      },
    },
    input: {
      target: 'http://localhost:5101/swagger/v1/swagger.json',
    },
  },
};