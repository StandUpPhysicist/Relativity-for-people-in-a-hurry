// story_v6_6.js + II.4's text comes in on a click instead of automatically (v6.7)
// v6.8 (26 Nov 2026): I.3 ends on Amy & Sheldon (the group photo and its name line removed)
window.STORY = {
 "stops": [
  {
   "id": "title",
   "name": "Title",
   "sec": 0,
   "bg": "stills/base1.png",
   "items": [
    {
     "src": "stills/s1_title.png",
     "when": "start"
    }
   ]
  },
  {
   "id": "c1",
   "name": "I · What is science?",
   "sec": 1,
   "bg": "stills/c1.png",
   "items": []
  },
  {
   "id": "g1_1",
   "name": "I.1 · What is Science?",
   "sec": 1,
   "bg": "stills/g1_1.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o1_1_title.png",
     "when": "start"
    },
    {
     "src": "stills/o1_1_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o1_1_s2.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o1_1_s3.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o1_1_s4.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o1_1_s5.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o1_1_s6.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o1_1_s7.png",
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "g1_2",
   "name": "I.2 · But three main pillars!",
   "sec": 1,
   "bg": "stills/g1_2.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o1_2_title.png",
     "when": "start"
    },
    {
     "src": "stills/o1_2_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o1_2_s2.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o1_2_s3.png",
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "g1_3",
   "name": "I.3 · Some of the most well known scientists",
   "sec": 1,
   "bg": "stills/g1_3.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o1_3_title.png",
     "when": "start"
    },
    {
     "src": "stills/o1_3_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o1_3_s1_0.jpg",
     "box": [
      0.36185,
      0.21759,
      0.27631,
      0.59259
     ],
     "fade": 600,
     "anim": "fly",
     "when": "click",
     "with": true,
     "grp": "pic"
    },
    {
     "src": "stills/o1_3_name1.png",
     "fade": 600,
     "when": "click",
     "grp": "pic"
    },
    {
     "src": "stills/o1_3_s2_0.jpg",
     "box": [
      0.3758,
      0.21759,
      0.24839,
      0.59259
     ],
     "fade": 600,
     "anim": "fly",
     "when": "click",
     "grp": "pic",
     "kill": [
      "pic"
     ]
    },
    {
     "src": "stills/o1_3_name2.png",
     "fade": 600,
     "when": "click",
     "grp": "pic"
    },
    {
     "src": "stills/o1_3_s3_0.jpg",
     "box": [
      0.38889,
      0.21759,
      0.22222,
      0.59259
     ],
     "fade": 600,
     "anim": "fly",
     "when": "click",
     "grp": "pic",
     "kill": [
      "pic"
     ]
    },
    {
     "src": "stills/o1_3_name3.png",
     "fade": 600,
     "when": "click",
     "grp": "pic"
    },
    {
     "src": "stills/o1_3_s4_0.jpg",
     "box": [
      0.25438,
      0.21759,
      0.49123,
      0.59259
     ],
     "fade": 600,
     "anim": "fly",
     "when": "click",
     "grp": "pic",
     "kill": [
      "pic"
     ]
    },
    {
     "src": "stills/o1_3_name4.png",
     "fade": 600,
     "when": "click",
     "grp": "pic"
    }
   ]
  },
  {
   "id": "c2",
   "name": "II · Why should you care?",
   "sec": 2,
   "bg": "stills/c2.png",
   "items": []
  },
  {
   "id": "g2_1",
   "name": "II.1 · Columbus v/s Indians",
   "sec": 2,
   "bg": "stills/g2_1.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o2_1_title.png",
     "when": "start"
    },
    {
     "src": "stills/o2_1_a0.jpg",
     "box": [
      0.25887,
      0.11957,
      0.48225,
      0.72178
     ],
     "when": "auto",
     "delay": 450,
     "fade": 1300
    },
    {
     "src": "stills/o2_1_late.png",
     "when": "auto",
     "delay": 450,
     "fade": 1300
    }
   ]
  },
  {
   "id": "g2_2",
   "name": "II.2 · A Mathematician’s Lament",
   "sec": 2,
   "bg": "stills/g2_2.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o2_2_title.png",
     "when": "start"
    },
    {
     "src": "stills/o2_2_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_2_s2_0.png",
     "box": [
      0.64797,
      0.33537,
      0.27067,
      0.48119
     ],
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "g2_3",
   "name": "II.3 · It is fun!!",
   "sec": 2,
   "bg": "stills/g2_3.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o2_3_title.png",
     "when": "start"
    },
    {
     "src": "stills/o2_3_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_3_s2.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_3_s3.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_3_s4.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_3_s5.png",
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "g2_4",
   "name": "II.4 · It helped build AI",
   "sec": 2,
   "bg": "stills/g2_4.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o2_4_title_v6_4.png",
     "when": "start"
    },
    {
     "src": "stills/o2_4_late.png",
     "fade": 1300,
     "when": "click"
    }
   ]
  },
  {
   "id": "g2_5",
   "name": "II.5 · But most importantly ...",
   "sec": 2,
   "bg": "stills/g2_5.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o2_5_title.png",
     "when": "start"
    },
    {
     "src": "stills/o2_5_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_5_s2.png",
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "g2_6",
   "name": "II.6 · We need Math Now!",
   "sec": 2,
   "bg": "stills/g2_6.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o2_6_title.png",
     "when": "start"
    },
    {
     "src": "stills/o2_6_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_6_s2.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_6_s2_1.png",
     "box": [
      0.15584,
      0.43379,
      0.13197,
      0.08021
     ],
     "fade": 600,
     "when": "click",
     "with": true
    },
    {
     "src": "stills/o2_6_s3.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_6_s3_1.png",
     "box": [
      0.15584,
      0.60044,
      0.25492,
      0.14062
     ],
     "fade": 600,
     "when": "click",
     "with": true
    }
   ]
  },
  {
   "id": "g2_7",
   "name": "II.7 · iii) y = mx (manimation)",
   "sec": 2,
   "bg": "stills/g2_7.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o2_7_title.png",
     "when": "start"
    },
    {
     "src": "stills/o2_7_s0.png",
     "fade": 600,
     "when": "click"
    },
    {
     "video": "media/lec_YEqualsMX_v2",
     "box": [
      0.11359,
      0.11957,
      0.77282,
      0.77282
     ],
     "when": "click",
     "with": true
    }
   ]
  },
  {
   "id": "g2_8",
   "name": "II.8 · The fun problem",
   "sec": 2,
   "bg": "stills/g2_8.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o2_8_title.png",
     "when": "start"
    },
    {
     "src": "stills/o2_8_a0.png",
     "box": [
      0.28895,
      0.11957,
      0.4221,
      0.72178
     ],
     "when": "auto",
     "delay": 450,
     "fade": 1300
    },
    {
     "src": "stills/o2_8_late.png",
     "when": "auto",
     "delay": 450,
     "fade": 1300
    }
   ]
  },
  {
   "id": "g2_9",
   "name": "II.9 · Cat, desk and turtle (manimation)",
   "sec": 2,
   "bg": "stills/g2_9.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o2_9_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_CatDeskTurtle",
     "box": [
      0.11359,
      0.11957,
      0.77282,
      0.77282
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g2_10",
   "name": "II.10 · It’s not all sunshine and rainbows though",
   "sec": 2,
   "bg": "stills/g2_10.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o2_10_title.png",
     "when": "start"
    },
    {
     "src": "stills/o2_10_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_10_s1_0.png",
     "box": [
      0.0675,
      0.29892,
      0.07382,
      0.13123
     ],
     "fade": 600,
     "when": "click",
     "with": true
    },
    {
     "src": "stills/o2_10_s2.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_10_s2_0.png",
     "box": [
      0.0675,
      0.49286,
      0.07382,
      0.13123
     ],
     "fade": 600,
     "when": "click",
     "with": true
    },
    {
     "src": "stills/o2_10_s3.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o2_10_s3_0.png",
     "box": [
      0.0675,
      0.68679,
      0.07382,
      0.13123
     ],
     "fade": 600,
     "when": "click",
     "with": true
    }
   ]
  },
  {
   "id": "c3",
   "name": "III · Case in point: Relativity",
   "sec": 3,
   "bg": "stills/c3.png",
   "items": []
  },
  {
   "id": "g3_1",
   "name": "III.1 · The train (video)",
   "sec": 3,
   "bg": "stills/g3_1.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o3_1_title.png",
     "when": "start"
    },
    {
     "src": "stills/o3_1_s0.png",
     "fade": 600,
     "when": "click"
    },
    {
     "video": "media/lec_Train_Relativity",
     "box": [
      0.13328,
      0.11957,
      0.73345,
      0.73345
     ],
     "audio": true,
     "when": "click",
     "with": true
    }
   ]
  },
  {
   "id": "g3_2",
   "name": "III.2 · Light is our protagonist!",
   "sec": 3,
   "bg": "stills/g3_2.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o3_2_title.png",
     "when": "start"
    },
    {
     "src": "stills/o3_2_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o3_2_s2.png",
     "fade": 600,
     "when": "click"
    },
    {
     "video": "media/lec_aether_screen",
     "box": [
      0.25536,
      0.40099,
      0.27802,
      0.42286
     ],
     "audio": true,
     "when": "click",
     "with": true
    },
    {
     "src": "stills/o3_2_s3_0.gif",
     "box": [
      0.59079,
      0.40099,
      0.15385,
      0.42286
     ],
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "g3_3",
   "name": "III.3 · Speed of light is constant.",
   "sec": 3,
   "bg": "stills/g3_3.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o3_3_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_SpeedOfLight_clean",
     "box": [
      0.16098,
      0.21581,
      0.67804,
      0.67804
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g3_4",
   "name": "III.4 · Let’s build our world",
   "sec": 3,
   "bg": "stills/g3_4.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o3_4_title.png",
     "when": "start"
    },
    {
     "src": "stills/o3_4_s0.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o3_4_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o3_4_s2.png",
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "g3_5",
   "name": "III.5 · The ‘me’ frame (manimation)",
   "sec": 3,
   "bg": "stills/g3_5.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o3_5_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_meframe",
     "box": [
      0.03333,
      0.03496,
      0.93333,
      0.93333
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g3_6",
   "name": "III.6 · Let’s build a ‘you’ in my world.",
   "sec": 3,
   "bg": "stills/g3_6.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o3_6_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_you",
     "box": [
      0.16098,
      0.21581,
      0.67804,
      0.67804
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g3_7",
   "name": "III.7 · Let’s make you do something now.",
   "sec": 3,
   "bg": "stills/g3_7.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o3_7_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_movingyou",
     "box": [
      0.16098,
      0.21581,
      0.67804,
      0.67804
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g3_8",
   "name": "III.8 · But… light is our protagonist!",
   "sec": 3,
   "bg": "stills/g3_8.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o3_8_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_fullyou",
     "box": [
      0.16098,
      0.21581,
      0.67804,
      0.67804
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g3_9",
   "name": "III.9 · So what now?",
   "sec": 3,
   "bg": "stills/g3_9.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o3_9_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_Simultaneity_v11b",
     "box": [
      0.16098,
      0.21581,
      0.67804,
      0.67804
     ],
     "audio": true,
     "when": "click"
    }
   ]
  },
  {
   "id": "c4",
   "name": "IV · Let’s have some fun now!",
   "sec": 4,
   "bg": "stills/c4.png",
   "items": []
  },
  {
   "id": "g4_1",
   "name": "IV.1 · Craziness doesn’t end here!",
   "sec": 4,
   "bg": "stills/g4_1.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_1_title.png",
     "when": "start"
    },
    {
     "src": "stills/o4_1_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o4_1_s2.png",
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "g4_2",
   "name": "IV.2 · Popular examples:",
   "sec": 4,
   "bg": "stills/g4_2.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_2_title.png",
     "when": "start"
    },
    {
     "src": "stills/o4_2_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o4_2_s2.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o4_2_s2_1.jpg",
     "box": [
      0.54954,
      0.25446,
      0.4019,
      0.55554
     ],
     "fade": 600,
     "when": "click",
     "with": true
    },
    {
     "src": "stills/o4_2_s3.png",
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "g4_3",
   "name": "IV.3 · Pole and barn: before",
   "sec": 4,
   "bg": "stills/g4_3.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_3_title.png",
     "when": "start"
    },
    {
     "src": "stills/o4_3_a0.png",
     "box": [
      0.11359,
      0.11957,
      0.77282,
      0.77282
     ],
     "when": "auto",
     "delay": 450,
     "fade": 1300
    }
   ]
  },
  {
   "id": "g4_4",
   "name": "IV.4 · Pole and barn: inside",
   "sec": 4,
   "bg": "stills/g4_4.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_4_title.png",
     "when": "start"
    },
    {
     "src": "stills/o4_4_a0.png",
     "box": [
      0.11359,
      0.11957,
      0.77282,
      0.77282
     ],
     "when": "auto",
     "delay": 450,
     "fade": 1300
    }
   ]
  },
  {
   "id": "g4_5",
   "name": "IV.5 · Pole and barn: classical",
   "sec": 4,
   "bg": "stills/g4_5.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_5_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_PoleBarn_classical",
     "box": [
      0.11359,
      0.11957,
      0.77282,
      0.77282
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g4_6",
   "name": "IV.6 · Pole and barn: spacetime",
   "sec": 4,
   "bg": "stills/g4_6.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_6_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_PoleBarnSpacetime",
     "box": [
      0.11359,
      0.11957,
      0.77282,
      0.77282
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g4_7",
   "name": "IV.7 · Pole and barn: barn’s view",
   "sec": 4,
   "bg": "stills/g4_7.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_7_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_PoleBarn_relativistic_barn",
     "box": [
      0.11359,
      0.11957,
      0.77282,
      0.77282
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g4_8",
   "name": "IV.8 · Pole and barn: runner’s view",
   "sec": 4,
   "bg": "stills/g4_8.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_8_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_PoleBarn_relativistic_runner",
     "box": [
      0.11359,
      0.11957,
      0.77282,
      0.77282
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g4_9",
   "name": "IV.9 · Mirror Universes",
   "sec": 4,
   "bg": "stills/g4_9.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_9_title.png",
     "when": "start"
    },
    {
     "src": "stills/o4_9_s1.png",
     "fade": 600,
     "when": "click"
    },
    {
     "src": "stills/o4_9_s2_0.png",
     "box": [
      0.50315,
      0.24059,
      0.37985,
      0.60513
     ],
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "g4_10",
   "name": "IV.10 · We actually use it now!",
   "sec": 4,
   "bg": "stills/g4_10.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_10_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_Penrose_v2",
     "box": [
      0.16098,
      0.21581,
      0.67804,
      0.67804
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g4_11",
   "name": "IV.11 · And math gives us…",
   "sec": 4,
   "bg": "stills/g4_11.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_11_title.png",
     "when": "start"
    },
    {
     "video": "media/lec_ExtremalRN",
     "box": [
      0.16098,
      0.21581,
      0.67804,
      0.67804
     ],
     "when": "click"
    }
   ]
  },
  {
   "id": "g4_12",
   "name": "IV.12 · What does this mean for us?",
   "sec": 4,
   "bg": "stills/g4_12.png",
   "zoom": 0.9,
   "items": [
    {
     "src": "stills/o4_12_title.png",
     "when": "start"
    },
    {
     "src": "stills/o4_12_s1.png",
     "fade": 600,
     "when": "click"
    }
   ]
  },
  {
   "id": "p5",
   "name": "V · Now what? (Philosophy time!)",
   "sec": 5,
   "bg": "stills/bg3.png",
   "zoom": 1.005,
   "items": [
    {
     "src": "stills/o5_card_label.png",
     "when": "auto",
     "delay": 600,
     "fade": 1100,
     "grp": "t5"
    },
    {
     "src": "stills/o5_card_title.png",
     "when": "auto",
     "delay": 1500,
     "fade": 1300,
     "grp": "t5"
    },
    {
     "src": "stills/o5_kicker.png",
     "when": "click",
     "grp": "kick",
     "kill": [
      "t5"
     ]
    },
    {
     "src": "stills/o5_35_title.png",
     "when": "click",
     "grp": "s35",
     "with": true
    },
    {
     "src": "stills/o5_35_s1.png",
     "fade": 600,
     "when": "click",
     "grp": "s35"
    },
    {
     "src": "stills/o5_36_s0.png",
     "fade": 600,
     "when": "click",
     "grp": "s36",
     "kill": [
      "s35"
     ]
    },
    {
     "src": "stills/o5_36_s1.png",
     "fade": 600,
     "when": "click",
     "grp": "s36"
    },
    {
     "src": "stills/o5_36_s2.png",
     "fade": 600,
     "when": "click",
     "grp": "s36"
    },
    {
     "src": "stills/o5_36_s3.png",
     "fade": 600,
     "when": "click",
     "grp": "s36"
    },
    {
     "src": "stills/o5_36_s4.png",
     "fade": 600,
     "when": "click",
     "grp": "s36"
    },
    {
     "src": "stills/o5_37_s0.png",
     "fade": 600,
     "when": "click",
     "grp": "s37",
     "kill": [
      "s36"
     ]
    },
    {
     "src": "stills/o5_37_s1.png",
     "fade": 600,
     "when": "click",
     "grp": "s37"
    }
   ]
  },
  {
   "id": "final",
   "name": "Final",
   "sec": 6,
   "bg": "stills/final_med.png",
   "items": []
  }
 ],
 "clips": [
  "hop1",
  "x1",
  "t1_1",
  "t1_2",
  "l1",
  "x2",
  "t2_1",
  "t2_2",
  "t2_3",
  "t2_4",
  "t2_5",
  "t2_6",
  "t2_7",
  "t2_8",
  "t2_9",
  "l2",
  "x3",
  "t3_1",
  "t3_2",
  "t3_3",
  "t3_4",
  "t3_5",
  "t3_6",
  "t3_7",
  "t3_8",
  "l3",
  "x4",
  "t4_1",
  "t4_2",
  "t4_3",
  "t4_4",
  "t4_5",
  "t4_6",
  "t4_7",
  "t4_8",
  "t4_9",
  "t4_10",
  "t4_11",
  "l4",
  "hop4"
 ],
 "ends": [
  "low",
  "med",
  "high"
 ],
 "twinkles": [
  {
   "clip": "hop1",
   "at": 7.0,
   "dur": 4.0,
   "x": 0.19,
   "y": 0.2
  },
  {
   "clip": "t2_6",
   "lead": 1.0,
   "dur": 4.0,
   "x": 0.248,
   "y": 0.77
  },
  {
   "clip": "t3_6",
   "lead": 1.0,
   "dur": 4.0,
   "x": 0.887,
   "y": 0.275
  },
  {
   "clip": "t4_6",
   "lead": 1.0,
   "dur": 4.0,
   "x": 0.5,
   "y": 0.284
  }
 ]
};
