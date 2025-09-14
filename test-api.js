#!/usr/bin/env node

/**
 * H4K3R API Server Test Script
 * Quick test to verify API functionality
 */

const http = require('http');

const API_URL = process.argv[2] || 'http://localhost:3000';

console.log('🧪 Testing H4K3R API Server');
console.log(`🌐 Server: ${API_URL}\n`);

// Test function
function testEndpoint(path, method = 'GET', data = null) {
    return new Promise((resolve, reject) => {
        const url = new URL(path, API_URL);
        const options = {
            hostname: url.hostname,
            port: url.port || (url.protocol === 'https:' ? 443 : 80),
            path: url.pathname + url.search,
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        };

        const req = http.request(options, (res) => {
            let responseData = '';
            res.on('data', (chunk) => {
                responseData += chunk;
            });
            res.on('end', () => {
                resolve({
                    status: res.statusCode,
                    data: responseData
                });
            });
        });

        req.on('error', (err) => {
            reject(err);
        });

        if (data) {
            req.write(JSON.stringify(data));
        }

        req.end();
    });
}

// Run tests
async function runTests() {
    const tests = [
        { name: 'Server Status', path: '/api/status' },
        { name: 'Get All Tools', path: '/api/tools' },
        { name: 'Get Single Tool', path: '/api/tools/1' },
        { name: 'Get Mobile Tools', path: '/api/tools/category/mobile' },
        { name: 'Root Endpoint', path: '/' }
    ];

    for (const test of tests) {
        try {
            console.log(`🔍 Testing: ${test.name}`);
            const result = await testEndpoint(test.path);
            
            if (result.status === 200) {
                console.log(`✅ ${test.name}: PASSED (${result.status})`);
                
                // Parse and show sample data
                try {
                    const json = JSON.parse(result.data);
                    if (json.success) {
                        console.log(`   📊 Response: ${json.message}`);
                        if (json.data && Array.isArray(json.data)) {
                            console.log(`   📈 Count: ${json.data.length} items`);
                        }
                    }
                } catch (e) {
                    console.log(`   📄 Response: ${result.data.substring(0, 100)}...`);
                }
            } else {
                console.log(`❌ ${test.name}: FAILED (${result.status})`);
            }
        } catch (error) {
            console.log(`❌ ${test.name}: ERROR - ${error.message}`);
        }
        console.log('');
    }

    console.log('🎯 Test Summary:');
    console.log('• If all tests PASSED: ✅ Your API server is working perfectly!');
    console.log('• If tests FAILED: ❌ Check server logs and network connection');
    console.log('• For Android app: Update API_BASE_URL with your server URL');
    console.log('\n🚀 Ready for production deployment!');
}

// Test API endpoints for Android compatibility
async function testAndroidEndpoints() {
    console.log('📱 Testing Android App Compatibility...\n');
    
    try {
        const result = await testEndpoint('/api/tools');
        if (result.status === 200) {
            const json = JSON.parse(result.data);
            if (json.success && json.data) {
                console.log('✅ Android API Format: COMPATIBLE');
                console.log(`📊 Tools Available: ${json.data.length}`);
                console.log('📋 Sample Tool:');
                if (json.data[0]) {
                    console.log(`   • Name: ${json.data[0].name}`);
                    console.log(`   • URL: ${json.data[0].url}`);
                    console.log(`   • Category: ${json.data[0].category}`);
                }
            }
        }
    } catch (error) {
        console.log('❌ Android Compatibility: FAILED');
        console.log(`Error: ${error.message}`);
    }
}

// Start tests
console.log('Starting API tests...\n');
runTests().then(() => {
    testAndroidEndpoints();
}).catch((error) => {
    console.error('Test failed:', error);
});

console.log('💡 Usage: node test-api.js [server-url]');
console.log('💡 Example: node test-api.js https://your-server.onrender.com');
console.log('');
