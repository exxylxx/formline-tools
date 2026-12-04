(function () {
  var sel = document.getElementById('fit'), dia = document.getElementById('dia'), out = document.getElementById('result');
  var GUM = 'https://formlinestudio.gumroad.com/l/ngafxx?utm_source=formline-tools&utm_medium=calc&utm_campaign=iso-286-fit-calculator';
  ISO286.FITS.forEach(function (f) { var o = document.createElement('option'); o.value = o.textContent = f; sel.appendChild(o); });
  var params = new URLSearchParams(window.location.search);
  var preset = (sel.getAttribute('data-default') || params.get('fit') || '').trim();
  if (preset && ISO286.FITS.indexOf(preset) >= 0) sel.value = preset;
  if (params.get('d')) { var dv = Number(params.get('d')); if (dv >= 1 && dv <= 500) dia.value = dv; }

  function fmt(x) { return (x > 0 ? '+' : '') + (Math.round(x * 10) / 10); }
  function render() {
    try {
      var r = ISO286.compute(dia.value, sel.value);
      var cl = r.minClearanceUm >= 0 ? 'Min clearance ' + r.minClearanceUm + ' µm · Max clearance ' + r.maxClearanceUm + ' µm'
        : r.maxClearanceUm <= 0 ? 'Min interference ' + (-r.maxClearanceUm) + ' µm · Max interference ' + (-r.minClearanceUm) + ' µm'
        : 'Max clearance ' + r.maxClearanceUm + ' µm · Max interference ' + (-r.minClearanceUm) + ' µm';
      out.innerHTML = '<p class="fl-kicker">Ø' + r.nominal + ' ' + r.fit + ' · size range ' + r.range[0] + '–' + r.range[1] + ' mm</p>' +
        '<p class="fl-type t-' + r.type.toLowerCase() + '">' + r.type + ' fit</p>' +
        '<table><thead><tr><th></th><th>Upper dev. (µm)</th><th>Lower dev. (µm)</th><th>Max (mm)</th><th>Min (mm)</th></tr></thead><tbody>' +
        '<tr><th scope="row">Hole</th><td>' + fmt(r.hole.esUm) + '</td><td>' + fmt(r.hole.eiUm) + '</td><td>' + r.hole.max.toFixed(3) + '</td><td>' + r.hole.min.toFixed(3) + '</td></tr>' +
        '<tr><th scope="row">Shaft</th><td>' + fmt(r.shaft.esUm) + '</td><td>' + fmt(r.shaft.eiUm) + '</td><td>' + r.shaft.max.toFixed(3) + '</td><td>' + r.shaft.min.toFixed(3) + '</td></tr></tbody></table>' +
        '<p class="fl-sum">' + cl + '</p>' +
        '<p><a class="fl-btn alt" href="' + GUM + '" target="_blank" rel="noopener noreferrer">Get parametric STEP/STL desk pack on Gumroad</a></p>';
    } catch (e) { out.innerHTML = '<p class="fl-err">' + e.message + '</p>'; }
  }
  dia.addEventListener('input', render); sel.addEventListener('change', render); render();
})();
