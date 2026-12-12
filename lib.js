// Amer Karim Prism and Deviation - the angle of a prism, the minimum deviation and the refractive index (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // The angle of the prism has to be between nothing and a straight line.
  function prismAngle(angle) {
    var a = num(angle, 'زاوية القمة');
    if (a <= 0 || a >= 180) throw new Error('زاوية القمة لازم تكون بين صفر و180 درجة');
    return a;
  }

  function deviation(angle) {
    var d = num(angle, 'زاوية الانحراف');
    if (d < 0) throw new Error('زاوية الانحراف مش ممكن تكون سالبة');
    return d;
  }

  // At minimum deviation the ray passes symmetrically, and n = sin((A + Dm)/2) / sin(A/2).
  function refractiveIndex(angle, minimumDeviationValue) {
    var a = prismAngle(angle);
    var d = deviation(minimumDeviationValue);
    var top = Math.sin((a + d) / 2 * Math.PI / 180);
    var bottom = Math.sin(a / 2 * Math.PI / 180);
    if (bottom === 0) throw new Error('زاوية القمة صغيرة أوي');
    return top / bottom;
  }

  // The other way: the minimum deviation a prism of this angle and glass gives.
  function minimumDeviation(angle, index) {
    var a = prismAngle(angle);
    var n = positive(index, 'معامل الانكسار');
    if (n < 1) throw new Error('معامل الانكسار مش ممكن يكون أقل من واحد');
    var sine = n * Math.sin(a / 2 * Math.PI / 180);
    if (sine > 1) throw new Error('معامل الانكسار كبير أوي على زاوية القمة دي: الضوء مش هيخرج');
    return 2 * Math.asin(sine) * 180 / Math.PI - a;
  }

  // The critical angle of the glass the prism is made of, against the medium outside it.
  function criticalAngle(index, outsideIndex) {
    var n = positive(index, 'معامل الانكسار');
    var out = outsideIndex === undefined ? 1 : positive(outsideIndex, 'معامل انكسار الوسط اللي برة');
    if (n <= out) throw new Error('مفيش زاوية حرجة لو معامل الانكسار مش أكبر من الوسط اللي برة');
    return Math.asin(out / n) * 180 / Math.PI;
  }

  // A prism spreads the colours: the angle between the red and the violet is the dispersion.
  function dispersion(angle, indexRed, indexViolet) {
    var a = prismAngle(angle);
    var red = minimumDeviation(a, indexRed);
    var violet = minimumDeviation(a, indexViolet);
    if (violet < red) throw new Error('البنفسجي لازم ينحرف أكتر من الأحمر');
    return {
      red: red,
      violet: violet,
      spread: violet - red,
      redIndex: positive(indexRed, 'معامل انكسار الأحمر'),
      violetIndex: positive(indexViolet, 'معامل انكسار البنفسجي')
    };
  }

  // Everything about one prism in one answer.
  function prism(angle, index) {
    var a = prismAngle(angle);
    var n = positive(index, 'معامل الانكسار');
    var d = minimumDeviation(a, n);
    return {
      angle: a,
      index: n,
      minimumDeviation: d,
      criticalAngle: n > 1 ? criticalAngle(n) : null
    };
  }

  var api = {
    refractiveIndex: refractiveIndex,
    minimumDeviation: minimumDeviation,
    criticalAngle: criticalAngle,
    dispersion: dispersion,
    prism: prism
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.PrismAndDeviation = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);