#!/usr/bin/env bash
# Đóng gói lại vùng khối của ThingBlock cho nông trại 3D. Cần git, node, npm và mạng.
#   tools/nong_trai/dong_goi_thingblock.sh [commit của ThingEdu/thingblock-editor]
set -euo pipefail
COMMIT=${1:-15c7e48c83c530cb5137eb1feba8adeea9a0c4c6}
DICH=$(cd "$(dirname "$0")/../../sim/nong_trai/thingblock" && pwd)
TAM=$(mktemp -d)
trap 'rm -rf "$TAM"' EXIT

git clone --filter=blob:none https://github.com/ThingEdu/thingblock-editor "$TAM/tb"
git -C "$TAM/tb" checkout --quiet "$COMMIT"
GOI="$TAM/tb/packages/thingblock-blocks"

mkdir "$TAM/goi"
cp -r "$GOI/src" "$GOI/msg" "$TAM/goi/"
cd "$TAM/goi"
npm init -y >/dev/null
npm install --no-fund --no-audit blockly@12.5.1 @blockly/continuous-toolbox@7.0.9 @blockly/field-colour@6.0.12 esbuild@0.28.2
npx esbuild src/index.ts --bundle --format=esm --minify --target=es2022 --outfile="$DICH/thingblock-khoi.js"

for f in "$DICH"/media/*.* "$DICH"/media/icons/*.*; do cp "$GOI/media/${f#"$DICH"/media/}" "$f"; done
cp "$GOI/LICENSE" "$GOI/TRADEMARK" "$DICH/"
echo "Đã cập nhật $DICH từ commit $COMMIT"
