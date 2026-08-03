var s = document.getElementById("datacollection")

var sh = `1Y0i2Ms4bEWttFasdmmPlufdLQntlRY7XONxE27dqRms`

fetch(`https://opensheet.elk.sh/${sh}/feedback`)
    .then(res => res.json())
    .then(k => {
        k.forEach(l => {
            console.log(l)
            var div = document.createElement('div')
            div.className = "numn";


            if (l.status === "YES") {
                div.style.background = "green"
                div.innerHTML = `${l.name}  -  ${l.whatsappNumber}`
            } else {
                div.style.background = "red"
                div.innerHTML = `${l.name.toUpperCase()}  -  ${l.whatsappNumber}`
            }
            s.appendChild(div)
        });
    })