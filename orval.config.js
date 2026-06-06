module.exports = {
  moneySaver: {
    output: {
      mode: 'tags-split',
      target: './src/api/generated/moneySaver.ts',
      schemas: './src/api/generated/models',
      client: 'react-query',
      httpClient: 'axios',
      clean: true,
      override: {
        useOperationId: true,
        mutator: {
          path: './src/api/axios-instance.ts',
          name: 'axiosInstance',
        },
        modelName: function(name) {
          return name.charAt(0).toUpperCase() + name.slice(1);
        },
      },
    },
    input: {
      target: 'http://localhost:5101/swagger/v1/swagger.json',
    },
  },
};
