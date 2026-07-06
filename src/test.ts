import { getService } from '.';

import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../', '.env') });

async function testContentDiffService() {
    // Получаем serviceId из переменной окружения
    const serviceId = process.env.CONTENT_DIFF_SERVICE_ID || '15ebfea5-3e44-401d-842a-7c2a5f955a8f';

    if (!serviceId) {
        console.error('Ошибка: CONTENT_DIFF_SERVICE_ID не установлен в переменных окружения');
        process.exit(1);
    }

    console.log(`Инициализация сервиса с serviceId: ${serviceId}`);

    // Инициализируем сервис
    const service = getService(serviceId);

    // Тестовые данные для отправки
    const testData = {
        type: 'test-content',
        id: `test`,
        data: {
            title: 'Тестовый контент',
            description: 'Это тестовые данные для проверки работы сервиса',
            metadata: {
                version: '1.0.0',
                environment: process.env.SERVICE_ENVIRONMENT || 'dev',
            },
        },
        path: '/test/path',
    };

    console.log('Отправка тестовых данных через sendContentProps...');
    console.log('Данные:', JSON.stringify(testData, null, 2));

    try {
        // Отправляем данные
        const result = await service.sendContentProps.safe(testData.type, testData.id, testData.data, testData.path);

        console.log('✅ Данные успешно отправлены!');

        if (result) {
            console.log(await result.json());
        }
    } catch (error) {
        console.error('❌ Ошибка при отправке данных:', error);
        process.exit(1);
    }
}

// Запускаем тест
testContentDiffService().catch((error) => {
    console.error('Критическая ошибка:', error);
    process.exit(1);
});
