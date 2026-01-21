For Windows PowerShell, we need to adjust the start:dev script:
Actually, PowerShell handles environment variables differently. Update start:dev:
"start:dev": "cross-env NODE_ENV=development nest start --watch",
powershell-> npm install -D cross-env ts-node tsconfig-paths

for linux "start:dev": "NODE_ENV=development nest start --watch",
Script 
*migration:generate
Auto-generates migration from entity changes
*migration:create
Creates empty migration file
*migration:run
Runs pending migrations
*migration:revert
Reverts last migration
*migration:show
Shows migration status