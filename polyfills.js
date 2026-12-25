// Array.prototype.map polyfill
if (!Array.prototype.myMap) {
  Array.prototype.myMap = function (fn) {
    const out = [];
    for (let i = 0; i < this.length; i++) out.push(fn(this[i], i, this));
    return out;
  };
}
