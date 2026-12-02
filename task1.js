
// Батьківський клас Character
class Character {
    #health;

    constructor(name, health, attackPower) {
        this.name = name;
        this.#health = health;
        this.attackPower = attackPower;
    }

    // Метод атаки
    attack(target) {
        console.log(`${this.name} атакує ${target.name}!`);
        target.takeDamage(this.attackPower);
    }

    // Метод отримання пошкоджень
    takeDamage(damage) {
        this.#health -= damage;

        if (this.#health < 0) {
            this.#health = 0;
        }

        console.log(`Здоров'я ${this.name}: ${this.#health} HP`);
    }

    // Метод перевірки здоров'я
    isAlive() {
        return this.#health > 0;
    }

    // Метод відображення стану
    showStatus() {
        console.log(`${this.name}: ${this.#health} HP`);
    }
}

// Клас Player наслідує Character
class Player extends Character {
    constructor(name) {
        super(name, 100, 20);

        this.inventory = ["Меч", "Щит", "Зілля здоров'я"];
    }
}

// Клас Monster наслідує Character
class Monster extends Character {
    constructor(name) {
        super(name, 80, 15);
    }
}

// Створення персонажів
const player = new Player("Герой");
const monster = new Monster("Гоблін");

// Початок гри
console.log('Гра «Битва з монстром»\n');

console.log(`Гравець: ${player.name}`);
player.showStatus();

console.log(`\nМонстр: ${monster.name}`);
monster.showStatus();

// Виведення інвентарю
console.log("\nІнвентар гравця:");

for (const item of player.inventory) {
    console.log(`- ${item}`);
}

// Організація битви
let round = 1;

while (player.isAlive() && monster.isAlive()) {
    console.log(`\n=== Раунд ${round} ===`);

    player.attack(monster);

    if (monster.isAlive()) {
        monster.attack(player);
    }

    console.log("\nПоточний стан:");

    player.showStatus();
    monster.showStatus();

    round++;
}

// Визначення переможця
if (player.isAlive()) {
    console.log("\n🏆 Перемога!");
    console.log(`${player.name} переміг монстра!`);
} else {
    console.log("\nПоразка!");
    console.log(`${player.name} програв битву.`);
}