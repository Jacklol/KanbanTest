# Универсальный Dockerfile для dev и prod окружений
# Build stage - собираем приложение
FROM --platform=linux/amd64 node:20.11.1-alpine3.19 AS build

WORKDIR /app

# Копируем файлы зависимостей
COPY package*.json pnpm-lock.yaml ./

# Устанавливаем pnpm
RUN npm install -g pnpm@latest

# Устанавливаем зависимости
RUN pnpm install --frozen-lockfile

# Добавляем node_modules в PATH
ENV PATH=/app/node_modules/.bin:$PATH

# Копируем весь проект
COPY . .

# Build arguments для переменных окружения 11
ARG VITE_REACT_APP_STATIC_URL
ARG VITE_REACT_APP_API_URL
ARG VITE_REACT_APP_SITE_URL
ARG VITE_REACT_APP_API_ADMIN
ARG VITE_REACT_APP_CONSOLE_URL
ARG VITE_REACT_APP_PRODUCTION=false
ARG VITE_APPLE_TOUCH_ICON=/apple-touch-icon.png
ARG VITE_FAVICON_32=/favicon-32x32.png
ARG VITE_FAVICON_16=/favicon-16x16.png
ARG APP_PORT=3000

# Передаем build args как ENV для использования в приложении
ENV VITE_REACT_APP_STATIC_URL=$VITE_REACT_APP_STATIC_URL
ENV VITE_REACT_APP_API_URL=$VITE_REACT_APP_API_URL
ENV VITE_REACT_APP_SITE_URL=$VITE_REACT_APP_SITE_URL
ENV VITE_REACT_APP_API_ADMIN=$VITE_REACT_APP_API_ADMIN
ENV VITE_REACT_APP_CONSOLE_URL=$VITE_REACT_APP_CONSOLE_URL
ENV VITE_REACT_APP_PRODUCTION=$VITE_REACT_APP_PRODUCTION
ENV VITE_APPLE_TOUCH_ICON=$VITE_APPLE_TOUCH_ICON
ENV VITE_FAVICON_32=$VITE_FAVICON_32
ENV VITE_FAVICON_16=$VITE_FAVICON_16

# Увеличиваем память для Node.js
ENV NODE_OPTIONS="--max_old_space_size=4096"

# Собираем приложение
RUN pnpm run build

# Production stage - nginx для раздачи статики
FROM nginx:1.25.4-alpine3.18

ARG APP_PORT=3000

# Копируем конфигурацию nginx как шаблон
COPY ./nginx.conf /etc/nginx/templates/default.conf.template

# Копируем собранное приложение
COPY --from=build /app/dist /var/www/html/

# Устанавливаем права
RUN chown -R nginx:nginx /var/www/html && \
    chown -R nginx:nginx /var/cache/nginx && \
    chown -R nginx:nginx /var/log/nginx && \
    chown -R nginx:nginx /etc/nginx/templates && \
    touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid

# Делаем порт динамическим через переменную окружения
ENV PORT=$APP_PORT
EXPOSE $APP_PORT

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:$PORT/ || exit 1

# Запускаем nginx с подстановкой переменных
# Используем root для выполнения envsubst, потом переключаемся на nginx
ENTRYPOINT ["/bin/sh", "-c", "envsubst '${PORT}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf && exec nginx -g 'daemon off;'"]
