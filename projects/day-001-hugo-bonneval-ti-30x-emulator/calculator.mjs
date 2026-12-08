export class CalculatorEngine {
  constructor() {
    this.current = '0';
    this.upper = '';
    this.ans = '0';
    this.resetNext = false;
  }

  input(val) {
    if (val === 'clear') {
      this.current = '0';
      this.upper = '';
      this.resetNext = false;
      return;
    }
    if (val === 'del') {
      this.current = this.current.length > 1 ? this.current.slice(0, -1) : '0';
      return;
    }
    if (val === '=') {
      try {
        let expr = this.current.replace(/×/g, '*').replace(/÷/g, '/');
        let res = Function('"use strict"; return (' + expr + ')')();
        this.upper = this.current + ' =';
        this.current = String(res);
        this.ans = this.current;
        this.resetNext = true;
      } catch (e) {
        this.current = 'Error';
      }
      return;
    }
    if (val === 'pi') {
      val = String(Math.PI);
    }
    if (val === 'ans') {
      val = this.ans;
    }
    if (['sin', 'cos', 'tan'].includes(val)) {
      try {
        let num = parseFloat(this.current);
        let rad = num * (Math.PI / 180);
        let res = val === 'sin' ? Math.sin(rad) : val === 'cos' ? Math.cos(rad) : Math.tan(rad);
        this.upper = `${val}(${num}) =`;
        this.current = String(parseFloat(res.toFixed(8)));
        this.ans = this.current;
        this.resetNext = true;
      } catch(e) {
        this.current = 'Error';
      }
      return;
    }

    if (this.resetNext && !['+', '-', '*', '/'].includes(val)) {
      this.current = '0';
      this.resetNext = false;
    }

    if (this.current === '0' && !['+', '-', '*', '/', '.'].includes(val)) {
      this.current = val;
    } else {
      this.current += val;
      this.resetNext = false;
    }
  }

  getMain() {
    return this.current;
  }

  getUpper() {
    return this.upper;
  }
}