/* ============================================================
   Renderizado dinámico de la web a partir de WEDDING_DATA
   (ver data.js para editar el contenido)
   ============================================================ */

(function () {
  "use strict";

  const D = window.WEDDING_DATA;
  if (!D) {
    console.error("No se encontró WEDDING_DATA. Revisa que data.js esté cargado antes de main.js.");
    return;
  }

  /* ---------- Helpers ---------- */
  function get(obj, path) {
    return path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
  }

  function fillTextFields() {
    document.querySelectorAll("[data-field]").forEach((el) => {
      const value = get(D, el.getAttribute("data-field"));
      if (value !== undefined && value !== null && value !== "") {
        el.textContent = value;
      }
    });
  }

  async function inlineFlower(container) {
    try {
      const res = await fetch("assets/flower.svg");
      if (!res.ok) throw new Error("flower.svg no encontrado");
      const svgText = await res.text();
      container.innerHTML = svgText;
    } catch (e) {
      // Si falla, dejamos el contenedor vacío sin romper la página.
      console.warn("No se pudo cargar el motivo floral:", e);
    }
  }

  /* ---------- Hero: textos y flor ---------- */
  fillTextFields();
  document.querySelectorAll(".hero__flower, .footer__flower").forEach(inlineFlower);
  document.title = `${D.novios.nombre1} & ${D.novios.nombre2} — Nos casamos`;

  /* ---------- Cuenta atrás ---------- */
  (function countdown() {
    const target = new Date(D.fechaEvento).getTime();
    const els = {
      days: document.getElementById("cd-days"),
      hours: document.getElementById("cd-hours"),
      mins: document.getElementById("cd-mins"),
      secs: document.getElementById("cd-secs"),
    };
    if (!els.days || isNaN(target)) return;

    function tick() {
      const now = Date.now();
      let diff = target - now;
      if (diff <= 0) {
        els.days.textContent = "00";
        els.hours.textContent = "00";
        els.mins.textContent = "00";
        els.secs.textContent = "00";
        clearInterval(timer);
        return;
      }
      const pad = (n) => String(n).padStart(2, "0");
      const days = Math.floor(diff / 86400000);
      diff -= days * 86400000;
      const hours = Math.floor(diff / 3600000);
      diff -= hours * 3600000;
      const mins = Math.floor(diff / 60000);
      diff -= mins * 60000;
      const secs = Math.floor(diff / 1000);

      els.days.textContent = pad(days);
      els.hours.textContent = pad(hours);
      els.mins.textContent = pad(mins);
      els.secs.textContent = pad(secs);
    }
    tick();
    const timer = setInterval(tick, 1000);
  })();

  /* ---------- Botón "Agregar al calendario" (Google Calendar) ---------- */
  (function calendarLink() {
    const btn = document.getElementById("calendarBtn");
    if (!btn) return;
    const start = new Date(D.fechaEvento);
    if (isNaN(start.getTime())) return;
    const end = new Date(start.getTime() + 5 * 60 * 60 * 1000); // +5 horas por defecto

    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const title = encodeURIComponent(`Boda de ${D.novios.nombre1} & ${D.novios.nombre2}`);
    const details = encodeURIComponent(D.notaPersonal || "");
    const location = encodeURIComponent(D.ciudad || "");

    btn.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(start)}/${fmt(end)}&details=${details}&location=${location}`;
    btn.target = "_blank";
    btn.rel = "noopener";
  })();

  /* ---------- Itinerario ---------- */
  (function renderTimeline() {
    const list = document.getElementById("timelineList");
    if (!list || !Array.isArray(D.itinerario)) return;

    D.itinerario.forEach((item) => {
      const wrap = document.createElement("div");
      wrap.className = "timeline-item reveal";

      const time = document.createElement("p");
      time.className = "timeline-item__time";
      time.textContent = item.hora || "";

      const title = document.createElement("h3");
      title.className = "timeline-item__title";
      title.textContent = item.titulo || "";

      wrap.appendChild(time);
      wrap.appendChild(title);

      if (item.lugar) {
        const lugar = document.createElement("p");
        lugar.className = "timeline-item__place";
        lugar.textContent = item.lugar;
        wrap.appendChild(lugar);
      }
      if (item.direccion) {
        const addr = document.createElement("p");
        addr.className = "timeline-item__addr";
        addr.textContent = item.direccion;
        wrap.appendChild(addr);
      }
      if (item.mapaUrl) {
        const link = document.createElement("a");
        link.className = "timeline-item__map";
        link.href = item.mapaUrl;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "Ver en el mapa";
        wrap.appendChild(link);
      }
      list.appendChild(wrap);
    });

    // Código de vestimenta
    const dressBlock = document.getElementById("dresscodeBlock");
    const dressValue = document.getElementById("dresscodeValue");
    const dressNote = document.getElementById("dresscodeNote");
    const dressDetalle = document.getElementById("dresscodeDetalle");
    if (D.codigoVestimenta) {
      dressValue.textContent = D.codigoVestimenta;
      dressNote.textContent = D.notaVestimenta || "";
      if (dressDetalle && Array.isArray(D.vestimentaDetalle)) {
        D.vestimentaDetalle.forEach((item) => {
          const row = document.createElement("p");
          row.className = "dresscode__row";
          row.innerHTML = `<span>${item.genero}:</span> ${item.descripcion}`;
          dressDetalle.appendChild(row);
        });
      }
    } else if (dressBlock) {
      dressBlock.hidden = true;
    }
  })();

  /* ---------- Hospedaje ---------- */
  (function renderHotels() {
    const H = D.hospedaje;
    if (!H) return;

    const note = document.getElementById("hotelNote");
    if (note) note.textContent = H.notaGeneral || "";

    // Grupo preferencial: tarjetas completas con tarifa, código y contacto
    const prefGrid = document.getElementById("hotelGridPreferencial");
    if (prefGrid && Array.isArray(H.preferencial)) {
      H.preferencial.forEach((hotel) => {
        const card = document.createElement("div");
        card.className = "hotel-card hotel-card--preferencial reveal";

        const name = document.createElement("h4");
        name.className = "hotel-card__name";
        name.textContent = hotel.nombre || "";
        card.appendChild(name);

        if (hotel.direccion) {
          const addr = document.createElement("p");
          addr.className = "hotel-card__addr";
          addr.textContent = hotel.direccion;
          card.appendChild(addr);
        }

        if (hotel.tarifa) {
          const tarifa = document.createElement("p");
          tarifa.className = "hotel-card__tarifa";
          tarifa.textContent = hotel.tarifa;
          card.appendChild(tarifa);
        }

        if (hotel.notaTarifa) {
          const nota = document.createElement("p");
          nota.className = "hotel-card__nota";
          nota.textContent = hotel.notaTarifa;
          card.appendChild(nota);
        }

        if (hotel.codigoReserva) {
          const cod = document.createElement("p");
          cod.className = "hotel-card__codigo";
          cod.innerHTML = `<span>Código de reserva:</span> ${hotel.codigoReserva}`;
          card.appendChild(cod);
        }

        if (Array.isArray(hotel.contacto) && hotel.contacto.length) {
          const contactWrap = document.createElement("div");
          contactWrap.className = "hotel-card__contact";
          hotel.contacto.forEach((line) => {
            const p = document.createElement("p");
            p.textContent = line;
            contactWrap.appendChild(p);
          });
          card.appendChild(contactWrap);
        }

        if (hotel.enlace) {
          const link = document.createElement("a");
          link.className = "hotel-card__link";
          link.href = hotel.enlace;
          link.target = "_blank";
          link.rel = "noopener";
          link.textContent = "Ir al portal de reservación";
          card.appendChild(link);
        }

        prefGrid.appendChild(card);
      });
    }

    // Grupo general: tarjetas compactas
    const genGrid = document.getElementById("hotelGridGeneral");
    if (genGrid && Array.isArray(H.general)) {
      H.general.forEach((hotel) => {
        const card = document.createElement("div");
        card.className = "hotel-card hotel-card--general reveal";

        const name = document.createElement("h4");
        name.className = "hotel-card__name hotel-card__name--small";
        name.textContent = hotel.nombre || "";
        card.appendChild(name);

        if (hotel.direccion) {
          const addr = document.createElement("p");
          addr.className = "hotel-card__addr";
          addr.textContent = hotel.direccion;
          card.appendChild(addr);
        }

        const row = document.createElement("p");
        row.className = "hotel-card__row";
        const bits = [];
        if (hotel.tarifa) bits.push(hotel.tarifa);
        if (hotel.telefono) bits.push("Tel. " + hotel.telefono);
        row.textContent = bits.join(" · ");
        card.appendChild(row);

        genGrid.appendChild(card);
      });
    }
  })();

  /* ---------- Galería ---------- */
  (function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    if (!grid || !Array.isArray(D.galeria)) return;

    D.galeria.forEach((foto) => {
      const item = document.createElement("div");
      item.className = "gallery-item reveal";

      const img = document.createElement("img");
      img.src = `assets/${foto.archivo}`;
      img.alt = foto.alt || "";
      img.loading = "lazy";

      img.onerror = function () {
        item.innerHTML = "";
        item.classList.add("gallery-item--placeholder");
        const span = document.createElement("span");
        span.textContent = "Agrega tu foto en assets/" + foto.archivo;
        item.appendChild(span);
      };

      item.appendChild(img);
      grid.appendChild(item);
    });
  })();

  /* ---------- Mesa de regalos ---------- */
  (function renderGifts() {
    const intro = document.getElementById("giftIntro");
    const grid = document.getElementById("giftGrid");
    const g = D.mesaDeRegalos || {};

    if (intro) intro.textContent = g.textoIntro || "";

    if (grid && Array.isArray(g.opciones)) {
      g.opciones.forEach((op) => {
        const a = document.createElement("a");
        a.className = "gift-chip";
        a.href = op.enlace || "#";
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = op.tienda || "";
        grid.appendChild(a);
      });
    }

    const t = g.datosTransferencia;
    if (t && t.mostrar) {
      const card = document.getElementById("transferCard");
      const list = document.getElementById("transferList");
      const rows = [
        ["Banco", t.banco],
        ["Titular", t.titular],
        ["Cuenta", t.cuenta],
        ["CLABE", t.clabe],
      ];
      rows.forEach(([label, value]) => {
        if (!value) return;
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = value;
        row.appendChild(dt);
        row.appendChild(dd);
        list.appendChild(row);
      });
      card.hidden = false;
    }
  })();

  /* ---------- RSVP ---------- */
  (function rsvp() {
    const deadlineEl = document.getElementById("rsvpDeadline");
    if (deadlineEl && D.rsvp && D.rsvp.fechaLimite) {
      deadlineEl.textContent = `Por favor confirma antes del ${D.rsvp.fechaLimite}.`;
    }

    const waLink = document.getElementById("whatsappLink");
    if (waLink && D.rsvp && D.rsvp.whatsappContacto) {
      const msg = encodeURIComponent(
        `Hola, soy [tu nombre] y quiero confirmar mi asistencia a la boda de ${D.novios.nombre1} y ${D.novios.nombre2}.`
      );
      waLink.href = `https://wa.me/${D.rsvp.whatsappContacto}?text=${msg}`;
      waLink.hidden = false;
    }

    const form = document.getElementById("rsvpForm");
    const status = document.getElementById("rsvpStatus");
    if (!form) return;

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      status.textContent = "";
      status.className = "rsvp-status";

      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());
      const endpoint = D.rsvp && D.rsvp.endpointURL;

      const submitBtn = form.querySelector("button[type=submit]");
      submitBtn.disabled = true;

      try {
        if (endpoint) {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error("Respuesta no válida del servidor");
        }
        status.textContent = "¡Gracias! Tu confirmación fue registrada.";
        status.classList.add("rsvp-status--ok");
        form.reset();
      } catch (err) {
        console.error(err);
        status.textContent =
          "No se pudo enviar automáticamente. Por favor contáctanos directamente para confirmar.";
        status.classList.add("rsvp-status--err");
      } finally {
        submitBtn.disabled = false;
      }
    });
  })();

  /* ---------- Footer contacto ---------- */
  (function footerContact() {
    const el = document.getElementById("footerContact");
    if (!el || !D.contacto) return;
    const parts = [];
    if (D.contacto.nombre) parts.push(D.contacto.nombre);
    if (D.contacto.telefono) parts.push(D.contacto.telefono);
    if (D.contacto.correo) parts.push(D.contacto.correo);
    el.textContent = parts.join(" · ");
  })();

  /* ---------- Nav móvil ---------- */
  (function mobileNav() {
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      })
    );
  })();

  /* ---------- Reveal on scroll ---------- */
  (function revealOnScroll() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || targets.length === 0) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach((t) => observer.observe(t));
  })();
})();
