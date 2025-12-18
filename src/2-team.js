// Problem 2: Composition - Team and Player
// Implement your Player and Team classes below

class Player {
constructor(name, position, jerseyNumber) {
    this.name = name;
    this.position = position;
    this.jerseyNumber = jerseyNumber;
}
}
const player1 = new Player("LeBron James", "Forward", 23);
const player2 = new Player("Stephen Curry", "Guard", 30);
const player3 = new Player("Kevin Durant", "Forward", 35);

console.log(player1); // Player { name: "LeBron James", position: "Forward", jerseyNumber: 23 }
console.log(player2); // Player { name: "Stephen Curry", position: "Guard", jerseyNumber: 30 }
console.log(player3); // Player { name: "Kevin Durant", position: "Forward", jerseyNumber: 35 }



class Team {
#starters;
#bench;

constructor(name, starters, bench) {
    this.name = name;
    this.#starters = [];
    this.#bench = [];
}
  getStarters() {
    return this.#starters;
  }

  getBench() {
    return this.#bench;
  }

  // Adds a player to the bench
  addBenchPlayer(player) {
    this.#bench.push(player);
  }

  // Total number of players
  getPlayerCount() {
    return this.#starters.length + this.#bench.length;
  }

  // Move from starters to bench
  moveToBench(name) {
    const index = this.#starters.findIndex(
      player => player.name === name
    );

    if (index === -1) {
      return false;
    }

    const [player] = this.#starters.splice(index, 1);
    this.#bench.push(player);
    return true;
  }

  // Move from bench to starters
  moveToStarters(name) {
    const index = this.#bench.findIndex(
      player => player.name === name
    );

    if (index === -1) {
      return false;
    }

    const [player] = this.#bench.splice(index, 1);
    this.#starters.push(player);
    return true;
  }

}



module.exports = { Player, Team };

