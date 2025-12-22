const fs = require('fs');
const key = fs.readFileSync('./blood-bank-6eaa5-firebase-adminsdk-fbsvc-5e2f41f4d1.json', 'utf8')
const base64 = Buffer.from(key).toString('base64')
console.log(base64)