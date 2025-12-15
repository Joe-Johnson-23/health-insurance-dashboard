// Illinois State-Level Data extracted from ACS B27019 files
// Note: Data row 3 in each file is Illinois state-level (GEO_ID: 0400000US17)

export const illinoisUninsuredByEducation = {
  // Column positions: B27019_003E (lessHS total), B27019_007E (lessHS uninsured)
  // B27019_008E (hs total), B27019_012E (hs uninsured)
  // B27019_013E (someCollege total), B27019_017E (someCollege uninsured)
  // B27019_018E (bachelors total), B27019_022E (bachelors uninsured)
  2010: {
    lessHS: { total: 739297, uninsured: 318576 },
    hs: { total: 1719325, uninsured: 429444 },
    someCollege: { total: 2038210, uninsured: 331021 },
    bachelors: { total: 2273480, uninsured: 175400 }
  },
  2011: {
    lessHS: { total: 726671, uninsured: 315105 },
    hs: { total: 1723161, uninsured: 436831 },
    someCollege: { total: 2038557, uninsured: 328325 },
    bachelors: { total: 2300091, uninsured: 168253 }
  },
  2012: {
    lessHS: { total: 697794, uninsured: 295385 },
    hs: { total: 1688335, uninsured: 428895 },
    someCollege: { total: 2055479, uninsured: 336176 },
    bachelors: { total: 2336191, uninsured: 174910 }
  },
  2013: {
    lessHS: { total: 700461, uninsured: 295579 },
    hs: { total: 1668124, uninsured: 406697 },
    someCollege: { total: 2040492, uninsured: 320699 },
    bachelors: { total: 2360060, uninsured: 187190 }
  },
  2014: {
    lessHS: { total: 677869, uninsured: 232505 },
    hs: { total: 1663029, uninsured: 316271 },
    someCollege: { total: 2029817, uninsured: 239684 },
    bachelors: { total: 2395351, uninsured: 130558 }
  },
  2015: {
    lessHS: { total: 664098, uninsured: 189812 },
    hs: { total: 1662292, uninsured: 233599 },
    someCollege: { total: 2016976, uninsured: 164224 },
    bachelors: { total: 2401385, uninsured: 87738 }
  },
  2016: {
    lessHS: { total: 637294, uninsured: 168519 },
    hs: { total: 1597386, uninsured: 206880 },
    someCollege: { total: 2008192, uninsured: 148819 },
    bachelors: { total: 2459867, uninsured: 88791 }
  },
  2017: {
    lessHS: { total: 626597, uninsured: 172670 },
    hs: { total: 1559302, uninsured: 207742 },
    someCollege: { total: 1910438, uninsured: 148163 },
    bachelors: { total: 2396065, uninsured: 90807 }
  },
  2018: {
    lessHS: { total: 592821, uninsured: 151436 },
    hs: { total: 1538145, uninsured: 216146 },
    someCollege: { total: 1880712, uninsured: 149172 },
    bachelors: { total: 2442303, uninsured: 103533 }
  },
  2019: {
    lessHS: { total: 574854, uninsured: 151869 },
    hs: { total: 1514315, uninsured: 219094 },
    someCollege: { total: 1823253, uninsured: 172177 },
    bachelors: { total: 2469884, uninsured: 107846 }
  },
  2021: {
    lessHS: { total: 565689, uninsured: 160613 },
    hs: { total: 1467370, uninsured: 221642 },
    someCollege: { total: 1801281, uninsured: 149827 },
    bachelors: { total: 2535841, uninsured: 107039 }
  },
  2022: {
    lessHS: { total: 545434, uninsured: 149993 },
    hs: { total: 1447168, uninsured: 188712 },
    someCollege: { total: 1747798, uninsured: 136318 },
    bachelors: { total: 2554557, uninsured: 107050 }
  },
  2023: {
    lessHS: { total: 539864, uninsured: 135816 },
    hs: { total: 1459742, uninsured: 185121 },
    someCollege: { total: 1679298, uninsured: 124541 },
    bachelors: { total: 2591623, uninsured: 92998 }
  },
  2024: {
    lessHS: { total: 534317, uninsured: 152605 },
    hs: { total: 1426207, uninsured: 199518 },
    someCollege: { total: 1677146, uninsured: 141580 },
    bachelors: { total: 2678879, uninsured: 105314 }
  }
};

// Illinois coverage breakdown for 2024
export const illinoisCoverageByEducation2024 = {
  lessHS: { 
    total: 534317, 
    private: 226877, 
    public: 166260, 
    uninsured: 152605 
  },
  hs: { 
    total: 1426207, 
    private: 891909, 
    public: 386364, 
    uninsured: 199518 
  },
  someCollege: { 
    total: 1677146, 
    private: 1266320, 
    public: 331363, 
    uninsured: 141580 
  },
  bachelors: { 
    total: 2678879, 
    private: 2447306, 
    public: 173527, 
    uninsured: 105314 
  }
};

// Illinois total coverage trends (all education levels combined)
export const illinoisCoverageTrends = {
  2010: { total: 6770312, private: 4850016, public: 860320, uninsured: 1254441 },
  2011: { total: 6788480, private: 4828543, public: 882453, uninsured: 1248514 },
  2012: { total: 6777799, private: 4836922, public: 885245, uninsured: 1235366 },
  2013: { total: 6769137, private: 4807046, public: 903619, uninsured: 1210165 },
  2014: { total: 6766066, private: 4953916, public: 1068207, uninsured: 919018 },
  2015: { total: 6744751, private: 5080404, public: 1175482, uninsured: 675373 },
  2016: { total: 6702739, private: 5083785, public: 1198700, uninsured: 613009 },
  2017: { total: 6492402, private: 4900528, public: 1152006, uninsured: 619382 },
  2018: { total: 6453981, private: 4864713, public: 1170111, uninsured: 620287 },
  2019: { total: 6382306, private: 4841183, public: 1177627, uninsured: 651796 },
  2021: { total: 6370181, private: 4764328, public: 1232628, uninsured: 639121 },
  2022: { total: 6294957, private: 4705370, public: 1207514, uninsured: 582073 },
  2023: { total: 6270527, private: 4779007, public: 1131947, uninsured: 538476 },
  2024: { total: 6316549, private: 4832412, public: 1057514, uninsured: 599017 }
};

// Education level configuration (same as national)
export const educationLevels = {
  lessHS: { label: 'Less than High School', color: '#ff6b6b' },
  hs: { label: 'High School Graduate', color: '#feca57' },
  someCollege: { label: "Some College / Associate's", color: '#48dbfb' },
  bachelors: { label: "Bachelor's Degree or Higher", color: '#1dd1a1' }
};

// Helper function to calculate rate
export const calculateRate = (numerator, denominator) => {
  return ((numerator / denominator) * 100).toFixed(1);
};

