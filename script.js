const margin = {top: 40, right: 20, bottom: 60, left: 60};
const width = 800 - margin.left - margin.right;
const height = 500 - margin.top - margin.bottom;

const svg = d3.select("#chart-container")
    .append("svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)
    .append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

d3.csv("data.csv").then(function(data) {
    data.forEach(d => {
        d.Breaches = +d.Breaches;
    });

    const x = d3.scaleBand()
        .domain(data.map(d => d.Sector))
        .range([0, width])
        .padding(0.3);

    svg.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(x))
        .selectAll("text")
        .style("text-anchor", "middle")
        .attr("font-size", "14px")
        .attr("fill", "#aeb9e1");

    const maxBreaches = d3.max(data, d => d.Breaches);

    const y = d3.scaleLinear()
        .domain([0, maxBreaches])
        .range([height, 0]);

    svg.append("g")
        .call(d3.axisLeft(y))
        .selectAll("text")
        .attr("fill", "#aeb9e1");

    // Change la couleur des lignes des axes
    svg.selectAll(".domain, .tick line")
        .attr("stroke", "rgba(174, 185, 225, 0.3)");

    // --- NOUVELLE LOGIQUE DE COULEUR ---
    // Création d'une échelle de couleurs : Bleu -> Violet -> Rouge
    const colorScale = d3.scaleLinear()
        .domain([0, maxBreaches * 0.4, maxBreaches]) // Points de transition (bas, milieu, haut)
        .range(["#1f6feb", "#a855f7", "#ef4444"]); // Bleu, Violet brillant, Rouge vif

    const tooltip = d3.select("#tooltip");

    svg.selectAll(".bar")
        .data(data)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", d => x(d.Sector))
        .attr("y", d => y(d.Breaches))
        .attr("width", x.bandwidth())
        .attr("height", d => height - y(d.Breaches))
        // On applique la couleur dynamiquement basée sur la valeur
        .attr("fill", d => colorScale(d.Breaches)) 
        .on("mouseover", function(event, d) {
            tooltip.classed("hidden", false)
                .style("left", (event.pageX + 15) + "px")
                .style("top", (event.pageY - 25) + "px")
                .select("#value")
                .text(d.Breaches);
            
            // Change la bordure du tooltip pour assortir à la barre survolée
            tooltip.style("border-color", colorScale(d.Breaches))
                   .style("box-shadow", `0 0 15px ${colorScale(d.Breaches)}80`);
        })
        .on("mouseout", function() {
            tooltip.classed("hidden", true);
        });

    svg.append("text")
        .attr("text-anchor", "middle")
        .attr("x", width / 2)
        .attr("y", height + margin.bottom - 10)
        .text("Secteurs d'activité")
        .attr("class", "axis-label");

    svg.append("text")
        .attr("text-anchor", "middle")
        .attr("transform", "rotate(-90)")
        .attr("y", -margin.left + 20)
        .attr("x", -height / 2)
        .text("Nombre de fuites de données")
        .attr("class", "axis-label");
});