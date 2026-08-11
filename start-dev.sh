#!/bin/bash
# Lanzador robusto del dev server — reinicia si se cae
cd /home/z/my-project
pkill -9 -f "next dev" 2>/dev/null
sleep 1
rm -f dev.log
# loop con reinicio automático
while true; do
  bun run dev > dev.log 2>&1
  echo "[$(date)] dev server exited, restarting in 2s..." >> dev.log
  sleep 2
done
