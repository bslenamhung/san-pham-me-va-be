self.addEventListener("push", event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; }
  catch (_) { data = { title: "Cửa hàng BS Hùng", body: event.data ? event.data.text() : "Có đơn hàng mới." }; }
  const title = String(data.title || "Cửa hàng BS Hùng · Đơn hàng mới");
  const options = {
    body: String(data.body || "Có đơn hàng mới vừa được đặt."),
    icon: "https://bslenamhung.github.io/theo-doi-thai-ky/clinic-logo-bs-hung.jpg?v=20261011-official-logo",
    badge: "https://bslenamhung.github.io/theo-doi-thai-ky/clinic-logo-bs-hung.jpg?v=20261011-official-logo",
    tag: String(data.tag || "shop-new-order"),
    renotify: true,
    data: { url: String(data.url || "/san-pham-me-va-be/admin.html") }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "/san-pham-me-va-be/admin.html", self.location.origin).href;
  event.waitUntil((async () => {
    const clientsList = await clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of clientsList) {
      if (client.url.startsWith(self.location.origin + "/san-pham-me-va-be/") && "focus" in client) {
        await client.focus();
        if ("navigate" in client) await client.navigate(target);
        return;
      }
    }
    if (clients.openWindow) await clients.openWindow(target);
  })());
});
