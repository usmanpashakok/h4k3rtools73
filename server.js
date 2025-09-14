const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Tools data with icons, names, and URLs
let toolsData = [
    {
        id: 1,
        name: "SIM Database",
        url: "https://hackertoolkit.netlify.app/sim-database",
        icon: "sim-icon.png",
        category: "mobile",
        description: "Access SIM database information"
    },
    {
        id: 2,
        name: "Camera Hack",
        url: "https://hackertoolkit.netlify.app/camera-hack",
        icon: "camera-icon.png",
        category: "surveillance",
        description: "Advanced camera hacking tools"
    },
    {
        id: 3,
        name: "Live Location",
        url: "https://hackertoolkit.netlify.app/location-tracker",
        icon: "location-icon.png",
        category: "tracking",
        description: "Real-time location tracking"
    },
    {
        id: 4,
        name: "Mobile Hack",
        url: "https://hackertoolkit.netlify.app/mobile-hack",
        icon: "mobile-icon.png",
        category: "mobile",
        description: "Mobile device penetration tools"
    },
    {
        id: 5,
        name: "SMS Bomber",
        url: "https://hackertoolkit.netlify.app/sms-bomber",
        icon: "sms-icon.png",
        category: "messaging",
        description: "SMS bombing utility"
    },
    {
        id: 6,
        name: "Create Virus",
        url: "https://hackertoolkit.netlify.app/virus-maker",
        icon: "virus-icon.png",
        category: "malware",
        description: "Virus creation toolkit"
    },
    {
        id: 7,
        name: "AI Generator",
        url: "https://hackertoolkit.netlify.app/ai-generator",
        icon: "ai-icon.png",
        category: "ai",
        description: "AI-powered content generation"
    },
    {
        id: 8,
        name: "WhatsApp Bomber",
        url: "https://hackertoolkit.netlify.app/whatsapp-bomber",
        icon: "whatsapp-icon.png",
        category: "messaging",
        description: "WhatsApp message bombing"
    },
    {
        id: 9,
        name: "Social Downloader",
        url: "https://hackertoolkit.netlify.app/social-downloader",
        icon: "download-icon.png",
        category: "social",
        description: "Download social media content"
    },
    {
        id: 10,
        name: "Image Editor",
        url: "https://hackertoolkit.netlify.app/image-editor",
        icon: "image-icon.png",
        category: "media",
        description: "Advanced image editing tools"
    },
    {
        id: 11,
        name: "Face Swap",
        url: "https://hackertoolkit.netlify.app/face-swap",
        icon: "face-icon.png",
        category: "ai",
        description: "AI face swapping technology"
    },
    {
        id: 12,
        name: "Fake Generator",
        url: "https://hackertoolkit.netlify.app/fake-generator",
        icon: "fake-icon.png",
        category: "generator",
        description: "Generate fake documents"
    },
    {
        id: 13,
        name: "Ransomware",
        url: "https://hackertoolkit.netlify.app/ransomware",
        icon: "ransom-icon.png",
        category: "malware",
        description: "Ransomware simulation tools"
    },
    {
        id: 14,
        name: "Payment Hack",
        url: "https://hackertoolkit.netlify.app/payment-hack",
        icon: "payment-icon.png",
        category: "financial",
        description: "Payment system testing"
    },
    {
        id: 15,
        name: "Network Scanner",
        url: "https://hackertoolkit.netlify.app/network-scanner",
        icon: "network-icon.png",
        category: "network",
        description: "Network vulnerability scanner"
    },
    {
        id: 16,
        name: "Password Cracker",
        url: "https://hackertoolkit.netlify.app/password-cracker",
        icon: "password-icon.png",
        category: "security",
        description: "Password cracking utilities"
    },
    {
        id: 17,
        name: "WiFi Hacker",
        url: "https://hackertoolkit.netlify.app/wifi-hacker",
        icon: "wifi-icon.png",
        category: "network",
        description: "WiFi penetration testing"
    },
    {
        id: 18,
        name: "Email Bomber",
        url: "https://hackertoolkit.netlify.app/email-bomber",
        icon: "email-icon.png",
        category: "messaging",
        description: "Email bombing utility"
    },
    {
        id: 19,
        name: "DDoS Attack",
        url: "https://hackertoolkit.netlify.app/ddos-attack",
        icon: "ddos-icon.png",
        category: "network",
        description: "DDoS simulation tools"
    },
    {
        id: 20,
        name: "Keylogger",
        url: "https://hackertoolkit.netlify.app/keylogger",
        icon: "keylog-icon.png",
        category: "surveillance",
        description: "Keystroke logging tools"
    },
    {
        id: 21,
        name: "Trojan Maker",
        url: "https://hackertoolkit.netlify.app/trojan-maker",
        icon: "trojan-icon.png",
        category: "malware",
        description: "Trojan creation toolkit"
    },
    {
        id: 22,
        name: "Phishing Kit",
        url: "https://hackertoolkit.netlify.app/phishing-kit",
        icon: "phishing-icon.png",
        category: "social",
        description: "Phishing simulation tools"
    },
    {
        id: 23,
        name: "SQL Injection",
        url: "https://hackertoolkit.netlify.app/sql-injection",
        icon: "sql-icon.png",
        category: "web",
        description: "SQL injection testing"
    },
    {
        id: 24,
        name: "Port Scanner",
        url: "https://hackertoolkit.netlify.app/port-scanner",
        icon: "port-icon.png",
        category: "network",
        description: "Port scanning utilities"
    },
    {
        id: 25,
        name: "Hash Cracker",
        url: "https://hackertoolkit.netlify.app/hash-cracker",
        icon: "hash-icon.png",
        category: "security",
        description: "Hash cracking tools"
    },
    {
        id: 26,
        name: "Steganography",
        url: "https://hackertoolkit.netlify.app/steganography",
        icon: "stego-icon.png",
        category: "crypto",
        description: "Data hiding techniques"
    },
    {
        id: 27,
        name: "Remote Access",
        url: "https://hackertoolkit.netlify.app/remote-access",
        icon: "remote-icon.png",
        category: "access",
        description: "Remote access tools"
    },
    {
        id: 28,
        name: "Crypto Miner",
        url: "https://hackertoolkit.netlify.app/crypto-miner",
        icon: "crypto-icon.png",
        category: "crypto",
        description: "Cryptocurrency mining tools"
    },
    {
        id: 29,
        name: "Browser Hijack",
        url: "https://hackertoolkit.netlify.app/browser-hijack",
        icon: "browser-icon.png",
        category: "web",
        description: "Browser hijacking tools"
    },
    {
        id: 30,
        name: "Data Recovery",
        url: "https://hackertoolkit.netlify.app/data-recovery",
        icon: "recovery-icon.png",
        category: "forensics",
        description: "Data recovery utilities"
    },
    {
        id: 31,
        name: "Forensics Kit",
        url: "https://hackertoolkit.netlify.app/forensics-kit",
        icon: "forensics-icon.png",
        category: "forensics",
        description: "Digital forensics tools"
    },
    {
        id: 32,
        name: "Exploit Kit",
        url: "https://hackertoolkit.netlify.app/exploit-kit",
        icon: "exploit-icon.png",
        category: "exploit",
        description: "Exploit development toolkit"
    }
];

