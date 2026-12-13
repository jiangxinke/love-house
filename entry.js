import {inviteKey, readParcel} from './cipher.js';
const status = document.getElementById('status');
async function openInvitation() {
  if (!location.hash) return;
  status.textContent = '正在拆开邀请函…';
  try {
    const page = new TextDecoder().decode(await readParcel('./invitation.bin', await inviteKey()));
    document.open();
    document.write(page);
    document.close();
  } catch {
    status.textContent = '邀请函未能打开，请重新扫描原来的生日二维码。';
  }
}
window.addEventListener('hashchange', () => location.reload());
openInvitation();
