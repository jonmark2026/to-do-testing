# To-do

A small to-do page exercised by Python Playwright tests in GitHub Actions.

## Run the page

```bash
python -m http.server 8000 --directory app
```

Open http://127.0.0.1:8000.

## Run the tests

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
playwright install chromium
pytest
```

On macOS or Linux, activate the virtual environment with `source .venv/bin/activate` instead.

GitHub Actions installs Chromium and runs `pytest` on every push and pull request.
