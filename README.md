# NEXORA

**NEXORA** is a responsive project and task management demo for a small team. It is a self-initiated portfolio project built with React, TypeScript, and Vite.

**[Open the live demo](https://slymss.github.io/NEXORA/)**

![NEXORA dashboard on desktop](screenshots/overview-desktop.png)

## English

### What you can do

- View project and task counts, completion progress, and deadlines calculated from the current data.
- Create, edit, and delete projects and tasks. Project deletion also removes its tasks after confirmation.
- Move task cards between **To do**, **In progress**, and **Done** by dragging them. Previous and Next buttons provide a keyboard and touch alternative.
- Search tasks and filter them by project or priority.
- Keep changes in the browser's `localStorage`; restore the sample data with a confirmed reset.
- Use the interface on desktop, tablet, and mobile. Mobile navigation collapses into a menu, and motion is reduced when the system requests it.

### Run locally

Use Node.js 20 or newer. From the `NEXORA` directory:

```bash
npm ci
npm run dev
```

Open the address printed by Vite. Available checks:

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

`npm run build` writes the production site to `dist/` and also creates a self-contained `NEXORA.html`. Open that file directly for a quick local preview. Data stored by a `file://` page is separate from data stored by a local server or GitHub Pages.

### GitHub Pages

This repository publishes automatically through `.github/workflows/deploy.yml`: each push to `main` tests, builds, and deploys `dist/`. To use the workflow in a fork, choose **Pages → Build and deployment → Source: GitHub Actions** in that repository's settings. Vite uses a relative asset base so the site works under a repository path.

### Scope

This is a browser-only demo. It has no accounts, server, or real-time team sync. Each browser keeps its own data. The sample projects and tasks are fictional and can be reset at any time.

### Screenshots

- [Desktop board](screenshots/board-desktop.png)
- [Desktop projects](screenshots/projects-desktop.png)
- [Tablet board](screenshots/board-tablet.png)
- [Mobile board](screenshots/board-mobile.png)

---

## Русская версия

**NEXORA** — адаптивное демонстрационное приложение для управления проектами и задачами небольшой команды. Это самостоятельный проект для портфолио, созданный на React, TypeScript и Vite.

**[Открыть демо](https://slymss.github.io/NEXORA/)**

### Возможности

- Обзор показывает количество проектов и задач, прогресс и сроки, рассчитанные по текущим данным.
- Можно создавать, редактировать и удалять проекты и задачи. При удалении проекта его задачи удаляются после подтверждения.
- Карточки задач перетаскиваются между колонками «К выполнению», «В работе» и «Готово». Кнопки «Назад» и «Далее» подходят для клавиатуры и телефона.
- Поиск и фильтры по проекту и приоритету помогают найти нужные задачи.
- Изменения хранятся в `localStorage` браузера. Исходные демо-данные восстанавливаются через подтверждаемый сброс.
- Интерфейс рассчитан на компьютер, планшет и телефон. На телефоне навигация сворачивается, а при системном предпочтении уменьшенной анимации эффекты сокращаются.

### Запуск

Нужен Node.js версии 20 или новее. В папке `NEXORA` выполните:

```bash
npm ci
npm run dev
```

Откройте адрес, который покажет Vite. Команды проверки:

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

Сборка создаёт сайт в `dist/` и автономный файл `NEXORA.html`. Последний можно открыть напрямую для быстрого просмотра. Хранилище страницы `file://` не совпадает с хранилищем локального сервера или GitHub Pages.

### GitHub Pages

Этот репозиторий публикуется автоматически через `.github/workflows/deploy.yml`: каждое обновление ветки `main` запускает тесты, сборку и публикацию содержимого `dist/`. Для собственной копии репозитория включите **Pages → Build and deployment → Source: GitHub Actions** в её настройках.

### Ограничения

Это демонстрация, работающая только в браузере: без аккаунтов, сервера и синхронизации команды в реальном времени. У каждого браузера свои данные. Примеры проектов и задач вымышлены.

### Снимки экрана

- [Доска на компьютере](screenshots/board-desktop.png)
- [Проекты на компьютере](screenshots/projects-desktop.png)
- [Доска на планшете](screenshots/board-tablet.png)
- [Доска на телефоне](screenshots/board-mobile.png)
