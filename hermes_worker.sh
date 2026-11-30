#!/bin/bash
# HERMES 文件监听：把 inbox 里的 Markdown 搬到站点内容目录
#
# 修了什么（2026-11-30）：
#   原脚本写死 INBOX="$HOME/vmt-inbox"、TARGET="$HOME/vmt-base/content/blogs"。
#   但 vmt-inbox 目录从来没创建过，vmt-base 也已被 genesis-motion/site 取代。
#   结果是：服务 systemd 显示 active running，实际一个文件都不会搬 ——
#   输入目录不存在时 for 循环静默跳过，不报错、不退出，这类"活着但不干活"
#   比崩溃更难发现。
#
# 现在：
#   - 路径全部可用环境变量覆盖，默认指向当前站点
#   - 启动时检查并自动创建目录，缺一个就大声报错
#   - 搬运前做基本校验（非空、有 frontmatter），避免半成品进内容目录
set -uo pipefail

INBOX="${HERMES_INBOX:-$HOME/genesis-inbox}"
TARGET="${HERMES_TARGET:-$HOME/genesis-motion/site/content/blogs}"
LOG_TAG="[hermes-worker]"

log() { echo "$(date '+%F %T') $LOG_TAG $*"; }

fail() {
  log "❌ $*"
  exit 1
}

# 启动自检：目录不存在就建，建不了就退出（让 systemd 报 failed，而不是假装正常）
mkdir -p "$INBOX" || fail "无法创建 inbox: $INBOX"
[ -d "$TARGET" ] || fail "目标目录不存在: $TARGET（站点是否移动了？）"
[ -w "$TARGET" ] || fail "目标目录不可写: $TARGET"

log "启动：监视 $INBOX → $TARGET"

while true; do
  shopt -s nullglob
  for file in "$INBOX"/*.md; do
    filename=$(basename "$file")

    # 空文件或没有 frontmatter 的稿子不进内容目录，
    # 否则会变成站上一个没有 title 的空页面。
    if [ ! -s "$file" ]; then
      log "⚠️ 跳过空文件: $filename"
      continue
    fi
    if ! head -1 "$file" | grep -q '^---$'; then
      log "⚠️ 跳过缺少 frontmatter 的文件: $filename"
      continue
    fi

    if [ -e "$TARGET/$filename" ]; then
      log "⚠️ 目标已存在，跳过（不覆盖）: $filename"
      continue
    fi

    if mv "$file" "$TARGET/$filename"; then
      log "✅ 已搬运: $filename"
    else
      log "❌ 搬运失败: $filename"
    fi
  done
  sleep 3
done
