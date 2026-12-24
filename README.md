# JojoGeek Weblog

A Django-based weblog with a custom archive, blog post, category, and journal experience. The project is currently on the `beta` branch and has moved beyond the original design-only stage: the core content models, admin workflows, and database-backed views are now implemented.

## Current status

- Django project configuration and the `blog` app are present.
- Database-backed `Category`, `Post`, and `JournalEntry` models are implemented, including post publishing status, featured posts, categories, cover images, timestamps, and slug URLs.
- Admin registration is implemented for all three models, including post/category filters and user-scoped journal entry management.
- The home, archives, post detail, categories, and journal views query the database and pass content into their templates.
- The archives page now supports a featured post, post count, published-post listing, search, category filtering, sorting, grid/list switching, and a random-post interaction through `archives.js`.
- Templates, CSS, and JavaScript are organized by page under `templates/blog`, `static/css`, and `static/js`.
- The current uncommitted change updates archive cards to display each post's slug as its file identifier (`FILE_<slug>`), replacing the hard-coded `FILE_001` label.
- `blog/tests.py` still contains only the starter placeholder; automated coverage for models, views, and archive interactions has not yet been added.
- SQLite is configured for local development. No deployment configuration is included.
- The working tree currently has one modified file: `templates/blog/archives.html`.

## Project structure

```text
blog/              Django app (models, views, URLs, and admin)
config/            Django project settings and ASGI/WSGI entry points
static/css/        Page stylesheets
static/js/         Page scripts
templates/blog/    Blog page templates
manage.py          Django management entry point
requirements.txt   Python dependencies
```

## Requirements

- Python compatible with the pinned Django release in `requirements.txt`
- Dependencies listed in `requirements.txt`

## Run locally

From the project directory, create and activate a virtual environment, then install dependencies:

```bash
python -m venv .venv
# Windows PowerShell
.venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`. The admin is available at `/admin/` after creating a superuser with `python manage.py createsuperuser`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/archives/` | Archives |
| `/post/<slug>/` | Published post detail |
| `/categories/` | Categories |
| `/journal/` | Journal |
| `/admin/` | Django admin |

## Next implementation milestones

1. Add migrations and verify the current schema is reproducible from a fresh database.
2. Add tests for models, admin behavior, routes, permissions, and rendered content.
3. Finish wiring template links/buttons to slug-based post detail URLs and handle missing cover images/categories safely.
4. Fix and validate archive metadata/filter values so they are derived from each post rather than hard-coded.
5. Move development-only settings (including the secret key and `DEBUG`) out of source before deployment, then configure production static/media handling and allowed hosts.
