fetch("https://raw.githubusercontent.com/openfootball/worldcup.json/refs/heads/master/2026/worldcup.json")
    .then(r => r.json())
    .then(data => {

        
        const group_match = document.getElementById("matches-group");
        const next_match = document.getElementById("matches-next");
        const groupMatches = [];
        const knockoutMatches = [];





        
        data.matches.forEach(match => {
            if (match.num > 73) knockoutMatches.push(match);
            else groupMatches.push(match);
        });

        
        const groupes = {}; 

        groupMatches.forEach(match => {
            if (!match.score?.ft) return; 

            const g = match.group || "?";
            if (!groupes[g]) groupes[g] = {};

            const [g1, g2] = match.score.ft;
            const t1 = match.team1;
            const t2 = match.team2;

            if (!groupes[g][t1]) groupes[g][t1] = { pts: 0, j: 0, diff: 0 };
            if (!groupes[g][t2]) groupes[g][t2] = { pts: 0, j: 0, diff: 0 };

            groupes[g][t1].j++;
            groupes[g][t2].j++;
            groupes[g][t1].diff += g1 - g2;
            groupes[g][t2].diff += g2 - g1;

            if (g1 > g2) { groupes[g][t1].pts += 3; }
            else if (g2 > g1) { groupes[g][t2].pts += 3; }
            else { groupes[g][t1].pts += 1; groupes[g][t2].pts += 1; }
        });

        
        const container = document.getElementById("standings-container");
        let html = "";

        Object.entries(groupes).sort().forEach(([nom, equipes]) => {
            const classement = Object.entries(equipes)
                .sort((a, b) => b[1].pts - a[1].pts || b[1].diff - a[1].diff);

            html += `
                <div class="group-box">
                    <div class="group-header">${nom}</div>
                    <table class="standings-table">
                        <tr><th>Équipe</th><th>J</th><th>Diff</th><th>Pts</th></tr>
            `;

            classement.forEach(([nom_eq, stats]) => {
                html += `
                    <tr>
                        <td>${nom_eq}</td>
                        <td>${stats.j}</td>
                        <td>${stats.diff}</td>
                        <td style="color:#fff;font-weight:bold">${stats.pts}</td>
                    </tr>
                `;
            });

            html += `</table></div>`;
        });

        container.innerHTML = html || "<p style='color:white;padding:20px'>Aucun match joué pour l'instant.</p>";
    });





    
fetch("https://raw.githubusercontent.com/openfootball/worldcup.json/refs/heads/master/2026/worldcup.json")
    .then(response => response.json())
    .then(data => {

        const group_match = document.getElementById("matches-group");
        const next_match = document.getElementById("matches-next");

const groupMatches = [];
const knockoutMatches = [];

data.matches.forEach(match => {

    if (match.num > 73) {
        knockoutMatches.push(match);
    } else {
        groupMatches.push(match);
    }

});

groupMatches.forEach(match => {

    const card = document.createElement("div");

    card.className = "match-card";

    const score =
        match.score?.ft
            ? `${match.score.ft[0]} - ${match.score.ft[1]}`
            : "vs";

    card.innerHTML = `
        <div class="match-date">
            ${match.date} • ${match.time}
        </div>

        <div class="match-teams">
            ${match.team1}
            <br>
            ${score}
            <br>
            ${match.team2}
        </div>

        <div class="match-ground">
            <img
                src="https://img.icons8.com/?size=100&id=JlLTMd4NfTIp&format=png&color=737373"
                width="15"
                height="15"
            >
            ${match.ground}
        </div>
    `;

    group_match.appendChild(card);

});

knockoutMatches.forEach(match => {

    const card = document.createElement("div");

    card.className = "match-card";

    const score =
        match.score?.ft
            ? `${match.score.ft[0]} - ${match.score.ft[1]}`
            : "vs";

    card.innerHTML = `
        <div class="match-date">
            ${match.date} • ${match.time}
        </div>

        <div class="match-teams">
            ${match.team1}
            <br>
            ${score}
            <br>
            ${match.team2}
        </div>

        <div class="match-ground">
            <img
                src="https://img.icons8.com/?size=100&id=JlLTMd4NfTIp&format=png&color=737373"
                width="15"
                height="15"
            >
            ${match.ground}
        </div>
    `;

   next_match.appendChild(card);

});

 });