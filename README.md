# H4K3R API Server

🚀 **Dynamic API Server for H4K3R Tools Android App**

This Node.js server provides a REST API to manage tools dynamically for the H4K3R Tools Android application. You can add, update, delete, and retrieve tools without updating the app.

## 🌟 Features

- **32 Pre-loaded Tools** - Complete hacking toolkit
- **RESTful API** - GET, POST, PUT, DELETE operations
- **Categories** - Tools organized by category
- **Real-time Updates** - Android app syncs automatically
- **Easy Deployment** - Ready for Render.com
- **CORS Enabled** - Works with Android WebView

## 📡 API Endpoints

### Get All Tools
```
GET /api/tools
```

### Get Tool by ID
```
GET /api/tools/{id}
```

### Get Tools by Category
```
GET /api/tools/category/{category}
```

### Add New Tool
```
POST /api/tools
Content-Type: application/json

{
  "name": "New Tool",
  "url": "https://example.com/tool",
  "icon": "tool-icon.png",
  "category": "security",
  "description": "Description of the tool"
}
```

### Update Tool
```
PUT /api/tools/{id}
Content-Type: application/json

{
  "name": "Updated Tool Name",
  "url": "https://example.com/updated-tool"
}
```

### Delete Tool
```
DELETE /api/tools/{id}
```

### Server Status
```
GET /api/status
```

## 🚀 Deploy to Render.com

### Step 1: Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub/Google
3. Verify your email

### Step 2: Deploy Server
1. Create new **Web Service**
2. Connect your GitHub repository (upload this folder)
3. Use these settings:
   - **Name**: `h4k3r-api-server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: `Free`

### Step 3: Get Your API URL
After deployment, you'll get a URL like:
```
https://h4k3r-api-server-xyz.onrender.com
```

### Step 4: Update Android App
In your Android app, replace the API URL:
```kotlin
const val API_BASE_URL = "https://your-render-url.onrender.com"
```

## 🛠️ Local Development

### Install Dependencies
```bash
npm install
```

### Start Server
```bash
npm start
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Test API
```bash
curl http://localhost:3000/api/tools
```

## 📱 Android App Integration

The Android app will automatically:
1. **Fetch tools** from your API server
2. **Display them** in the dashboard
3. **Update in real-time** when you add/modify tools
4. **Fallback** to offline tools if server is down

## 🎯 Tool Categories

- `mobile` - Mobile hacking tools
- `network` - Network security tools
- `web` - Web application testing
- `malware` - Malware analysis/creation
- `crypto` - Cryptography tools
- `forensics` - Digital forensics
- `social` - Social engineering
- `surveillance` - Monitoring tools
- `messaging` - Communication tools
- `ai` - AI-powered tools
- `security` - General security tools
- `exploit` - Exploit development

## 🔧 Customization

### Add More Tools
Edit `server.js` and add to `toolsData` array:
```javascript
{
  id: 33,
  name: "Your Tool",
  url: "https://yourtool.com",
  icon: "your-icon.png",
  category: "your-category",
  description: "Tool description"
}
```

### Change Categories
Modify the category system in the API endpoints and tool data.

## 🔒 Security Notes

- This is for **educational purposes** only
- Tools URLs should point to **legitimate security testing sites**
- **Don't use** for illegal activities
- Consider adding **authentication** for production use

## 📞 Support

- **API Issues**: Check Render.com logs
- **Android Integration**: Update API URL in app
- **Tool Management**: Use POST/PUT/DELETE endpoints

## 🎉 Ready to Deploy!

1. Upload this folder to GitHub
2. Connect to Render.com
3. Get your API URL
4. Update Android app
5. Enjoy dynamic tool management!

---

**Made with ❤️ for the H4K3R Community**
