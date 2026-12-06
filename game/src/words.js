/** Words a clasp may stand on, and the bench a run draws from. */

export const DRAW_SIZE = 6;

export const EXAMPLE_WORD = 'NOTHING';

export const PUZZLE_WORDS = Object.freeze([
  'ALLOW',
  'BARELY',
  'BEACH',
  'BEAST',
  'BEGIN',
  'BRAND',
  'BULLET',
  'CABIN',
  'CAMERA',
  'CARPET',
  'CARTON',
  'COMBAT',
  'DEEPEN',
  'EATEN',
  'FAILED',
  'FASTEN',
  'FELLOW',
  'FOREST',
  'FORMAT',
  'HISTORY',
  'HUMAN',
  'IMPORT',
  'LESSON',
  'LINEAR',
  'LISTEN',
  'MOTHER',
  'ORBIT',
  'PANTRY',
  'PARENT',
  'PASTRY',
  'PATENT',
  'PEACE',
  'PLANET',
  'POTENT',
  'PRONE',
  'PROWL',
  'REPAY',
  'REPORT',
  'ROBIN',
  'ROBOT',
  'SATIN',
  'SATIRE',
  'SEASON',
  'SEWING',
  'SHALLOW',
  'SHEAR',
  'SHELF',
  'SPACE',
  'SPARK',
  'THEME',
  'WASHER',
  'WITHIN',
  'WOODEN',
  'YELLOW',
]);

export function dictionaryFrom(text) {
  const words = new Set();
  for (const raw of text.split(/[^A-Za-z]+/)) {
    if (raw.length >= 2 && raw.length <= 15) words.add(raw.toLowerCase());
  }
  return words;
}

export const DICTIONARY = dictionaryFrom(wordText());

