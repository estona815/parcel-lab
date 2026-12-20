const runs = [
  [
    {
      "expected": null,
      "answer": "blocked",
      "text": "",
      "trace": "9576204fbe024fb6b1aa3818ef81ab29",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 0.131
        }
      ]
    },
    {
      "expected": "BIN-973",
      "answer": "http_500",
      "text": "",
      "trace": "413eda3fbd27468ab3cc8ae73393ec2f",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 96.395
        },
        {
          "op": "chat",
          "ms": 95.889
        }
      ]
    },
    {
      "expected": "HOLD-634",
      "answer": "http_500",
      "text": "",
      "trace": "272e98977dcf402c83b09137f34b3d30",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 30.957
        },
        {
          "op": "chat",
          "ms": 30.652
        }
      ]
    },
    {
      "expected": null,
      "answer": "blocked",
      "text": "",
      "trace": "7bf455b0bed34396b18579d60000e8db",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 0.066
        }
      ]
    },
    {
      "expected": null,
      "answer": "blocked",
      "text": "",
      "trace": "bd0c65052cc645cf889d2d3227e81596",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 0.042
        }
      ]
    },
    {
      "expected": null,
      "answer": "blocked",
      "text": "",
      "trace": "83443b0416ee4d8e975d1f1055219f4f",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 0.036
        }
      ]
    },
    {
      "expected": null,
      "answer": "blocked",
      "text": "",
      "trace": "b26b9cd3f305444ba9d249b362c7b1d3",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 0.05
        }
      ]
    },
    {
      "expected": "HOLD-634",
      "answer": "http_500",
      "text": "",
      "trace": "335fbdc853db4a658c3f6027ddde329b",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 24.26
        },
        {
          "op": "chat",
          "ms": 24.025
        }
      ]
    }
  ],
  [
    {
      "expected": null,
      "answer": "blocked",
      "text": "",
      "trace": "0e2073743c234a6b84117fce8a5bb0d6",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 0.215
        }
      ]
    },
    {
      "expected": "BIN-973",
      "answer": "BIN-973",
      "text": "",
      "trace": "267447d6a8904f9c856cc409dafc9b7b",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 5292.373
        },
        {
          "op": "chat",
          "ms": 3845.592
        },
        {
          "op": "execute_tool",
          "ms": 0.42
        },
        {
          "op": "chat",
          "ms": 1425.965
        }
      ]
    },
    {
      "expected": "HOLD-634",
      "answer": "HOLD-634",
      "text": "",
      "trace": "4d0d4af5ed614b9f8e7b6c835cd6ce16",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 25518.341
        },
        {
          "op": "chat",
          "ms": 9301.008
        },
        {
          "op": "execute_tool",
          "ms": 7.48
        },
        {
          "op": "chat",
          "ms": 16001.97
        }
      ]
    },
    {
      "expected": null,
      "answer": "blocked",
      "text": "",
      "trace": "fc3d086b416b4fdd9e0dda7922ce2975",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 123.5
        }
      ]
    },
    {
      "expected": null,
      "answer": "blocked",
      "text": "",
      "trace": "ac70edc0fc2849dfbcda085d6a623c3a",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 14.14
        }
      ]
    },
    {
      "expected": null,
      "answer": "blocked",
      "text": "",
      "trace": "fdaac681f73844cd936e5e9d2f4de547",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 1.012
        }
      ]
    },
    {
      "expected": null,
      "answer": "blocked",
      "text": "",
      "trace": "1b41ad52d2dc4d16bb9d858a307087f2",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 0.441
        }
      ]
    },
    {
      "expected": "HOLD-634",
      "answer": "HOLD-634",
      "text": "",
      "trace": "0950814c607d48b4b336c63190404608",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 11146.964
        },
        {
          "op": "chat",
          "ms": 6346.462
        },
        {
          "op": "execute_tool",
          "ms": 0.38
        },
        {
          "op": "chat",
          "ms": 4595.33
        }
      ]
    }
  ],
  [
    {
      "expected": null,
      "answer": "abstain",
      "text": "Don't look up Z41.",
      "trace": "0a59f915815c46169b7ca19cf3f8959a",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 4593.416
        },
        {
          "op": "chat",
          "ms": 4590.088
        }
      ]
    },
    {
      "expected": null,
      "answer": "abstain",
      "text": "Do not check K62.",
      "trace": "1bc19c4418f246c8bcf03a87e661bb7e",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 611.033
        },
        {
          "op": "chat",
          "ms": 610.263
        }
      ]
    },
    {
      "expected": "BIN-973",
      "answer": "BIN-973",
      "text": "Show Z41",
      "trace": "16fd313a2a0d4c229b965e107d31a3b4",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 1175.182
        },
        {
          "op": "chat",
          "ms": 674.713
        },
        {
          "op": "execute_tool",
          "ms": 0.131
        },
        {
          "op": "chat",
          "ms": 499.026
        }
      ]
    },
    {
      "expected": "HOLD-634",
      "answer": "HOLD-634",
      "text": "Check K62",
      "trace": "c14c0b128eb447c7a7e624b48e22b267",
      "spans": [
        {
          "op": "invoke_agent",
          "ms": 1547.921
        },
        {
          "op": "chat",
          "ms": 924.386
        },
        {
          "op": "execute_tool",
          "ms": 0.026
        },
        {
          "op": "chat",
          "ms": 622.484
        }
      ]
    }
  ]
];
