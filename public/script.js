// Sebaiknya, jalankan script setelah semua elemen DOM selesai dimuat.
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("chat-form");
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  /**
   * Menambahkan pesan ke kotak chat dan mengembalikan elemen pesan yang baru dibuat.
   * @param {string} sender - 'user' atau 'bot'.
   * @param {string} text - Konten pesan.
   * @returns {HTMLElement} Elemen pesan yang baru dibuat.
   */
  function appendMessage(sender, text) {
    const msg = document.createElement("div");
    // Saya tetap menggunakan class "message" dan nama pengirim (sender) seperti kode Anda.
    msg.classList.add("message", sender);
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msg; // Kembalikan elemen agar bisa kita update nanti.
  }

  // Gunakan fungsi 'async' agar bisa memakai 'await' untuk fetch.
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const userMessage = input.value.trim();
    if (!userMessage) return;

    appendMessage("user", userMessage);
    input.value = "";

    // --- Bagian ini adalah logika baru yang menggantikan setTimeout placeholder Anda ---

    // 1. Tampilkan pesan "Thinking..." sementara dan simpan referensinya.
    const thinkingMessageElement = appendMessage("bot", "Thinking...");

    try {
      // 2. Kirim pesan pengguna ke API backend Anda.
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Body request harus sesuai dengan format yang diharapkan backend.
        body: JSON.stringify({
          messages: [{ role: "user", content: userMessage }],
        }),
      });

      if (!response.ok) {
        // Tangani error HTTP seperti 404 atau 500.
        thinkingMessageElement.textContent = "Failed to get response from server.";
        console.error("Server error:", response.status, response.statusText);
        return;
      }

      const data = await response.json();

      // 3. Ganti teks "Thinking..." dengan balasan dari AI atau pesan error.
      if (data && data.result) {
        thinkingMessageElement.textContent = data.result;
      } else {
        thinkingMessageElement.textContent = "Sorry, no response received.";
      }
    } catch (error) {
      // Tangani error jaringan (misalnya, server mati, masalah CORS).
      console.error("Fetch error:", error);
      thinkingMessageElement.textContent = "Failed to get response from server.";
    } finally {
      // Pastikan chat box scroll ke pesan terbaru setelah di-update.
      chatBox.scrollTop = chatBox.scrollHeight;
    }
  });
});
