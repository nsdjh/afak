const translations = {
      en: {
        title: "Find Your Dream Place",
        subtitle: "Find Your Dream Home Easily And Quickly Here"
      },
      fr: {
        title: "Trouvez Votre Endroit De Rêve",
        subtitle: "Trouvez Votre Maison Facilement et Rapidement Ici"
      },
      ar: {
        title: "اعثر على منزلك المثالي",
        subtitle: "اعثر على منزلك بسهولة وسرعة من هنا"
      }
    };

    document.getElementById("language-select").addEventListener("change", function() {
      const lang = this.value;
      document.getElementById("main-title").textContent = translations[lang].title;
      document.getElementById("subtitle").textContent = translations[lang].subtitle;
    });
    