#!/bin/sh
# Cloudflare Pages 建置：建置指令填「sh build.sh」，輸出目錄填「dist」。
# 網站放在 lumineerlab.com/animal-colors-disc/，所以測驗檔案複製到 dist/animal-colors-disc/。
# 只有這裡複製的檔案會上線；新增網站檔案時要加在這裡，也要加進 .gitignore 的白名單。
set -e
APP=animal-colors-disc

rm -rf dist
mkdir -p "dist/$APP"
cp -R *.html zh-hans es ja id ms fil th brand css js "dist/$APP/"
rm -f dist/$APP/brand/og-*.html

# lumineerlab.com 首頁與資安標頭放在最上層（資安標頭對整個網域都有效）
cp -R home/. dist/
cp _headers dist/

# 合併 js/app/、js/peer/，替程式和樣式檔加上版本（要在產生各語言首頁之前）
node build-assets.mjs dist

# 產生各語言的首頁（/en/、/zh-hans/、/es/、/ja/…），並補上 hreflang 和網站地圖
node build-langs.mjs dist
