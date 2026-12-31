# Техническое SEO и подготовка к запуску

## Что реализовано

- Canonical, уникальные title/description, Open Graph и Twitter Card для каждой существующей страницы.
- `/robots.txt`, `/sitemap.xml`, абсолютные адреса на `https://nexcore.by`. В sitemap включаются только существующие индексируемые страницы. Юридическая страница `/privacy` доступна по ссылке, но не предназначена для выдачи.
- JSON-LD на главной: Organization (бренд NEXCORE), Person (исполнитель), WebSite, WebPage, Service и начальные цены из конфигурации. FAQ синхронизирован с отображаемым содержанием. Не добавлять несуществующие отзывы, рейтинги, офисы, сотрудников, кейсы и сертификаты.
- Основное содержание рендерится на сервере. Анимация не является источником текста, поэтому поисковики могут получить заголовки, описания услуг, цены и FAQ из HTML.
- Статичное изображение ядра имеет адаптивные размеры и приоритетную загрузку; WebGL использует fallback при существенном ограничении производительности.

## Режимы индексации

Индексация выключена по умолчанию. Разрешать её только у финальной версии на основном домене после готовности сайта и обработки заявок.

В настоящей production-среде задайте переменную **`SITE_INDEXABLE=true` до выполнения сборки**. На Vercel Preview индексация останется выключенной даже при наличии этой переменной (проверяется `VERCEL_ENV`). Не используйте домен Vercel как canonical.

Для локальной проверки в Git Bash:

```bash
npm run verify
SITE_INDEXABLE=true npm run build
npm run start
```

В другом терминале:

```bash
curl -fsS http://localhost:3000/robots.txt
curl -fsS http://localhost:3000/sitemap.xml
```

Проверить исходный HTML страницы: canonical на nexcore.by, `index, follow`, правильные OG-данные, один H1, JSON-LD. Внешние URL в локальных метаданных ведут на будущий основной домен намеренно.

Для проверки Preview остановить сервер и собрать заново:

```bash
VERCEL_ENV=preview SITE_INDEXABLE=true npm run build
npm run start
```

В Preview ожидаются `noindex, follow`, пустой sitemap и отсутствие ссылки на sitemap в robots.txt. Googlebot может прочитать noindex, нельзя одновременно полностью запрещать ему обход. Закрытие индексации не является аутентификацией и не защищает чувствительные данные.

## Контроль качества

Запускать Lighthouse на production-сборке, а не в dev. На локальной версии, собранной с `SITE_INDEXABLE=true`, проверить мобильный и десктопный профили. Например, в Chrome DevTools → Lighthouse. Сохранить результаты нескольких запусков (медиана, не лучший из них).

Локальная проверка 31.12.2026 (Lighthouse 13.9.1, production-сборка, два прогона каждого профиля): Performance mobile 93–94, desktop 100; Accessibility, Best Practices и SEO — 100. В тестовой среде без аппаратного GPU корректно использован статичный fallback. Аппаратный WebGL и публичный хостинг нужно отдельно проверить на реальных устройствах; это не результат PageSpeed Insights для nexcore.by.

Цель: Performance, Accessibility, Best Practices и SEO от 90 баллов. Ориентиры реального пользовательского опыта: LCP ≤ 2,5 с, INP ≤ 200 мс, CLS ≤ 0,1 на 75-м процентиле. Балл лабораторного теста и реальные Core Web Vitals — разные измерения; показатели зависят от устройства, сети, хостинга и содержимого.

## Перед публикацией на nexcore.by

1. Завершить настройку безопасного приёма заявок и актуальной политики обработки данных. Не отправлять тестовые заявки с реальными персональными данными на preview.
2. Настроить HTTPS и один главный домен; http и www перенаправлять на https://nexcore.by постоянным редиректом.
3. Убедиться, что основной домен действительно отдаёт production-HTML без блокировки индексации в заголовках ответа или метатегах. Проверить код 200 для страницы, sitemap, robots и OG-картинки.
4. Подтвердить владение доменом в [Google Search Console](https://search.google.com/search-console), [Яндекс Вебмастер](https://webmaster.yandex.com/) и [Bing Webmaster Tools](https://www.bing.com/webmasters/). Отправить sitemap и проверить состояние индексации.
5. Проверить разметку в [Schema Markup Validator](https://validator.schema.org/) и [Google Rich Results Test](https://search.google.com/test/rich-results). Не вся разметка поддерживает расширенные результаты Google.
6. Проверить [PageSpeed Insights](https://pagespeed.web.dev/) для публичного адреса и впоследствии реальные Core Web Vitals. Итоговые метрики не обещать заказчикам заранее.

## Поиск и ответы ИИ (GEO/AEO)

В production разрешён OAI-SearchBot для поисковой функции ChatGPT, отдельно ограничен GPTBot (обучение). Google, Яндекс, Bing и прочие обычные поисковые краулеры разрешены. На хостинге убедиться, что CDN/WAF не блокирует легитимных роботов. Настройки поискового обхода не гарантируют ни индексации, ни цитирования.

Важнее всего полезный оригинальный контент:

- реальные кейсы с задачей бизнеса, решениями, ссылкой на работающий сайт и только подтверждёнными результатами;
- статья с ответами на конкретные запросы клиентов (например: стоимость сайта в Минске, лендинг или многостраничный сайт, что входит в техническое SEO);
- отдельные страницы статей и кейсов с автором, датой реальной публикации/обновления, собственным canonical, метаданными, ссылками между тематическими статьями и разметкой Article/BreadcrumbList;
- добавить в sitemap только после публикации страниц; `lastmod` указывать по фактическому значимому обновлению, а не по времени сборки;
- одинаковое название, контакты и география в сайте и подтверждённых профилях;
- не добавлять искусственные ключевые слова или специальную разметку исключительно ради ответов ИИ. Файл llms.txt не является требованием Google Search.

Источники:
- [Google: оптимизация видимости в генеративном поиске](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google: sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google: noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [OpenAI: роботы поиска и обучения](https://developers.openai.com/api/docs/bots)
- [Яндекс: sitemap](https://yandex.com/support/webmaster/en/indexing-options/sitemap)
- [Bing: sitemap и AI-поиск](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/)
- [Core Web Vitals](https://web.dev/articles/vitals)
