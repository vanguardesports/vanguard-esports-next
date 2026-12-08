# Vanguard Esports — Website

Полностью самостоятельный сайт Vanguard Esports на Next.js 15, React 19 и TypeScript.

## Публикация на GitHub Pages

Проект настроен на статический экспорт Next.js (`out/`) и автоматическую публикацию через GitHub Actions.

1. Загрузите **всё содержимое** проекта в корень репозитория.
2. Откройте **Settings → Pages**.
3. В разделе **Build and deployment** установите **Source: GitHub Actions**.
4. Откройте вкладку **Actions** и дождитесь успешного workflow `Deploy Vanguard Esports`.
5. Для первоначальной проверки откройте GitHub Pages URL репозитория.

Для нового репозитория `vanguard-esports-next` GitHub Pages URL будет:
`https://vanguardesports.github.io/vanguard-esports-next/`

Проект автоматически собирается с base path `/vanguard-esports-next`, чтобы страницы и стили работали на временном адресе. При будущем переносе домена `vanguard-esports.ru` нужно будет убрать этот base path и добавить CNAME отдельным изменением.

## Локальный запуск

Требуется Node.js 20 или новее.

```bash
npm install
npm run dev
```

Откройте http://localhost:3000

Проверка production-сборки:

```bash
npm run build
```

Готовая статическая версия появится в папке `out`.

## Важно

- Старый репозиторий и старый сайт не затрагиваются.
- Файл `CNAME` намеренно отсутствует: основной домен не переключаем до проверки временного сайта.
- Контакты и внешние ссылки находятся в `src/data/site.ts`.
- Составы и результаты — там же. Неподтверждённая статистика не выдумывается.
