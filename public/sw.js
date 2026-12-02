self.addEventListener("push", (evento) => {
  let datos = { titulo: "Interact2Hack", cuerpo: "Una tarea está por vencer.", url: "/" };
  try {
    if (evento.data) {
      const leido = evento.data.json();
      datos = { ...datos, ...leido };
    }
  } catch {
    /* aviso genérico */
  }
  evento.waitUntil(
    self.registration.showNotification(datos.titulo, {
      body: datos.cuerpo,
      data: { url: datos.url },
    }),
  );
});

self.addEventListener("notificationclick", (evento) => {
  evento.notification.close();
  const url = evento.notification.data?.url || "/";
  evento.waitUntil(self.clients.openWindow(url));
});
