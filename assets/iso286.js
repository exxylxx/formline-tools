/* ISO 286-1/-2 hole & shaft limits for common preferred fits, 1-500 mm. Values in micrometres. */
(function (root) {
  // size ranges: over a, up to and including b
  var R = [1, 3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500];
  var IT = {
    6: [6, 8, 9, 11, 13, 16, 19, 22, 25, 29, 32, 36, 40],
    7: [10, 12, 15, 18, 21, 25, 30, 35, 40, 46, 52, 57, 63],
    8: [14, 18, 22, 27, 33, 39, 46, 54, 63, 72, 81, 89, 97],
    9: [25, 30, 36, 43, 52, 62, 74, 87, 100, 115, 130, 140, 155],
    11: [60, 75, 90, 110, 130, 160, 190, 220, 250, 290, 320, 360, 400]
  };
  // fundamental deviations (shaft): g,f,d,h upper (es); k,m,n,p lower (ei); s lower (ei) uses finer ranges
  var FD = {
    g: [-2, -4, -5, -6, -7, -9, -10, -12, -14, -15, -17, -18, -20],
    f: [-6, -10, -13, -16, -20, -25, -30, -36, -43, -50, -56, -62, -68],
    d: [-20, -30, -40, -50, -65, -80, -100, -120, -145, -170, -190, -210, -230],
    h: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    k: [0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 4, 5],
    m: [2, 4, 6, 7, 8, 9, 11, 13, 15, 17, 20, 21, 23],
    n: [4, 8, 10, 12, 15, 17, 20, 23, 27, 31, 34, 37, 40],
    p: [6, 12, 15, 18, 22, 26, 32, 37, 43, 50, 56, 62, 68]
  };
  var S_FINE = [[3, 14], [6, 19], [10, 23], [18, 28], [30, 35], [50, 43], [65, 53], [80, 59], [100, 71], [120, 79], [140, 92], [160, 100], [180, 108], [200, 122], [225, 130], [250, 140], [280, 158], [315, 170], [355, 190], [400, 208], [450, 232], [500, 252]];
  var C_FINE = [[3, -60], [6, -70], [10, -80], [14, -95], [18, -95], [24, -110], [30, -110], [40, -120], [50, -130], [65, -140], [80, -150], [100, -170], [120, -180], [140, -200], [160, -210], [180, -230], [200, -240], [225, -260], [250, -280], [280, -300], [315, -330], [355, -360], [400, -400], [450, -440], [500, -480]];
  var FITS = ['H7/g6', 'H7/f7', 'H7/h6', 'H7/js6', 'H7/k6', 'H7/m6', 'H7/n6', 'H7/p6', 'H7/s6', 'H8/f7', 'H9/d9', 'H11/c11'];

  function idx(d) { for (var i = 0; i < R.length - 1; i++) if (d > R[i] && d <= R[i + 1]) return i; if (d === R[0]) return 0; return -1; }
  function fine(t, d) { for (var i = 0; i < t.length; i++) if (d <= t[i][0]) return t[i][1]; return null; }

  function hole(grade, i) { return { lower: 0, upper: IT[grade][i] }; }
  function shaft(letter, grade, i, d) {
    var it = IT[grade][i], lo, up;
    if (letter === 'js') { up = it / 2; lo = -it / 2; }
    else if (letter === 'c') { up = fine(C_FINE, d); lo = up - it; }
    else if ('gfdh'.indexOf(letter) >= 0) { up = FD[letter][i]; lo = up - it; }
    else if (letter === 's') { lo = fine(S_FINE, d); up = lo + it; }
    else { lo = FD[letter][i]; up = lo + it; }
    return { lower: lo, upper: up };
  }
  function compute(d, fit) {
    d = Number(d);
    if (!(d >= 1 && d <= 500)) throw new Error('Nominal diameter must be between 1 and 500 mm');
    if (FITS.indexOf(fit) < 0) throw new Error('Unsupported fit: ' + fit);
    var i = idx(d);
    var m = /^H(\d+)\/([a-z]+)(\d+)$/.exec(fit);
    var h = hole(+m[1], i), s = shaft(m[2], +m[3], i, d);
    var minC = h.lower - s.upper, maxC = h.upper - s.lower; // clearance (negative = interference)
    var type = minC >= 0 ? 'Clearance' : (maxC <= 0 ? 'Interference' : 'Transition');
    function mm(x) { return +(d + x / 1000).toFixed(4); }
    return { nominal: d, fit: fit, range: [R[i], R[i + 1]], hole: { esUm: h.upper, eiUm: h.lower, min: mm(h.lower), max: mm(h.upper) },
      shaft: { esUm: s.upper, eiUm: s.lower, min: mm(s.lower), max: mm(s.upper) },
      minClearanceUm: minC, maxClearanceUm: maxC, type: type };
  }
  var api = { compute: compute, FITS: FITS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ISO286 = api;
})(typeof window !== 'undefined' ? window : this);
