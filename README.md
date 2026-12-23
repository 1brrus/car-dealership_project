# Car Dealership API (`car-dealership_project`)

Учебный backend-проект на **Node.js**, **Express** и **ORM Sequelize** с реляционной базой данных **PostgreSQL** (6 связанных сущностей), кастомными SQL-запросами и интерактивной документацией **Swagger UI (OpenAPI 3.0)**[span_2](start_span)[span_2](end_span)[span_3](start_span)[span_3](end_span).

Проект решает задачу автоматизации базовых операций автосалона: ведение иерархии категорий автомобилей, каталога машин, прайс-листов и позиций прайс-листа, а также учёт продаж и проданных автомобилей через единый REST API.

---

## Инструкции по установке

### Требования
* **Docker** и **Docker Compose** (основной способ запуска)
* Либо локально: **Node.js** (в контейнере используется `v18.18.2`), **npm**, **PostgreSQL 15**

### Клонирование и запуск через Docker Compose
```bash
git clone [https://github.com/1brrus/car-dealership_project.git](https://github.com/1brrus/car-dealership_project.git)
cd car-dealership_project
```

Проверьте переменные окружения в `.env` (порт приложения и БД выровнены на `6868` для API/Swagger и `5432` для PostgreSQL) и поднимите сервисы:

```bash
docker compose up -d --build
docker compose ps
```

### Локальная установка зависимостей (при необходимости)
```bash
cd car-dealership-app
npm install
npm start
```

---

## Использование

После запуска сервисов приложение доступно по адресу `http://localhost:6868`, а документация Swagger UI — по адресу `http://localhost:6868/api-docs/`.

### Основные группы эндпоинтов
* `Cars` (`/api/cars`) — CRUD, пагинация (`/paged`), поиск по бренду (`/by-brand`), получение категории и продаж автомобиля
* `CarCategories` (`/api/carcategories`) — CRUD и получение подкатегорий (`/{id}/subcategories`)
* `Pricelists` (`/api/pricelists`) — CRUD, автомобили прайс-листа (`/{id}/cars`), фильтрация по минимальной цене (`/{id}/items`)
* `PricelistCars` (`/api/pricelistcars`) — CRUD позиций прайс-листа
* `Sales` (`/api/sales`) — CRUD и позиции продажи (`/{id}/items`)
* `SaleCars` (`/api/salecars`) — CRUD позиций продаж

### Пример запроса
```bash
curl -s http://localhost:6868/api/cars
```

```javascript
const response = await fetch("http://localhost:6868/api/cars");
const cars = await response.json();
console.log(cars);
```

---

## Вклад

Проект создан в учебных целях. Если вы хотите предложить улучшение или исправление:
1. Создайте форк репозитория `1brrus/car-dealership_project`.
2. Создайте ветку для изменений (`git checkout -b fix/some-improvement`).
3. Зафиксируйте изменения (`git commit -am "describe change"`) и отправьте Pull Request.

---

## Документация

* **Swagger UI (OpenAPI 3.0):** `http://localhost:6868/api-docs/`
* **OpenAPI JSON:** `http://localhost:6868/api-docs/swagger.json`
* **Синтаксис Markdown на GitHub:** https://docs.github.com/ru/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax[span_4](start_span)[span_4](end_span)

---

## Лицензия

Учебный проект; при отсутствии отдельного файла `LICENSE` в репозитории распространяется на условиях, указанных автором репозитория.

---

## Контактная информация

* **Автор:** Ибраимов Руслан Ислямович
* **GitHub:** https://github.com/1brrus

---

## Благодарности

* Методические материалы курса и лабораторных работ (ЛР 12–14) по проектированию БД и REST API[span_5](start_span)[span_5](end_span).
* Экосистема открытого ПО: Express, Sequelize, PostgreSQL, `swagger-jsdoc`, `swagger-ui-express`.
