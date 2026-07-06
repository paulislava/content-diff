# Клиент сервиса content-diff для отслеживания изменений в контенте

Сервис позволяет отслеживать изменения в контенте в Next.JS-сервисе (возможны и альтернативные платформы).

Каждый раз при генерации данных для страницы, с помощью этого пакета данные отправляются в сервис `content-diff`, который сравнивает данные с предыдущим состоянием. Если обнаружены изменения (новая страница, изменение в данных, удаление страницы) - сервис отправляет сообщение в Mattermost, используя Incoming Webhooks.

Также пакет отправляет данные из `getStaticPaths`. При изменении в списке путей также отправляется сообщение в Mattermost.

При удалении или создании страницы в сообщении также упоминаются ответственные QA-инженеры/Product-менеджеры/разработчики, которые задаются для сервиса и конкретного окружения (dev/ift/prom) в поле `qaUsers`.

Пакет также используется в пакете [redis-sitemap](https://git.sberdevices.ru/sberdevices-frontend/smartmarket/-/tree/master/packages/redis-sitemap) для генерации динамической sitemap.xml (с помощью него отображаются актуальные даты изменения страниц).

## Начало работы

Каждый сервис, в котором вы хотите отслеживать изменения в контенте, необходимо зарегистрировать.

Для этого нужно отправить POST-запрос на адрес `https://content-diff.prom.fine.sberdevices.ru/services` с содерижмым:

```typescript
type CreateServiceRequest = {
    name: string;
    mattermostHookId?: string; 
};
```

`name` - название сервиса на латинице в snake_case. Например, `gigachat-catalog`.

`mattermostHookId` - ID Incoming Webhook из mattermost.

Пример запроса:

```bash
curl -X POST https://content-diff.prom.fine.sberdevices.ru/services \
  -H "Content-Type: application/json" \
  -d '{
    "name": "gigachat-catalog",
    "mattermostHookId": "your-mattermost-hook-id"
  }'
```

В ответе вы получите структуру с Service ID, который нужно сохранить:

```json
{
    status: 'ok',
    code: Ваш Service ID,
}
```

Другие методы по управлению сервисом (кастомный `mattermostHookId` для dev/ift-окружения, указание ответственных `qaUsers` для всех окружений, отключение сообщений для определенных environment, etc.), а также описание всех API-методов `content-diff` в [Swagger](https://content-diff.prom.fine.sberdevices.ru/swagger).

## Использование

### Переменные окружения

Добавьте в .env.example:

```env
# Настройки интеграции с сервисом content-diff
DISABLE_CONTENT_DIFF=1
CONTENT_DIFF_SERVICE_ID='YOUR_SERVICE_ID' # Ваш Service Id в content-diff
# CONTENT_DIFF_BASE_URL=https://content-diff.dev.fine.sberdevices.ru
```

Добавьте в .env:

```env
# Настройки интеграции с сервисом content-diff
DISABLE_CONTENT_DIFF=1
CONTENT_DIFF_SERVICE_ID=<Service Id в content-diff>
# CONTENT_DIFF_BASE_URL=https://content-diff.dev.fine.sberdevices.ru
```

### Инициализация сервиса

helpers/content-diff.ts:

Если используете [redis-sitemap](https://git.sberdevices.ru/sberdevices-frontend/smartmarket/-/tree/master/packages/redis-sitemap):

```javascript
import { contentDiffService as rawService } from '@sberdevices/redis-sitemap';

if (!rawService) {
    throw new Error('contentDiffService was not created. Check process.env.CONTENT_DIFF_SERVICE_ID');
}

export const contentDiffService = rawService;
```

Если не используете:

```javascript
import { getService } from '@sberdevices/content-diff';

export const contentDiffService = getContentDiffService(process.env.CONTENT_DIFF_SERVICE_ID);
```

### Отправка props

В getStaticProps после получения пропсов:

```javascript
contentDiffService.sendContentProps.safe(CONTENT_DIFF_TYPE, slug, props);
```

#### При ненайденной сущности и прочих отправках notFound

```javascript
contentDiffService.sendNotFound.safe(CONTENT_DIFF_TYPE, slug);
```

### Отправка paths

В getStaticPaths после получения страниц:

```javascript
contentDiffService.sendPaths.safe(type, pathSlugs[]);
```

Если нужна обработка ошибок отправки, то нужно использовать функции без safe-суффикса.

### Получение информации о контенте

```javascript
const info = await contentDiffService.getContentInfo(type, id);
```

Ответ придет в формате:

```typescript
export type ContentInfo = {
    createdAt: string;
    updatedAt: string;
};
```

## Локальная разработка

Чтобы локально смотреть изменения в пакете:

1. В content-diff выполнить `npm ci` и `npm run build` , если ты еще этого не делал
1. В package.json в нужном сервисе меняешь версию пакет на локальный путь к пакету file:../../packages/content-diff
2. В терминале пишешь `npm install @sberdevices/content-diff`
3. Готово. При изменениях в пакете, в папке sm-sites-components нужно выполнить `npm run build`, изменения должны подтянуться по хот релоаду

P.S. Перед пушем необходимо вернуть общедоступную версию пакета и снова выполнить `npm install @sberdevices/content-diff`
