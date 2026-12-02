const player = {
    name: "Герой",
    health: 100,
    attackPower: 20
};

const monster = {
    name: "Гоблін",
    health: 80,
    attackPower: 15
};

const inventory = ["Меч", "Щит", "Зілля здоров'я"];

// Функція атаки гравця
function attack() {
    console.log(`${player.name} атакує монстра!`);

    monster.health -= player.attackPower;

    if (monster.health < 0) {
        monster.health = 0;
    }

    console.log(`Здоров'я монстра: ${monster.health} HP`);
}

// Функція атаки монстра
function monsterAttack() {
    console.log(`${monster.name} атакує героя!`);

    player.health -= monster.attackPower;

    if (player.health < 0) {
        player.health = 0;
    }

    console.log(`Здоров'я героя: ${player.health} HP`);
}

// Функція відображення стану учасників
function showStatus() {
    console.log("\n===== СТАН БОЮ =====");
    console.log(`${player.name}: ${player.health} HP`);
    console.log(`${monster.name}: ${monster.health} HP`);
    console.log("====================\n");
}

// Початок гри
console.log('Гра «Битва з монстром»\n');

console.log(`Гравець: ${player.name}`);
console.log(`Здоров'я: ${player.health} HP`);

console.log(`\nМонстр: ${monster.name}`);
console.log(`Здоров'я: ${monster.health} HP`);

console.log("\nІнвентар гравця:");
for (const item of inventory) {
    console.log(`- ${item}`);
}

// Організація битви
let round = 1;

while (player.health > 0 && monster.health > 0) {
    console.log(`\n=== Раунд ${round} ===`);

    attack();

    if (monster.health > 0) {
        monsterAttack();
    }

    showStatus();

    round++;
}

// Визначення переможця
if (player.health > 0 && monster.health <= 0) {
    console.log(`🏆 Перемога!`);
    console.log(`${player.name} переміг монстра!`);
} else {
    console.log("Поразка!");
    console.log(`${player.name} програв битву.`);
}