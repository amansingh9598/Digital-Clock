function updateClocks() {
    const options = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };

    let a = new Date();

    document.getElementById("india").innerText =
        a.toLocaleString("en-IN", {
            ...options,
            timeZone: "Asia/Kolkata"
        });

    document.getElementById("dubai").innerText =
        a.toLocaleString("en-GB", {
            ...options,
            timeZone: "Asia/Dubai"
        });

    document.getElementById("america").innerText =
        a.toLocaleString("en-US", {
            ...options,
            timeZone: "America/New_York"
        });
}

setInterval(updateClocks, 1000);

