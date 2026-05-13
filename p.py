#!/usr/bin/env python3
"""
Create the complete leadflow project structure.
"""

import os
import json

# ----------------------------------------------------------------------
# Define all paths relative to 'leadflow/'
# ----------------------------------------------------------------------
paths = [
    # Root files
    "README.md",
    ".gitignore",
    ".env.example",
    "docker-compose.yml",

    # Docs
    "docs/api.md",
    "docs/architecture.md",
    "docs/product.md",

    # Scripts
    "scripts/seed_db.py",
    "scripts/start_dev.sh",

    # Frontend
    "frontend/public/favicon.svg",
    "frontend/src/assets/icons/",
    "frontend/src/assets/images/",
    "frontend/src/components/ui/",
    "frontend/src/components/layout/",
    "frontend/src/components/dashboard/",
    "frontend/src/components/clients/",
    "frontend/src/components/quotes/",
    "frontend/src/components/payments/",
    "frontend/src/components/shared/",
    "frontend/src/pages/auth/Login.jsx",
    "frontend/src/pages/auth/Register.jsx",
    "frontend/src/pages/dashboard/Dashboard.jsx",
    "frontend/src/pages/clients/Clients.jsx",
    "frontend/src/pages/clients/ClientDetails.jsx",
    "frontend/src/pages/quotes/Quotes.jsx",
    "frontend/src/pages/quotes/CreateQuote.jsx",
    "frontend/src/pages/quotes/QuoteView.jsx",
    "frontend/src/pages/public/PublicQuote.jsx",
    "frontend/src/pages/settings/",
    "frontend/src/hooks/useAuth.js",
    "frontend/src/hooks/useClients.js",
    "frontend/src/hooks/useQuotes.js",
    "frontend/src/hooks/usePayments.js",
    "frontend/src/hooks/useCurrency.js",
    "frontend/src/services/api.js",
    "frontend/src/services/auth.service.js",
    "frontend/src/services/client.service.js",
    "frontend/src/services/quote.service.js",
    "frontend/src/services/payment.service.js",
    "frontend/src/services/currency.service.js",
    "frontend/src/store/authStore.js",
    "frontend/src/store/uiStore.js",
    "frontend/src/store/quoteStore.js",
    "frontend/src/utils/formatCurrency.js",
    "frontend/src/utils/constants.js",
    "frontend/src/utils/helpers.js",
    "frontend/src/routes/AppRoutes.jsx",
    "frontend/src/App.jsx",
    "frontend/src/main.jsx",
    "frontend/src/index.css",
    "frontend/.env",
    "frontend/package.json",
    "frontend/vite.config.js",

    # Backend
    "backend/app/core/config.py",
    "backend/app/core/security.py",
    "backend/app/core/database.py",
    "backend/app/core/dependencies.py",
    "backend/app/models/user.py",
    "backend/app/models/client.py",
    "backend/app/models/quote.py",
    "backend/app/models/quote_item.py",
    "backend/app/models/payment.py",
    "backend/app/models/activity.py",
    "backend/app/models/subscription.py",
    "backend/app/schemas/user.py",
    "backend/app/schemas/client.py",
    "backend/app/schemas/quote.py",
    "backend/app/schemas/payment.py",
    "backend/app/schemas/auth.py",
    "backend/app/api/deps.py",
    "backend/app/api/v1/api.py",
    "backend/app/api/v1/endpoints/auth.py",
    "backend/app/api/v1/endpoints/users.py",
    "backend/app/api/v1/endpoints/clients.py",
    "backend/app/api/v1/endpoints/quotes.py",
    "backend/app/api/v1/endpoints/payments.py",
    "backend/app/api/v1/endpoints/public.py",
    "backend/app/services/auth_service.py",
    "backend/app/services/client_service.py",
    "backend/app/services/quote_service.py",
    "backend/app/services/payment_service.py",
    "backend/app/services/currency_service.py",
    "backend/app/services/email_service.py",
    "backend/app/integrations/paystack/client.py",
    "backend/app/integrations/paystack/service.py",
    "backend/app/integrations/paystack/webhook.py",
    "backend/app/integrations/currency/exchange_api.py",
    "backend/app/integrations/email/resend.py",
    "backend/app/workers/celery_app.py",
    "backend/app/workers/tasks/email_tasks.py",
    "backend/app/workers/tasks/reminder_tasks.py",
    "backend/app/workers/tasks/payment_tasks.py",
    "backend/app/utils/currency.py",
    "backend/app/utils/tokens.py",
    "backend/app/utils/logger.py",
    "backend/app/main.py",
    "backend/migrations/",
    "backend/tests/test_auth.py",
    "backend/tests/test_quotes.py",
    "backend/tests/test_payments.py",
    "backend/requirements.txt",
    "backend/.env",
    "backend/alembic.ini",
    "backend/Dockerfile",
]

