# Imagen de producción de Pase (Node.js 24, sin dependencias externas).
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
COPY . .
RUN npm test && npm run build
USER node
EXPOSE 3000
# Las claves de Supabase se pasan al ejecutar: docker run --env-file .env.local ...
CMD ["node", "server/local.mjs"]
