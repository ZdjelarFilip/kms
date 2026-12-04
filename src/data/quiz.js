// Kviz o stereotipih, povezanih s staranjem (projekt Medgeneracijska (po)moč, 2021).
// Trditve in razlage so prenesene iz obrazca na klub-kms.si (form.jotform.com/210434769215051).
// Popravki izvirnika, ki si je sam sebi nasprotoval:
//  - pri trditvah »Starizem pomeni …« in »Proti starizmu se lahko borimo« je obrazec kot pravilno
//    navajal »ne drži«, razlaga pa pove, da drži;
//  - razlagi za trditvi »Moje stališče do staranja …« in »Staranje je ovira …« sta bili zamenjani.
// `then`: kako so na isto trditev odgovorili sledilci KMŠ na Instagramu marca 2021
// (zgodba »Kviz o staranju« na klub-kms.si). Kjer sta bila dva kviza, sta seštevka združena.

export const quiz = {
  title: 'Kviz o staranju',
  lead: 'Osem trditev o starejših in staranju. Ugotovi, katere držijo, in preveri, koliko predsodkov nosiš s seboj.',
  questions: [
    {
      text: 'Vsi starejši ljudje so enaki.',
      answer: false,
      why: 'Tipični starejši človek ne obstaja, kajti starejši kot smo, bolj raznoliki postajamo.',
      then: { yes: 0, no: 86 },
    },
    {
      text: 'Slabemu zdravju v starosti se ne moremo izogniti.',
      answer: false,
      why: 'Čeprav večina ob staranju izkusi težave z zdravjem, staranje samo po sebi ne vodi nujno k slabemu zdravju. V zdravju in sposobnostih med starostniki so velike razlike. Nekateri 80-letniki so na primer lahko enako duševno in telesno agilni kot nekateri 30-letniki.',
      then: { yes: 78, no: 9 },
    },
    {
      text: 'Star je nekdo, ki ima 60 let in več.',
      answer: false,
      why: 'Staranje je normalen, kontinuiran proces človeškega razvoja. Ne obstaja starost, pri kateri nenadoma postaneš »star«.',
      then: { yes: 21, no: 30 },
    },
    {
      text: 'Moje stališče do staranja ne vpliva oz. zelo malo vpliva na moje zdravje.',
      answer: false,
      why: 'Negativna stališča do staranja lahko pomembno vplivajo na tvoje zdravje in življenjsko dobo. Ljudje z bolj pozitivnim odnosom do staranja v povprečju živijo 7,5 leta dlje kot tisti z negativnimi stališči.',
      then: { yes: 28, no: 45 },
    },
    {
      text: 'Staranje je ovira do dobrega življenja in jo moramo premagati.',
      answer: false,
      why: 'Čeprav mnogi vidijo staranje kot problem, ima pravzaprav svoje prednosti. S starostjo se na primer izboljšujejo naše socialne in čustvene sposobnosti, ki jih razvijamo z življenjskimi izkušnjami.',
      then: { yes: 11, no: 33 },
    },
    {
      text: 'Starejši odrasli izčrpavajo gospodarstvo in zdravstveni sistem.',
      answer: false,
      why: 'Starejši ljudje pomembno prispevajo k naši družbi, kar pogosto ostane spregledano. Starejši odrasli po vsem svetu pomagajo pri skrbi za otroke, krepijo skupnost in nudijo ekonomsko podporo svojim otrokom in vnukom.',
      then: { yes: 8, no: 43 },
    },
    {
      text: 'Starizem pomeni imeti negativno stališče do ljudi in/ali jih diskriminirati zaradi njihove starosti.',
      answer: true,
      why: 'Starizem lahko resno vpliva tudi na pravila in postopke, kar negativno vpliva na starejše ljudi.',
    },
    {
      text: 'Proti starizmu se lahko borimo.',
      answer: true,
      why: 'Proti starizmu se lahko borimo z ozaveščanjem lastnih predsodkov o staranju in starejših ter z opozarjanjem na predsodke in diskriminacijo drugih. Prav tako je pomembno povezovanje in sodelovanje vseh generacij.',
      then: { yes: 99, no: 29 },
    },
  ],
  closing: 'Več o staranju in starejših je nastajalo v projektu Medgeneracijska (po)moč, ki ga je KMŠ izvajal s finančno podporo Nacionalne agencije v programih EU MOVIT in Evropske solidarnostne enote.',
}
