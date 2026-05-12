# Лесной — демо-сайт кафе-бара

Демонстрационный сайт для кафе-бара «Лесной» (lesnoy.kg) в Бишкеке.

**Live demo:** https://rjv-vi.github.io/lesnoy-cafe/

## Стек

- Next.js 16 (App Router) + статический экспорт
- TypeScript
- Tailwind CSS 4
- Framer Motion (параллакс, анимации появления, layoutId-табы)
- next/font (Cormorant Garamond, Inter, Tangerine — кириллица)

## Что внутри

- **Hero** с параллакс-фоном, падающими листьями и shimmer-заголовком
- **О нас** — две фотографии, плитки со статистикой
- **Меню** с табами категорий и карточками блюд (5 категорий, 21 блюдо)
- **Атмосфера** — мозаичная сетка с per-tile параллаксом
- **«101 дерево»** — анимированный счётчик-easeOutCubic
- **Бронь стола** — форма открывает WhatsApp с готовым сообщением
- **Контакты** — Google Maps embed (тёмная стилизация через CSS-фильтры)
- Sticky **WhatsApp FAB** + кастомные SVG-иконки бренда

Полностью адаптивно: от мобильных до десктопа.

## Запуск локально

```bash
npm install
npm run dev   # http://localhost:3000
```

## Сборка

```bash
npm run build
# Готовая статика в ./out/
```

## Деплой

Автоматический через GitHub Actions при push в `main` — см. `.github/workflows/deploy.yml`.

## Структура

```
src/
├─ app/         layout.tsx, page.tsx, globals.css (тема в @theme)
├─ components/  Header, Hero, About, MenuSection, Gallery, Trees,
│               Booking, Contact, Footer, WhatsAppFab, Logo, Leaves, BrandIcons
└─ lib/         site.ts (контакты), menu.ts, gallery.ts
```

## Контент

Тексты — реальные с Instagram @lesnoy.kg. Фотографии — сток с Unsplash
(в продакшене заменить на собственные кафе).