# ----------------------------------------------------------------------
# Helper: write placeholder content for common files
# ----------------------------------------------------------------------
def write_placeholder(filepath):
    """Write minimal content for certain files."""
    basename = os.path.basename(filepath)

    if basename == "package.json":
        content = json.dumps({
            "name": "leadflow-frontend",
            "version": "0.1.0",
            "private": True,
            "scripts": {
                "dev": "vite",
                "build": "vite build",
                "preview": "vite preview"
            },
            "dependencies": {},
            "devDependencies": {}
        }, indent=2)
    elif basename == "README.md":
        content = "# LeadFlow\n\nQuote and payment management system.\n"
    elif basename == ".gitignore":
        content = "node_modules/\ndist/\n.env\n__pycache__/\n*.pyc\n"
    elif basename == ".env.example":
        content = "# Frontend\nVITE_API_URL=http://localhost:8000\n\n# Backend\nDATABASE_URL=postgresql://user:pass@localhost:5432/leadflow\nSECRET_KEY=change_me\nPAYSTACK_SECRET_KEY=sk_test_xxx\n"
    elif basename == "docker-compose.yml":
        content = "version: '3.8'\nservices:\n  postgres:\n    image: postgres:15\n    environment:\n      POSTGRES_USER: postgres\n      POSTGRES_PASSWORD: postgres\n      POSTGRES_DB: leadflow\n    ports:\n      - '5432:5432'\n"
    elif basename == "requirements.txt":
        content = "fastapi==0.104.1\nuvicorn[standard]==0.24.0\nsqlalchemy==2.0.23\npsycopg2-binary==2.9.9\npython-dotenv==1.0.0\npython-jose[cryptography]==3.3.0\npasslib[bcrypt]==1.7.4\ncelery==5.3.4\nredis==5.0.1\n"
    elif basename == "alembic.ini":
        content = "[alembic]\nscript_location = migrations\n"
    elif basename == "Dockerfile":
        content = "FROM python:3.11-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .\nCMD [\"uvicorn\", \"app.main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]\n"
    elif basename == "vite.config.js":
        content = "import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\n\nexport default defineConfig({\n  plugins: [react()],\n  server: {\n    port: 3000,\n  },\n});\n"
    elif basename == "start_dev.sh":
        content = "#!/bin/sh\necho 'Starting development environment...'\n"
    elif filepath.endswith(".py"):
        content = f"# {basename}\n"
    elif filepath.endswith(".js") or filepath.endswith(".jsx"):
        content = f"// {basename}\n"
    elif filepath.endswith(".css"):
        content = f"/* {basename} */\n"
    else:
        content = ""

    if content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)

# ----------------------------------------------------------------------
# Main creation routine
# ----------------------------------------------------------------------
def create_structure():
    base = "leadflow"
    print(f"Creating structure under '{base}/' ...")

    for path in paths:
        full_path = os.path.join(base, path)

        # Determine if it's a directory: if path ends with '/' or the base name has no dot (and not a hidden file)
        is_dir = False
        basename = os.path.basename(path)
        if path.endswith('/') or ('.' not in basename and basename != ""):
            is_dir = True
        # Special: hidden files like .env have a dot but are files
        if basename.startswith('.') and '.' in basename and not basename.endswith('/'):
            is_dir = False

        if is_dir:
            os.makedirs(full_path, exist_ok=True)
            print(f"  Directory: {path}")
        else:
            parent = os.path.dirname(full_path)
            if parent:
                os.makedirs(parent, exist_ok=True)
            with open(full_path, 'a', encoding='utf-8'):
                pass  # touch file
            write_placeholder(full_path)
            print(f"  File: {path}")

    print("Structure created successfully.")

if __name__ == "__main__":
    create_structure()