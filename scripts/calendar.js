document.addEventListener("DOMContentLoaded", () => {

    const opener = document.querySelector('#opener');
    const open = document.querySelector('#present-open');
    const openBox = document.querySelector('#present-open-box');
    const star = document.querySelector('#present-open-star');
    const calendarContainer = document.querySelector('#calendar-container');
    const lutin = document.querySelector("#lutin");
    let surprise = document.querySelector(`#surprise-${new Date().getDate()}`);

    let today = new Date().getDate();

    let change = 0;
    if(change > 0)
    {
        today = change;
        surprise = document.querySelector(`#surprise-${change}`);
    }

    // le grand jour
    if(today === 25)
    {
        const openMysteryBtn = document.querySelector('#open-mystery-btn');
        openMysteryBtn.style.display = 'flex';
        openMysteryBtn.addEventListener("click", () => {
            const mysteryBox = document.querySelector('#mystery-box');
            mysteryBox.classList.add("mystery-close");
            const disney = document.querySelector('#disney');
            disney.classList.add("disney-open");
        });
        calendarContainer.classList.add('calendar-centered');
        let present = document.createElement("div");
        present.classList.add("present");
        present.setAttribute("data-id", today.toString());
        let img = document.createElement("img");
        img.src = "svg/gift.svg";
        img.classList.add("present-icon");
        present.appendChild(img);
        present.addEventListener("click", (e) => {
            e.preventDefault();
            opener.style.top = "0";
            setTimeout(() => {
                openBox.classList.add("open-anim-shake");
                open.classList.add("open-anim-display");
            }, 800);
            const openDay = openBox.querySelector("#present-open-day");
            openDay.innerHTML = present.getAttribute("data-id");
        });
        present.classList.add("cliquable");
        let text = document.createElement("p");
        text.innerText = today.toString();
        text.classList.add("present-day");
        present.appendChild(text);
        surprise = document.querySelector(`#surprise-25`);
        calendarContainer.append(present);
    }

    // clic sur un cadeau
    for (let i = 0; i < 24; i++) {

        if(today === 25) break;

        const day = i+1;

        let present = document.createElement("div");
        present.classList.add("present");
        present.setAttribute("data-id", day.toString());

        if(day >= today) {
            let img = document.createElement("img");
            img.src = "svg/gift.svg";
            img.classList.add("present-icon");
            present.appendChild(img);

            if(day === today) {
                present.addEventListener("click", (e) => {
                    e.preventDefault();
                    opener.style.top = "0";
                    setTimeout(() => {
                        openBox.classList.add("open-anim-shake");
                        open.classList.add("open-anim-display");
                    }, 800);
                    const openDay = openBox.querySelector("#present-open-day");
                    openDay.innerHTML = present.getAttribute("data-id");
                });
            }
            else if (day > today) {
                present.addEventListener("click", (e) => {
                    e.preventDefault();
                    present.classList.add("present-unable");
                    setTimeout(() => {
                        present.classList.remove("present-unable");
                    }, 500);
                })
            }

            present.classList.add("cliquable");
        }

        let text = document.createElement("p");
        text.innerText = day.toString();
        text.classList.add("present-day");
        present.appendChild(text);

        calendarContainer.append(present);
    }

    // ouverture des surprises
    openBox.addEventListener("click", (e) => {
       e.preventDefault();
       let top = openBox.querySelector("#present-top");
       let bottom = openBox.querySelector("#present-bottom");
       openBox.classList.remove("open-anim-shake");
       top.classList.add("open-top-anim");
       bottom.classList.add("open-bottom-anim");
       star.classList.add("star-anim");

       surprise.classList.add("open-surprise-anim");

       lutin.style.scale = "1";
    });

    // affichage des pièces mystère
    if(window.innerWidth > 600)
    {
        for(let i = 0; i < today/3; i++) {
            const img = document.createElement("img");
            img.src = "svg/mystery.svg";
            img.classList.add("mystery-cell");
            img.style.translate = `${-300 + 200*(i%3)}px ${-300 + 200*Math.floor(i/3)}px`;
            document.querySelector("#mystery-box").appendChild(img);
        }
    }

    // déplacement de la page vers le mystère
    document.querySelector("#to-mystery-btn").addEventListener("click", (e) => {
        console.log("clic");
        window.scrollTo({
            left: 0,
            top: window.innerHeight,
            behavior: "smooth"
        })
    });

    document.querySelector("#to-calendar-btn").addEventListener("click", (e) => {
        console.log("clic");
        window.scrollTo({
            left: 0,
            top: 0,
            behavior: "smooth"
        })
    });
});