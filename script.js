const form = document.getElementById("uploadForm");
const logEl = document.getElementById("log");

function log(msg) {
    logEl.textContent += msg + "\n";
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const file = document.getElementById("file").files[0];
    const run = document.getElementById("run").value;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("run", run);

    log("جاري الرفع...");

    const req = await fetch("/upload", {
        method: "POST",
        body: formData
    });

    const res = await req.json();
    log(res.message);
    if (res.output) log(res.output);
});