// API Routes

// Get all tools
app.get('/api/tools', (req, res) => {
    try {
        res.json({
            success: true,
            message: 'Tools retrieved successfully',
            data: toolsData,
            count: toolsData.length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving tools',
            error: error.message
        });
    }
});

// Get tools by category
app.get('/api/tools/category/:category', (req, res) => {
    try {
        const category = req.params.category;
        const filteredTools = toolsData.filter(tool => tool.category === category);
        
        res.json({
            success: true,
            message: `Tools in category '${category}' retrieved successfully`,
            data: filteredTools,
            count: filteredTools.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving tools by category',
            error: error.message
        });
    }
});

// Get single tool by ID
app.get('/api/tools/:id', (req, res) => {
    try {
        const toolId = parseInt(req.params.id);
        const tool = toolsData.find(t => t.id === toolId);
        
        if (!tool) {
            return res.status(404).json({
                success: false,
                message: 'Tool not found'
            });
        }
        
        res.json({
            success: true,
            message: 'Tool retrieved successfully',
            data: tool
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving tool',
            error: error.message
        });
    }
});

// Add new tool (POST)
app.post('/api/tools', (req, res) => {
    try {
        const { name, url, icon, category, description } = req.body;
        
        if (!name || !url || !category) {
            return res.status(400).json({
                success: false,
                message: 'Name, URL, and category are required'
            });
        }
        
        const newTool = {
            id: toolsData.length + 1,
            name,
            url,
            icon: icon || 'default-icon.png',
            category,
            description: description || 'No description provided'
        };
        
        toolsData.push(newTool);
        
        res.status(201).json({
            success: true,
            message: 'Tool added successfully',
            data: newTool
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error adding tool',
            error: error.message
        });
    }
});

// Update tool (PUT)
app.put('/api/tools/:id', (req, res) => {
    try {
        const toolId = parseInt(req.params.id);
        const toolIndex = toolsData.findIndex(t => t.id === toolId);
        
        if (toolIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Tool not found'
            });
        }
        
        const { name, url, icon, category, description } = req.body;
        
        toolsData[toolIndex] = {
            ...toolsData[toolIndex],
            name: name || toolsData[toolIndex].name,
            url: url || toolsData[toolIndex].url,
            icon: icon || toolsData[toolIndex].icon,
            category: category || toolsData[toolIndex].category,
            description: description || toolsData[toolIndex].description
        };
        
        res.json({
            success: true,
            message: 'Tool updated successfully',
            data: toolsData[toolIndex]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating tool',
            error: error.message
        });
    }
});

// Delete tool (DELETE)
app.delete('/api/tools/:id', (req, res) => {
    try {
        const toolId = parseInt(req.params.id);
        const toolIndex = toolsData.findIndex(t => t.id === toolId);
        
        if (toolIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Tool not found'
            });
        }
        
        const deletedTool = toolsData.splice(toolIndex, 1)[0];
        
        res.json({
            success: true,
            message: 'Tool deleted successfully',
            data: deletedTool
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting tool',
            error: error.message
        });
    }
});

// Get server status
app.get('/api/status', (req, res) => {
    res.json({
        success: true,
        message: 'H4K3R API Server is running',
        version: '1.0.0',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        endpoints: {
            tools: '/api/tools',
            categories: '/api/tools/category/:category',
            single_tool: '/api/tools/:id',
            status: '/api/status'
        }
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to H4K3R Tools API Server',
        version: '1.0.0',
        documentation: {
            get_all_tools: 'GET /api/tools',
            get_tool_by_id: 'GET /api/tools/:id',
            get_tools_by_category: 'GET /api/tools/category/:category',
            add_tool: 'POST /api/tools',
            update_tool: 'PUT /api/tools/:id',
            delete_tool: 'DELETE /api/tools/:id',
            server_status: 'GET /api/status'
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found',
        requested_url: req.originalUrl
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 H4K3R API Server running on port ${PORT}`);
    console.log(`📡 API endpoint: http://localhost:${PORT}/api/tools`);
    console.log(`📊 Status endpoint: http://localhost:${PORT}/api/status`);
    console.log(`📚 Documentation: http://localhost:${PORT}/`);
});

module.exports = app;
