(function () {
  "use strict";

  /* Yıl */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Mobil menü */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Kayıt formu -> mailto */
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.elements.name;
      var phone = form.elements.phone;
      var valid = true;

      [name, phone].forEach(function (field) {
        if (!field.value.trim()) {
          field.classList.add("invalid");
          valid = false;
        } else {
          field.classList.remove("invalid");
        }
      });

      if (!valid) {
        if (note) {
          note.textContent = "Lütfen zorunlu alanları (Ad Soyad, Telefon) doldurun.";
          note.classList.remove("success");
        }
        return;
      }

      var subject = "Kayıt Talebi - " + name.value.trim();
      var lines = [
        "Ad Soyad: " + name.value.trim(),
        "Telefon: " + phone.value.trim(),
        "E-posta: " + (form.elements.email.value.trim() || "-"),
        "Etkinlik Türü: " + (form.elements.type.value || "-"),
        "Etkinlik Tarihi: " + (form.elements.date.value || "-"),
        "",
        "Mesaj:",
        form.elements.message.value.trim() || "-"
      ];
      var body = lines.join("\n");

      window.location.href =
        "mailto:cnnsss@windowslive.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      if (note) {
        note.textContent = "Talebiniz hazırlandı. E-posta uygulamanız açılmadıysa bizimle 0554 493 15 51 numarasından iletişime geçebilirsiniz.";
        note.classList.add("success");
      }
    });

    form.addEventListener("input", function (e) {
      if (e.target && e.target.classList.contains("invalid")) {
        e.target.classList.remove("invalid");
      }
    });
  }
})();
