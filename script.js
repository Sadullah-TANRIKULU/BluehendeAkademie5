const texte = {
  de: {
    titel: "Blühende Akademie",
    erstefrage:
      "Wann in der Geschichte hat der erste Mensch gescprochen? Wann geschrieben?",
    zweitefrage: "Ein Allah oder viele Götter?",
    drittefrage:
      "Warum haben Menschen das Bedürfnis, etwas für den Schöpfer zu tun?",
    simplenote:
      "Willkommen in unserem SimpleNote-Kanal. Bleibe auf dem Laufenden und erfahre mehr!",
    zurbuecher:
      "Sag ein Stichwort und finde es in deinem Telefon, wähl eine Abschnitt und lies!",
    zumtranskript:
      "Lass uns eine kurze Abschnitt vom Transkript des Videos auf Deutsch übersetzen!",
    kahoot: "Kahoot Zeit!",
    suchefaehigkeit:
      "Recherchieren Sie es, wie unser Prophet aleyhissalatu vesselam(Friede  sei mit ihm) taegliche Gebeten macht!",
    gebetuebung: "Namaz Übung! Rezitier laut!",
    gebetauswendiglernen:
      "Zeit, ein Gebet auswendig zu lernen! Zusammen und 7 Mal in der Reihe laut vorlesen!",
    fazit:
      "Lass uns heute, was wir gefühlen haben, was wir verstanden haben, was wir edachten haben, was wir gelernt haben als einen kurzen Text im Blog auf Deutsch oder auf Türkisch schreiben!",
  },
  tr: {
    titel: "Medresetü'z Zehra",
    erstefrage: "Tarihte ilk insan ne zaman konuştu? Ne zaman yazdı?",
    zweitefrage: "Bir Allah mı, yoksa birçok tanrı mı?",
    drittefrage:
      "İnsanlar neden Yaratıcı için bir şeyler yapmak ihtiyacı hissederler?",
    simplenote:
      "SimpleNote Kanalımıza hoş geldiniz. Güncel kalın ve daha fazla bilgi alın!",
    zurbuecher: "Anahtar kelime söyle, bölüm seç ve oku!",
    zumtranskript:
      "Haydi videonun transkriptinden kısa bir bölümü Almancaya çevirelim!",
    kahoot: "Kahoot Zamanı!",
    suchefaehigkeit:
      "Peygamberimiz aleyhissalatu vesselam'ın günlük namazlarını nasıl kıldığını araştırın!",
    gebetuebung: "Namaz alıştırması! Yüksek sesle ezberden Kur'an tilaveti!",
    gebetauswendiglernen:
      "Ezberleme zamanı! Birlikte ve sırayla 7 kez yüksek sesle okuyalım!",
    fazit:
      "Bugün hissettiklerimizi, anladıklarımızı, düşündüklerimizi, öğrendiklerimizi Almanca veya Türkçe olarak blogda kısa bir metin halinde yazalım!",
  },
};

function wechselSprache(sprache) {
  for (let elID in texte[sprache]) {
    const el = document.getElementById(elID);

    if (el) {
      el.innerText = texte[sprache][elID];
    }
  }
}

wechselSprache("de");

document.getElementById("sprache").addEventListener("change", function () {
  const sprache = this.value;
  wechselSprache(sprache);
  document.documentElement.lang = sprache; // 'de' oder 'tr'
});
