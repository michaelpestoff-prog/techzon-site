# TECHZON

Статический интернет-магазин компьютерной техники (HTML, CSS, JavaScript). Сборка не нужна.

## Структура
- `index.html` — разметка
- `css/style.css` — стили
- `js/app.js` — каталог, фильтры, корзина (товары в массиве `P`)
- `favicon.svg`, `vercel.json`

## Публикация на Vercel
1. Распакуйте архив и загрузите папку в репозиторий GitHub, затем нажмите Add New → Project на vercel.com и выберите репозиторий.
2. Framework Preset: Other. Build Command и Output Directory оставьте пустыми.
3. Или через CLI: `npm i -g vercel`, затем `vercel --prod` в папке проекта.

## Локальный запуск
`npx serve .` или `python3 -m http.server 8000`
