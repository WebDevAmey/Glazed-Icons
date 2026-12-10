/** Ready-made sets of icons: kits[0] -> { id, name, description, icons: ['bell', ...] } */
export const kits = [
  {
    "id": "commerce",
    "name": "Commerce",
    "description": "A shop from browsing to delivery: store, cart, basket, checkout, offers, receipts and shipping.",
    "icons": [
      "building-store",
      "shopping-cart",
      "basket",
      "credit-card",
      "wallet",
      "discount",
      "gift",
      "receipt",
      "truck",
      "tag"
    ]
  },
  {
    "id": "empty-states",
    "name": "Empty states",
    "description": "Large tiles for screens with nothing to show yet: no results, an empty inbox, all done, offline, an error, nothing uploaded.",
    "icons": [
      "search",
      "inbox",
      "circle-check",
      "cloud",
      "alert-triangle",
      "cloud-upload"
    ]
  },
  {
    "id": "feature-grid",
    "name": "Feature grid",
    "description": "Product features for a landing page: speed, security, sync, insight, teamwork, support, cloud, an API and a little magic.",
    "icons": [
      "bolt",
      "shield-lock",
      "refresh",
      "chart-bar",
      "users",
      "message-chatbot",
      "cloud",
      "api",
      "sparkles"
    ]
  },
  {
    "id": "launcher",
    "name": "App launcher",
    "description": "A home screen of everyday apps for a dock, a launcher or a workspace switcher.",
    "icons": [
      "mail",
      "calendar",
      "photo",
      "camera",
      "music",
      "map",
      "messages",
      "phone",
      "clock",
      "file-text",
      "chart-line",
      "settings",
      "shopping-cart",
      "headphones",
      "book",
      "wallet"
    ]
  },
  {
    "id": "onboarding",
    "name": "Onboarding",
    "description": "Four steps for a first run: make an account, connect, set up, and go.",
    "icons": [
      "user-plus",
      "plug",
      "adjustments",
      "rocket"
    ]
  },
  {
    "id": "settings",
    "name": "Settings",
    "description": "The sections of a settings screen: account, notifications, privacy, appearance and the rest, one tile per row.",
    "icons": [
      "user-circle",
      "bell",
      "lock",
      "shield-check",
      "palette",
      "wifi",
      "battery",
      "device-mobile",
      "credit-card",
      "users",
      "world",
      "help-circle"
    ]
  }
];
const byId = Object.fromEntries(kits.map((k) => [k.id, k]));
/** kit('settings') -> the kit, or undefined */
export function kit(id) {
  return byId[id];
}
