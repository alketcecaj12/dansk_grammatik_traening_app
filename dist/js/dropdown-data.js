/* "Choose the pronoun": short dialogues with drop-down gaps.
   Each exercise has a title and an explanation (English, with Danish examples),
   an instruction, and dialogue lines. Interface text is English; lines are Danish.

   Gap syntax inside a line:
     {du}                 answer "du", the choices are the exercise's `options`
     {hans/sin:sin}       choices "hans" and "sin", answer "sin"
     {som/der/hvis:som|der}  more than one right answer
   A gap at the start of a sentence is shown with a capital letter.
   After " || " comes the English translation, shown once the answers are checked.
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
          "– Hej Mads! Har {du} tid til en kop kaffe? || Hi Mads! Do you have time for a cup of coffee?",
          "– Ja, gerne. Hvor skal vi mødes? || Yes, I'd love to. Where shall we meet?",
          "",
          "– Sara og Jonas, hvor bor {I} henne? || Sara and Jonas, where do you live?",
          "– Vi bor i Odense. Kommer {I} ikke og besøger os? || We live in Odense. Why don't you come and visit us?",
          "",
          "– Undskyld, må {man} parkere her? || Excuse me, is it allowed to park here?",
          "– Nej, her må {man} kun parkere med en p-skive. || No, here you can only park with a parking disc.",
          "",
          "– I Danmark kører {man} i højre side af vejen. || In Denmark you drive on the right side of the road.",
          "– Det ved jeg godt. Men {du} kører altså for hurtigt, Peter! || I know that. But you really drive too fast, Peter!"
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
          "– Kender {du/dig:du} Peter? || Do you know Peter?",
          "– Ja, jeg kender {han/ham:ham} godt. {han/ham:han} bor ved siden af {jeg/mig:mig}. || Yes, I know him well. He lives next door to me.",
          "",
          "– Ringer din søster tit til {du/dig:dig}? || Does your sister often call you?",
          "– Nej, men jeg ringer til {hun/hende:hende} hver søndag. || No, but I call her every Sunday.",
          "",
          "– Hvor er børnene? Jeg kan ikke se {de/dem:dem}. || Where are the children? I can't see them.",
          "– {de/dem:de} leger i haven. Skal {vi/os:vi} vente på {de/dem:dem}? || They are playing in the garden. Shall we wait for them?",
          "– Ja, og så kan {de/dem:de} spise sammen med {vi/os:os}. || Yes, and then they can eat with us."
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
          "– Er det {din/dit/dine:din} jakke? || Is that your jacket?",
          "– Ja, og det er også {min/mit/mine:mit} tørklæde. || Yes, and that's my scarf too.",
          "",
          "– Hvor er {min/mit/mine:mine} nøgler? || Where are my keys?",
          "– De ligger ved siden af {din/dit/dine:dit} glas på bordet. || They're next to your glass on the table.",
          "",
          "– Hvordan har {din/dit/dine:dine} forældre det? || How are your parents?",
          "– Godt, tak. {min/mit/mine:min} mor har lige fået et nyt job. || Fine, thanks. My mother has just got a new job.",
          "",
          "– Hvad hedder {din/dit/dine:dit} barn? || What's your child's name?",
          "– Hun hedder Ida. Hun går i skole sammen med {din/dit/dine:din} søn. || Her name is Ida. She goes to school with your son."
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
          "– Hvor er min telefon? || Where is my phone?",
          "– {den} ligger på sofaen. || It's on the sofa.",
          "",
          "– Hvad synes du om vores nye køkken? || What do you think of our new kitchen?",
          "– {det} er rigtig flot! || It's really nice!",
          "",
          "– Har du set filmen om Karen Blixen? || Have you seen the film about Karen Blixen?",
          "– Ja, {den} var god, men lidt lang. || Yes, it was good, but a bit long.",
          "",
          "– Jeg har købt et æble til dig. Vil du have {det}? || I've bought an apple for you. Would you like it?",
          "– Ja tak. Har du også købt bananer? || Yes, please. Did you buy bananas too?",
          "– Ja, {de} ligger i tasken. Du kan tage {dem} selv. || Yes, they're in the bag. You can take them yourself."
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
          "– Peter vasker {sin/hans:sin} bil hver lørdag. || Peter washes his (own) car every Saturday.",
          "– Ja, men hans kone synes, at {hans/sin:hans} bil er for gammel. || Yes, but his wife thinks his car is too old.",
          "",
          "– Maria ringer til {sin/hendes:sin} mor hver dag. || Maria calls her (own) mother every day.",
          "– Bor {hendes/sin:hendes} mor langt væk? || Does her mother live far away?",
          "– Ja, i Aalborg. Men Maria besøger hende med {sine/hendes:sine} børn hver sommer. || Yes, in Aalborg. But Maria visits her with her (own) children every summer.",
          "",
          "– Ole og Mette har solgt {deres/sin:deres} hus. || Ole and Mette have sold their house.",
          "– Nå! Og Jonas har glemt {sine/hans:sine} handsker i bussen igen. || Oh! And Jonas has left his (own) gloves on the bus again.",
          "",
          "– Anna leder efter {sit/hendes:sit} pas. || Anna is looking for her (own) passport.",
          "– Kan du ikke se {hendes/sit:hendes} pas? Det ligger jo på bordet! || Can't you see her passport? It's right there on the table!"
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
          "– Man skal passe godt på {sin/ens:sin} cykel inde i byen. || You should take good care of your bike in the city.",
          "– Ja, for hvis {ens/sin:ens} cykel bliver stjålet, er det dyrt. || Yes, because if your bike gets stolen, it's expensive.",
          "",
          "– Man bør ringe til {sine/ens:sine} bedsteforældre en gang om ugen. || You should call your grandparents once a week.",
          "– Det bliver {ens/sine:ens} bedsteforældre glade for. || That makes your grandparents happy.",
          "",
          "– Det er vigtigt at holde {sit/ens:sit} løfte. || It's important to keep your promise.",
          "– Enig. Men hvad gør man, når {ens/sit:ens} barn ikke holder sit? || Agreed. But what do you do when your child doesn't keep theirs?",
          "",
          "– Man kan ikke altid få {sin/ens:sin} vilje. || You can't always get your own way.",
          "– Nej, og slet ikke når {ens/sin:ens} chef bestemmer det hele! || No, and certainly not when your boss decides everything!"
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
          "– Jeg glæder {mig/sig:mig} til weekenden. Glæder du {dig/sig:dig} også? || I'm looking forward to the weekend. Are you looking forward to it too?",
          "– Ja! Men vi skal skynde {os/sig:os}, ellers kommer vi for sent. || Yes! But we have to hurry, or we'll be late.",
          "",
          "– Hvad er der sket med Peter? || What has happened to Peter?",
          "– Han har slået {sig/ham:sig} på knæet. Lægen undersøgte {ham/sig:ham} i går. || He has hurt his knee. The doctor examined him yesterday.",
          "",
          "– Børnene keder {sig/dem:sig}. Kan du ikke lege med {dem/sig:dem}? || The children are bored. Can't you play with them?",
          "– Jo, men har I husket at vaske {jer/sig:jer}, børn? || Yes, but have you remembered to wash, children?",
          "",
          "– Hvor er Lone? || Where is Lone?",
          "– Hun satte {sig/hende:sig} ved vinduet. Jeg kan godt se {hende/sig:hende} herfra. || She sat down by the window. I can see her from here."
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
          "– {det} regner i dag. Skal vi blive hjemme? || It's raining today. Shall we stay at home?",
          "– Nej, {der} er en ny udstilling på museet. || No, there's a new exhibition at the museum.",
          "",
          "– Hvad er {det} for en lyd? || What's that noise?",
          "– {det} er bare naboens hund. {der} bor en familie fra Polen ved siden af os. || It's just the neighbour's dog. A family from Poland lives next door to us.",
          "",
          "– Er {der} nogen, der vil have kaffe? || Is there anyone who would like coffee?",
          "– Ja tak. {det} var rart at se dig igen! || Yes, please. It was nice to see you again!",
          "",
          "– Bliver {der} plads til os alle sammen i bilen? || Will there be room for all of us in the car?",
          "– Ja, men {det} bliver lidt trangt. || Yes, but it will be a bit cramped."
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
          "– Hvem er kvinden, {hvis} hund løber rundt i haven? || Who is the woman whose dog is running around in the garden?",
          "– Det er Lise, {som|der} bor på første sal. || It's Lise, who lives on the first floor.",
          "",
          "– Hvordan er bogen, {som} du har lånt på biblioteket? || What's the book you've borrowed from the library like?",
          "– Den er god. Det er den bog, {som} alle taler om. || It's good. It's the book that everybody is talking about.",
          "",
          "– Jeg kender en mekaniker, {som|der} kan hjælpe dig med bilen. || I know a mechanic who can help you with the car.",
          "– Tak! Er det ham, {hvis} værksted ligger ved stationen? || Thanks! Is he the one whose garage is by the station?",
          "",
          "– Huset, {hvis} tag er rødt, er til salg. || The house whose roof is red is for sale.",
          "– Er det det hus, {som} I så på i weekenden? || Is that the house you looked at at the weekend?"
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
          "– Hallo! Er der {nogen} hjemme? || Hello! Is anybody home?",
          "– Ja, kom bare ind. Vil du have {noget} at drikke? || Yes, just come in. Would you like something to drink?",
          "",
          "– Der er ikke {noget} mælk i køleskabet. || There isn't any milk in the fridge.",
          "– Nej, men jeg har købt {nogle} æbler og {noget} brød. || No, but I've bought some apples and some bread.",
          "",
          "– Har du {nogen} idé om, hvad klokken er? || Do you have any idea what time it is?",
          "– Nej, desværre. Jeg har ikke {noget} ur på. || No, sorry. I'm not wearing a watch.",
          "",
          "– {nogle} af mine venner skal til koncert i aften. || Some of my friends are going to a concert tonight.",
          "– Har de {noget} imod, at jeg tager med? || Would they mind if I came along?"
        ]
      }
    ]
  };
})(this);
