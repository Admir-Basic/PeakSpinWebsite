import type { Lang } from './site';

/**
 * Kampanje na stranicama igara (PLAN A8): vodič, priča i poglavlja. Brojevi su trenutni sadržaj
 * (`pnpm gen:campaign` u backendu); admin dodaje nivoe u dashboardu, pa piše "i stalno ih je više".
 */
export type CampaignGame = 'peaks' | 'mahjong' | 'freecell' | 'spider' | 'blocks' | 'blockfit' | 'hexa' | 'ludo' | 'five' | 'tictac' | 'kockice' | 'spinyamb';

interface CampaignText {
  guide: string;
  guideId: string;
  quote: string;
  story: string;
  chapters: string[];
  levels: number;
}

export const campaignLabels: Record<Lang, { title: string; levels: (n: number, c: number) => string; how: string; guide: string }> = {
  bs: {
    title: 'Kampanja i priča',
    levels: (n, c) => `${n} nivoa u ${c} poglavlja, i stalno ih je više`,
    how: 'Svaki nivo ima tri cilja za tri zvjezdice. Zvjezdice otvaraju sljedeće poglavlje, a završeno poglavlje donosi coinse i pomoći "pokaži potez".',
    guide: 'Vodič',
  },
  en: {
    title: 'Campaign and story',
    levels: (n, c) => `${n} levels in ${c} chapters, with more on the way`,
    how: 'Every level has three goals for three stars. Stars open the next chapter, and a finished chapter gives coins and "show a move" hints.',
    guide: 'Guide',
  },
};

