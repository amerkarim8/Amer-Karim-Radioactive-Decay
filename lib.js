// Amer Karim Radioactive Decay - half-life, what is left, activity and dating (no DOM)
(function (root) {
  'use strict';

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function positive(v, name) {
    var n = real(v, name);
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function time(v) {
    var n = real(v, 'الزمن');
    if (n < 0) throw new Error('الزمن مينفعش يكون سالب');
    return n;
  }

  // How much of a sample is left after a time: N = N0 (1/2)^(t / t-half).
  // The amount and the half-life must be in the same kind of unit, the time in the same time unit.
  function remaining(initial, halfLife, elapsed) {
    var n0 = positive(initial, 'الكمية الابتدائية');
    var t = positive(halfLife, 'عمر النصف');
    var e = time(elapsed);
    return n0 * Math.pow(0.5, e / t);
  }

  // How many half-lives have gone by.
  function halfLivesElapsed(halfLife, elapsed) {
    return time(elapsed) / positive(halfLife, 'عمر النصف');
  }

  // The half-life from a measurement: t-half = t ln2 / ln(N0 / N).
  function halfLifeFrom(initial, left, elapsed) {
    var n0 = positive(initial, 'الكمية الابتدائية');
    var n = positive(left, 'الكمية الباقية');
    if (n >= n0) throw new Error('الكمية الباقية لازم تكون أقل من الابتدائية');
    return time(elapsed) * Math.LN2 / Math.log(n0 / n);
  }

  // The activity of a source after a time, in becquerel or in curies, whatever it was given in.
  function activityAfter(initialActivity, halfLife, elapsed) {
    var a0 = positive(initialActivity, 'النشاط الابتدائي');
    var t = positive(halfLife, 'عمر النصف');
    return a0 * Math.pow(0.5, time(elapsed) / t);
  }

  // How long the sample takes to fall to a wanted amount.
  function timeToReach(initial, wanted, halfLife) {
    var n0 = positive(initial, 'الكمية الابتدائية');
    var n = positive(wanted, 'الكمية المطلوبة');
    var t = positive(halfLife, 'عمر النصف');
    if (n >= n0) throw new Error('الكمية المطلوبة لازم تكون أقل من الابتدائية');
    return t * Math.log(n0 / n) / Math.LN2;
  }

  // The decay constant in the same time unit as the half-life: lambda = ln2 / t-half.
  function decayConstant(halfLife) {
    return Math.LN2 / positive(halfLife, 'عمر النصف');
  }

  // Dating: the age of a sample from the fraction of it that is left.
  function ageFromRatio(fractionLeft, halfLife) {
    var f = real(fractionLeft, 'النسبة الباقية');
    if (f <= 0 || f >= 1) throw new Error('النسبة الباقية لازم تكون أكبر من صفر وأقل من 1');
    return positive(halfLife, 'عمر النصف') * Math.log(1 / f) / Math.LN2;
  }

  // The amount after each half-life, from the start, for a table or a graph.
  function afterEachHalfLife(initial, halfLife, count) {
    var n0 = positive(initial, 'الكمية الابتدائية');
    var t = positive(halfLife, 'عمر النصف');
    var k = real(count, 'عدد الأعمار');
    if (k !== Math.round(k) || k < 1) throw new Error('عدد الأعمار لازم يكون عدد صحيح من 1 وطالع');
    var out = [n0];
    for (var i = 1; i <= k; i++) out.push(n0 * Math.pow(0.5, i));
    return out;
  }

  var api = {
    remaining: remaining,
    halfLivesElapsed: halfLivesElapsed,
    halfLifeFrom: halfLifeFrom,
    activityAfter: activityAfter,
    timeToReach: timeToReach,
    decayConstant: decayConstant,
    ageFromRatio: ageFromRatio,
    afterEachHalfLife: afterEachHalfLife
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.RadioactiveDecay = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);