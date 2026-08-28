async function subscribe() {

    const email = document.querySelector(".search").value;

    const response = await fetch("https://dev-deakin-welcome-email.onrender.com/subscribe", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email
        })
    });

    const message = await response.text();

    alert(message);
}