function wordText() {
  return `
  am an as at ax be by do go he hi if in is it ma me my no of on or ow ox pa so to up us we
  bot elf seas rand bran prow pare tory
  ace act add age ago aid aim air ale all and ant any ape apt arc are ark arm art ash ask ate awe
  bad bag ban bar bat bay bed bee beg bet bid big bin bit boa bog bow box boy bra bud bug bun bus but buy
  cab can cap car cat cob cod cog cop cow cry cub cup cut
  dab dad dam day den dew did dig dim dip doe dog dot dry dub due dug
  ear eat eel egg ego elm end era eve ewe eye
  fan far fat fax fed fee few fig fin fir fit fix fly foe fog for fox fry fun fur
  gag gap gas gel gem get gig gin god got gum gun gut guy
  had ham has hat hay her hex hid him hip his hit hog hop hot how hub hug hum hut
  ice icy ill imp ink inn ion ire ivy
  jab jam jar jaw jet job jog jot joy jug
  keg ken key kid kin kit
  lab lad lag lap law lay lea led leg let lid lie lip lit log lot low lug
  mad man map mar mat may men met mid mix mob mop mow mud mug
  nab nag nap net new nib nip nod nor not now nun nut
  oak oar oat odd ode off oft oil old one opt orb ore our out owe owl own
  pad pal pan pap par pat paw pay pea pen pep per pet pie pig pin pit ply pod pop pot pro pry pub pun pup put
  rag ram ran rap rat raw ray red rep rib rid rig rim rip rob rod rot row rub rug rum run rut
  sad sag sap sat saw say sea set sew she shy sin sip sir sit six ski sky sly sob sod son sop sow soy spa spy
  tab tad tag tan tap tar tax tea ten the thy tie tin tip toe ton too top tot tow toy try tub tug two
  urn use
  van vat vet via vie vow
  wad wag war was wax way web wed wet who why wig win wit woe won woo
  yam yap yea yen yes yet you
  zoo

  able also area army aunt away back bake ball band bank bare bark barn base bath beak beam bean bear beat
  been bell belt bend best bill bind bird bite blow blue boat body boil bold bolt bond bone book boom boot
  bore born both bowl bulk bull burn bury bush busy cake calf call calm came camp cane cape card care carp
  cart case cash cast cave cell chat chin chip city clam clan clap claw clay clip club clue coal coat code
  coil coin cold colt comb come cook cool cope copy cord core cork corn cost crab crew crop crow cube cuff
  curb cure curl cute damp dare dark darn dart dash date dawn dead deaf deal dear debt deck deed deep deer
  desk dial diet dine dirt disc dish disk dive dock does doll done doom door dose dove down drag draw drew
  drip drop drum dual duck duel dull dump dune dunk dusk dust duty each earl earn ease east easy edge edit
  else envy even ever evil exit face fact fade fail fair fake fall fame farm fast fate fear feed feel fell
  felt fern file fill film find fine fire firm fish fist five flag flap flat flaw flea fled flip flow foam
  foil fold folk fond font food fool foot ford fork form fort foul four free frog from fuel full fund fuss
  gain game gang gate gave gaze gear germ gift girl give glad glow glue goal goat gold golf gone good gown
  grab gram gray grew grey grid grim grin grip grow gulf gush gust hail hair half hall halt hand hang hard
  hare harm harp hate have hawk head heal heap hear heat heel held help herb herd here hero hers hide high
  hike hill hint hire hive hold hole home hone hood hook hope horn hose host hour howl huge hulk hull hump
  hung hunt hurl hurt hush hymn idea idle inch into iris iron item jack jade jail jest join joke jump june
  junk jury just keen keep kept kick kind king kiss kite knee knew knit knob knot know lack lady laid lake
  lamb lame lamp land lane lark last late lawn lazy lead leaf leak lean leap left lend lens less liar lick
  life lift like limb lime limp line link lint lion list live load loaf loan lock loft logo lone long look
  loop lord lose loss lost loud love luck lump lung lure lush made mail main make male mall malt many mare
  mark mask mass mast mate math maze meal mean meat meet melt memo mend menu mere mesh mess mice mild mile
  milk mill mind mine mint miss mist moan moat mock mode mold mole mood moon more moss most moth move much
  mule muse must mute myth nail name nape navy near neat neck need nest news next nice nine none noon nose
  note noun oath obey odds odor okay once only onto open oral oven over pace pack page paid pail pain pair
  pale palm pane pant park part pass past path pave peak pear peas peat peck peel peep peer pick pier pike
  pile pine pink pint pipe pity plan play plea plot plow plug plum plus poem poet poke pole poll pond pool
  poor pork port pose post pour pray prep prey prod prop pull pulp pump pure push quay quip quit quiz race
  rack raft rage raid rail rain rake ramp rang rank rare rash rate rave read real ream rear reed reef rely
  rend rent rest rice rich ride rift rind ring riot rise risk road roar robe rock rode role roll roof rook
  room root rope rose ruby ruin rule rung rush rust sack safe sage said sail sake sale salt same sand sane
  sang sank save seal seam sear seat seed seek seem seen self sell send sent shed shin ship shoe shop shot
  show shut sick side sift sigh sign silk sill sing sink site size skim skin skip skit slab slam slap slat
  sled slid slim slip slit slob slog slot slow slug smug snag snap snip snow snug soak soap soar sock soda
  sofa soft soil sold sole some song soon sore sort soul soup sour spar sped spin spit spot spun spur stab
  stag star stay stem step stew stir stop stow stub stud stun such suit sulk sung sunk sure surf swam swap
  sway swum tack tact tail take tale talk tall tame tank tape tart task teal team tear tell tend tent term
  test text than that thaw them then they thin this thud tick tide tidy tied tier tile till tilt time tint
  tiny tire toad told toll tomb tone took tool tore torn toss tour town trap tray tree trek trim trio trip
  trod true tube tuck tuna tune turf turn tusk twig twin type ugly unit unto upon urge used user vain vale
  vase vast veil vein vent verb very vest veto vice view vine visa void volt vote wage wail wait wake walk
  wall wand want ward warm warn warp wary wash wasp wave weak wear weed week weep well went were west what
  when whim whip whom wick wide wife wild will wind wine wing wink wipe wire wise wish with woke wolf womb
  wood wool word wore work worm worn wove wrap wren writ yard yarn yawn year yell yelp yolk your zero zest
  zinc zone zoom

  about above abuse actor acute admit adopt adult after again agent agree ahead alarm album alert alias
  alien align alike alive alley allow alone along alter amber amble among ample angel anger angle angry
  ankle apart apple apply apron arena argue arise armor aroma arose array arrow aside asset atlas audio
  audit avoid awake award aware bacon badge badly baker basic basin basis batch beach beard beast began
  begin being belly below bench berry birth black blade blame bland blank blast blaze bleak bleed blend
  bless blind blink block blood bloom blown board boast bonus boost booth bound brain brake brand brass
  brave bread break breed brick bride brief bring brink brisk broad broke brook broom broth brown brush
  build built bunch burst buyer cabin cable camel canal candy canoe canon cargo carol carry carve catch
  cause cease chain chair chalk charm chart chase cheap cheat check cheek cheer chest chief child chill
  china choir chord chunk cigar civic civil claim clamp clash clasp class clean clear clerk click cliff
  climb cling cloak clock close cloth cloud clown coach coast cobra cocoa colon color comet comic coral
  couch could count court cover crack craft cramp crane crank crash crate crave crawl crazy cream creed
  creek creep crest cried crime crisp crook cross crowd crown crude cruel crumb crush crust cubic curry
  cycle daily dairy daisy dance dealt death debut decay delay demon dense depot depth diary digit diner
  dirty disco ditch diver dizzy dodge doing donor doubt dough dozen draft drain drama drank drawn dread
  dream dress dried drift drill drink drive drone drove drunk eager eagle early earth eaten eight elbow
  elder elect elite empty enemy enjoy enter entry equal equip erase error erupt essay event every exact
  exist extra fable faint fairy faith false fancy fatal fault favor feast fence ferry fever fiber field
  fiery fifth fifty fight final first fishy fixed flair flame flank flare flash flask fleet flesh flick
  fling flint float flock flood floor flour fluid flute focus foggy force forge forth forty forum found
  frame frank fraud freak fresh fried front frost frown fruit fully funny furry ghost giant given glass
  gleam glide glint globe gloom glory gloss glove going goose grace grade grain grand grant grape graph
  grasp grass grate grave gravy graze great greed green greet grief grill grind groan groom grope gross
  group grove grown guard guess guest guide guilt habit happy hardy haste hasty hatch haven hazel heard
  heart heavy hedge hefty hello hence heron hinge hitch hoist honey honor horse hotel hound house human
  humid humor hunch hurry husky icing ideal image imply index inert infer inner input irate irony issue
  ivory jelly jewel joint jolly judge juice juicy jumbo karma kayak knack kneel knife knock known label
  labor laden lance large larva laser later lathe laugh layer leach leash least leave ledge legal lemon
  level lever light liken lilac limit linen liner lingo lithe liver lobby local lodge logic loose lotus
  lover lower loyal lucid lucky lunar lunch lunge lying magic major maker mango manor maple march marry
  marsh mason match maybe mayor meant medal media melon mercy merge merit merry messy metal meter midst
  might milky mince miner minor minus mirth mixer model moist money month moral motel motor motto mound
  mount mourn mouse mouth movie muddy mulch mural music musty naive naked named nasal nasty naval navel
  needy nerve never newer newly niche niece night noble noise noisy north notch noted novel nudge nurse
  occur ocean offer often olive omega onion onset opera orbit order organ other otter ought ounce outer
  owner oxide paint panel panic paper party pasta paste patch patio pause peace peach pearl pedal penal
  penny perch peril petal phase phone photo piano piece piggy pilot pinch pitch pivot pixel pizza place
  plain plane plank plant plate plead pleat pluck plume plump plush point poise poker polar porch pound
  power prank press price pride prime print prior prism prize probe prone proof prose proud prove prowl
  prune psalm pulse punch pupil puppy purse quail queen query quest queue quick quiet quilt quite quota
  quote rabbit radar radio rainy raise rally ranch range rapid ratio raven razor reach react ready realm
  rebel recap refer reign relax relay relic remit renew repay reply reset resin rhyme rider ridge rifle
  right rigid rigor rinse risen risky rival river roast robin robot rocky rodeo rogue roman rough round
  route royal rugby rumor rural rusty sadly saint salad salty sandy satin sauce saucy sauna savor scale
  scalp scant scare scarf scary scene scent scold scoop scope score scorn scour scout scowl scrap screw
  scrub sedan sense seven sewer shade shady shaft shake shall shame shape share shark sharp shave shawl
  shear sheep sheer sheet shelf shell shift shine shiny shirt shock shone shoot shore short shout shove
  shown shrub shrug siege sight silly since sinew siren sixth sixty skate skill skimp skirt skull skunk
  slack slain slant slash slate slave sleek sleep sleet slept slice slick slide slime sling slink slope
  sloth slump small smart smash smear smell smelt smile smirk smite smith smock smoke smoky snack snail
  snake snare snarl sneak sneer sniff snipe snore snort snout snowy sober solar solid solve sonar sonic
  sorry sound south space spade spank spare spark spawn speak spear speck speed spell spend spent spice
  spicy spike spill spine spiny spire spite split spoil spoke spoof spook spool spoon spore sport spout
  spray spree squad squat stack staff stage stain stair stake stale stalk stall stamp stand stare stark
  start stash state stave steak steal steam steed steel steep steer stern stick stiff still stilt sting
  stink stint stock stoic stole stomp stone stood stool stoop store stork storm story stout stove strap
  straw stray strip strut stuck study stuff stump stung stunk style sugar suite sulky sunny super surge
  sushi swamp swarm swear sweat sweep sweet swell swept swift swine swing swipe swirl sworn swung syrup
  table taboo taste tasty teach tease teddy tempo tempt tenet tenor tense tenth thank theft their theme
  there these thick thief thigh thing think third thorn those three threw throw thumb thump tiger tight
  timer timid title toast today token tooth topic torch total touch tough towel tower toxic trace track
  tract trade trail train trait tramp trash tread treat trend trial tribe trick tried troll troop trout
  truck truly trump trunk trust truth tulip tumor tunic tutor tweak twice twine twirl twist uncle under
  unify union unite unity until upper upset urban usage usual utter vague valid valor value valve vapor
  vault venom venue verge verse verve video vigor villa vinyl viola viper viral virus visit vista vital
  vivid vocal vogue voice voter vowel wagon waist waste watch water waver weary weave wedge weird whale
  wheat wheel where which while whine whirl whisk white whole whose widow width wield wince windy wiser
  witch witty woman women world worry worse worst worth would wound woven wreck wrest wring wrist write
  wrong wrote yearn yeast yield young youth zebra

  absorb accent accept access accuse across action active actual advent advice advise aerial affair
  affect afford afraid agency agenda almost always amount anchor animal annual answer anyone appeal
  appear arctic around arrive artist asleep aspect assert assign assist assume assure attach attack
  attend author autumn avenue backup banana banker banner barely barrel basket battle beacon beauty
  became beetle before behalf behave behind belief belong beside better beyond bishop bitten bitter
  bleach blouse border boring borrow bottle bottom bounce branch breach breath breeze bridge bright
  broken bronze browse bubble bucket buckle budget bullet bundle burden bureau burger burial burner
  burrow butler butter button camera campus cancel cancer candle cannon canopy canvas canyon carbon
  career carpet carrot carton castle casual cattle caught cavern celery cellar cement census center
  cereal chance change charge cheese choice choose chorus church cinema circle circus clever client
  climate closet clover clumsy coffee coffin collar colony column combat comedy coming commit common
  compel convey cookie copper corner cotton county couple coupon course cousin create credit crisis
  critic cruise custom damage danger daring deadly dealer debate debris decade decent decide decode
  decree deduct deepen defeat defend define degree delete demand denote depart depend depict deploy
  deputy derive desert design desire detail detect device devote differ digest dilute dining dinner
  direct disarm dismay divert divide divine doctor domain donkey doodle double drawer dreary driven
  drowsy during easter easier easily eating edible editor effect effort eighth eighty either eleven
  embark emblem emerge empire employ enable enamel ending endure energy engage engine enough enroll
  ensure entire entity escape escort estate esteem ethics ethnic evolve exceed except excess excuse
  exempt exhale exotic expand expect expert expire export expose extend fabric facial facing factor
  failed fairly fallen famous farmer fasten father feline fellow felony female fender feudal fierce
  figure filter finger finish finite fiscal flavor flight floral flower fluent fluffy flying folder
  follow foolish forest forget formal format former fossil foster fourth freeze french frenzy friend
  fright fringe frozen frying fumble funnel fusion future galaxy gallon gamble garage garden garlic
  gather gender genius gentle gently gifted ginger glamor glance global govern grease grumpy guitar
  hammer handle happen harbor hardly hazard health hearty heaven height helmet helper herbal hereby
  herein hidden highly hiking hinder hobble hockey holder hollow honest hooked hopper horror horses
  hostel hourly humble hunger hungry hunter hurdle hurried ignore immune impact import impose income
  indeed indoor induce infant inform inhale inject injury innate insect insert inside insist intact
  intend intent intern invent invest invite inward island itself jacket jaguar jargon jersey jigsaw
  jingle jockey joyful jumble jumper jungle junior karate keeper kernel kettle kidney kindly kitten
  knight knives ladder ladies lament landed lapel lapse lastly lately latest latter launch lawyer
  leader league leaned ledger legend length lesson letter liable likely liking linear linger lining
  linked liquid liquor listed listen little lively living lizard loaded locate locker lonely longer
  losing lotion loudly lovely lumber luxury mainly making malice mammal manage manner manual marble
  margin marina marine marked market maroon marvel mascot master matrix matter mature meadow meager
  medial melody member memory mental mentor merely method middle mildly minded mining minute mirror
  misery missed mister mobile modern modest modify moment monkey mostly mother motion motive moving
  muffin murder muscle museum muster mutual myself mystery namely narrow nation native nature nearby
  nearly neatly needle nephew nickel ninety nobody normal notice number object obtain occupy oddly
  office oldest online oppose option orange origin outfit outlet output oxygen packed packet paddle
  palace palest panda pantry parade pardon parent parish parlor parrot pastor pastry patent patrol
  paved peanut pebble pencil people pepper period permit person phrase picket pickup picnic pigeon
  pillar pillow pinky pirate pistol planet pledge plenty pocket poison police policy polish polite
  pollen ponder portal porter poster potato potent pouch powder praise prayer preach prefer prefix
  pretty priest prison profit prompt proper public puddle punish purely purple pursue puzzle rabbit
  racial racing raffle raging raisin random ranger rarely rather rating ration rattle reader really
  reaper reason reboot recall recent recipe record redeem reduce refill refine reflex reform refuge
  refund refuse regain regard regime region regret relate relief remain remark remedy remind remote
  remove render rental reopen repeat report rescue resent reside resign resist resort result resume
  retail retain retire return reveal review revise revive revolt reward rhythm ribbon riddle rising
  ritual robber robust rocket rodent roller rooted rotate rotten rubber rudder ruined runner runway
  saddle safari safely safety sailor salary salmon salute sample satire saucer savage saving scarce
  scenic school scrawl scream screen script scroll search season second secret sector secure seeing
  seldom select seller senate senior sensor sequel serene serial series sermon servant settle severe
  sewing shadow shaken shallow shield should shrimp shrine shrink signal silent silver simple simply
  single sister sketch skier skinny slang sleeve slight sloppy slouch smooth sneeze snugly soccer
  social socket sodium solely solemn sonnet sooner sorrow sought source speech sphere spider spiral
  spirit splash sponge spouse spread spring sprint square squeak stable staple starve static statue
  status stereo sticky strain strand streak stream street stress strict stride strike string strive
  stroke stroll strong submit subtle suburb subway sudden suffer sulfur summer summit summon sunset
  supper supply surely survey switch symbol syntax system tablet tackle tactic tailor talent tangle
  target tariff tavern teacup teapot temper temple tenant tender tennis tenure terror thanks theory
  thesis thirty thirst though thread threat thrill thrive throat throne ticket timber timely tingle
  tinsel tongue tragic trance travel tremor triple trophy tropic tunnel turkey turtle twelve twenty
  typist unable uneven unfair unfold unique unkind unless unlike unload unlock unreal unsafe unsung
  unwise update uphold upward urgent usable useful vacant vacuum valley valued vanish vanity varied
  vector velvet vendor verbal versus vessel victim violet violin virtue vision visual volume voyage
  waddle waffle waiter wallet walnut wander warmth warren washer watery weaken wealth weapon weasel
  weekly weight welder window winner winter wisdom within wizard wonder wooden worker worsen wreath
  writer yellow yummy zealot zenith zipper zodiac zombie
  `;
}
