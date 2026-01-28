// Khởi tạo giỏ hàng từ LocalStorage hoặc mảng rỗng
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// 1. CẬP NHẬT SỐ LƯỢNG TRÊN HEADER
function updateCartCount() {
    const countElement = document.getElementById("cartCount");
    if (countElement) {
        countElement.textContent = cart.length;
    }
}

// 2. TĂNG GIẢM SỐ LƯỢNG VÀ CẬP NHẬT GIÁ TẠI TRANG CHỦ
function changeQty(btn, delta) {
    const wrapper = btn.closest('.quantity-wrapper');
    const input = wrapper.querySelector('.qty-input');
    const card = btn.closest('.product-card');
    const priceDisplay = card.querySelector('.price-display');
    const basePrice = parseInt(card.getAttribute('data-price'));

    let currentVal = parseInt(input.value);
    currentVal += delta;

    if (currentVal < 1) currentVal = 1; 
    input.value = currentVal;

    // Hiển thị giá tạm tính ngay trên thẻ hoa
    const totalCurrentPrice = basePrice * currentVal;
    priceDisplay.textContent = totalCurrentPrice.toLocaleString() + " VNĐ";
}

// 3. THÊM VÀO GIỎ HÀNG
function addToCartWithQty(btn, name) {
    const card = btn.closest('.product-card');
    const qty = parseInt(card.querySelector('.qty-input').value);
    const price = parseInt(card.getAttribute('data-price'));

    for (let i = 0; i < qty; i++) {
        cart.push({ name, price });
    }

    saveAndRefresh();
    alert(`Đã thêm ${qty} ${name} vào giỏ!`);
}

// 4. MUA NGAY (Thêm xong chuyển trang)
function buyNow(btn, name) {
    addToCartWithQty(btn, name);
    window.location.href = "cart.html";
}

// 5. HIỂN THỊ GIỎ HÀNG (Dành cho trang cart.html)
function renderCart() {
    const cartItemsContainer = document.getElementById("cartItems");
    const totalPriceElement = document.getElementById("totalPrice");
    
    if (!cartItemsContainer) return; 

    if (cart.length === 0) {
        document.getElementById("cartContent").innerHTML = `
            <div class="empty-msg">
                <p>Giỏ hàng của bạn đang trống!</p>
                <a href="index.html" style="color: var(--pink-main); text-decoration: none; font-weight: bold;">Quay lại mua sắm ngay</a>
            </div>`;
        return;
    }

    // Nhóm các sản phẩm trùng tên để hiển thị gọn
    const groupedCart = cart.reduce((acc, item) => {
        acc[item.name] = acc[item.name] || { price: item.price, qty: 0 };
        acc[item.name].qty++;
        return acc;
    }, {});

    let html = "";
    let total = 0;

    for (let name in groupedCart) {
        const item = groupedCart[name];
        const subTotal = item.price * item.qty;
        total += subTotal;
        html += `
            <div class="cart-item">
                <span style="font-weight: 500;">${name}</span>
                <span>${item.price.toLocaleString()} VNĐ</span>
                <span>x${item.qty}</span>
                <button class="btn-remove" onclick="removeGroup('${name}')">Xóa</button>
            </div>`;
    }

    cartItemsContainer.innerHTML = html;
    totalPriceElement.textContent = total.toLocaleString();
}

// 6. XÓA TẤT CẢ
function clearCart() {
    if (confirm("Bạn muốn xóa sạch giỏ hàng?")) {
        cart = [];
        saveAndRefresh();
        if (document.getElementById("cartItems")) renderCart();
    }
}

// 7. XÓA 1 NHÓM SẢN PHẨM
function removeGroup(name) {
    cart = cart.filter(item => item.name !== name);
    saveAndRefresh();
    renderCart();
}

// 8. THANH TOÁN
function checkout() {
    if (cart.length === 0) return alert("Giỏ hàng trống!");
    alert("Cảm ơn bạn! Đơn hàng đã được ghi nhận thành công.");
    cart = [];
    saveAndRefresh();
    window.location.href = "index.html";
}

// HÀM LƯU DỮ LIỆU CHUNG
function saveAndRefresh() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Tự động chạy khi load trang
updateCartCount();
function filterProducts(category) {
    const cards = document.querySelectorAll('.product-card');
    const title = document.getElementById('product-title');
    
    // Cập nhật tiêu đề hiển thị
    if(category === 'all') title.textContent = "TẤT CẢ SẢN PHẨM";
    if(category === 'cuoi') title.textContent = "BỘ SƯU TẬP HOA CƯỚI";
    if(category === 'tet') title.textContent = "HOA TẾT RỰC RỠ";
    if(category === 'tuoi') title.textContent = "HOA TƯƠI MỖI NGÀY";

    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// --- PHẦN ĐĂNG NHẬP / ĐĂNG KÝ ---

// Hàm mở/đóng Modal (bảng hiện lên)
function toggleLogin() {
    const modal = document.getElementById('loginModal');
    if (modal.style.display === "block") {
        modal.style.display = "none";
    } else {
        modal.style.display = "block";
        switchForm('login'); // Mỗi lần mở lên thì mặc định hiện bảng Đăng nhập
    }
}

// Hàm chuyển đổi qua lại giữa Đăng nhập và Đăng ký bên trong Modal
function switchForm(type) {
    const loginSec = document.getElementById('loginSection');
    const registerSec = document.getElementById('registerSection');
    
    if (type === 'register') {
        loginSec.style.display = 'none';
        registerSec.style.display = 'block';
    } else {
        loginSec.style.display = 'block';
        registerSec.style.display = 'none';
    }
}

// Gán sự kiện click cho nút "Đăng nhập" trên thanh Menu của bạn
document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.querySelector('.login-btn');
    if(loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault(); 
            toggleLogin();
        });
    }
});

// Đóng modal nếu người dùng bấm chuột ra ngoài vùng màu trắng
window.onclick = function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}