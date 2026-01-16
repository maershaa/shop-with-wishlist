## **_Пошаговое руководство по инициализации, подключению к GitHub и деплою проекта_**

---

## Проверка Node.js

Убедись, что Node.js установлен: node --version

---

# Aлгоритм создания и деплоя проекта на Vite с GitHub Pages

---

## 1️⃣ Создание проекта на Vite и установка зависимостей

```bash
pwd
```

pwd - напечатать рабочую директорию и вы узнаете в какой папке находитесь и где
открыт терминал верно?

1. Создаём новый проект через Vite:

```bash
npm create vite@latest my-project

или если  вы хотите развернуть проект непосредственно в той папке, где вы сейчас находитесь (без создания подпапки), используйте точку . вместо имени проекта

npm create vite@latest .
```

- Выбираем `vanilla` или `vanilla-js` (если чистый JS), либо `vue/react` по
  желанию.
- Переходим в папку проекта:

```bash
cd my-project
```

2. Устанавливаем все зависимости:

```bash
npm install
```

---

## 2️⃣ Инициализация Git-репозитория

1. Инициализируем локальный репозиторий:

```bash
git init
```

2. Добавляем все файлы:

```bash
git add .
```

3. Первый коммит:

```bash
git commit -m "Initial commit: create project with Vite"
```

- **Первый коммит** содержит исходники проекта, package.json, node_modules не
  обязательно пушить.

4. Переименовываем ветку в main (если нужно):

```bash
git branch -M main
```

---

## 3️⃣ Создание удалённого репозитория на GitHub

1. Создаём репозиторий на GitHub

2. Не добавляем README, чтобы не было конфликтов с локальным репозиторием.

---

## 4️⃣ Связь локального репозитория с удалённым и отправка изменений

1. Добавляем remote:

```bash
git remote add origin https://github.com/USERNAME/название проекта.git
```

2. Пушим ветку main:

```bash
git push -u origin main
```

- После этого локальный репозиторий связан с GitHub.

---

## 5️⃣ Создание vite.config.js

- **Файл находится в ветке main**, на уровне package.json.
- Пример для многостраничного проекта (MPA) без `base`:

```js
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/Practice-Promises-Date-flatpickr-notiflix/',

  // Если многостраничный сайт
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        colorSwitcher: resolve(__dirname, '01-color-switcher.html'),
        countdownTimer: resolve(__dirname, '02-timer.html'),
        promiseGenerator: resolve(__dirname, '03-promises.html'),
      },
    },
  },
});
```

---

## 6️⃣ Настройка npm-скрипта для деплоя

1. Устанавливаем пакет `gh-pages`:

```bash
npm install --save-dev gh-pages
```

2. В `package.json` добавляем скрипт:

```json
"scripts": {
x}
```

- Скрипт берёт содержимое папки `dist/` и пушит в ветку `gh-pages`.

---

## 7️⃣ Алгоритм работы с проектом локально и на GitHub Pages

1. Работаем **на ветке main**.
2. Вносим изменения в исходники (HTML, JS, CSS, src/).
3. Проверяем локально:

```bash
npm run dev      # быстрый dev-сервер
npm run preview  # проверка сборки
```

4. Когда готово — собираем проект:

```bash
npm run build
```

- Появляется папка `dist/` с готовыми к публикации файлами.

5. Деплой на GitHub Pages:

```bash
npm run deploy
```

- Содержимое dist пушится в ветку **gh-pages**.
- GitHub Pages автоматически отдаёт сайт с этой ветки.

---

## 8️⃣ Ветки и коммиты

- **main** — исходники проекта + vite.config.js + npm-библиотеки.
- **gh-pages** — только готовая сборка (dist).

Да, точно! Ты правильно поняла. Вот **корректный пошаговый алгоритм для внесения
изменений после того, как проект уже настроен с main и gh-pages**:

---

## Алгоритм внесения изменений и обновления сайта

**Переключаемся на ветку main** (если ещё не на ней):

```bash
git checkout main
```

**Вносим изменения в проект**

- HTML, JS, CSS, npm-библиотеки, src/ и т.д.

**Проверяем статус Git и делаем коммит**:

