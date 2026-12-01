/* Роботи для телефона. Щоб замінити: покласти новий екран у img/l-<назва>.webp (640 px завширшки) і поправити рядок тут. */
export const REAL = [
  { id: 'gold', name: 'Gold Auto', kind: 'СТО, Кременчук', note: 'Сайт і Telegram-бот', stat: true, from: 330, url: 'https://goldauto.online/', bg: '#f4c600', fg: '#0b0b0b' },
  { id: 'volt', name: 'Volt Master', kind: 'Фари й ліхтарі', note: 'Сайт і бот для майстерні', from: 350, url: 'https://voltmaster.rv.ua/', bg: '#c8171f', fg: '#ffffff' },
];
export const DEMO = {
  auto: { id: 'autoparts', name: 'Артикул', kind: 'Демо, автозапчастини', bg: '#dfe6ee', fg: '#0b0b0b' },
  beauty: { id: 'nails', name: 'Мигдаль', kind: 'Демо, студія манікюру', bg: '#f3cfd6', fg: '#2c0714' },
  clinic: { id: 'dental', name: 'Ясна', kind: 'Демо, стоматологія', bg: '#cfe6dc', fg: '#07281f' },
  food: { id: 'coffee', name: 'Помол', kind: 'Демо, кавʼярня', bg: '#3a2118', fg: '#fff1e2' },
  shop: { id: 'flowers', name: 'Стебло', kind: 'Демо, квіти', bg: '#dbe7c9', fg: '#13260d' },
  fitness: { id: 'fitness', name: 'ТЕМП', kind: 'Демо, фітнес', bg: '#17181a', fg: '#ffffff' },
};
/* Перший екран: кольори й слова під нішу. Жодних вигаданих фактів про бізнес: ні цін, ні годин, ні адрес. */
export const NICHE = {
  auto: { who: 'вашого СТО', bg: '#1f5eff', fg: '#ffffff', ui: '#0f1216', ink: '#ffffff', acc: '#ffd21f', on: '#14110a', t: 'Запис на ремонт', cta: 'Записатися', ch: ['Діагностика', 'Шини', 'Мастило'], note: 'Новий запис', def: 'Ваше СТО' },
  beauty: { who: 'вашого салону', bg: '#f2a7b8', fg: '#33081a', ui: '#fff6f7', ink: '#33081a', acc: '#b3194f', on: '#ffffff', t: 'Вільний час', cta: 'Записатися', ch: ['Стрижка', 'Манікюр', 'Брови'], note: 'Новий запис', def: 'Ваш салон' },
  clinic: { who: 'вашої клініки', bg: '#12806a', fg: '#f1fff9', ui: '#f4fbf8', ink: '#06261f', acc: '#12806a', on: '#ffffff', t: 'Запис до лікаря', cta: 'Записатися', ch: ['Огляд', 'Лікар', 'Аналізи'], note: 'Новий запис', def: 'Ваша клініка' },
  food: { who: 'вашого закладу', bg: '#e8672c', fg: '#fff6ea', ui: '#1f120c', ink: '#fff1e2', acc: '#ffb05c', on: '#26120a', t: 'Меню', cta: 'Замовити', ch: ['Кава', 'Випічка', 'Торти'], note: 'Нове замовлення', def: 'Ваш заклад' },
  shop: { who: 'вашого магазину', bg: '#b9d94c', fg: '#16240a', ui: '#fbfdf4', ink: '#16240a', acc: '#2f6b1f', on: '#ffffff', t: 'Каталог', cta: 'Замовити', ch: ['Новинки', 'Хіти', 'Акції'], note: 'Нове замовлення', def: 'Ваш магазин' },
  fitness: { who: 'вашої студії', bg: '#ff4d17', fg: '#150500', ui: '#101113', ink: '#ffffff', acc: '#ff4d17', on: '#150500', t: 'Розклад', cta: 'Записатися', ch: ['Група', 'Йога', 'Пробне'], note: 'Новий запис', def: 'Ваша студія' },
};
