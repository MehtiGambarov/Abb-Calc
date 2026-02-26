function annuity(p, r, n) {
  if (r === 0) return p / n;
  r = r / 100 / 12;
  return p * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}


function fmt(n) {
  return n.toLocaleString('az');
}

function showTab(name) {
  document.getElementById('tab-kredit').classList.add('hidden');
  document.getElementById('tab-depozit').classList.add('hidden');
  document.getElementById('tab-avto').classList.add('hidden');
  document.getElementById('tab-ipoteka').classList.add('hidden');
  
  document.getElementById('tab-' + name).classList.remove('hidden');
  
  let btns = ['kredit', 'depozit', 'avto', 'ipoteka'];
  for (let i = 0; i < btns.length; i++) {
    let btn = document.getElementById('btn-' + btns[i]);
    if (btns[i] === name) {
      btn.classList.add('bg-gray-900', 'text-white');
      btn.classList.remove('text-gray-500');
    } else {
      btn.classList.remove('bg-gray-900', 'text-white');
      btn.classList.add('text-gray-500');
    }
  }
}

// Kredit
function calcKredit() {
  let amount = parseFloat(document.getElementById('kr-amount').value);
  let term = parseFloat(document.getElementById('kr-term').value);
  let rate = parseFloat(document.getElementById('kr-rate').value);
  
  let monthly = annuity(amount, rate, term);
  let total = monthly * term;
  
  document.getElementById('kr-lbl-amount').textContent = fmt(amount) + " ₼";
  document.getElementById('kr-lbl-term').textContent = term + " ay";
  document.getElementById('kr-lbl-rate').textContent = rate + "%";
  document.getElementById('kr-res-monthly').textContent = monthly.toFixed(2) + " ₼";
  document.getElementById('kr-res-principal').textContent = fmt(amount) + " ₼";
  document.getElementById('kr-res-rate').textContent = rate + "%";
  document.getElementById('kr-res-total').textContent = fmt(total.toFixed(0)) + " ₼";
  document.getElementById('kr-res-interest').textContent = fmt((total - amount).toFixed(0)) + " ₼";
}

let depPeriod = 'monthly';
let depCurrency = 'AZN';
let depTerm = 3;

function setDepPeriod(val) {
  depPeriod = val;
  document.getElementById('dep-btn-monthly').classList.remove('active');
  document.getElementById('dep-btn-yearly').classList.remove('active');
  document.getElementById('dep-btn-' + val).classList.add('active');
  calcDepozit();
}

function setDepCurrency(val) {
  depCurrency = val;
  document.getElementById('dep-btn-AZN').classList.remove('active');
  document.getElementById('dep-btn-USD').classList.remove('active');
  document.getElementById('dep-btn-' + val).classList.add('active');
  
  let max = val === 'AZN' ? 3000000 : 1000000;
  let sym = val === 'AZN' ? '₼' : '$';
  document.getElementById('dep-amount').max = max;
  document.getElementById('dep-min').textContent = "300 " + sym;
  document.getElementById('dep-max').textContent = fmt(max) + " " + sym;
  calcDepozit();
}

function setDepTerm(val) {
  depTerm = val;
  let terms = [3, 6, 12, 18, 24, 36];
  for (let i = 0; i < terms.length; i++) {
    document.getElementById('dep-term-' + terms[i]).classList.remove('active');
  }
  document.getElementById('dep-term-' + val).classList.add('active');
  calcDepozit();
}

function calcDepozit() {
  let amount = parseFloat(document.getElementById('dep-amount').value);
  let sym = depCurrency === 'AZN' ? '₼' : '$';
  
  let rate = 8;
  if (depCurrency === 'AZN' && depPeriod === 'yearly') rate = 9;
  if (depCurrency === 'USD' && depPeriod === 'monthly') rate = 3;
  if (depCurrency === 'USD' && depPeriod === 'yearly') rate = 4;
  
  let profit = amount * (rate / 100) * (depTerm / 12);
  let monthly = profit / depTerm;
  
  document.getElementById('dep-lbl-amount').textContent = fmt(amount) + " " + sym;
  document.getElementById('dep-res-total').textContent = profit.toFixed(2) + " " + sym;
  document.getElementById('dep-res-monthly').textContent = monthly.toFixed(2) + " " + sym;
  document.getElementById('dep-res-rate').textContent = rate + "%";
}

let carType = 'Elektrik';
let carRates = { Elektrik: 14, Hibrid: 15, Diger: 16 };

function setCarType(val) {
  carType = val;
  document.getElementById('avto-btn-Elektrik').classList.remove('active');
  document.getElementById('avto-btn-Hibrid').classList.remove('active');
  document.getElementById('avto-btn-Diger').classList.remove('active');
  document.getElementById('avto-btn-' + val).classList.add('active');
  calcAvto();
}

function calcAvto() {
  let price = parseFloat(document.getElementById('avto-price').value);
  let down = parseFloat(document.getElementById('avto-down').value);
  let term = parseFloat(document.getElementById('avto-term').value);
  let rate = carRates[carType];
  
  let loan = price * (1 - down / 100);
  let monthly = annuity(loan, rate, term);
  let total = monthly * term;
  let comm = loan * 0.005;
  if (comm < 20) comm = 20;
  
  document.getElementById('avto-lbl-price').textContent = fmt(price) + " ₼";
  document.getElementById('avto-lbl-down').textContent = down + " %";
  document.getElementById('avto-lbl-term').textContent = term + " ay";
  document.getElementById('avto-res-monthly').textContent = monthly.toFixed(2) + " ₼";
  document.getElementById('avto-res-loan').textContent = fmt(loan.toFixed(0)) + " ₼";
  document.getElementById('avto-res-rate').textContent = rate + "%";
  document.getElementById('avto-res-comm').textContent = comm.toFixed(2) + " ₼";
  document.getElementById('avto-res-total').textContent = fmt((total + comm).toFixed(0)) + " ₼";
}

let ipotRate = 12;

function setIpotRate(val) {
  ipotRate = val;
  let rates = [4, 7, 8, 11, 12, 13];  
  for (let i = 0; i < rates.length; i++) {
    document.getElementById('ip-rate-' + rates[i]).classList.remove('active');
  }
  document.getElementById('ip-rate-' + val).classList.add('active');
  calcIpoteka();
}

function calcIpoteka() {
  let amount = parseFloat(document.getElementById('ip-amount').value);
  let years = parseFloat(document.getElementById('ip-term').value);
  let monthly = annuity(amount, ipotRate, years * 12);
  
  document.getElementById('ip-lbl-amount').textContent = fmt(amount) + " ₼";
  document.getElementById('ip-lbl-term').textContent = years + " il";
  document.getElementById('ip-res-monthly').textContent = monthly.toFixed(2) + " ₼";
  document.getElementById('ip-res-loan').textContent = fmt(amount) + " ₼";
  document.getElementById('ip-res-rate').textContent = ipotRate + "%";
}

window.onload = function() {
  calcKredit();
  calcDepozit();
  calcAvto();
  calcIpoteka();
};