const API_KEY = "YOUR_API_KEY";

// Danh sách mã cổ phiếu để hiển thị trên trang chủ
const stockSymbols = ["AAPL", "MSFT", "GOOGL", "TSLA", "AMZN", "META", "NVDA"];

async function loadStocks() {
    const listBox = document.getElementById("stockList");
    listBox.innerHTML = "<p>Đang tải dữ liệu...</p>";

    let html = "";

    for (let symbol of stockSymbols) {

        const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`;

        const res = await fetch(url);
        const data = await res.json();
        const q = data["Global Quote"];

        if (!q) continue;

        // Xác định tăng hay giảm
        const change = parseFloat(q["09. change"]);
        const changeClass = change >= 0 ? "change-up" : "change-down";

        html += `
            <div class="stock-item" onclick="openDetail('${symbol}')">
                <h3>${symbol}</h3>
                <p><b>Giá:</b> ${q["05. price"]} USD</p>
                <p><b>Thay đổi:</b> <span class="${changeClass}">${q["09. change"]} (${q["10. change percent"]})</span></p>
            </div>
        `;
    }

    listBox.innerHTML = html;
}


// Chuyển sang trang chi tiết
function openDetail(symbol) {
    window.location.href = `detail.html?symbol=${symbol}`;
}

loadStocks();
