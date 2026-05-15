import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  const pronouns = ['the', 'our'];
  const adjs = ['great', 'big'];
  const nouns = ['jogger', 'racoon'];
  const domains = ['.com', '.es'];

  for(const pronoun of pronouns){
    for (const adj of adjs){
      for (const noun of nouns){
        for (const domain of domains){
        console.log(`${pronoun}${adj}${noun}${domain} `);
        }
      }
    }
  }

};
