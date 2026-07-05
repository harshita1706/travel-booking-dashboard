
const ctx = document.getElementById("bookingChart");

if (ctx) {
    new Chart(ctx, {
        type: "line",
        data: {
            labels: [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul"
            ],
            datasets: [{
                label: "Bookings",
                data: [120, 190, 170, 260, 310, 420, 500],
                borderColor: "#00FFD5",
                backgroundColor: "rgba(0,255,213,0.15)",
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 5,
                pointBackgroundColor: "#ffffff"
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: "#ffffff"
                    },
                    grid: {
                        color: "rgba(255,255,255,.08)"
                    }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#ffffff"
                    },
                    grid: {
                        color: "rgba(255,255,255,.08)"
                    }
                }
            }
        }
    });
}



const counters = document.querySelectorAll(".card h2");

counters.forEach(counter => {

    const target = parseInt(counter.innerText.replace(/\D/g, "")) || 0;

    let count = 0;

    const speed = target / 80;

    function update() {

        count += speed;

        if (count < target) {

            counter.innerText = Math.floor(count);

            requestAnimationFrame(update);

        } else {

            counter.innerText = counter.innerText.includes("$")
                ? "$" + target + "K"
                : target;

        }

    }

    update();

});

const search = document.querySelector(".search-box input");

const cards = document.querySelectorAll(".destination-card");

if (search) {

    search.addEventListener("keyup", () => {

        const value = search.value.toLowerCase();

        cards.forEach(card => {

            const title = card.querySelector("h3").innerText.toLowerCase();

            if (title.includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

cards.forEach(card => {

    card.addEventListener("mousemove", () => {

        card.style.transform = "translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px) scale(1)";

    });

});

window.addEventListener("load", () => {

    setTimeout(() => {

        console.log("🌍 Welcome to TravelX Dashboard");

    }, 500);

});


const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const icon = themeBtn.querySelector("i");

    if(document.body.classList.contains("light")){
        icon.className = "fa-solid fa-sun";
    }else{
        icon.className = "fa-solid fa-moon";
    }

});