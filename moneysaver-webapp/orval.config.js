module.exports = {
  moneySaver: {
    output: {
      mode: 'tags-split',
      target: './src/api/moneySaver.ts',
      schemas: './src/models/api',
      client: 'react-query',
      httpClient: 'axios',
      clean: true,
      override: {
        useOperationId: true,
        mutator: {
          path: './src/api-instance/axios-instance.ts',
          name: 'axiosInstance',
        }

      },
    },
    input: {
      target: 'http://localhost:5101/swagger/v1/swagger.json',
    },
  },
};
