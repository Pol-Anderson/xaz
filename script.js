const tg = window.Telegram.WebApp;

// Ilovani kengaytirish (to'liq ekran qilish)
tg.expand();

// Foydalanuvchi ismini chiqarish
const userName = document.getElementById('user-name');
if (tg.initDataUnsafe?.user) {
    userName.innerText = `Salom, ${tg.initDataUnsafe.user.first_name}!`;
}

function showAlert() {
    tg.showAlert("Bu Mini App'dan yuborilgan xabar!");
}

function closeApp() {
    tg.close();
}