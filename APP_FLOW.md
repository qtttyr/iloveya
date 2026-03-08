🗺 APP_FLOW.md: The Sailor Moon Experience Journey

1. Global State Management
   AudioContext: Единый источник правды для аудио. Трек Hennessy & Sailor Moon загружается при старте, но воспроизведение заблокировано до взаимодействия.

ScrollProgress (0 to 1): Линейная зависимость анимаций от window.scrollY. Каждая секция занимает ровно 100vh прокрутки.

2. Phase 0: The "Lobby" (Pre-interaction)
   View: fixed inset-0. Темный фон с "шумом" (film grain).

Element: Центральная кнопка Start. При наведении — пульсация (scale: 1.05) и легкое свечение вокруг курсора.

Logic: По клику:

Запуск аудио (Fade-in 0.5s).

Разблокировка скролла (Overflow: auto).

Триггер анимации "взрыва" для перехода к следующей фазе.

3. Phase 1: The "Big Bang" (Scroll 0% - 25%)
   Background: Рендер Three.js Points (частицы).

Animation Logic:

На 0% скролла все частицы находятся в координате (0,0,0).

При скролле до 25% они разлетаются по спирали, формируя структуру галактики.

Lyrics Overlay: Первая строчка текста появляется "из глубины" экрана с эффектом размытия (Blur-in).

4. Phase 2: "Layers of Memories" (Scroll 25% - 75%)
   Layout Structure: Секции с position: sticky; top: 0. Каждая новая секция перекрывает предыдущую снизу вверх (z-index stacking).

Content Sequence:

Section A (25-40%): Сетка из Polaroid-фото. При появлении фото "вылетают" с разным углом поворота (rotate: -5deg to 5deg).

Section B (40-60%): GIF-коллаж в стиле 90-х аниме. Эффект наложения — mix-blend-mode: screen.

Section C (60-75%): Видео-панель. Короткие цикличные моменты.

Visual Vibe: Цветовая палитра плавно переходит от глубокого синего к нежно-розовому (vaporwave aesthetic).

5. Phase 3: "The Moon Prism Power" (Scroll 75% - 100%)
   3D Transition: Галактика из фазы 1 трансформируется (morphing) в одну крупную 3D модель (например, Кристалл или Луна), которая медленно вращается.

The Message: Финальный текст поздравления появляется буква за буквой (stagger effect).

Footer: Кнопка "Replay" и ссылки на соцсети (если нужно).

6. Technical Navigation Logic (For Agent)
   Scroll Sync: Использовать Framer Motion useScroll и useTransform для связки скролла с:

opacity текстовых блоков.

scale и position 3D частиц.

y-offset наслаивающихся карточек.

Loading Strategy: Показывать процент загрузки аудио и 3D-моделей перед отображением кнопки Start.
