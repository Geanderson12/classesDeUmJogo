class Hero {
  constructor(heroName, heroAge, heroType) {
    this.heroName = heroName;
    this.heroAge = heroAge;
    this.heroType = heroType;
  }

  atacar() {
    let heroAtac
    
       if (this.heroType == "Mago") {
      heroAtac = "Magia";
    } else if (this.heroType == "Guerreiro") {
      heroAtac = "Espada";
    } else if (this.heroType == "Monge") {
      heroAtac = "Artes Marciais";
    } else if (this.heroType == "Ninja") {
      heroAtac = "Shuriken";
    } else {
      console.log("Herói inválido");
      return;
    }
    
    console.log(`o ${this.heroName} tem ${this.heroAge} anos e atacou com ${heroAtac}`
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
