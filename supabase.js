// bot.js

// 🔑 Supabase setup
const SUPABASE_URL = "https://mevvytqwucxqkuomwfjm.supabase.co";  // replace with your project
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ldnZ5dHF3dWN4cWt1b213ZmptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU1MzU4MDUsImV4cCI6MjA3MTExMTgwNX0.9kHzxg7Jzcvz6986LWuFMv1fnm1nYOUfF6dD2-TYeow"; // replace with your anon key
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// 🪙 Load faucet payouts
async function loadPayouts() {
  try {
    const { data, error } = await supabase.from("payouts").select("*");
    const payoutList = document.getElementById("payoutList");

    if (error) {
      payoutList.innerHTML = "<li>Error loading payouts</li>";
      console.error(error);
      return;
    }

    payoutList.innerHTML = "";
    data.forEach(row => {
      payoutList.innerHTML += `
        <li>
          <img src="logos/${row.coin.toLowerCase()}.png" alt="${row.coin}" width="20" style="vertical-align:middle; margin-right:8px;">
          ${row.coin}: <span class="highlight">${row.amount}</span>
        </li>`;
    });
  } catch (err) {
    console.error("Unexpected error:", err);
  }
}

// 🤖 Redirect user to Telegram bot
function joinBot() {
  window.open("https://t.me/YOUR_BOT_USERNAME", "_blank"); // replace with your faucet bot link
}

// Run when page loads
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("payoutList")) {
    loadPayouts();
  }

  const joinBtn = document.getElementById("joinBot");
  if (joinBtn) {
    joinBtn.addEventListener("click", joinBot);
  }
});