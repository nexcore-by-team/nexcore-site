import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Политика конфиденциальности | NEXCORE',
  description: 'Политика обработки персональных данных сайта nexcore.by.',
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl">
        Политика конфиденциальности
      </h1>
      <div className="text-muted-foreground mt-8 space-y-4 text-sm leading-relaxed">
        <p>
          Сайт nexcore.by собирает контактные данные (имя, телефон или
          Telegram-ник), которые пользователь добровольно оставляет в форме
          заявки. Данные используются исключительно для связи по запросу клиента
          и не передаются третьим лицам.
        </p>
        <p>
          Пользователь может отозвать согласие на обработку данных, написав на
          hello.nexcoreby@gmail.com. После отзыва данные удаляются.
        </p>
        <p>
          Сайт может использовать обезличенные счётчики аналитики для оценки
          посещаемости. Подробности — после подключения аналитики.
        </p>
      </div>
    </main>
  );
}
