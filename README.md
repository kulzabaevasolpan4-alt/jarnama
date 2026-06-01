# Қапланбек колледжі — лендинг

Қапланбек жоғары аграрлық-техникалық колледжінің ресми лендингі. Figma дизайнына сәйкес статикалық сайт: AI профориентация тесті, мамандықтар, қабылдау өтініші.

## Жоба құрылымы

```
├── index.html      # Негізгі бет
├── styles.css      # Стильдер
├── app.js          # Интерактив (тест, модалдар, навигация)
├── assets/
│   └── hero.jpg    # Hero суреті
└── .github/workflows/
    └── pages.yml   # GitHub Pages автожариялау
```

## Локальды іске қосу

Файлды браузерде ашуға болады (`index.html`), немесе:

```bash
python -m http.server 8080
```

Содан кейін: http://localhost:8080

## GitHub-қа жүктеу

### 1. Репозиторий жасау

GitHub-та жаңа репозиторий құрыңыз (мысалы: `kaplanbek-college`). README қоспаңыз — жергілікті жобада бар.

### 2. Git инициализация және push

```bash
cd "сайт Шопи"
git init
git add .
git commit -m "Initial commit: Kaplanbek college landing"
git branch -M main
git remote add origin https://github.com/SIZIN_USERNAME/REPO_NAME.git
git push -u origin main
```

`SIZIN_USERNAME` және `REPO_NAME` өз атыңызбен ауыстырыңыз.

### 3. GitHub Pages қосу

**Әдіс A — Actions (ұсынылады, `pages.yml` бар):**

1. Репозиторий → **Settings** → **Pages**
2. **Build and deployment** → Source: **GitHub Actions**
3. `main` тармағына push жасағаннан кейін сайт жарияланады

**Әдіс B — Branch:**

1. **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main`, Folder: `/ (root)`

Сайт мекенжайы:

- `https://USERNAME.github.io/REPO_NAME/`

## Технологиялар

- HTML5, CSS3, vanilla JavaScript
- Сборка қажет емес (build step жоқ)
- Google Fonts: Lora, DM Sans

## Лицензия

Колледждің ішкі жобасы — қолдану құқығын иесінен нақтылаңыз.
