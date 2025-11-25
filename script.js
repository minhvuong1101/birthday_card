/* =========================================
   KHU VỰC NHẬP LIỆU (USER CONFIG)
   ========================================= */
const thongTin = {
    hoTen: "very_quan", // Ví dụ tên bạn
    anhDaiDien: "very_quan.jpg",
    ngaySinh: "2003-11-01", 
    loiChuc: "Chúc mừng sinh nhật! Tuổi mới thành công rực rỡ, dự án nào cũng chốt lời, data nào cũng sạch đẹp! 🚀"
};

/* =========================================
   KHU VỰC LOGIC
   ========================================= */
function tinhTuoi(ngaySinhString) {
    const today = new Date();
    const birthDate = new Date(ngaySinhString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

function formatNgay(ngaySinhString) {
    const date = new Date(ngaySinhString);
    return date.getDate() + '/' + (date.getMonth() + 1) + '/' + date.getFullYear();
}

document.getElementById("fullname").innerText = thongTin.hoTen;
document.getElementById("avatar").src = thongTin.anhDaiDien;
document.getElementById("birthdate").innerText = formatNgay(thongTin.ngaySinh);
document.getElementById("age").innerText = tinhTuoi(thongTin.ngaySinh);
document.getElementById("message").innerText = thongTin.loiChuc;

/* =========================================
   HIỆU ỨNG PHÁO HOA (MỚI)
   ========================================= */
// Chạy hiệu ứng bắn pháo giấy ngay khi load trang
var duration = 3 * 1000; // Bắn trong 3 giây
var end = Date.now() + duration;

(function frame() {
  // Tung pháo từ 2 bên cạnh màn hình vào
  confetti({
    particleCount: 5,
    angle: 60,
    spread: 55,
    origin: { x: 0 },
    colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00'] // Nhiều màu sắc
  });
  confetti({
    particleCount: 5,
    angle: 120,
    spread: 55,
    origin: { x: 1 },
    colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00']
  });

  if (Date.now() < end) {
    requestAnimationFrame(frame);
  }
}());