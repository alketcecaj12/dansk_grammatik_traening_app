/* "Choose the pronoun": short dialogues with drop-down gaps.
   Each exercise has a title and an explanation (English, with Danish examples),
   an instruction, and dialogue lines. Interface text is English; lines are Danish.

   Gap syntax inside a line:
     {du}                 answer "du", the choices are the exercise's `options`
     {hans/sin:sin}       choices "hans" and "sin", answer "sin"
     {som/der/hvis:som|der}  more than one right answer
   A gap at the start of a sentence is shown with a capital letter.
   An empty line ("") puts a little space between two short dialogues. */
(function (root) {
  "use strict";
  root.DROPDOWN_EXERCISES = {
    beginner: [
      {
        title: "You – <em>du</em>, <em>I</em> or <em>man</em>?",
        intro: [
          "<em>You</em> translates into three different words: <em>du</em>, <em>I</em> and <em>man</em>. <em>Du</em> speaks to one person, <em>I</em> speaks to more than one person:",
          "<span lang=\"da\">Mads, har <strong>du</strong> en bror?</span> (Mads, do you have a brother?)<br><span lang=\"da\">Sara og Jonas, er <strong>I</strong> sultne?</span> (Sara and Jonas, are you hungry?)",
          "<em>Man</em> has no real equivalent in English. It means <em>one</em>, people in general, and usually translates as <em>you</em>. Use <em>man</em> for rules, permissions, prohibitions and instructions:",
          "<span lang=\"da\"><strong>Man</strong> må ikke ryge i toget.</span> (You're not allowed to smoke on the train.)<br><span lang=\"da\">I Danmark cykler <strong>man</strong> meget.</span> (In Denmark people cycle a lot.)<br><span lang=\"da\"><strong>Man</strong> åbner døren med det blå kort.</span> (You open the door with the blue card.)"
        ],
        instruction: "Choose <em>du</em>, <em>I</em> or <em>man</em> in the drop-down list.",
        options: ["du", "I", "man"],
        lines: [
          "– Hej Mads! Har {du} tid til en kop kaffe?",
          "– Ja, gerne. Hvor skal vi mødes?",
          "",
          "– Sara og Jonas, hvor bor {I} henne?",
          "– Vi bor i Odense. Kommer {I} ikke og besøger os?",
          "",
          "– Undskyld, må {man} parkere her?",
          "– Nej, her må {man} kun parkere med en p-skive.",
          "",
          "– I Danmark kører {man} i højre side af vejen.",
          "– Det ved jeg godt. Men {du} kører altså for hurtigt, Peter!"
        ]
      },
      {
        title: "<em>Jeg</em> or <em>mig</em>, <em>han</em> or <em>ham</em>?",
        intro: [
          "Danish personal pronouns have one form for the subject (the one who does something) and another for the object (the one something happens to, or after a preposition):",
          "<span lang=\"da\">jeg – mig, du – dig, han – ham, hun – hende, vi – os, I – jer, de – dem</span>",
          "<span lang=\"da\"><strong>Jeg</strong> kender <strong>ham</strong>.</span> (I know him.)<br><span lang=\"da\"><strong>Han</strong> ringer til <strong>mig</strong>.</span> (He calls me.)<br><span lang=\"da\"><strong>De</strong> bor hos <strong>os</strong>.</span> (They live with us.)"
        ],
        instruction: "Choose the subject form or the object form in the drop-down list.",
        lines: [
          "– Kender {du/dig:du} Peter?",
          "– Ja, jeg kender {han/ham:ham} godt. {han/ham:han} bor ved siden af {jeg/mig:mig}.",
          "",
          "– Ringer din søster tit til {du/dig:dig}?",
          "– Nej, men jeg ringer til {hun/hende:hende} hver søndag.",
          "",
          "– Hvor er børnene? Jeg kan ikke se {de/dem:dem}.",
          "– {de/dem:de} leger i haven. Skal {vi/os:vi} vente på {de/dem:dem}?",
          "– Ja, og så kan {de/dem:de} spise sammen med {vi/os:os}."
        ]
      },
      {
        title: "My and your – <em>min</em>, <em>mit</em> or <em>mine</em>?",
        intro: [
          "The possessive pronoun follows the noun it stands in front of: <em>min/din</em> for an <em>en</em>-word, <em>mit/dit</em> for an <em>et</em>-word, and <em>mine/dine</em> for plural:",
          "<span lang=\"da\"><strong>min</strong> bil (en bil) · <strong>mit</strong> hus (et hus) · <strong>mine</strong> børn</span><br><span lang=\"da\"><strong>din</strong> jakke (en jakke) · <strong>dit</strong> tørklæde (et tørklæde) · <strong>dine</strong> sko</span>"
        ],
        instruction: "Choose the right form in the drop-down list.",
        lines: [
          "– Er det {din/dit/dine:din} jakke?",
          "– Ja, og det er også {min/mit/mine:mit} tørklæde.",
          "",
          "– Hvor er {min/mit/mine:mine} nøgler?",
          "– De ligger ved siden af {din/dit/dine:dit} glas på bordet.",
          "",
          "– Hvordan har {din/dit/dine:dine} forældre det?",
          "– Godt, tak. {min/mit/mine:min} mor har lige fået et nyt job.",
          "",
          "– Hvad hedder {din/dit/dine:dit} barn?",
          "– Hun hedder Ida. Hun går i skole sammen med {din/dit/dine:din} søn."
        ]
      },
      {
        title: "It and they – <em>den</em>, <em>det</em> or <em>de</em>?",
        intro: [
          "When you talk about a thing again, the pronoun follows the noun: <em>den</em> for an <em>en</em>-word, <em>det</em> for an <em>et</em>-word, <em>de</em> for plural (<em>dem</em> as object):",
          "<span lang=\"da\">Hvor er telefonen? – <strong>Den</strong> ligger på bordet.</span> (en telefon)<br><span lang=\"da\">Kan du lide huset? – Ja, <strong>det</strong> er flot.</span> (et hus)<br><span lang=\"da\">Hvor er skoene? – <strong>De</strong> står ved døren. Jeg kan se <strong>dem</strong>.</span>"
        ],
        instruction: "Choose <em>den</em>, <em>det</em>, <em>de</em> or <em>dem</em> in the drop-down list.",
        options: ["den", "det", "de", "dem"],
        lines: [
          "– Hvor er min telefon?",
          "– {den} ligger på sofaen.",
          "",
          "– Hvad synes du om vores nye køkken?",
          "– {det} er rigtig flot!",
          "",
          "– Har du set filmen om Karen Blixen?",
          "– Ja, {den} var god, men lidt lang.",
          "",
          "– Jeg har købt et æble til dig. Vil du have {det}?",
          "– Ja tak. Har du også købt bananer?",
          "– Ja, {de} ligger i tasken. Du kan tage {dem} selv."
        ]
      }
    ],

    intermediate: [
      {
        title: "<em>Hans</em>, <em>hendes</em> or <em>sin</em>?",
        intro: [
          "<em>Sin/sit/sine</em> is the reflexive possessive. Use it when the subject of the same clause owns the thing, and the subject is <em>han</em>, <em>hun</em>, <em>den</em>, <em>det</em>, <em>man</em> or a name:",
          "<span lang=\"da\">Peter vasker <strong>sin</strong> bil.</span> (Peter washes his own car.)<br><span lang=\"da\">Peter vasker <strong>hans</strong> bil.</span> (Peter washes another man's car.)",
          "<em>Sin</em> can never be part of the subject itself, and it is not used with plural subjects (then it's <em>deres</em>):",
          "<span lang=\"da\"><strong>Hans</strong> bil er gammel.</span> · <span lang=\"da\">Ole og Mette sælger <strong>deres</strong> hus.</span>"
        ],
        instruction: "Choose <em>hans</em>, <em>hendes</em>, <em>deres</em> or <em>sin/sit/sine</em> in the drop-down list.",
        lines: [
          "– Peter vasker {sin/hans:sin} bil hver lørdag.",
          "– Ja, men hans kone synes, at {hans/sin:hans} bil er for gammel.",
          "",
          "– Maria ringer til {sin/hendes:sin} mor hver dag.",
          "– Bor {hendes/sin:hendes} mor langt væk?",
          "– Ja, i Aalborg. Men Maria besøger hende med {sine/hendes:sine} børn hver sommer.",
          "",
          "– Ole og Mette har solgt {deres/sin:deres} hus.",
          "– Nå! Og Jonas har glemt {sine/hans:sine} handsker i bussen igen.",
          "",
          "– Anna leder efter {sit/hendes:sit} pas.",
          "– Kan du ikke se {hendes/sit:hendes} pas? Det ligger jo på bordet!"
        ]
      },
      {
        title: "<em>Man</em> – <em>ens</em> or <em>sin</em>?",
        intro: [
          "<em>Man</em> is a third person pronoun, like <em>han</em> or <em>hun</em>, so it has two possessive pronouns: <em>ens</em> and <em>sin/sit/sine</em> (reflexive). Use <em>sin</em> when the subject <em>man</em> handles his or her own things:",
          "<span lang=\"da\">Man skal lave <strong>sit</strong> hjemmearbejde.</span> (One ought to do one's own homework.)<br><span lang=\"da\">Man skal børste <strong>sine</strong> tænder hver morgen.</span> (You should brush your teeth every morning.)",
          "In all other cases, use <em>ens</em>:",
          "<span lang=\"da\">Hvad gør man, når <strong>ens</strong> naboer larmer?</span> (What do you do when your neighbours are noisy?)",
          "<em>Sin</em> can also refer to a subject that isn't mentioned: <span lang=\"da\">Det er vigtigt at holde <strong>sit</strong> løfte.</span> (It's important to keep your promise.)"
        ],
        instruction: "Choose <em>ens</em> or <em>sin/sit/sine</em> in the drop-down list.",
        lines: [
          "– Man skal passe godt på {sin/ens:sin} cykel inde i byen.",
          "– Ja, for hvis {ens/sin:ens} cykel bliver stjålet, er det dyrt.",
          "",
          "– Man bør ringe til {sine/ens:sine} bedsteforældre en gang om ugen.",
          "– Det bliver {ens/sine:ens} bedsteforældre glade for.",
          "",
          "– Det er vigtigt at holde {sit/ens:sit} løfte.",
          "– Enig. Men hvad gør man, når {ens/sit:ens} barn ikke holder sit?",
          "",
          "– Man kan ikke altid få {sin/ens:sin} vilje.",
          "– Nej, og slet ikke når {ens/sin:ens} chef bestemmer det hele!"
        ]
      },
      {
        title: "Reflexive – <em>mig</em>, <em>dig</em>, <em>sig</em> …",
        intro: [
          "Many Danish verbs are reflexive: the action points back to the subject. The pronoun is <em>mig, dig, sig, os, jer, sig</em>. In the third person it is always <em>sig</em>:",
          "<span lang=\"da\">Jeg glæder <strong>mig</strong>.</span> (I'm looking forward to it.)<br><span lang=\"da\">Hun satte <strong>sig</strong>.</span> (She sat down.)",
          "If the action points to another person, use <em>ham</em>, <em>hende</em> or <em>dem</em>:",
          "<span lang=\"da\">Peter vasker <strong>sig</strong>.</span> (Peter washes himself.) · <span lang=\"da\">Peter vasker <strong>ham</strong>.</span> (Peter washes him, another man.)"
        ],
        instruction: "Choose the right pronoun in the drop-down list.",
        lines: [
          "– Jeg glæder {mig/sig:mig} til weekenden. Glæder du {dig/sig:dig} også?",
          "– Ja! Men vi skal skynde {os/sig:os}, ellers kommer vi for sent.",
          "",
          "– Hvad er der sket med Peter?",
          "– Han har slået {sig/ham:sig} på knæet. Lægen undersøgte {ham/sig:ham} i går.",
          "",
          "– Børnene keder {sig/dem:sig}. Kan du ikke lege med {dem/sig:dem}?",
          "– Jo, men har I husket at vaske {jer/sig:jer}, børn?",
          "",
          "– Hvor er Lone?",
          "– Hun satte {sig/hende:sig} ved vinduet. Jeg kan godt se {hende/sig:hende} herfra."
        ]
      }
    ],

    advanced: [
      {
        title: "<em>Det</em> or <em>der</em>?",
        intro: [
          "Both <em>det</em> and <em>der</em> can be a formal subject, but they are used differently. <em>Det</em> is used with weather, time, and with <em>er</em> + adjective or noun:",
          "<span lang=\"da\"><strong>Det</strong> regner.</span> · <span lang=\"da\"><strong>Det</strong> er svært at lære dansk.</span> · <span lang=\"da\"><strong>Det</strong> var en god film.</span>",
          "<em>Der</em> introduces something new or unknown that exists, happens or is somewhere (English <em>there is/are</em>):",
          "<span lang=\"da\"><strong>Der</strong> er en mand ved døren.</span> · <span lang=\"da\"><strong>Der</strong> bor mange studerende i Aarhus.</span>"
        ],
        instruction: "Choose <em>det</em> or <em>der</em> in the drop-down list.",
        options: ["det", "der"],
        lines: [
          "– {det} regner i dag. Skal vi blive hjemme?",
          "– Nej, {der} er en ny udstilling på museet.",
          "",
          "– Hvad er {det} for en lyd?",
          "– {det} er bare naboens hund. {der} bor en familie fra Polen ved siden af os.",
          "",
          "– Er {der} nogen, der vil have kaffe?",
          "– Ja tak. {det} var rart at se dig igen!",
          "",
          "– Bliver {der} plads til os alle sammen i bilen?",
          "– Ja, men {det} bliver lidt trangt."
        ]
      },
      {
        title: "<em>Som</em>, <em>der</em> or <em>hvis</em>?",
        intro: [
          "Relative pronouns start a clause that tells more about a noun. <em>Som</em> can always be used. <em>Der</em> can only be used when it is the subject of the relative clause:",
          "<span lang=\"da\">Manden, <strong>som/der</strong> bor over for os, er pilot.</span> (subject: both are fine)<br><span lang=\"da\">Bogen, <strong>som</strong> jeg læser, er spændende.</span> (object: only <em>som</em>)",
          "<em>Hvis</em> means <em>whose</em>:",
          "<span lang=\"da\">Kvinden, <strong>hvis</strong> datter går i min klasse, er læge.</span>"
        ],
        instruction: "Choose <em>som</em>, <em>der</em> or <em>hvis</em> in the drop-down list.",
        options: ["som", "der", "hvis"],
        lines: [
          "– Hvem er kvinden, {hvis} hund løber rundt i haven?",
          "– Det er Lise, {som|der} bor på første sal.",
          "",
          "– Hvordan er bogen, {som} du har lånt på biblioteket?",
          "– Den er god. Det er den bog, {som} alle taler om.",
          "",
          "– Jeg kender en mekaniker, {som|der} kan hjælpe dig med bilen.",
          "– Tak! Er det ham, {hvis} værksted ligger ved stationen?",
          "",
          "– Huset, {hvis} tag er rødt, er til salg.",
          "– Er det det hus, {som} I så på i weekenden?"
        ]
      },
      {
        title: "<em>Nogen</em>, <em>noget</em> or <em>nogle</em>?",
        intro: [
          "<em>Nogen</em> means <em>anybody/somebody</em> or <em>any</em> with an <em>en</em>-word. <em>Noget</em> means <em>something/anything</em>, and is used with <em>et</em>-words and with uncountable nouns:",
          "<span lang=\"da\">Er der <strong>nogen</strong> hjemme?</span> · <span lang=\"da\">Har du <strong>nogen</strong> idé?</span> · <span lang=\"da\">Vil du have <strong>noget</strong> vand?</span>",
          "<em>Nogle</em> is the plural <em>some</em> in positive sentences:",
          "<span lang=\"da\">Jeg har købt <strong>nogle</strong> æbler.</span> · <span lang=\"da\"><strong>Nogle</strong> af mine venner bor i Aarhus.</span>"
        ],
        instruction: "Choose <em>nogen</em>, <em>noget</em> or <em>nogle</em> in the drop-down list.",
        options: ["nogen", "noget", "nogle"],
        lines: [
          "– Hallo! Er der {nogen} hjemme?",
          "– Ja, kom bare ind. Vil du have {noget} at drikke?",
          "",
          "– Der er ikke {noget} mælk i køleskabet.",
          "– Nej, men jeg har købt {nogle} æbler og {noget} brød.",
          "",
          "– Har du {nogen} idé om, hvad klokken er?",
          "– Nej, desværre. Jeg har ikke {noget} ur på.",
          "",
          "– {nogle} af mine venner skal til koncert i aften.",
          "– Har de {noget} imod, at jeg tager med?"
        ]
      }
    ]
  };
})(this);