```bash
git status

git add .

git commit -m "feat: описание изменений"

git push

```

**Собираем проект с Vite**:

```bash
npm run build
* dist/ теперь содержит обновлённую сборку с актуальными путями, включая `base`, если он указан.

npm run deploy
* Ветка gh-pages обновится автоматически.
* Сайт на GitHub Pages сразу будет показывать новые файлы, включая JS и CSS без 404.
```

### Пример коммитов:

1. **Первый коммит**

```text
Initial commit: create project with Vite
```

- В main, содержит исходники проекта.

2. **Добавление vite.config.js**

```text
feat: add vite.config.js for multi-page support
```

- В main, чтобы сборка могла создать MPA.

3. **Деплой dist на GitHub Pages**

```text
chore: deploy dist to gh-pages
```

- Ветка gh-pages создаётся автоматически при `npm run deploy`.

4. **Изменения исходников**

```text
feat: update timer and style improvements
```

- В main, затем снова сборка и деплой.

---

## 9️⃣ Основные моменты

- **Исходники не публикуются напрямую на Pages** — только через dist.
- **gh-pages** не объединяем с main, это отдельная ветка для публикации.
- npm-библиотеки (`notifyx`, `flatpickr`) работают только после сборки Vite.
- Добавлять новые страницы MPA — через `rollupOptions.input` в vite.config.js.

## Структура проекта

```
my-app/
│
├─ dist/                    # Сборка проекта для продакшена
├─ node_modules/            # Установленные зависимости
├─ public/                  # Статические файлы (доступны напрямую)
│
├─ src/                     # Исходный код проекта
│   ├─ main.js              # Точка входа
│   │
│   ├─ styles/              # Стили проекта
│   │   ├─ main.css
│   │   └─ variables.css
│   │
│   ├─ pages/               # Логика отдельных страниц
│   │   ├─ home.js
│   │   ├─ about.js
│   │   └─ contact.js
│   │
│   ├─ components/          # Переиспользуемые компоненты
│   │   ├─ header.js
│   │   ├─ footer.js
│   │   └─ modal.js
│   │
│   ├─ constants/           # Константы и ключи состояния
│   │   ├─ state.js
│   │   └─ storageKeys.js
│   │
│   ├─ data/                # Статические данные
│   │   └─ products.js
│   │
│   └─ helpers/             # Вспомогательные функции
│       ├─ createModal.js
│       └─ createMarkup.js
│
├─ index.html               # Главная страница
├─ about.html               # Страница "О нас"
├─ contact.html             # Страница "Контакты"
│
├─ package.json             # Зависимости и npm-скрипты
├─ vite.config.js           # Конфигурация Vite
└─ README.md                # Документация проекта
```

## 📌 Правила именования коммитов

### 🔹 `init`

Используется **только один раз** — при создании проекта.  
Содержит первоначальную структуру проекта и базовые файлы.

**Пример:**  
`init: initial project structure`

---

### 🔹 `feat`

Добавлена новая функциональность (feature).  
Всё новое, что **появляется для пользователя** или с чем он может
взаимодействовать.

**Пример:**  
`feat: add reel spinning animation`  
`feat: add balance recharge modal`

---

### 🔹 `fix` / `bugfix`

Исправлена ошибка или некорректное поведение.

**Пример:**  
`fix: incorrect reel stop position`  
`bugfix: balance was not updating correctly`

---

### 🔹 `docs`

Добавлена или обновлена документация.  
README, инструкции, комментарии, описания проекта.

**Пример:**  
`docs: update README with setup instructions`

---

### 🔹 `style`

Изменения внешнего вида или форматирования кода **без изменения логики**.  
CSS, отступы, шрифты, форматирование.

**Пример:**  
`style: improve modal layout and colors`

---

### 🔹 `refactor`

Переработка кода без добавления новой функциональности и без исправления
багов.  
Улучшение структуры, читаемости, оптимизация.

**Пример:**  
`refactor: simplify spinReel logic`

---

### 🔹 `chore`

Служебные изменения.  
Обновление зависимостей, настройки сборщика, конфигурация проекта.

**Пример:**  
`chore: update project configuration`
`chore: add comments and minor code cleanup`

---
