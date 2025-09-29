import http from "http";

function check(url) {
  return new Promise((resolve) => {
    const req = http.request(url, { method: "POST", headers: { "Content-Type": "application/json" } }, (res) => {
      resolve(true);
    });
    req.on("error", () => resolve(false));
    req.write(JSON.stringify({ jsonrpc: "2.0", method: "eth_chainId", params: [], id: 1 }));
    req.end();
  });
}

const ok = await check("http://127.0.0.1:8545");
if (!ok) {
  console.error("Hardhat node is not running at http://127.0.0.1:8545");
  process.exit(1);
}


