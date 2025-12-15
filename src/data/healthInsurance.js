// Data extracted from ACS B27019 files (25/26-64 age group)
export const uninsuredByEducation = {
  2010: {
    lessHS: { total: 19773017, uninsured: 8580466 },
    hs: { total: 43459490, uninsured: 10964681 },
    someCollege: { total: 49222864, uninsured: 8679775 },
    bachelors: { total: 48654933, uninsured: 3798093 }
  },
  2011: {
    lessHS: { total: 19555123, uninsured: 8489445 },
    hs: { total: 43629831, uninsured: 11208946 },
    someCollege: { total: 49680488, uninsured: 8955639 },
    bachelors: { total: 49458102, uninsured: 3977934 }
  },
  2012: {
    lessHS: { total: 19148757, uninsured: 8254803 },
    hs: { total: 43139557, uninsured: 11071664 },
    someCollege: { total: 50122968, uninsured: 9101755 },
    bachelors: { total: 50422384, uninsured: 4059292 }
  },
  2013: {
    lessHS: { total: 19143298, uninsured: 8144608 },
    hs: { total: 42919324, uninsured: 10893007 },
    someCollege: { total: 50082005, uninsured: 9019341 },
    bachelors: { total: 51394665, uninsured: 4177703 }
  },
  2014: {
    lessHS: { total: 18982513, uninsured: 6922519 },
    hs: { total: 43174265, uninsured: 8982009 },
    someCollege: { total: 50131498, uninsured: 6943384 },
    bachelors: { total: 52482990, uninsured: 3194564 }
  },
  2015: {
    lessHS: { total: 18933565, uninsured: 5925769 },
    hs: { total: 43321850, uninsured: 7426363 },
    someCollege: { total: 50091359, uninsured: 5402571 },
    bachelors: { total: 53603026, uninsured: 2495176 }
  },
  2016: {
    lessHS: { total: 18661793, uninsured: 5555014 },
    hs: { total: 42870117, uninsured: 6800827 },
    someCollege: { total: 50100043, uninsured: 5011682 },
    bachelors: { total: 54879028, uninsured: 2305086 }
  },
  2017: {
    lessHS: { total: 17683229, uninsured: 5213119 },
    hs: { total: 42060215, uninsured: 6748284 },
    someCollege: { total: 48431898, uninsured: 4969480 },
    bachelors: { total: 54869604, uninsured: 2485162 }
  },
  2018: {
    lessHS: { total: 17288335, uninsured: 5123762 },
    hs: { total: 41620997, uninsured: 6806056 },
    someCollege: { total: 48379830, uninsured: 5176412 },
    bachelors: { total: 56097663, uninsured: 2673754 }
  },
  2019: {
    lessHS: { total: 16956174, uninsured: 5188207 },
    hs: { total: 41667580, uninsured: 7152390 },
    someCollege: { total: 47622859, uninsured: 5289706 },
    bachelors: { total: 57073504, uninsured: 2791957 }
  },
  2021: {
    lessHS: { total: 16333161, uninsured: 4954218 },
    hs: { total: 40989499, uninsured: 6783556 },
    someCollege: { total: 46867417, uninsured: 4922096 },
    bachelors: { total: 60955813, uninsured: 2822289 }
  },
  2022: {
    lessHS: { total: 15909475, uninsured: 4570102 },
    hs: { total: 40582617, uninsured: 6333345 },
    someCollege: { total: 46296253, uninsured: 4429477 },
    bachelors: { total: 62078245, uninsured: 2719560 }
  },
  2023: {
    lessHS: { total: 15832243, uninsured: 4479329 },
    hs: { total: 40436683, uninsured: 6084732 },
    someCollege: { total: 45867017, uninsured: 4327721 },
    bachelors: { total: 63355296, uninsured: 2765154 }
  },
  2024: {
    lessHS: { total: 15848936, uninsured: 4478658 },
    hs: { total: 40630857, uninsured: 6278327 },
    someCollege: { total: 45640935, uninsured: 4388477 },
    bachelors: { total: 65432615, uninsured: 2943693 }
  }
};

// Coverage breakdown data for 2024
export const coverageByEducation2024 = {
  lessHS: { total: 15848936, private: 6442273, public: 5563495, uninsured: 4478658 },
  hs: { total: 40630857, private: 25345313, public: 10862128, uninsured: 6278327 },
  someCollege: { total: 45640935, private: 34204556, public: 9463501, uninsured: 4388477 },
  bachelors: { total: 65432615, private: 58988479, public: 5514047, uninsured: 2943693 }
};

// Insurance type trends over time (all education levels combined)
export const coverageTrends = {
  2010: { total: 161110304, private: 112655286, public: 21650292, uninsured: 32023015 },
  2011: { total: 162323544, private: 112260108, public: 22731997, uninsured: 32630964 },
  2012: { total: 162833666, private: 112372859, public: 23425677, uninsured: 32486555 },
  2013: { total: 163539292, private: 112872418, public: 23804642, uninsured: 32234659 },
  2014: { total: 164771266, private: 117213800, public: 27182524, uninsured: 26042476 },
  2015: { total: 165949800, private: 120714582, public: 30021891, uninsured: 21249879 },
  2016: { total: 166510981, private: 122075654, public: 31213680, uninsured: 19672609 },
  2017: { total: 163044946, private: 119397068, public: 31209515, uninsured: 19416045 },
  2018: { total: 163386825, private: 119260954, public: 31346084, uninsured: 19779984 },
  2019: { total: 163320117, private: 119569713, public: 32270144, uninsured: 18422260 },
  2021: { total: 165145890, private: 120859291, public: 35532042, uninsured: 17482159 },
  2022: { total: 164866590, private: 120010749, public: 36596339, uninsured: 17652324 },
  2023: { total: 165491239, private: 120041840, public: 36693479, uninsured: 17612137 },
  2024: { total: 167553343, private: 124980621, public: 31403171, uninsured: 18089155 }
};

// Education level configuration
export const educationLevels = {
  lessHS: { label: 'Less than High School', color: '#ff6b6b' },
  hs: { label: 'High School Graduate', color: '#feca57' },
  someCollege: { label: "Some College / Associate's", color: '#48dbfb' },
  bachelors: { label: "Bachelor's Degree or Higher", color: '#1dd1a1' }
};

// Helper function to calculate uninsured rate
export const calculateRate = (uninsured, total) => {
  return ((uninsured / total) * 100).toFixed(1);
};

