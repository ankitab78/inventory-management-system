// mockUsers.js
// WHY plaintext credentials in a JS file: this app has no backend, so there
// is nowhere secure to hash/store passwords server-side. This file exists
// purely to demonstrate the login FLOW (form -> validate -> issue token ->
// protect routes). It is explicitly NOT how real authentication should work —
// see the README's "Auth is simulated" section before using this pattern
// anywhere real.

const mockUsers = [
  { username: 'admin', password: 'admin123', name: 'Admin User', role: 'admin' },
  { username: 'manager', password: 'manager123', name: 'Store Manager', role: 'manager' },
];

export default mockUsers;
