import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { createPageMetadata } from '@/config/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: `${siteConfig.legal.privacyLabel} | NEXCORE`,
    description:
      'Политика в отношении обработки персональных данных сайта nexcore.by.',
    path: siteConfig.legal.privacyHref,
    index: false,
  });
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pt-22 pb-16 sm:px-6">
      <Link
        href="/"
        className="text-muted-foreground hover:text-primary mb-8 inline-flex items-center gap-2 text-sm font-medium transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        На главную
      </Link>

      <h1 className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl">
        {siteConfig.legal.privacyLabel}
      </h1>

      <div className="text-muted-foreground mt-8 space-y-6 text-sm leading-relaxed">
        <p>
          Настоящая Политика определяет порядок обработки и защиты персональных
          данных пользователей сайта <strong>nexcore.by</strong> в соответствии
          с Законом Республики Беларусь от 7 мая 2021 г. № 99-З «О защите
          персональных данных».
        </p>

        <section className="space-y-2">
          <h2 className="text-foreground text-base font-bold">
            1. Оператор персональных данных
          </h2>
          <p>
            Оператором персональных данных является физическое лицо, применяющее
            налог на профессиональный доход:{' '}
            <strong>Шахов Алексей Юрьевич</strong> (УНП: AC2352491, e-mail:{' '}
            <a
              href="mailto:hello.nexcoreby@gmail.com"
              className="text-foreground hover:text-primary underline transition-colors"
            >
              hello.nexcoreby@gmail.com
            </a>
            ).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-foreground text-base font-bold">
            2. Какие данные собираются и зачем
          </h2>
          <p>
            При заполнении формы обратной связи на сайте пользователь
            добровольно предоставляет:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>имя;</li>
            <li>номер телефона или никнейм в Telegram;</li>
            <li>выбранный вид услуги;</li>
            <li>
              сведения о задаче (комментарий или ссылку на сайт, если указаны).
            </li>
          </ul>
          <p>
            <strong>Цель обработки:</strong> обратная связь с пользователем,
            консультация и расчёт стоимости разработки сайта или веб-сервиса.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-foreground text-base font-bold">
            3. Условия и сроки обработки
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Обработка осуществляется с согласия пользователя, выраженного
              путём установки соответствующего чекбокса при отправке формы на
              сайте.
            </li>
            <li>
              Для уведомления оператора данные заявки передаются через Telegram
              Bot API. Обработка посредством Telegram-ботов осуществляется на
              серверах за пределами Республики Беларусь, что влечёт
              трансграничную передачу персональных данных. В отдельных странах
              возможны риски, связанные с отсутствием надлежащего уровня их
              защиты.
            </li>
            <li>
              Персональные данные хранятся не дольше, чем этого требуют цели
              обработки, либо до момента отзыва согласия пользователем.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-foreground text-base font-bold">
            4. Права пользователя и отзыв согласия
          </h2>
          <p>В соответствии со статьями 10–15 Закона пользователь вправе:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>отозвать согласие в любое время;</li>
            <li>
              получить информацию об обработке своих данных в течение пяти
              рабочих дней;
            </li>
            <li>
              потребовать уточнения неполных, устаревших или неточных данных;
            </li>
            <li>
              получить сведения о предоставлении своих данных третьим лицам один
              раз в календарный год бесплатно;
            </li>
            <li>
              потребовать прекращения обработки и удаления данных при отсутствии
              правовых оснований для обработки;
            </li>
            <li>
              обжаловать действия оператора в Национальный центр защиты
              персональных данных Республики Беларусь и в суд.
            </li>
          </ul>
          <p>
            Для отзыва согласия, уточнения данных, получения сведений об их
            предоставлении третьим лицам и прекращения обработки применяются
            сроки и условия, предусмотренные Законом (в частности,
            пятнадцатидневный срок).
          </p>
          <p>
            Заявления подаются в порядке статьи 14 Закона, а отзыв согласия
            возможен также в форме, посредством которой оно было получено. По
            вопросам обработки данных и порядка подачи заявлений можно связаться
            с оператором по электронной почте{' '}
            <a
              href={`mailto:${siteConfig.links.email}`}
              className="text-foreground hover:text-primary underline transition-colors"
            >
              {siteConfig.links.email}
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-foreground text-base font-bold">
            5. Файлы cookie и аналитика
          </h2>
          <p>
            Для анализа посещаемости и улучшения работы сайта могут
            использоваться обезличенные данные о действиях посетителей (файлы
            cookie и веб-аналитика). Пользователь может ограничить или отключить
            сохранение файлов cookie в настройках своего браузера.
          </p>
        </section>
      </div>
    </main>
  );
}
