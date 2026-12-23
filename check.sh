#!/usr/bin/env bash
# Run the tests for one lesson: ./check.sh 3
set -e
root="$(cd "$(dirname "$0")" && pwd)"
case "$1" in
  1|2|3|6|7|8)
    cd "$root/frontend" && npx vitest run "src/lessons/lesson0$1" ;;
  4|5|9)
    cd "$root/backend" && .venv/bin/pytest -q tests/test_lesson0"$1"_*.py ;;
  *)
    echo "Usage: ./check.sh <lesson 1 to 9>"; exit 1 ;;
esac
