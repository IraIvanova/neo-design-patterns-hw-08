# Генератор документів на TypeScript

Програма формує документ із секцій, абзаців і списків та виводить його у форматі Markdown, HTML або звичайного тексту.

У проєкті використано патерн Observer. Тепер під час генерації можна побачити, у якому порядку рендеряться елементи, скільки їх у документі та скільки часу зайняв рендеринг.

## Структура проєкту

- `src/main.ts` — створює документ і виводить його в консоль або файл.
- `src/interfaces/` — інтерфейси елемента документа (`DocNode`) та рендерера (`DocRenderer`).
- `src/nodes/` — елементи документа (`Section`, `Paragraph`, `List`).
- `src/renderers/` — класи для форматування документа.
- `src/factories/RendererFactory.ts` — створює рендерер для вибраного формату.
- `src/RenderEventPublisher.ts` — зберігає підписників і повідомляє їх про завершення рендерингу кожного елемента.
- `src/subscribers/` — підписники, які виводять лог, статистику й час рендерингу.

## Запуск

```bash
npm install
npx ts-node src/main.ts markdown output.md
```

Документ збережеться у файлі `output.md`. Для інших форматів замість `markdown` можна вказати `html` або `plain`. Якщо запустити `npm start` без аргументів, документ також з’явиться в консолі.

### Приклад виводу в консолі

```text
[Log] Rendered Paragraph (44 chars)
[Log] Rendered Paragraph (53 chars)
[Log] Rendered List (3 items)
[Log] Rendered Section ("Composite", level 2)
[Log] Rendered Paragraph (34 chars)
[Log] Rendered List (2 items)
[Log] Rendered Section ("Bridge", level 2)
[Log] Rendered Section ("Основні патерни", level 2)
[Log] Rendered Section ("Структурні патерни", level 1)
[Summary] Rendered 3 paragraphs, 2 lists, 4 sections
[Performance] Total render time: 1.584ms
```

Час рендерингу може відрізнятися при кожному запуску.

## Приклад виводу (фрагмент Markdown)

```markdown
## Composite

Дозволяє створювати деревоподібні структури об'єктів.

- Спрощує структуру
- Гнучкий код
- Легка підтримка
```

## Патерни проєктування

**Composite (Компонувальник)** об’єднує елементи в дерево. [Section](src/nodes/Section.ts) зберігає абзаци, списки та вкладені секції в масиві `DocNode[]`. Метод `Section.render()` викликає `render()` для кожного дочірнього елемента.

**Bridge (Міст)** відокремлює структуру документа від форматування. Елементи `DocNode` отримують через конструктор реалізацію `DocRenderer`. Наприклад, [Paragraph](src/nodes/Paragraph.ts) передає текст методу `renderer.renderParagraph()`, а вибраний рендерер форматує його.

## Як працює Observer

У [main.ts](src/main.ts) підключено трьох підписників через `RenderEventPublisher.subscribe()`. Коли елемент готовий, [BaseNode](src/nodes/BaseNode.ts) викликає `RenderEventPublisher.notify(context)`. Видавець передає один і той самий об’єкт `RenderContext` у метод `update()` кожного підписника.

Поле `event` вказує, що сталося. Поле `type` є лише в події рендерингу окремого елемента.

| `event` | Що означає | `type` |
| --- | --- | --- |
| `nodeRendered` | Завершено рендеринг елемента | `Section`, `Paragraph` або `List` |
| `renderComplete` | Документ готовий | Поле відсутнє |

- `RenderLoggerSubscriber` виводить тип елемента та його опис. Кожен елемент сам формує поле `description`. Наприклад, для списку це кількість пунктів.
- `SummaryCollector` рахує елементи за типом у `Map`. Наприкінці він виводить кількість елементів у порядку першої появи типів і очищає лічильники.
- `PerformanceSubscriber` виводить загальний час рендерингу документа в мілісекундах.

У логах секція «Composite» з’являється після абзацу та списку, бо спочатку вона рендерить свої дочірні елементи.

У `main.ts` документ формується одним викликом `renderer.wrapDocument(doc.render())`. Спочатку `BaseNode.render()` вимірює час рендерингу кожного елемента й передає його в події `nodeRendered`. Коренева секція завершується останньою, тому останній замір уже враховує всі вкладені елементи.

Метод `BaseRenderer.wrapDocument()` викликає `wrapContent()` для вибраного формату, а потім один раз надсилає подію завершення через `RenderEventPublisher.notify({ event: 'renderComplete' })`. Підписники отримують її через `update()`. У цей момент `SummaryCollector` виводить статистику, а `PerformanceSubscriber` — останній збережений замір. Час виконання `wrapDocument()` і запису у файл до нього не входить.