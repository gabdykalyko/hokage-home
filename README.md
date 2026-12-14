# hokage.dev

Главная страница проектов и ботов: https://hokage.dev

Статика в nginx-контейнере (`docker-compose.yaml`, лимит памяти 64m). При пуше в `main` GitHub Actions (`.github/workflows/image.yml`) собирает образ `ghcr.io/gabdykalyko/hokage-home:<sha>` и `:main` и вызывает деплой Coolify, а Coolify только скачивает образ. Откат: Actions → Image → Run workflow с `sha` прошлого коммита.
