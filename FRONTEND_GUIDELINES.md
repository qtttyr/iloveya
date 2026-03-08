🎨 FRONTEND_GUIDELINES.md: Design System & Assets

1. Visual Language
   Palette:

Background: Deep Space (#050505)

Accent 1: Sailor Moon Pink (#FF77FF)

Accent 2: Electric Violet (#8B5CF6)

Glass: RGBA(255, 255, 255, 0.05) с backdrop-filter: blur(12px).

Typography:

Headers: Syne или Monument Extended (широкий, футуристичный).

Body: Inter (чистый санс-сериф).

2. Component Structure
   CanvasContainer.tsx: Глобальный контейнер для R3F сцены (position: fixed).

OverlaySection.tsx: Обёртка для наслаивающихся секций (h-[100vh], sticky).

LyricsEngine.tsx: Логика рендеринга текста по таймлайну audio.currentTime.
