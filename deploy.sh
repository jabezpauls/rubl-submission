#!/bin/bash
set -e

echo "═══════════════════════════════════════════"
echo "  Deploying rubl platform"
echo "═══════════════════════════════════════════"

# Check .env.production exists
if [ ! -f .env.production ]; then
    echo "ERROR: .env.production not found. Copy from template and fill in secrets."
    exit 1
fi

# Stop existing containers
echo ""
echo "── Stopping existing containers ──"
docker compose -f docker-compose.prod.yml --env-file .env.production down || true

# Build all images
echo ""
echo "── Building images ──"
docker compose -f docker-compose.prod.yml --env-file .env.production build

# Start all services
echo ""
echo "── Starting services ──"
docker compose -f docker-compose.prod.yml --env-file .env.production up -d

# Wait for health checks
echo ""
echo "── Waiting for services to be healthy ──"
sleep 20

# Show status
echo ""
echo "── Service Status ──"
docker compose -f docker-compose.prod.yml ps

echo ""
echo "═══════════════════════════════════════════"
echo "  Deployment complete!"
echo ""
echo "  rubl.in        → Landing"
echo "  app.rubl.in    → CRM"
echo "  studio.rubl.in → Studio"
echo "  show.rubl.in   → Show"
echo "═══════════════════════════════════════════"