export const campaigns: Record<Lang, Record<CampaignGame, CampaignText>> = {
  bs: {
    peaks: {
      guide: 'Kazaljka',
      guideId: 'kazaljka',
      quote: 'Malo zarđala, ali uvijek pokazujem gore.',
      story: 'Planine su zaspale pod snijegom. Svaki očišćen sto pali vatru na jednom vrhu, a kad zasvijetle svi vrhovi, u dolinu se vraća proljeće.',
      chapters: ['Prvi uspon', 'Tri vrha', 'Zelena dolina', 'Kamena piramida', 'Ledeni greben', 'Krov svijeta'],
      levels: 59,
    },
    mahjong: {
      guide: 'Majstor Žad',
      guideId: 'majstor-zad',
      quote: 'Polako se daleko stiže.',
      story: 'Hram na brdu je izgubio svoja sjećanja: zapečaćena su u pločicama. Svaki skinut par vraća jednu priču, a hram polako opet svijetli.',
      chapters: ['Vrata hrama', 'Vrt', 'Zvonik'],
      levels: 28,
    },
    freecell: {
      guide: 'Kapetanica Bura',
      guideId: 'kapetanica-bura',
      quote: 'Drži kormilo čvrsto, mornaru!',
      story: 'Oluja stiže, a teret je razbacan po palubi. Složi ga po skladištima prije nego što krene vjetar, brod po brod, sa sve manje sanduka na palubi.',
      chapters: ['Mirna luka', 'Plima', 'Oluja'],
      levels: 26,
    },
    spider: {
      guide: 'Pletilja',
      guideId: 'pletilja',
      quote: 'Pauk, da, ali od onih dobrih.',
      story: 'U Mračnoj šumi dobra paukovica od svakog složenog niza plete most, da putnici nađu put. Što dublje u šumu, to je više boja zapetljano.',
      chapters: ['Šumski rub', 'Isprepleteno granje', 'Srce šume'],
      levels: 22,
    },
    blocks: {
      guide: 'Zidarka Ciglica',
      guideId: 'zidarka',
      quote: 'Red po red, pa do oblaka!',
      story: 'Zidarka Ciglica gradi toranj do oblaka, a za to treba mnogo pospremljenih redova. Put vodi kroz kamenolom, ledenu pećinu, rudnik zlata, staru kapiju pod lokotom i skladište baruta, sve do vrha tornja.',
      chapters: ['Gradilište', 'Kamenolom', 'Ledena pećina', 'Rudnik zlata', 'Stara kapija', 'Skladište baruta', 'Vrh tornja'],
      levels: 68,
    },
    blockfit: {
      guide: 'Drvoslav',
      guideId: 'stolar',
      quote: 'Svaki komad ima svoje mjesto.',
      story: 'Drvoslav, majstor stolar, uči te zanatu u svojoj radionici. Put do majstorskog ispita vodi kroz kamenolom, ledaru, zlatnu žilu, ključarevu radionicu i barutanu, a svako poglavlje donosi novu prepreku na tabli.',
      chapters: ['Radionica', 'Kamenolom', 'Ledara', 'Zlatna žila', 'Ključareva radionica', 'Barutana', 'Majstorski ispit'],
      levels: 70,
    },
    hexa: {
      guide: 'Zuja',
      guideId: 'zuja',
      quote: 'Bzzz! Svaki red je kap meda.',
      story: 'Zuja, pčela iz košnice na kraju livade, mora složiti saće i skupiti med za košnicu prije zime. Put vodi preko livade, košnice, cvjetnog vrta, mraza, kamenjara i osinjaka do matice, a svako poglavlje donosi novu prepreku u saću.',
      chapters: ['Livada', 'Košnica', 'Cvjetni vrt', 'Mraz', 'Kamenjar', 'Osinjak', 'Matica'],
      levels: 70,
    },
    ludo: {
      guide: 'Kremen',
      guideId: 'kremen',
      quote: 'Polako i sigurno, vrh nas čeka!',
      story: 'Kremen, stari planinski vodič, vodi te stazom od kampa do vrha nad oblacima. Na putu su odroni, ledene padine, kameni most koji izdrži samo nekoliko prelazaka, žičara, vjetrovita sedla i magla, a na kraju poglavlja lavina. Na vrh se staje tačnim bacanjem.',
      chapters: ['Brdo iznad sela', 'Šumski greben', 'Ledena padina', 'Kameni most', 'Žičara', 'Vjetrovita sedla', 'Vrh nad oblacima'],
      levels: 70,
    },
    five: {
      guide: 'Kamenko',
      guideId: 'kamenko',
      quote: 'Pet u nizu, i pehar je tvoj!',
      story: 'Kamenko, najokrugliji kamenčić u parku, vodi Turnir kamenčića. Od klupe u parku preko kamenjara i plaže do stolova za troje i četvoro igraš protiv botova sve većeg znanja, a od drugog poglavlja zadnju partiju vodi boss koji svaki četvrti potez igra dvaput. Na kraju te čeka finale i pehar.',
      chapters: ['Klupa u parku', 'Kamenjar', 'Plaža', 'Troje za stolom', 'Zatečena partija', 'Velika tabla', 'Finale'],
      levels: 70,
    },
    tictac: {
      guide: 'Kreda',
      guideId: 'kreda',
      quote: 'Tri u nizu, i petica je tvoja!',
      story: 'Kreda, najstariji komad krede u školi, vodi te od đačke klupe do školskog takmičenja. Na putu su zadaci sa ploče (pobijedi u tri poteza), Spužva koja briše najstariji znak, Babuške koje pokrivaju jedna drugu i Tabla u tabli gdje svaki potez šalje protivnika na drugu malu tablu. Na kraju poglavlja te čeka boss: Spužva ili Direktor koji igra prvi.',
      chapters: ['Klupa', 'Za pločom', 'Babuške', 'Velike babuške', 'Tabla u tabli', 'Školsko takmičenje', 'Finale'],
      levels: 70,
    },
    kockice: {
      guide: 'Kocko',
      guideId: 'kocko',
      quote: 'Siguran sam da će pasti šestica!',
      story: 'Karavan putuje od grada do grada. Na svakom konačištu neko izazove na kocke, a pobjeda donosi mjesto u karavanu do sljedećeg grada.',
      chapters: ['Konačište', 'Planinski prolaz'],
      levels: 12,
    },
    spinyamb: {
      guide: 'Zmajko',
      guideId: 'zmajko',
      quote: 'Ako budem najviši, vrpca je naša!',
      story: 'Na Festivalu zmajeva svaki dostignut cilj runde podiže zmaja više, a najviši zmaj osvaja festivalsku vrpcu.',
      chapters: ['Livada', 'Vjetrovito brdo'],
      levels: 12,
    },
  },
  en: {
    peaks: {
      guide: 'Needle',
      guideId: 'kazaljka',
      quote: 'A bit rusty, but I always point up.',
      story: 'The mountains fell asleep under the snow. Every cleared table lights a fire on one peak, and when all the peaks glow, spring returns to the valley.',
      chapters: ['First Climb', 'Three Peaks', 'Green Valley', 'Stone Pyramid', 'Icy Ridge', 'Roof of the World'],
      levels: 59,
    },
    mahjong: {
      guide: 'Master Jade',
      guideId: 'majstor-zad',
      quote: 'Slowly, one goes far.',
      story: 'The temple on the hill lost its memories: they are sealed in the tiles. Every pair you clear brings back one story, and the temple slowly shines again.',
      chapters: ['Temple Gates', 'The Garden', 'Bell Tower'],
      levels: 28,
    },
    freecell: {
      guide: 'Captain Gale',
      guideId: 'kapetanica-bura',
      quote: 'Hold the helm tight, sailor!',
      story: 'A storm is coming and the cargo is all over the deck. Stack it in the holds before the wind picks up, ship by ship, with fewer and fewer crates on deck.',
      chapters: ['Quiet Harbour', 'High Tide', 'The Storm'],
      levels: 26,
    },
    spider: {
      guide: 'Weaver',
      guideId: 'pletilja',
      quote: 'A spider, yes, but one of the nice ones.',
      story: 'In the Dark Forest a kind spider weaves a bridge from every finished run so travellers can find their way. The deeper you go, the more suits are tangled.',
      chapters: ['Forest Edge', 'Tangled Branches', 'Heart of the Forest'],
      levels: 22,
    },
    blocks: {
      guide: 'Bricky the Builder',
      guideId: 'zidarka',
      quote: 'Row by row, all the way to the clouds!',
      story: 'Bricky the Builder is building a tower to the clouds, and that takes lots of tidy rows. The road leads through the quarry, an ice cave, a gold mine, an old locked gate and a powder store, all the way to the top of the tower.',
      chapters: ['Building Site', 'The Quarry', 'Ice Cave', 'Gold Mine', 'The Old Gate', 'Powder Store', 'Top of the Tower'],
      levels: 68,
    },
    blockfit: {
      guide: 'Timber',
      guideId: 'stolar',
      quote: 'Every piece has its place.',
      story: 'Timber, the master carpenter, teaches you the craft in the workshop. The road to the master’s exam leads through the quarry, the icehouse, the golden vein, the locksmith’s shop and the powder room, and every chapter brings a new obstacle to the board.',
      chapters: ['The Workshop', 'The Quarry', 'The Icehouse', 'The Golden Vein', 'The Locksmith’s Shop', 'The Powder Room', 'The Master’s Exam'],
      levels: 70,
    },
    hexa: {
      guide: 'Buzzy',
      guideId: 'zuja',
      quote: 'Bzzz! Every line is a drop of honey.',
      story: 'Buzzy, a bee from the hive at the edge of the meadow, has to build the honeycomb and gather honey for the hive before winter. The road leads across the meadow, the hive, the flower garden, the frost, the rocky field and the wasp nest all the way to the queen bee, and every chapter brings a new obstacle to the comb.',
      chapters: ['The Meadow', 'The Hive', 'The Flower Garden', 'The Frost', 'The Rocky Field', 'The Wasp Nest', 'The Queen Bee'],
      levels: 70,
    },
    ludo: {
      guide: 'Flint',
      guideId: 'kremen',
      quote: 'Slow and steady, the summit is waiting!',
      story: 'Flint, an old mountain guide, leads you up a trail from the camp to the summit above the clouds. On the way there are rockfalls, icy slopes, a stone bridge that holds only a few crossings, a cable car, windy saddles and fog, and an avalanche at the end of each chapter. You reach the summit with an exact roll.',
      chapters: ['Hill Above the Village', 'Forest Ridge', 'Icy Slope', 'Stone Bridge', 'Cable Car', 'Windy Saddles', 'Summit Above the Clouds'],
      levels: 70,
    },
    five: {
      guide: 'Pebble',
      guideId: 'kamenko',
      quote: 'Five in a row, and the trophy is yours!',
      story: 'Pebble, the roundest stone in the park, runs the Pebble Tournament. From the park bench across the rocky yard and the beach to the tables for three and four, you play against ever smarter bots, and from the second chapter on the last game of each chapter is a boss who plays twice every fourth move. The final and the trophy wait at the end.',
      chapters: ['The Park Bench', 'The Rocky Yard', 'The Beach', 'Three at the Table', 'A Game Already Going', 'The Big Board', 'The Final'],
      levels: 70,
    },
    tictac: {
      guide: 'Chalky',
      guideId: 'kreda',
      quote: 'Three in a row, and the top grade is yours!',
      story: 'Chalky, the oldest piece of chalk in the school, takes you from your desk to the school contest. On the way there are blackboard puzzles (win in three moves), the Sponge that wipes the oldest mark, Nesting dolls that cover each other, and Board in a board, where every move sends your opponent to another small board. A boss waits at the end of each chapter: the Sponge or the Principal, who plays first.',
      chapters: ['The Desk', 'At the Blackboard', 'Nesting Dolls', 'Big Nesting Dolls', 'Board in a Board', 'The School Contest', 'The Final'],
      levels: 70,
    },
    kockice: {
      guide: 'Dicey',
      guideId: 'kocko',
      quote: 'I’m sure we’ll roll a six!',
      story: 'A caravan travels from town to town. At every inn someone challenges you to dice, and a win earns a seat in the caravan to the next town.',
      chapters: ['The Inn', 'Mountain Pass'],
      levels: 12,
    },
    spinyamb: {
      guide: 'Kitey',
      guideId: 'zmajko',
      quote: 'If I fly highest, the ribbon is ours!',
      story: 'At the Kite Festival every round goal you reach lifts the kite higher, and the highest kite wins the festival ribbon.',
      chapters: ['The Meadow', 'Windy Hill'],
      levels: 12,
    },
  },
};
