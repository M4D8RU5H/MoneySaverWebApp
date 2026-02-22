# używamy wersji node dopasowanej do Twojej lokalnej
FROM node:24-alpine

WORKDIR /app

# kopiujemy pliki zalezności
COPY package*.json ./

# instalujemy paczki
RUN npm install

# kopiujemy resztę kodu
COPY . .

# Vite domyślnie działa na porcie 5173
EXPOSE 5173

# uruchamiamy serwer deweloperski
# flaga --host jest niezbędna, aby Docker mógł przekazać ruch do Twojej przeglądarki
CMD ["npm", "run", "dev", "--", "--host"]