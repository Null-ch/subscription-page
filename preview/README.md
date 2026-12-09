# Локальный просмотр

Из корня форка запустите `docker compose -f compose.preview.yml up -d --build` и откройте [страницу тестовой подписки](http://localhost:3334/preview).

По умолчанию используется `../subpage-0001.json`. Для другого файла задайте `SUBPAGE_CONFIG_FILE` в окружении. После изменения JSON перезапустите оба сервиса через `docker compose -f compose.preview.yml restart preview-panel`, ????????? ??????? ?????? ???????? `docker compose -f compose.preview.yml up -d --wait preview-panel`, ????? ????????? `docker compose -f compose.preview.yml restart subscription-page`.

Тестовые данные имитируют ответы панели. Ссылка ведёт на служебный домен `.invalid`. Реальная панель и API-токен для просмотра не требуются.

Чтобы остановить просмотр, выполните `docker compose -f compose.preview.yml down`.

## Подключение к панели

Соберите образ из корня форка командой `docker build -t nulls-vpn/subscription-page:local .`. На сервере образ должен быть доступен локально или через ваш реестр. В рабочем Compose замените `image` у сервиса `remnawave-subscription-page` на тег этого образа и обновите сервис через `docker compose up -d remnawave-subscription-page`.

Рабочий контейнер получает настройки подстраницы из панели. Если этот JSON ещё не импортирован, загрузите его в Subpage Builder и назначьте конфигурацию нужной подписке.