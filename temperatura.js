let t = Number(prompt("Inserisci la temperatura:"));

// --- IF / ELSE ---
if (t < -10) {
  console.log("copriti…ancora ti raffreddi");
} else if (t < 0) {
  console.log("non è tanto il freddo quanto l'umidità");
} else if (t < 20) {
  console.log("non ci sono più le mezze stagioni");
} else if (t < 30) {
  console.log("mi dia una peroni sudata");
} else {
  console.log("lu mare, lu sole, lu ientu");
}

// --- SWITCH ---
switch (true) {
  case t < -10:
    console.log("copriti…ancora ti raffreddi");
    break;
  case t < 0:
    console.log("non è tanto il freddo quanto l'umidità");
    break;
  case t < 20:
    console.log("non ci sono più le mezze stagioni");
    break;
  case t < 30:
    console.log("mi dia una peroni sudata");
    break;
  default:
    console.log("lu mare, lu sole, lu ientu");
}
