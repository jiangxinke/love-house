// The invitation fragment stays on the visitor's device.
export async function inviteKey() {
  const value = new URLSearchParams(location.hash.slice(1)).get('k');
  if (!value || !/^[A-Za-z0-9_-]{43}$/.test(value)) throw Error('Invalid invitation');
  const raw = Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/') + '='), c => c.charCodeAt(0));
  return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
}

export async function readParcel(file, key) {
  const url = new URL(file, document.baseURI);
  const response = await fetch(url, {credentials: 'omit', referrerPolicy: 'no-referrer'});
  if (!response.ok) throw Error('Unavailable');
  const data = new Uint8Array(await response.arrayBuffer());
  const name = url.pathname.split('/').pop();
  return crypto.subtle.decrypt({
    name: 'AES-GCM', iv: data.subarray(0, 12),
    additionalData: new TextEncoder().encode(name)
  }, key, data.subarray(12));
}
