  mod = function(a, b) { return ((a % b) + b) % b; },
  frac = function(a) { return a - Math.floor(a); },

  x = t / 44100,
  p = 32 * x / 7.5,
  m16 = mod(p, 16),
  m2 = 2 * m16,
  m2_16 = mod(m2, 16),
  f2 = Math.floor(m2),
  f2_16 = mod(f2, 16),
  step = mod(Math.floor(m16), 8),

  r1 = ((m2_16 >= 14.65 && m2_16 < 16 && m2_16 >= 15.65) ||
       (mod(Math.floor(1074282504 / Math.pow(2, f2)), 2) + (m2_16 >= 2.75 && m2_16 < 3) > 0)),

  y1 = r1 ? 999 : (
    (m2_16 >= 14.65 && m2_16 < 15.65)
      ? -0.33496 + (18.5 + 5 * (m2 >= 16) - 2 * (m2_16 < 14.93)) / 12
      : -0.33496 + (5.5 + ((m2 >= 29 && m2 < 29.336) ? 4 :
          mod(Math.floor((460913092112 + 19430575732 * (m2 >= 8 && m2 < 16) + 190886146742 * (m2 >= 24)) / Math.pow(32, mod(f2, 8))), 32)) -
          (frac(m2) < 0.28 ? ((f2_16 == 0 || f2_16 == 4) ? 0 : mod(Math.floor((m2 < 16 ? 2149589506 : 2149720578) / Math.pow(4, f2_16)), 4)) : 0)
        ) / 12
  ),

  gate = (m16 >= 7 && m16 < 8) || (frac(m16) >= 0.985),
  y2 = gate ? 999 : -0.33496 + (66 + mod(Math.floor(126309203 / Math.pow(16, step)), 16) - 59.5) / 12,
  y3 = gate ? 999 : -0.33496 + (62 + mod(Math.floor(127353410 / Math.pow(16, step)), 16) - 59.5) / 12,
  y4 = gate ? 999 : -0.33496 + (59 + mod(Math.floor(91566642 / Math.pow(16, step)), 16) - 59.5) / 12,
  y5 = gate ? 999 : -0.33496 + (55 + mod(Math.floor(108413506 / Math.pow(16, step)), 16) - 59.5) / 12,
  y6 = gate ? 999 : -0.33496 + (52 + mod(Math.floor(91566642 / Math.pow(16, step)), 16) - 59.5) / 12,

  c7 = (m16 < 8) ? 1068544065580 : 518788251692,
  r7 = (mod(Math.floor(c7 / Math.pow(32, step)), 32) == 31) || (m16 >= 15 && frac(2 * m16) >= 0.98) || (frac(m16) >= 0.92),
  y7 = r7 ? 999 : -0.33496 + (30 + (m16 >= 15.5 ? 27 : mod(Math.floor(c7 / Math.pow(32, step)), 32)) - 59.5) / 12,

  p8 = 96 * x / 7.5,
  s8 = mod(Math.floor(p8), 6),
  y8 = (frac(p8) >= 0.74) ? 999 : -0.33496 + ((s8 < 1 ? 69 : s8 < 2 ? 76 : s8 < 3 ? 85 : s8 < 4 ? 83 : s8 < 5 ? 76 : 71) - 59.5) / 12,

  // 0 = Sawtooth, 1 = Square, 2 = Triangle, 3 = Sine
  osc = function(y, type) {
    if (y > 100) return 0;
    ph = frac(x * 590 * Math.pow(2, y));
    if (type == 0) return ph - 0.5;
    if (type == 1) return ph < 0.5 ? 0.5 : -0.5;
    if (type == 2) return Math.abs(4 * ph - 2) - 1;
    if (type == 3) return Math.sin(ph * 2 * Math.PI) * 0.5;
    return 0;
  },

  mix = osc(y1, 0) * 0.25 +
        osc(y2, 0) * 0.12 +
        osc(y3, 0) * 0.12 +
        osc(y4, 0) * 0.12 +
        osc(y5, 0) * 0.12 +
        osc(y6, 0) * 0.12 +
        osc(y7, 0) * 0.25 +
        osc(y8, 0) * 0.15,

  128 + 120 * mix