import React, { Component } from "react";
import "./App.css";

class App extends Component {

  // ✅ ÉTAT initial du composant
  state = {
    personne: {
      fullName: "Alice Dupont",
      bio: "Développeuse passionnée par React, le design et les nouvelles technologies. Elle aime coder, apprendre et partager ses connaissances avec la communauté.",
      imgSrc: "https://i.pravatar.cc/150?img=47",
      profession: "Développeuse React",
    },
    montre: false,       // booléen : afficher ou cacher le profil
    tempsEcoule: 0,      // secondes écoulées depuis le montage
  };

  // ✅ CYCLE DE VIE : se déclenche au montage du composant
  componentDidMount() {
    this.intervalle = setInterval(() => {
      this.setState((prevState) => ({
        tempsEcoule: prevState.tempsEcoule + 1,
      }));
    }, 1000); // toutes les 1 seconde
  }

  // ✅ CYCLE DE VIE : se déclenche au démontage (nettoyage)
  componentWillUnmount() {
    clearInterval(this.intervalle);
  }

  // ✅ Bascule le booléen montre
  toggleMontre = () => {
    this.setState((prevState) => ({
      montre: !prevState.montre,
    }));
  };

  render() {
    const { personne, montre, tempsEcoule } = this.state;

    return (
      <div className="app">

        {/* ⏱️ Temps écoulé depuis le montage */}
        <div className="timer">
          <span className="timer-icon">⏱</span>
          Temps depuis le montage :
          <strong className="timer-val">{tempsEcoule}s</strong>
        </div>

        <div className="container">
          <h1 className="titre">Profil React</h1>
          <p className="sous-titre">Composant basé sur une classe</p>

          {/* 🔘 Bouton bascule */}
          <button className="btn" onClick={this.toggleMontre}>
            {montre ? "🙈 Cacher le profil" : "👁️ Afficher le profil"}
          </button>

          {/* 👤 Profil — visible uniquement si montre === true */}
          {montre && (
            <div className="profil">
              <img
                src={personne.imgSrc}
                alt={personne.fullName}
                className="avatar"
              />
              <h2 className="nom">{personne.fullName}</h2>
              <span className="badge">{personne.profession}</span>
              <p className="bio">{personne.bio}</p>
            </div>
          )}
        </div>

      </div>
    );
  }
}

export default App;
