#!/usr/bin/env node

/**
 * H4K3R API Server Deployment Helper
 * This script helps you deploy your API server to various platforms
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 H4K3R API Server Deployment Helper\n');

// Check if package.json exists
if (!fs.existsSync('package.json')) {
    console.error('❌ Error: package.json not found!');
    console.log('Please run this script from the H4K3R-API-Server directory.');
    process.exit(1);
}

// Display deployment options
console.log('📋 Deployment Options:');
console.log('1. 🌐 Render.com (Recommended)');
console.log('2. 🔵 Railway.app');
console.log('3. ⚡ Vercel.com');
console.log('4. 🔸 Heroku.com');
console.log('5. 📖 Local Testing\n');

// Render.com deployment instructions
console.log('🌐 RENDER.COM DEPLOYMENT (Recommended):');
console.log('┌─────────────────────────────────────────────────────────┐');
console.log('│ 1. Go to https://render.com and sign up                │');
console.log('│ 2. Connect your GitHub account                         │');
console.log('│ 3. Upload this H4K3R-API-Server folder to GitHub      │');
console.log('│ 4. Create new "Web Service" in Render                  │');
console.log('│ 5. Connect your GitHub repository                      │');
console.log('│ 6. Use these settings:                                 │');
console.log('│    • Name: h4k3r-api-server                           │');
console.log('│    • Environment: Node                                │');
console.log('│    • Build Command: npm install                       │');
console.log('│    • Start Command: npm start                         │');
console.log('│    • Plan: Free                                       │');
console.log('│ 7. Deploy! (takes 2-3 minutes)                        │');
console.log('│ 8. Copy your API URL and update Android app           │');
console.log('└─────────────────────────────────────────────────────────┘\n');

// Display current configuration
console.log('⚙️  CURRENT CONFIGURATION:');
console.log(`📁 Project: ${require('./package.json').name}`);
console.log(`📝 Version: ${require('./package.json').version}`);
console.log(`🔧 Main File: ${require('./package.json').main}`);
console.log(`🚀 Start Command: ${require('./package.json').scripts.start}\n`);

// API endpoints info
console.log('📡 API ENDPOINTS:');
console.log('• GET  /api/tools           - Get all tools');
console.log('• GET  /api/tools/:id       - Get single tool');
console.log('• GET  /api/tools/category/:cat - Get tools by category');
console.log('• POST /api/tools           - Add new tool');
console.log('• PUT  /api/tools/:id       - Update tool');
console.log('• DELETE /api/tools/:id     - Delete tool');
console.log('• GET  /api/status          - Server status\n');

// Test locally
console.log('🔧 LOCAL TESTING:');
console.log('1. npm install');
console.log('2. npm start');
console.log('3. Test: http://localhost:3000/api/tools\n');

// Android app integration
console.log('📱 ANDROID APP INTEGRATION:');
console.log('After deployment, update this line in ToolsDashboardActivity.kt:');
console.log('const val API_BASE_URL = "https://your-render-url.onrender.com"\n');

// Environment variables
console.log('🌍 ENVIRONMENT VARIABLES (Optional):');
console.log('• PORT - Server port (default: 3000)');
console.log('• NODE_ENV - Environment (development/production)\n');

console.log('✅ Ready to deploy! Follow the Render.com instructions above.');
console.log('💡 Need help? Check README.md for detailed instructions.');
console.log('🎉 Happy hacking with H4K3R Tools!\n');
