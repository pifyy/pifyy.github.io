var digits = [];
var current = null;
var last = null;

var numberText = document.getElementById('number');
var die = document.getElementById('die');
var rollBtn = document.getElementById('roll');
var keepBtn = document.getElementById('keep');
var disposeBtn = document.getElementById('dispose');
var resetBtn = document.getElementById('reset');
var submitBtn = document.getElementById('submit');
var msg = document.getElementById('message');

function getNumber() {
  var d = digits.slice();
  while (d.length < 10) d.push('_');
  return '(' + d[0] + d[1] + d[2] + ') ' + d[3] + d[4] + d[5] + '-' + d[6] + d[7] + d[8] + d[9];
}

function update() {
  numberText.innerText = getNumber();

  if (digits.length == 10) {
    rollBtn.innerText = 'All digits rolled';
  } else {
    rollBtn.innerText = 'Roll digit ' + (digits.length + 1) + ' of 10';
  }

  rollBtn.disabled = digits.length == 10 || current != null;
  keepBtn.disabled = current == null;
  disposeBtn.disabled = current == null;
  submitBtn.disabled = digits.length != 10;
}

function roll() {
  if (current != null || digits.length == 10) return;

  var n = Math.floor(Math.random() * 10);
  while (n == last) {
    n = Math.floor(Math.random() * 10);
  }
  current = n;
  last = n;

  die.innerText = n;
  msg.innerText = 'You rolled a ' + n + '. Keep it or dispose of it?';
  update();
}

function keep() {
  if (current == null) return;
  digits.push(current);
  current = null;
  msg.innerText = '';
  update();
}

function dispose() {
  if (current == null) return;
  msg.innerText = 'Disposed of ' + current + '. Roll again.';
  current = null;
  die.innerText = '?';
  update();
}

function reset() {
  digits = [];
  current = null;
  last = null;
  die.innerText = '?';
  msg.innerText = '';
  update();
}

rollBtn.onclick = roll;
keepBtn.onclick = keep;
disposeBtn.onclick = dispose;
resetBtn.onclick = reset;
submitBtn.onclick = function () {
  msg.innerText = 'Submitted: ' + getNumber();
};

document.onkeydown = function (e) {
  if (e.code != 'Space' || e.repeat) return;
  e.preventDefault();
  if (current != null) dispose();
  roll();
};

update();
