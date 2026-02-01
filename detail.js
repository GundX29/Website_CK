const API_KEY = "YOUR_API_KEY";

// Lấy symbol từ URL
const params = new URLSearchParams(window.location.search);
const symbol = params.get("symbol");

document.getElementById("stockTitle").innerText = symbol;

const change = parseFloat(q["09. change"]);
const stockClass = change >= 0 ? "stock-up" : "stock-down";

detailBox.className = `detail-box ${stockClass}`;

detailBox.innerHTML = `
    <h2>${info.Name || symbol}</h2>
    <p><b>Giá hiện tại:</b> ${q["05. price"]} USD</p>
    <p><b>Mở cửa:</b> ${q["02. open"]} USD</p>
    <p><b>Cao nhất:</b> ${q["03. high"]} USD</p>
    <p><b>Thấp nhất:</b> ${q["04. low"]} USD</p>
    <p><b>Thay đổi:</b> ${q["09. change"]} (${q["10. change percent"]})</p>
    <hr>
    <p><b>Ngành:</b> ${info.Sector || "N/A"}</p>
    <p><b>Quốc gia:</b> ${info.Country || "N/A"}</p>
    <p><b>Nhân viên:</b> ${info.FullTimeEmployees || "N/A"}</p>
`;

async function loadDetail() {
    const detailBox = document.getElementById("stockDetail");

    const quoteURL =
        `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`;

    const infoURL =
        `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${symbol}&apikey=${API_KEY}`;

    const [quoteRes, infoRes] = await Promise.all([
        fetch(quoteURL),
        fetch(infoURL)
    ]);

    const quote = await quoteRes.json();
    const info = await infoRes.json();
    const q = quote["Global Quote"];

    detailBox.innerHTML = `
        <h2>${info.Name || symbol}</h2>
        <p><b>Giá hiện tại:</b> ${q["05. price"]} USD</p>
        <p><b>Mở cửa:</b> ${q["02. open"]} USD</p>
        <p><b>Cao nhất:</b> ${q["03. high"]} USD</p>
        <p><b>Thấp nhất:</b> ${q["04. low"]} USD</p>
        <p><b>Thay đổi:</b> ${q["09. change"]} (${q["10. change percent"]})</p>
        <hr>
        <p><b>Ngành:</b> ${info.Sector || "N/A"}</p>
        <p><b>Quốc gia:</b> ${info.Country || "N/A"}</p>
        <p><b>Nhân viên:</b> ${info.FullTimeEmployees || "N/A"}</p>
    `;
}

loadDetail();
