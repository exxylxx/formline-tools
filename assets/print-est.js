(function () {
  var form = document.getElementById("estform");
  var out = document.getElementById("estresult");
  if (!form || !out) return;
  var DENS = { PLA: 1.24, PETG: 1.27, ABS: 1.04, ASA: 1.07, TPU: 1.20, Nylon: 1.14 };
  function num(id) { return Number(document.getElementById(id).value); }
  function render() {
    var v = num("vol");
    var mat = document.getElementById("mat").value;
    var dens = mat === "custom" ? num("dens") : DENS[mat];
    var infill = num("infill") / 100;
    var rate = num("rate");
    if (!(v > 0) || !(dens > 0) || !(infill >= 0 && infill <= 1) || !(rate > 0)) {
      out.innerHTML = '<p class="fl-err">Enter a volume above 0 cm³, a density, infill 0–100 %, and a volumetric rate above 0 mm³/s.</p>';
      return;
    }
    var mass100 = v * dens;
    var massInfillOnly = v * dens * infill;
    // Real printed mass sits between infill-only and 100% because walls, top and bottom are near-solid.
    var hours100 = (v * 1000) / rate / 3600;
    var hoursInfill = (v * infill * 1000) / rate / 3600;
    out.innerHTML =
      '<p class="fl-kicker">Rough estimate — not a slicer result</p>' +
      '<p class="fl-type">Solid mass ' + mass100.toFixed(1) + ' g</p>' +
      '<p class="fl-sum">100 % infill: ' + mass100.toFixed(1) + ' g · ' + hours100.toFixed(2) + ' h at ' + rate + ' mm³/s (extrusion only, no travel).</p>' +
      '<p class="fl-sum">Infill-only (' + (infill * 100).toFixed(0) + ' % of the solid): ' + massInfillOnly.toFixed(1) + ' g · ' + hoursInfill.toFixed(2) + ' h. Actual prints with walls and top/bottom layers fall between these two figures.</p>' +
      '<p>Travel moves, retractions, accelerations and support add time that this page cannot see. Use a slicer (PrusaSlicer, Cura, Orca) for a gram and time figure you can trust.</p>';
  }
  form.addEventListener("input", render);
  document.getElementById("mat").addEventListener("change", function () {
    document.getElementById("densrow").hidden = this.value !== "custom";
    render();
  });
  render();
})();
