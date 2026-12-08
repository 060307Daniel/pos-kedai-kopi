
// DATA KERANJANG
let cart = [];

// FORMAT RUPIAH
function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// MENAMBAHKAN MENU KE KERANJANG
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    renderCart();
}

// MENAMPILKAN KERANJANG
function renderCart() {
    const cartContainer = document.getElementById("cart-items");

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <span>🛒</span>
                <p>Belum ada pesanan</p>
            </div>
        `;
    }

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>${formatRupiah(item.price)}</p>

                    <div class="quantity-controls">
                        <button onclick="changeQuantity(${index}, -1)">−</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${index}, 1)">+</button>

                        <button class="delete-button"
                            onclick="removeItem(${index})">
                            Hapus
                        </button>
                    </div>
                </div>

                <div class="item-subtotal">
                    ${formatRupiah(subtotal)}
                </div>
            </div>
        `;
    });

    updateTotal();
}

// MENGHITUNG TOTAL BELANJA
function getTotal() {
    return cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

function updateTotal() {
    const total = getTotal();

    document.getElementById("total").textContent =
        formatRupiah(total);

    calculateChange();
}

// MENAMBAH ATAU MENGURANGI JUMLAH MENU
function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    renderCart();
}

// MENGHAPUS SATU MENU
function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

// MENGHAPUS SELURUH KERANJANG
function clearCart() {
    cart = [];

    document.getElementById("payment").value = "";
    document.getElementById("payment-message").textContent = "";

    renderCart();
}

// MENGHITUNG UANG KEMBALIAN
function calculateChange() {
    const payment = Number(
        document.getElementById("payment").value
    );

    const total = getTotal();

    const changeElement = document.getElementById("change");
    const messageElement = document.getElementById("payment-message");

    if (payment >= total && total > 0) {
        const change = payment - total;

        changeElement.textContent = formatRupiah(change);
        messageElement.textContent = "Pembayaran mencukupi.";
        messageElement.style.color = "green";

    } else if (payment > 0 && payment < total) {

        changeElement.textContent = "Rp0";
        messageElement.textContent =
            "Uang pembayaran masih kurang " +
            formatRupiah(total - payment);

        messageElement.style.color = "red";

    } else {
        changeElement.textContent = "Rp0";
        messageElement.textContent = "";
    }
}

// MENCETAK STRUK
function printReceipt() {
    const total = getTotal();

    const payment = Number(
        document.getElementById("payment").value
    );

    // VALIDASI KERANJANG
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    // VALIDASI PEMBAYARAN
    if (payment < total || payment <= 0) {
        alert("Uang pembayaran belum mencukupi!");
        return;
    }

    const change = payment - total;

    // TANGGAL TRANSAKSI
    const now = new Date();

    document.getElementById("receipt-date").textContent =
        "Tanggal: " + now.toLocaleString("id-ID");

    // NOMOR TRANSAKSI SEDERHANA
    const transactionNumber =
        "TRX-" + now.getTime().toString().slice(-8);

    document.getElementById("receipt-number").textContent =
        "No. Transaksi: " + transactionNumber;

    // DAFTAR PRODUK PADA STRUK
    const receiptItems = document.getElementById("receipt-items");

    receiptItems.innerHTML = "";

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;

        const itemElement = document.createElement("div");
        itemElement.className = "receipt-item";

        const nameElement = document.createElement("span");
        nameElement.textContent =
            `${item.name} x${item.quantity}`;

        const priceElement = document.createElement("span");
        priceElement.textContent = formatRupiah(subtotal);

        itemElement.appendChild(nameElement);
        itemElement.appendChild(priceElement);

        receiptItems.appendChild(itemElement);
    });

    // INFORMASI PEMBAYARAN PADA STRUK
    document.getElementById("receipt-total").textContent =
        formatRupiah(total);

    document.getElementById("receipt-payment").textContent =
        formatRupiah(payment);

    document.getElementById("receipt-change").textContent =
        formatRupiah(change);

    // BUKA JENDELA CETAK
    window.print();
}
