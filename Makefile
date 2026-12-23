PYTHON ?= python3

.PHONY: setup dev test check

## setup: install the backend and frontend packages (once)
setup:
	$(PYTHON) -m venv backend/.venv
	backend/.venv/bin/pip install -q -r backend/requirements.txt
	cd frontend && npm install --no-audit --no-fund

## dev: run the API (port 8000) and the app (port 5173) together
dev:
	@trap 'kill 0' INT TERM; \
	(cd backend && .venv/bin/uvicorn app.main:app --port 8000 --reload) & \
	(cd frontend && npm run dev) & \
	wait

## test: run every test (backend, then frontend, even if the backend has failures)
test:
	-cd backend && .venv/bin/pytest -q
	cd frontend && npx vitest run

## check: run one lesson's tests, e.g. make check n=3
check:
	./check.sh $(n)
