# Kanban Board — аналог Trello и Jira
![Kanban Part 1-Обложка](https://github.com/user-attachments/assets/7dd25529-3700-4e9d-8bfb-d668fb6f3c47)

## Описание
Это полнофункциональный Kanban Board, вдохновленный Trello и Jira. Проект реализует классическую доску для управления задачами с поддержкой drag & drop, REST API и возможностью дальнейшего расширения.

В первой части реализована базовая структура:
- Проектирование данных (доски, колонки, задачи)
- Backend на Spring Boot с REST API
- Frontend на React с подключением к API
- Добавление и отображение первых задач на доске
- Drag & Drop для перемещения задач между колонками

Планируется в следующих частях:
- Реал-тайм обновления через WebSocket
- Авторизация и аутентификация пользователей
- Роли и права доступа
- Красивый UI с анимациями и дополнительными функциями (комментарии, вложения и т.д.)

## Смотрите серию видео на YouTube: <br>
[Смотреть видео на YouTube](https://www.youtube.com/watch?v=UAyOmZEq4aY)

## Технологии
- Frontend: React, React DnD (или @dnd-kit / react-beautiful-dnd для Drag & Drop)
- Backend: Spring Boot, Spring Data JPA (или аналог)
- База данных: H2 (для разработки) / PostgreSQL/MySQL (для продакшена)
- Другое: REST API, Maven/Gradle, Axios для запросов

## Установка и запуск
### Предварительные требования
- Java 17+
- Node.js 18+
- Maven или Gradle
- Git

### Клонирование репозитория
```bash 
git clone https://github.com/ВАШ_ЮЗЕРНЕЙМ/kanban-board-react-spring.git
cd kanban-board-react-spring
```

### Backend (Spring Boot)
```Bash

cd backend
./mvnw spring-boot:run  # или gradlew bootRun
```
Backend запустится на http://localhost:8080

### Frontend (React)
```Bash
cd frontend
npm install
npm start
```

Frontend запустится на http://localhost:3000 и будет проксировать запросы к backend.

## Структура проекта
```text
kanban-board/
├── backend/          # Spring Boot приложение (REST API, entities, controllers)
├── frontend/         # React приложение (components, pages, drag & drop логика)
└── README.md
```

## Планы развития
 - [ ] WebSocket для реал-тайм обновлений
 - [ ] Авторизация (JWT или Spring Security)
 - [ ] Множественные доски и пользователи
 - [ ] Комментарии, метки, дедлайны
 - [ ] Деплой на Heroku/Vercel

## Contributing
Приветствуются pull requests!
Форкните репозиторий, создайте ветку и отправьте PR с описанием изменений.

## Лицензия
MIT License — свободно используйте и модифицируйте.
👨‍💻 Удачной разработки! Если понравилось — ставьте ⭐ репозиторию и подписывайтесь на канал за продолжением серии.
