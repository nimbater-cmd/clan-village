// Ресурсы
let gold = 100;
let elixir = 50;
let population = 5;
let maxPopulation = 20;
let archers = 0;

// Элементы
const goldEl = document.getElementById('gold');
const elixirEl = document.getElementById('elixir');
const populationEl = document.getElementById('population');
const archersEl = document.getElementById('archers');
const resultEl = document.getElementById('battle-result');

// Функции
function updateUI() {
  goldEl.textContent = gold;
  elixirEl.textContent = elixir;
  populationEl.textContent = `${population}/${maxPopulation}`;
  archersEl.textContent = archers;
}

function collectGold() {
  gold += 1;
  updateUI();
}

function trainArcher() {
  if (gold >= 20 && population < maxPopulation) {
    gold -= 20;
    population += 1;
    archers += 1;
    updateUI();
    alert('🎉 Нанят 1 лучник!');
  } else if (population >= maxPopulation) {
    alert('❌ Нет места для новых войск!');
  } else {
    alert('❌ Недостаточно золота!');
  }
}

function attack() {
  if (archers === 0) {
    resultEl.textContent = '⚔️ У вас нет армии! Нанять лучников в казарме.';
    return;
  }

  const win = Math.random() > 0.5;
  const reward = Math.floor(Math.random() * 30) + 10;

  if (win) {
    gold += reward;
    resultEl.innerHTML = `🎉 Победа! Получено <b>${reward} золота</b>!`;
  } else {
    const lost = Math.min(archers, 2);
    archers -= lost;
    population -= lost;
    resultEl.innerHTML = `💀 Поражение! Потеряно <b>${lost} лучников</b>.`;
  }

  updateUI();
}

// Запуск
updateUI();