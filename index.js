var sheet = "1Y0i2Ms4bEWttFasdmmPlufdLQntlRY7XONxE27dqRms"
var div = document.getElementById("tableBody")

fetch(`https://opensheet.elk.sh/${sheet}/co`)
    .then(res => res.json())
    .then(data => {
        data.forEach(g => {
            var tr = document.createElement("tr")
            tr.innerHTML = `<td>${g.company}</td>
                        <td>${g.discoount}</td>
                        <td>Click me</td>`



            div.appendChild(tr)
        });
    })