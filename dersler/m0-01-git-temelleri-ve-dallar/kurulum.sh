#!/usr/bin/env bash
# Deney 5 için bir "sunucu" ve iki geliştirici klonu hazırlar: Ayşe ve sen.
# Boş bir klasörde çalıştır: bash kurulum.sh
set -euo pipefail

if [ -e rebase-deneyi ]; then
  echo "rebase-deneyi klasörü zaten var. Başka bir klasörde çalıştır ya da onu yeniden adlandır." >&2
  exit 1
fi
mkdir rebase-deneyi && cd rebase-deneyi

git init -q --bare -b main sunucu.git
git clone -q sunucu.git ayse 2>/dev/null
git clone -q sunucu.git ben 2>/dev/null
for kisi in ayse ben; do
  git -C "$kisi" config user.name "$kisi"
  git -C "$kisi" config user.email "$kisi@example.com"
done

commitle() { echo "$1" > "$1.txt"; git add "$1.txt"; git commit -qm "$1"; }

cd ayse
git switch -qc main 2>/dev/null || true
commitle A; git push -q -u origin main
git switch -qc ozellik; commitle B; git push -q -u origin ozellik
git switch -q main; commitle C; git push -q
git switch -q ozellik

cd ../ben
git fetch -q; git switch -q ozellik; commitle D

echo "Hazır. Ayşe'nin deposu: rebase-deneyi/ayse, seninki: rebase-deneyi/ben"
