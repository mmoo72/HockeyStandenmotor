export type DisplayMode = "standings" | "matches" | "both";

export type PouleGroup = {
  key: string;
  pathKey?: string;
  label: string;
  pouleIds: number[];
  displayMode?: DisplayMode;
};

export type Category = {
  key: string;
  label: string;
  groups: PouleGroup[];
  phases?: PoulePhase[];
  defaultPhaseKey?: string;
  defaultGroupKey?: string;
  displayMode?: DisplayMode;
};

export type PoulePhase = {
  key: string;
  pathKey?: string;
  label: string;
  groupKeys: string[];
};


export const CATEGORIES: Category[] = [
  { 
    key: "heren", 
    label: "Heren", 
    displayMode: 'standings', 
    defaultPhaseKey: "veld",
    phases: [ 
      { 
        key: "veld", pathKey: "Veld", label: "Veld",
        groupKeys: [ "HS", "goldcup", "silvercup" ],
      },
      { key: "zaal", pathKey: "Zaal", label: "Zaal", 
        groupKeys: ["hoofdklasse", "zh_z", "mn_z", "nh_z", "zn_z", "non_z" ] },
    ],
    groups: [
      { 
        key: "HS", label: "Bondscompetitie", displayMode:'standings',
        pouleIds: [ 180864, 182075, 182076, 182077, 182651, 182652, 182653, 182654,
                    182655, 182656, 182657, 182658, 182659, 182660, 182661, 182662, 
                    182663, 182664, 182917 ] 
      },
      { 
        key: "goldcup", label: "Gold Cup", displayMode:'matches', 
        pouleIds: [ 183128, 183129, 183130, 183170, 183171, 183172, 183205, 183206, 
                    184529, 186065 ]
      },
      { 
        key: "silvercup", 
        label: "Silver Cup", 
        displayMode:'matches', 
        pouleIds: [ 183131, 183132, 183133, 183156, 183157, 183158, 183159, 183181,  
                    183182, 183183, 183184, 183185, 183212, 183213, 183214, 183215, 
                    183216, 184523, 184524, 184525, 184526, 184527, 184528,
                    186061, 186062, 186063, 186064 ] 
      },
      { key: "hoofdklasse", label: "Hoofdklasse", pouleIds: [ 184880, 184879 ]},
      { key: "zh_z", label: "Zuid-Holland", displayMode:'standings', pouleIds: [ 184884, 185396, 185397, 185398, 185399,  ] },
      { key: "mn_z", label: "Midden Nederland", displayMode:'standings', pouleIds: [ 184542, 184543, 184544, 184545, ] },
      { key: "nh_z", label: "Noord-Holland", displayMode:'standings', pouleIds:    [ 184889, 184890,  ]      },
      { key: "zn_z", label: "Zuid Nederland", displayMode:'standings', pouleIds:   [ 184887, 184888, ]  },
      { key: "non_z", label: "Noord Oost Nederland", pouleIds:         [ 184881, 185696, 185697, 185698, 185699, ]     }
    ] },
  { 
    key: "dames", 
    label: "Dames", 
    displayMode: 'standings', 
    defaultPhaseKey: "veld",
    phases: [ 
      { 
        key: "veld", pathKey: "Veld", label: "Veld",
        groupKeys: [ "DS", "goldcup", "silvercup" ],
      },
      { key: "zaal", pathKey: "Zaal", label: "Zaal", 
        groupKeys: ["hoofdklasse", "zh_z", "mn_z", "nh_z", "zn_z", "non_z" ] },
    ],

    groups: [
      { 
        key: "DS", 
        label: "Dames", 
        pouleIds: [ 180863, 182072, 182073, 182074, 182665, 182666, 182667, 182668, 
                    182669, 182670, 182671, 182672, 182673, 182674, 182675, 182676, 
                    182677, 182678, 182679, 182680] },
      { 
        key: "goldcup", 
        label: "Gold Cup", 
        displayMode:'matches', 
        pouleIds: [ 183121, 183122, 183123, 183186, 183187, 183188, 184513, 184514, 185136 ] },
      { 
        key: "silvercup", 
        label: "Silver Cup", 
        displayMode:'matches', 
        pouleIds: [ 183124, 183125, 183126, 183127, 183173, 183174, 183175, 183176, 
                    183207, 183208, 183209, 183210, 183211, 184519, 184520, 184515, 
                    184516, 184517, 184518, 185137, 185138, 185139, 185140, 185141, 185142 ] 
      },
      { key: "hoofdklasse", label:"Hoofdklasse", pouleIds: [ 184877, 184878 ] },
      { key: "mn_z", label: "Midden Nederland", pouleIds: [ 184531, 184532, 184533, 184534, 184535 ]  },
      { key: "zn_z", label:"Zuid Nederland", pouleIds: [  184885, 184886, ]  },
      { key: "zh_z", label: "Zuid-Holland", displayMode:'standings', pouleIds: [ 184883, 185143, 185144, 185145, 185146, 185147 ] },
      { key: "nh_z", label: "Noord-Holland", displayMode:'standings', pouleIds:    [  ]      },
      { key: "non_z", label: "Noord Oost Nederland", pouleIds:  [ 184882, 185512, 185513 ]  }
] },
  
  {
    key: "heren-reserve",
    label: "Heren reserve",
    displayMode: 'standings',
    defaultPhaseKey: "veld",
    defaultGroupKey: "bond",
    phases: [ 
      { 
        key: "veld", pathKey: "Veld",label: "Veld",
        groupKeys: [ "bond", "mn", "nh", "zh", "zn", "non" ],
      },
      { key: "zaal", pathKey: "Zaal", label: "Zaal", 
        groupKeys: ["zh_z", "mn_z", "nh_z", "non_z", "zn_z" ] },
    ],
    groups: [
      { key: "bond", label: "Bond"
        , pouleIds: [182693, 182694, 182695, 182696, 182697, 182698, 182699, 182700] },
      { key: "mn", label: "Midden Nederland"
        , pouleIds: [181319, 181320, 181321, 181322, 181323, 181324, 181325] },
      { key: "nh", label: "Noord-Holland"
        , pouleIds: [182899, 182900, 182901, 182902, 182903, 182904, 182905, 182906] },
      { key: "zh", label: "Zuid-Holland"
        , pouleIds: [182766, 182767, 182768, 182769, 182770, 182771, 182772, 182773, 182774, 182775] },
      { key: "zn", label: "Zuid Nederland"
        , pouleIds: [182839, 182840, 182841, 182842, 182843, 182844, 182845, 182846, 182847, 182848, 182849, 182850, 182851] },
      { key: "non", label: "Noord+Oost Nederland"
        , pouleIds: [182970, 182971, 182972, 182973, 182974, 182975, 182976, 182977, 182978, 182979] },
        
      {
        key: "zh_z", label: "Zuid Holland", displayMode:'standings'
        , pouleIds: [ 185400, 185401, 185402, 185403, 185404, 185405, 185406, 185407 ] },
      { key: "mn_z", label: "Midden Nederland", displayMode:'standings'
        , pouleIds: [ 184546, 184547, 184548, 184549 ]  },
      { key: "nh_z", label: "Noord-Holland", displayMode:'standings'
        , pouleIds: [ 184966, 184967 ]  },
      { key: "non_z", label: "Noord/Oost Nederland", displayMode:'standings'
        , pouleIds: [ 185700, 185704, 185702, 185699, 185703, 185705 ]  },
      { key: "zn_z", label:"Zuid Nederland", pouleIds: [   ]  },


    ],
  },
  {
    key: "dames-reserve",
    label: "Dames reserve",
    displayMode: 'standings',
    defaultPhaseKey: "veld",
    defaultGroupKey: "bond",
    phases: [ 
      { 
        key: "veld", pathKey: "Veld", label: "Veld",
                groupKeys: [ "bond", "mn", "nh", "zh", "zn", "non" ],
      },
      { key: "Zaal", pathKey: "Z", label: "Zaal", groupKeys: ["zh_z", "mn_z", "nh_z", "non_z", "zn_z" ] },
    
    ],    
    groups: [
      { key: "bond", 
        label: "Bond", 
        pouleIds: [ 182681,182682,182683,182684,182685,182686,182687,182688    ] 
      },  
      { key: "mn", label: "Midden Nederland"
        , pouleIds: [ 181308,181309,181310,181311,181312,181313,181314,181315,181316,181317, 181318 ] 
      },
      { key: "nh", label: "Noord-Holland"
        , pouleIds: [ 182868,182869,182870,182871,182872,182873,182874,182875,182876,182877, 182878, 182879 ] 
      },
      { key: "zh", label: "Zuid-Holland"
        , pouleIds: [ 182784,182785,182786,182787,182788,182789,182790,182791,182792,182793,182794, 182795, 182796 ] 
      },
      { key: "zn", label: "Zuid Nederland"
        , pouleIds: [ 182704,182705,182706,182707,182708,182709,182710,182711,182712
                    , 182713,182714,182715,182716,182717,182718,182719,182720,182721
                    , 182722,182723,182724,182725 ] },
      { key: "non", label: "Noord+Oost Nederland"
        , pouleIds: [ 182929,182930,182931,182932,182933,182934,182935,182936,182937
                    , 182938,182939,182940,182941,182942,182943,182944,182945,182946
                    , 182947,182948,182949,182950, 183189 ] },
      { key: "mn_z", label: "Midden Nederland", displayMode:'standings'
              , pouleIds: [ 184536, 184550, 184551, 184552, 184553, 184554, 184555, 184556, 
                184557, 184558, 184559 ]  },
      { key: "nh_z", label: "Noord-Holland", displayMode:'standings', pouleIds: [ 185124 ]  },
      { key: "zh_z", label: "Zuid-Holland", displayMode:'standings', pouleIds: [ 185148, 185149, 185150, 185151, 185152, 185153, 185154, 185155, 185156, 185157, 185158, 185159, 185160, 185161  ]  },
      { key: "zn_z", label: "Zuid Nederland", displayMode:'standings', pouleIds: [ 185767, 185768, 185769, 185770, 185771, 185772, 185773, 185774, 185775, 185776, 185777  ]  },
      { key: "non_z", label: "Noord/Oost Nederland", displayMode:'standings', pouleIds: [ 185520, 185521, 185522, 185523, 185524, 185533 ]  },
      ]
      },
  { key: "JO18", 
    label: "JO18",     
    displayMode: 'standings',
    defaultPhaseKey: "Periode2",
    defaultGroupKey: "Landelijk_P2",
    phases: [ 
      { 
        key: "Voorcompetitie", pathKey: "Voor",  label: "Voorcompetitie",
        groupKeys: [ "topklasseV", "subtopV", "midden-nederland_V", "noord-holland_V",
                             "zuid-holland_V", "zuid-nederland_V", "noord-nederland_V" ],
      },
      { 
        key: "Periode2", pathKey: "P2", label: "Periode 2", 
        groupKeys: ["Landelijk_P2", "bond_super_P2", "bond_sub_P2", "noord-holland_P2", "midden-nederland_P2", "zuid-holland_P2", "zuid-nederland_P2", "noord-nederland_P2"] 
      }, 
      { key: "Zaal", pathKey: "Zaal", label: "Zaal", groupKeys: [ "mn_z", "nh_z", "zh_z", "zn_z", "non_z"] },

    ],
    groups: [
    { key: "topklasseV", pathKey: "LandelijkTop_", label: "Landelijke Topklasse", 
      pouleIds: [180907,180908,180909,180910,180911,180912,180913,180914]},
    { key: "subtopV", pathKey: "LandelijkSubtop_", label: "Landelijke Subtopklasse", 
      pouleIds:[ 180915, 180916, 180917, 180918,180919,180920,180921,180922,180923,180924,180925,180926,180927,180928,180929,180930]},
    { key: "midden-nederland_V", pathKey: "MiddenNederland_", label: "Midden Nederland", 
      pouleIds: [181245, 181246,181247, 181248,181249, 181250,181251, 181252] },
    { key: "noord-holland_V", pathKey: "NoordHolland_", label: "Noord-Holland", 
      pouleIds: [ 182152, 182153, 182154, 182155,182156,182157,182158,182159] },
    { key: "zuid-holland_V", pathKey: "ZuidHolland_", label: "Zuid-Holland", 
      pouleIds: [ 181445, 181446, 181447, 181448, 181449, 181450, 181451, 181452] },
    { key: "zuid-nederland_V", pathKey: "ZuidNederland_", label: "Zuid Nederland", 
      pouleIds: [ 181737,181738,181745,181746,181747,181748,181753,181754,181755,181756,181757] },
    { key: "noord-nederland_V", pathKey: "NoordOostNederland_", label: "Noord+Oost Nederland", 
      pouleIds: [ 182549,182550,182551,182552,182553,182554] },
    
    { key: "Landelijk_P2", pathKey: "Landelijk", label: "Landelijk", 
      pouleIds: [ 183446, 183447 ]},
    { key: "bond_super_P2", pathKey: "SuperO18", label: "Super O18", 
      pouleIds: [ 183448, 183449, 183450, 183451 ]},
    { key: "bond_sub_P2", pathKey: "Subtopklasse", label: "Subtopklasse", 
      pouleIds: [ 183452, 183453, 183454, 183455, 183456, 183457 ]},

    { key: "noord-holland_P2", pathKey: "NoordHolland", label: "Noord-Holland", pouleIds: [ 183279, 183280, 183281, 183282, 183283, 183611 ] },
    { key: "midden-nederland_P2", pathKey: "MiddenNederland", label: "Midden Nederland", pouleIds: [ 183994, 183995, 183996, 183997, 183998, 183999, 184000 ] },
    { key: "zuid-holland_P2", pathKey: "ZuidHolland", label: "Zuid-Holland", pouleIds: [183853, 183854, 183855, 183856, 183857, 183858 ] },
    { key: "zuid-nederland_P2", pathKey: "ZuidNederland", label: "Zuid Nederland", pouleIds: [184448, 184449, 184450, 184451, 184452, 184453, 184454, 184455,  ] },
    { key: "noord-nederland_P2", pathKey: "NoordOostNederland", label: "Noord+Oost Nederland", pouleIds: [ 184063, 184064, 184065, 184066] },
    {key: "nh_z", label: "Noord-Holland", pouleIds: [ 184951, 184955, 184952, 184953, 184954, 184956, 184957, 184958, 184959, 184960 ] },
    {key: "zh_z", label: "Zuid-Holland", pouleIds: [ 185414, 185415, 185416, 185417, 185418, 185419, 185420, 185421, 185422, 185423, 
                                                       185424, 185425, 185426, 185427, 185428, 185429,   ] },
    {key: "zn_z", label: "Zuid Nederland", pouleIds: [ 185984, 185985, 185986, 185987, 185988    ] },
    {key: "mn_z", label: "Midden Nederland", pouleIds: [184530, 184774, 184775, 184778, 184779, 184780, 184781, 184782, 184783, 184784, 184785, 184786, 184787, 184788] },
    {key: "non_z", label: "Noord/Oost Nederland", pouleIds: [185707, 185708, 185709, 185710, 185711, 185712] }
      ] },
  { key: "MO18", label: "MO18",    displayMode: 'standings',
    defaultPhaseKey: "Periode2",
    defaultGroupKey: "Landelijk_P2",
    phases: [ { key: "Voorcompetitie",  pathKey: "Voor",
                label: "Voorcompetitie",
                groupKeys: [ "bond_top_V", "bond_subtop_V", "midden-nederland_V", "noord-holland_V",
                             "zuid-holland_V", "zuid-nederland_V", "noord-nederland_V" ],
      },
      
      { key: "Periode2", label: "Periode 2", groupKeys: ["Landelijk_P2", "bond_super_P2", "bond_sub_P2", "noord-holland_P2"
        , "midden-nederland_P2", "zuid-holland_P2", "zuid-nederland_P2", "noord-nederland_P2"] }, 
      { key: "Zaal", pathKey: "Zaal", label: "Zaal", groupKeys: [ "mn_z", "nh_z", "zh_z", "zn_z", "non_z"] },

    ]
    , groups: [
    { key: "bond_top_V", label: "Landelijke Topklasse", pouleIds: [ 180867, 180868, 180869, 180870, 180871, 180872, 180873, 180874     ]},
    { key: "bond_subtop_V", label: "Landelijke Subtopklasse"
        , pouleIds: [ 180875,180876,180877,180878,180879, 180880,180881,180882,180883
                    , 180884,180885,180886,180887,180888,180889,180890 ]},
    { key: "midden-nederland_V", label: "Midden Nederland"
      , pouleIds: [ 181114, 181115, 181116, 181117, 181118, 181119, 181120,181121, 181122, 181123,
                    181124, 181125, 181126, 181127, 181128, 181129, 181130,181131, 181132, 181133,
                    181134, 181135, 181136, 181137, 181138, 181139, 181140 ] },
    { key: "noord-holland_V", label: "Noord-Holland"
      , pouleIds: [ 182327, 182328, 182329,
                    182330, 182331, 182332, 182333, 182334, 182335, 182336, 182337, 182338, 182339,
                    182340, 182341, 182342, 182343, 182344, 182345, 182346, 182347, 182348, 182349 ]},
    { key: "zuid-holland_V", label: "Zuid-Holland"
      , pouleIds: [ 181453,181454,181455,181456,181457,181458,181459,181460,181461,
                    181462,181463,181464,181465,181466,181467,181468,181469,181470,
                    181471,181472,181473,181474,181475,181476,181477,181478,181479 ] },
    { key: "zuid-nederland_V", label: "Zuid Nederland"
      , pouleIds: [ 181706, 181707, 181708,
                    181709, 181710,181711,181712,181713,181714,181715,181716,181717,181718,
                    181719,181720,181721,181722,181723,181724,181725,181726,181727,181728,
                    181729,181730,181731,181732,181733,181734,181735,181736,181739,181740,
                    181741,181742,181743,181744  ] },
    { key: "noord-nederland_V", label: "Noord+Oost Nederland"
      , pouleIds: [ 182350, 182351, 182352,
                    182353,182354,182355,182356,182357,182358,182359,182360,182361,182362,182363,
                    182364,182365,182366,182367,182368,182369,182370,182627,182628,182629,182630 ] },

    { key: "Landelijk_P2", pathKey: "Landelijk", label: "Landelijk", pouleIds: [ 183434          , 183435     ]},
    { key: "bond_super_P2", pathKey: "SuperO18", label: "Super O18", pouleIds: [ 183436, 183437, 183438, 183439 ]},
    { key: "bond_sub_P2", pathKey: "Subtopklasse", label: "Subtopklasse", pouleIds: [ 183440, 183441, 183442,183443, 183444, 183445]},
    { key: "noord-holland_P2", pathKey: "NH", label: "Noord-Holland", pouleIds: [ 183416, 183417, 183418, 183419, 183420,
                                  183421, 183422, 183423, 183424, 183425, 183426, 183427, 183428, 183429, 183430, 183431, 183432, 183433 ] },
    { key: "midden-nederland_P2", pathKey: "MiddenNederland", label: "Midden Nederland", 
      pouleIds: [ 183922, 183923, 183924, 183925, 183926, 183927, 183942, 183943, 183944, 183956,
                  184011, 184012, 184013, 184014, 184015, 184016, 184017, 184018, 184019, 184020 ] },
    { key: "zuid-holland_P2", pathKey: "ZuidHolland", label: "Zuid-Holland", 
      pouleIds: [ 183771, 183772, 183773, 183783, 183784, 183785, 183794, 183795, 183796, 183797, 183798, 183799, 183800, 183805,
                  184005, 184006, 184007, 184008, 184009, 184010 ] },
    { key: "zuid-nederland_P2", pathKey: "ZuidNederland", label: "Zuid Nederland", pouleIds: [ 184227, 184228, 184229, 184230,
                  184231, 184232, 184233, 184234, 184235, 184236, 184237, 184238, 184239, 184240,
                  184241, 184242, 184243, 184244, 184245, 184246, 184247, 184248, 184249, 184250, 184251, 184252 ] },
    { key: "noord-nederland_P2", pathKey: "NoordOostNederland", label: "Noord+Oost Nederland", pouleIds: [ 184207, 184208, 184209, 
                                                            184211, 184212, 184213, 184214, 184215, 184216, 184217, 184218, 184219, 184220,
                                                            184221, 184222, 184223, 184224, 184225 ] },
    { key: "mn_z", label: "Midden Nederland", pouleIds: [ 184537, 184538, 184573, 184574, 184575 ] },

    { key: "zn_z", label: "Zuid Nederland", pouleIds: [ 185806,185807, 185808, 185809, 185810, 185811, 185812, 185813, 185814, 185815, 
                          185816, 185817, 185818, 185819, 185820, 185821, 185822, 185823, 185824, 185825, 185826, 185827, 185828 ] },
    {key: "nh_z", label: "Noord-Holland", pouleIds: [ 185091, 185092, 185093, 185094  ] },
    {key: "zh_z", label: "Zuid-Holland", pouleIds: [    ] },
    {key: "non_z", label: "Noord/Oost Nederland", pouleIds: [] }

    ] },
    { key: "jo16", label: "JO16",     displayMode: 'standings',

    phases: [ 
      { key: "Herfst", label: "Herfst", groupKeys: [ "Topklasse", "Subtopklasse", "midden-nederland", "noord-holland", "zuid-holland", "zuid-nederland", "noord-nederland" ] },
      { key: "Zaal", pathKey: "Zaal", label: "Zaal", groupKeys: [ "mn_z", "nh_z", "zh_z", "zn_z", "non_z"] },
    ],
    groups: [
    { key: "Topklasse", label: "Landelijke Topklasse"
      , pouleIds: [ 180931, 180932, 180933, 180934, 180935, 180936, 180937, 180938]},
    { key: "Subtopklasse", label: "Landelijke Subtopklasse"
      , pouleIds: [180939,180940,180941,180942,180943,180944,180945,180946]},
    { key: "midden-nederland", label: "Midden Nederland"
      , pouleIds: [181254,181255,181256,181257,181258,181259,181260,181261,181262, 181371, 181372, 181373    ] },
    { key: "zuid-holland", label: "Zuid-Holland", pouleIds: [ 181434,181435,181436,181437,181438,181439,181440,181441,181442,181443,181444,] },
    { key: "noord-holland", label: "Noord-Holland", pouleIds: [ 182143,182144,182145,182146,182147,182148,182149,182150,182151] },
    { key: "zuid-nederland", label: "Zuid Nederland", pouleIds: [ 181777,181778,181779,181798,181799,181800,181801,181802,181803,181804] },
    { key: "noord-nederland", label: "Noord+Oost Nederland", pouleIds: [ 182555,182556,182557,182558,182559,182560,182561,182562] },
    { key: "zn_z", label: "Zuid Nederland", pouleIds: [ 185993, 185994, 185995, 185996, 185997, 185998, 185999, 186000, 186001, 186002  ] },
    { key: "zh_z", label: "Zuid-Holland", pouleIds: [ 185430, 185431, 185432, 185433  ] },
    { key: "mn_z", label: "Noord-Holland", pouleIds: [  ] },
    { key: "nh_z", label: "Zuid-Holland", pouleIds: [    ] },
    { key: "non_z", label: "Noord/Oost Nederland", pouleIds: [] }

  ] },

  { key: "mo16", label: "MO16",     displayMode: 'standings',
      phases: [ 
      { key: "Herfst", label: "Herfst", groupKeys: [ "Topklasse", "Subtopklasse", "midden-nederland", "noord-holland", "zuid-holland", "zuid-nederland", "noord-nederland" ] },
      { key: "Zaal", pathKey: "Zaal", label: "Zaal", groupKeys: [ "mn_z", "nh_z", "zh_z", "zn_z", "non_z"] },
    ],
    groups: [
    { key: "Topklasse", label: "Landelijke Topklasse"
      , pouleIds: [180891,180892,180893,180894,180895,180896,180897,180898]},
    { key: "Subtopklasse", label: "Landelijke Subtopklasse"
      , pouleIds: [180899,180900,180901,180902,180903,180904,180905,180906] },
    { key: "midden-nederland", label: "Midden Nederland"
      , pouleIds: [ 181141,181142,181143,181144,181145,181146,181147,181148,181149,181150,
                    181151,181152,181153,181154,181155,181156,181157,181158,181159,181160,181161,
                    181162,181163,181164,181165,181166,181167,181374,181375,181376       ] },
    { key: "noord-holland", label: "Noord-Holland", pouleIds: [ 182301,182302,182303,182304,
                    182305,182306,182307,182308,182309,182310,182311,182312,182313,182314,
                    182315,182316,182317,182318,182319,182320,182321,182322,182323,182324,
                    182325,182326] },
    { key: "zuid-holland", label: "Zuid-Holland"
      , pouleIds: [ 181480,181481,181482,181483,181484,181485,181486,181487,181488,
                    181489,181490,181491,181492,181493,181494,181495,181496,181497,181498,181499,
                    181500,181501,181502,181503,181504,181505,181506,181507,181508,181509,181510,181511,181687     ] },
    { key: "zuid-nederland", label: "Zuid Nederland", pouleIds: [ 181749,181750,181751,181752,181758,181759,181760,
                    181761,181762,181763,181764,181765,181766,181767,181768,181769,181770,
                    181771,181772,181773,181774,181775,181776,181780,181781,181782,181783,
                    181784,181785,181786,181787,181788,181789,181790,181791,181792,
                    181793,181794,181795,181796,181797 ] },
    { key: "noord-nederland", label: "Noord+Oost Nederland", pouleIds: [ 182371,182372,182373,182374,
                    182375,182376,182377,182378,182379,182380,182381,182382,182383,182384,
                    182385,182386,182387,182388,182389,182390,182391,182392,182393,182394,
                    182395,182396,182397,182398    ] },

    { key: "mn_z", label: "Midden Nederland", pouleIds: [ 184539, 184540, 184600, 184601, 184602, 184603, 184604, 184605, 184606, 184607, 184608,
                                                          184609, 184610, 184611, 184612, 184613, 184614, 184615, 184616, 184617, 184618, 184619,
                                                          184620, 184621, 184622, 184623, 184624, 184625, 184626, 184627, 184628, 184629, 184630 ] },
    { key: "zn_z", label: "Zuid Nederland", pouleIds: [  ] },
    { key: "zh_z", label: "Zuid-Holland", pouleIds: [ 185213, 185214, 185215, 185216, 185217, 185218, 185219, 185220, 185221, 185222,
                                                        185223, 185224, 185225, 185226, 185227, 185228, 185229, 185230, 185231, 185232,
                                                        185233, 185234, 185235, 185236, 185237, 185238, 185239, 185240, 185241, 185242 ] },
    { key: "nh_z", label: "Noord-Holland", pouleIds: [ 185065, 185066, 185067, 185068, 185069, 185070, 185071, 185072, 185073, 185074,
                                                       185075, 185076, 185077, 185078, 185079, 185080, 185081, 185082, 185083, 185084,
                                                       185085, 185086, 185087, 185088, 185089, 185090,  ] },
    { key: "non_z", label: "Noord/Oost Nederland", pouleIds: [] }

  ] },
    { key: "jo14", label: "JO14",     displayMode: 'standings',
    phases: [ 
      { key: "Herfst", label: "Herfst", groupKeys: [ "midden-nederland", "noord-holland", "zuid-holland", "noord-nederland", "zuid-nederland" ] },
      { key: "Zaal", pathKey: "Zaal", label: "Zaal", groupKeys: [ "mn_z", "nh_z", "zh_z", "zn_z", "non_z"] },
    ],      
    groups: [ 
      { key: "midden-nederland", label: "Midden Nederland", pouleIds: [ 180947,180948,180949,180950 ] },
      { key: "zuid-holland", label: "Zuid Holland", pouleIds: [ 181432,181433, 181704, 181705 ]}, //, 181688, 181689,181690,181691,181692  ]},
      { key: "noord-holland", label: "Noord-Holland", pouleIds: [182129,182130, 182131,182132]}, //182133,182134,182135,182136] },
      { key: "zuid-nederland", label: "Zuid Nederland", pouleIds: [ 181112,181820,181821]},//181830,181831,181832,181851,181852,181853,181858,181859,181860,181861    ] },
      { key: "noord-nederland", label: "Noord+Oost Nederland", pouleIds: [182563, 182564, 182565] }, //, 182566 

      { key: "mn_z", label: "Midden Nederland", pouleIds: [ 184805, 184806, 184807, 184808 ] },
    { key: "zn_z", label: "Zuid Nederland", pouleIds: [ 186002, 186003, 186004, 186005, 186006 ] },
    { key: "zh_z", label: "Zuid-Holland", pouleIds: [ 185446, 185447, 185448, 185449 ] },
    { key: "nh_z", label: "Noord-Holland", pouleIds: [ 184925 , 184926, 184927, 184928  ] },
    { key: "non_z", label: "Noord/Oost Nederland", pouleIds: [185725, 185726, 185727 ] }

    ]},
        { key: "MO14", label: "MO14",     displayMode: 'standings',
    phases: [ 
      { key: "Herfst", label: "Herfst", groupKeys: [ "midden-nederland", "noord-holland", "zuid-holland", "noord-nederland", "zuid-nederland" ] },
      { key: "Zaal", pathKey: "Zaal", label: "Zaal", groupKeys: [ "mn_z", "nh_z", "zh_z", "zn_z", "non_z"] },
    ],      
    groups: [ 
      { key: "midden-nederland", label: "Midden Nederland", pouleIds: [ 180951, 180952, 180953, 180954, 180955 ] },
      { key: "zuid-holland", label: "Zuid Holland", pouleIds: [ 181512, 181513, 181514, 181515, 181516 ]}, 
      { key: "noord-holland", label: "Noord-Holland", pouleIds: [182271, 182272, 182273, 183274, 182275 ]},
      { key: "zuid-nederland", label: "Zuid Nederland", pouleIds: [ 181110, 181111, 181805, 181806, 181807 ]},
      { key: "noord-nederland", label: "Noord+Oost Nederland", pouleIds: [182399, 182400, 182401, 182402, 182403 ] }, 
      { key: "mn_z", label: "Midden Nederland", pouleIds: [ 184631, 184632, 184633, 184634, 184635] },
    { key: "zn_z", label: "Zuid Nederland", pouleIds: [ 185865, 185866, 185867, 185868, 185869 ] },
    { key: "zh_z", label: "Zuid-Holland", pouleIds: [ 185250, 185251, 185252, 185253, 185254 ] },
    { key: "nh_z", label: "Noord-Holland", pouleIds: [ 185038 , 185039, 185040, 185041, 185042, 185043  ] },
    { key: "non_z", label: "Noord/Oost Nederland", pouleIds: [ 185598 , 185600] }
    ]}
];

export function getCategory(key: string): Category | undefined {
  return CATEGORIES.find((c) => c.key === key);
}

export function getGroup(cat: Category, regionKey: string): PouleGroup | undefined {
  return cat.groups.find((g) => g.key === regionKey || g.pathKey === regionKey);
}

export function getPhase(cat: Category, phaseKey: string): PoulePhase | undefined {
  return cat.phases?.find((phase) => phase.key === phaseKey || phase.pathKey === phaseKey);
}

export function getDisplayMode(cat: Category, regionKey?: string): DisplayMode {
  const group = regionKey ? getGroup(cat, regionKey) : undefined;
  return group?.displayMode ?? cat.displayMode ?? "standings";
}

export function getAllPouleIds(cat: Category): number[] {
  return cat.groups.flatMap((g) => g.pouleIds);
}

export function hasRegions(cat: Category): boolean {
  return cat.groups.length > 1;
}