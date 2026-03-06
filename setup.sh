#!/usr/bin/env bash
set -euo pipefail

echo "Setting up repo"

echo "Installing Nest dependencies..."
cd api
npm install
echo "Installed."

echo "Installing Angular dependencies..."
cd ../angular
npm install
echo "Installed."

echo ""
echo "-----------------------------------------------"
echo " To start API:      cd api && npm run start:dev"
echo " To start Angular:      cd angular && npm start"
echo "-----------------------------------------------"
