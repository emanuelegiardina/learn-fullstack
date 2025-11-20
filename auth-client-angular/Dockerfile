# ======= STAGE 1: BUILD =======
FROM node:20 AS build
WORKDIR /app

# Copia file di dipendenze e installa i moduli
COPY package*.json ./
RUN npm install

# Copia tutto il resto del progetto
COPY . .

# Compila il progetto Angular in modalità produzione
RUN npm run build -- --configuration production


# ======= STAGE 2: NGINX =======
FROM nginx:alpine

# Copia la build Angular (cartella dist/) dentro la root web di Nginx
COPY --from=build /app/dist/auth-client/browser /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
