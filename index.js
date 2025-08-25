class hero {
  constructor(heroName, heroAge, heroType) {
    this.heroName = heroName;
    this.heroAge = heroAge;
    this.heroType = heroType;
  }

  atacar() {
    console.log(`o ${this.heroName} tem ${this.heroAge} anos e atacou com ${this.heroType}`
    );
  }
}

let mago = new hero("Mago", 1500, "Magia");

console.log(mago);
mago.atacar();
