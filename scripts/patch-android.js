// Menambah izin Android yang dibutuhkan QAMORA (lokasi saat aplikasi dibuka + notifikasi)
const fs = require('fs');
const p = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(p, 'utf8');
const perms = ['ACCESS_COARSE_LOCATION', 'ACCESS_FINE_LOCATION', 'POST_NOTIFICATIONS'];
const add = perms.filter((n) => !x.includes('android.permission.' + n))
  .map((n) => `    <uses-permission android:name="android.permission.${n}" />`).join('\n');
x = x.replace('</manifest>', add + '\n</manifest>');
fs.writeFileSync(p, x);
console.log('Izin ditambahkan:', perms.join(', '));
