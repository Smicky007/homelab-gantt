# Homelab Gantt

Self-hosted Gantt chart for tracking homelab projects. Runs as a Docker container on your OptiPlex 7060.

## Quick Start

```bash
# 1. Copy the project folder to your server
scp -r homelab-gantt/ megaplex@192.168.1.128:~/

# 2. SSH into your server
ssh megaplex@192.168.1.128

# 3. Build and start
cd ~/homelab-gantt
docker compose up -d --build

# 4. Open in browser
# http://192.168.1.128:3030
```

## Usage

| Action | How |
|--------|-----|
| Add task | Click "+ Add task" button or Ctrl/Cmd+N |
| Edit task | Click any task row |
| Delete task | Open task → Delete button |
| Add phase | Click "+ Add phase" button |
| Filter | Use the dropdowns in the toolbar |
| Export | Click "↓ Export JSON" for a backup |
| Change timeline | Select 12 / 18 / 24 months from dropdown |

## Data persistence

Gantt data is saved to a Docker named volume (`gantt_data`) at `/app/data/gantt.json`.  
Changes save automatically ~600ms after any edit. Last saved time shown in the header.

## Port

Default: **3030**. To change, edit `docker-compose.yml`:
```yaml
ports:
  - "YOUR_PORT:3030"
```

## Update

```bash
cd ~/homelab-gantt
git pull  # or copy new files
docker compose up -d --build
```

## Backup

```bash
docker run --rm -v homelab-gantt_gantt_data:/data \
  alpine tar czf - /data > gantt-backup-$(date +%Y%m%d).tar.gz
```

## Stop / remove

```bash
docker compose down        # stop (keeps data)
docker compose down -v     # stop + delete data volume
```
