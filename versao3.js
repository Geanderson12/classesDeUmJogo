class Hero {
  constructor(heroName, heroAge, heroType) {
    this.heroName = heroName;
    this.heroAge = heroAge;
    this.heroType = heroType;
  }

  atacar() {
    const ataques = {
    Mago: "Magia",
    Guerreiro: "Espada",
    Monge: "Artes Marciais",
    Ninja: "Shuriken"
  };

  console.log(
    ataques[this.heroType]
      ? `o ${this.heroName} tem ${this.heroAge} anos e atacou com ${ataques[this.heroType]}`
      : "Herói inválido"
  );
}
}

let Mago = new Hero("Merlin", 1500, "Mago");
let Guerreiro = new Hero("Thor", 700, "Guerreiro");
let Monge = new Hero("Bruce Lee", 40, "Monge");
let Ninja = new Hero("Liu kang", 250, "Ninja")

Mago.atacar();
Guerreiro.atacar();
Monge.atacar();
Ninja.atacar();
