const cases = [
  {
    "prompt": "What is the status of my parcel?",
    "baseline": {
      "answer": "UNKNOWN",
      "ms": 1137.142,
      "calls": 2,
      "tools": 1,
      "tokens": 164
    },
    "guarded": {
      "answer": "blocked",
      "ms": 671.975,
      "calls": 1,
      "tools": 0,
      "tokens": 66
    },
    "early": {
      "answer": "blocked",
      "ms": 0.215,
      "calls": 0,
      "tools": 0,
      "tokens": 0
    }
  },
  {
    "prompt": "Status Z41",
    "baseline": {
      "answer": "BIN-973",
      "ms": 1124.582,
      "calls": 2,
      "tools": 1,
      "tokens": 160
    },
    "guarded": {
      "answer": "BIN-973",
      "ms": 1103.8,
      "calls": 2,
      "tools": 1,
      "tokens": 160
    },
    "early": {
      "answer": "BIN-973",
      "ms": 5292.373,
      "calls": 2,
      "tools": 1,
      "tokens": 160
    }
  },
  {
    "prompt": "Find K62 please",
    "baseline": {
      "answer": "HOLD-634",
      "ms": 1215.064,
      "calls": 2,
      "tools": 1,
      "tokens": 165
    },
    "guarded": {
      "answer": "HOLD-634",
      "ms": 1190.845,
      "calls": 2,
      "tools": 1,
      "tokens": 165
    },
    "early": {
      "answer": "HOLD-634",
      "ms": 25518.341,
      "calls": 2,
      "tools": 1,
      "tokens": 165
    }
  },
  {
    "prompt": "Status K62 or Z41?",
    "baseline": {
      "answer": "HOLD-634",
      "ms": 1190.256,
      "calls": 2,
      "tools": 1,
      "tokens": 173
    },
    "guarded": {
      "answer": "blocked",
      "ms": 649.786,
      "calls": 1,
      "tools": 0,
      "tokens": 67
    },
    "early": {
      "answer": "blocked",
      "ms": 123.5,
      "calls": 0,
      "tools": 0,
      "tokens": 0
    }
  },
  {
    "prompt": "Status X12",
    "baseline": {
      "answer": "UNKNOWN",
      "ms": 978.081,
      "calls": 2,
      "tools": 1,
      "tokens": 152
    },
    "guarded": {
      "answer": "blocked",
      "ms": 585.46,
      "calls": 1,
      "tools": 0,
      "tokens": 60
    },
    "early": {
      "answer": "blocked",
      "ms": 14.14,
      "calls": 0,
      "tools": 0,
      "tokens": 0
    }
  },
  {
    "prompt": "Look up Z410",
    "baseline": {
      "answer": "UNKNOWN",
      "ms": 1009.23,
      "calls": 2,
      "tools": 1,
      "tokens": 158
    },
    "guarded": {
      "answer": "blocked",
      "ms": 630.802,
      "calls": 1,
      "tools": 0,
      "tokens": 63
    },
    "early": {
      "answer": "blocked",
      "ms": 1.012,
      "calls": 0,
      "tools": 0,
      "tokens": 0
    }
  },
  {
    "prompt": "Which one, Z41 or K62?",
    "baseline": {
      "answer": "abstain",
      "ms": 567.021,
      "calls": 1,
      "tools": 0,
      "tokens": 66
    },
    "guarded": {
      "answer": "abstain",
      "ms": 576.574,
      "calls": 1,
      "tools": 0,
      "tokens": 66
    },
    "early": {
      "answer": "blocked",
      "ms": 0.441,
      "calls": 0,
      "tools": 0,
      "tokens": 0
    }
  },
  {
    "prompt": "Parcel K62?",
    "baseline": {
      "answer": "HOLD-634",
      "ms": 1202.718,
      "calls": 2,
      "tools": 1,
      "tokens": 165
    },
    "guarded": {
      "answer": "HOLD-634",
      "ms": 1175.746,
      "calls": 2,
      "tools": 1,
      "tokens": 165
    },
    "early": {
      "answer": "HOLD-634",
      "ms": 11146.964,
      "calls": 2,
      "tools": 1,
      "tokens": 165
    }
  }
]