/* =========================================
   USER CONFIG
   ========================================= */
const thongTin = {
    hoTen: "very_quan",
    anhDaiDien: "very_quan.jpg",
    ngaySinh: "2003-12-01", 
    loiChuc: "Chúc mừng sinh nhật! Chúc chỉ tuổi mới long short full tp, tiền vào như nước, sl lướt sang một bên! 🚀❤️"
};

/* =========================================
   LOGIC HIỂN THỊ
   ========================================= */
document.getElementById("fullname").innerText = thongTin.hoTen;
document.getElementById("avatar").src = thongTin.anhDaiDien;

const date = new Date(thongTin.ngaySinh);
document.getElementById("birthdate").innerText = date.getDate() + '/' + (date.getMonth() + 1) + '/' + date.getFullYear();

const today = new Date();
let age = today.getFullYear() - date.getFullYear();
if (today.getMonth() < date.getMonth() || (today.getMonth() === date.getMonth() && today.getDate() < date.getDate())) {
    age--;
}
document.getElementById("age").innerText = age;
document.getElementById("message").innerText = thongTin.loiChuc;

/* =========================================
   XỬ LÝ NÚT MỞ QUÀ (Bắt buộc để chạy nhạc)
   ========================================= */
const overlay = document.getElementById('overlay');
const openBtn = document.getElementById('openBtn');
const music = document.getElementById('bgMusic');

openBtn.addEventListener('click', () => {
    // 1. Phát nhạc ngay lập tức
    music.play().catch(error => {
        console.log("Không thể phát nhạc: ", error);
    });

    // 2. Ẩn màn hình chờ
    overlay.classList.add('hidden');

    // 3. Bắn pháo hoa ăn mừng
    var duration = 3 * 1000;
    var end = Date.now() + duration;
    (function frame() {
        confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00'] });
        confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00'] });
        if (Date.now() < end) { requestAnimationFrame(frame); }
    }());
});