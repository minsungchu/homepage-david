#!/bin/sh
# 사용법: scripts/add-cover.sh <ISBN13> <알라딘 표지 URL>
# 표지를 내려받아 폭 400px JPG로 줄여 public/covers/<ISBN13>.jpg 에 저장한다.
set -eu
out="$(dirname "$0")/../public/covers/$1.jpg"
tmp="$(mktemp -d)/src.jpg"
curl -fsSL -A "Mozilla/5.0" -o "$tmp" "$2"
sips -s format jpeg -s formatOptions low --resampleWidth 400 "$tmp" --out "$out" >/dev/null
echo "$out $(wc -c < "$out" | tr -d ' ')B"
