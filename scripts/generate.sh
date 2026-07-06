#!/bin/sh

FILE=src/typings/api.ts
DRAFT=src/typings/api.draft.ts

# Используем переданный URL или значение по умолчанию
SCHEMA_URL=${1:-"https://content-diff.pre-prom.fine.sberdevices.ru/schema.json"}

NODE_TLS_REJECT_UNAUTHORIZED=0 npx swagger-typescript-api generate -p "$SCHEMA_URL" --route-types -o ./src/typings -n api.draft.ts

sed -E 's/interface ([A-Za-z0-9_-]*) \{/type \1 = \{/' $DRAFT > $FILE

rm $DRAFT