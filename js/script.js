// SuaraKita - JavaScript, DOM, event handling, jQuery, dan localStorage
"use strict";

const STORAGE_KEY = "suarakita_feedback";
let feedbackData = [];

const form = document.getElementById("feedbackForm");
const feedbackList = document.getElementById("feedbackList");
const feedbackCount = document.getElementById("feedbackCount");
const formMessage = document.getElementById("formMessage");
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");

function loadFeedback() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  feedbackData = savedData ? JSON.parse(savedData) : [];
}

function saveFeedback() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbackData));
}

function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = "form-message " + type;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    const entities = {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"};
    return entities[character];
  });
}

function renderFeedback() {
  feedbackList.innerHTML = "";

  if (feedbackData.length === 0) {
    feedbackList.innerHTML = '<div class="empty-state"><span>♡</span><h3>Belum ada masukan</h3><p>Jadilah yang pertama menyampaikan pendapat.</p></div>';
  } else {
    // Perulangan digunakan untuk menampilkan seluruh data dari array.
    for (let i = 0; i < feedbackData.length; i++) {
      const item = feedbackData[i];
      const card = document.createElement("article");
      card.className = "feedback-item";
      const stars = "★".repeat(Number(item.rating)) + "☆".repeat(5 - Number(item.rating));
      card.innerHTML = `
        <div class="feedback-item-top">
          <div class="feedback-person">
            <span class="person-avatar">${escapeHTML(item.name.charAt(0).toUpperCase())}</span>
            <div><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.email)}</small></div>
          </div>
          <span class="rating-stars" aria-label="Rating ${item.rating} dari 5">${stars}</span>
        </div>
        <span class="feedback-category">${escapeHTML(item.category)}</span>
        <p>${escapeHTML(item.message)}</p>
        <div class="feedback-item-bottom">
          <span class="feedback-date">${escapeHTML(item.date)}</span>
          <button class="delete-button" type="button" data-id="${escapeHTML(item.id)}">Hapus</button>
        </div>`;
      feedbackList.appendChild(card);
    }
  }
  feedbackCount.textContent = feedbackData.length + " masukan tersimpan";
}

// DOM event: submit menangani validasi dan penambahan data.
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const category = document.getElementById("category").value;
  const rating = document.getElementById("rating").value;
  const message = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !category || !rating || !message) {
    showFormMessage("Semua kolom bertanda * wajib diisi.", "error");
    return;
  }
  if (!emailPattern.test(email)) {
    showFormMessage("Format email belum benar. Contoh: nama@email.com.", "error");
    return;
  }
  if (name.length < 3) {
    showFormMessage("Nama minimal terdiri dari 3 karakter.", "error");
    return;
  }
  if (message.length < 10) {
    showFormMessage("Kritik atau saran minimal 10 karakter agar lebih jelas.", "error");
    return;
  }

  const newFeedback = {
    id: Date.now().toString(),
    name: name,
    email: email,
    category: category,
    rating: Number(rating),
    message: message,
    date: new Date().toLocaleDateString("id-ID", {day:"2-digit", month:"long", year:"numeric"})
  };

  feedbackData.unshift(newFeedback);
  saveFeedback();
  renderFeedback();
  form.reset();
  charCount.textContent = "0/500";
  showFormMessage("Terima kasih! Masukan kamu berhasil disimpan.", "success");
  document.getElementById("daftar").scrollIntoView({behavior:"smooth"});
});

// DOM event delegation: tombol hapus dibuat secara dinamis.
feedbackList.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-button")) {
    const selectedId = event.target.dataset.id;
    feedbackData = feedbackData.filter(function (item) {
      return item.id !== selectedId;
    });
    saveFeedback();
    renderFeedback();
  }
});

// Event input untuk penghitung karakter.
messageInput.addEventListener("input", function () {
  charCount.textContent = messageInput.value.length + "/500";
});

// jQuery: dua jenis event (click dan keyup), selector, .text(), .val(), .append(), .remove().
$(document).ready(function () {
  $("#menuToggle").on("click", function () {
    $("#navLinks").toggleClass("open");
    const expanded = $("#navLinks").hasClass("open");
    $(this).attr("aria-expanded", expanded);
  });

  $(".nav-link").on("click", function () {
    $("#navLinks").removeClass("open");
    $("#menuToggle").attr("aria-expanded", "false");
  });

  $("#message").on("keyup", function () {
    $("#charCount").text($(this).val().length + "/500");
  });

  // Efek jQuery slideToggle pada daftar masukan.
  $("#toggleData").on("click", function () {
    $("#feedbackList").slideToggle(250);
    const hidden = $(this).text().includes("Tampilkan");
    $(this).html(hidden ? 'Sembunyikan daftar <span>↑</span>' : 'Tampilkan daftar <span>↓</span>');
  });

  // Demonstrasi .append() dan .remove() pada status AJAX.
  $("#loadExamples").on("click", function () {
    $("#ajaxStatus").text("Sedang mengambil data contoh...");
    $.ajax({
      url: "data/contoh-masukan.json",
      method: "GET",
      dataType: "json",
      success: function (response) {
        $("#ajaxStatus").text("Data JSON berhasil dimuat tanpa memuat ulang halaman.");
        $("#ajaxStatus").append(" Total contoh: " + response.length + ".");
        // Data JSON ditampilkan sebagai tambahan kartu contoh, bukan disimpan ke localStorage.
        $(".example-card").remove();
        response.forEach(function (item) {
          const exampleCard = $(`
            <article class="feedback-item example-card">
              <div class="feedback-item-top">
                <div class="feedback-person"><span class="person-avatar">${escapeHTML(item.name.charAt(0))}</span>
                <div><strong>${escapeHTML(item.name)}</strong><small>Contoh data JSON</small></div></div>
                <span class="rating-stars">${"★".repeat(Number(item.rating))}${"☆".repeat(5-Number(item.rating))}</span>
              </div>
              <span class="feedback-category">${escapeHTML(item.category)}</span>
              <p>${escapeHTML(item.message)}</p>
              <div class="feedback-item-bottom"><span class="feedback-date">Data contoh dari file JSON</span><span class="count-label">Contoh</span></div>
            </article>`);
          $("#feedbackList").append(exampleCard);
        });
      },
      error: function () {
        $("#ajaxStatus").text("Data gagal dimuat. Jalankan website melalui Live Server dan periksa file JSON.");
      }
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
loadFeedback();
renderFeedback();
