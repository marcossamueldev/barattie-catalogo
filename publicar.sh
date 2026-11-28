#!/bin/bash
# Publica o que está no repositório e atualiza versao.json apontando para esse commit.
set -e
cd "$(dirname "$0")"
git add -A
git -c user.email=noreply@anthropic.com -c user.name="Claude" commit -q -m "${1:-atualizacao do catalogo}" || true
git -c push.negotiate=true push -q origin HEAD:main
H=$(git rev-parse HEAD)
echo "{\"c\":\"$H\"}" > versao.json
git add versao.json
git -c user.email=noreply@anthropic.com -c user.name="Claude" commit -q -m "versao $H"
git -c push.negotiate=true push -q origin HEAD:main
echo "publicado: $H"
