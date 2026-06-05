export const snapshot = {
  platform: "Power BI",
  title: "Power BI Executive Trust Monitor",
  domain: "BI trust and reporting",
  boardQuestion: "Which Power BI executive reports are stale, under-owned, or unsafe for board distribution?",
  liveSurface: "https://powerbi.kineticgain.com/",
  signals: [
  {
    "Confidence": 92,
    "Owner": "BI platform",
    "Recoverable": 0,
    "Severity": 85,
    "Action": "Block board export until refresh and owner proof pass",
    "Name": "Board dashboard stale refresh",
    "Area": "freshness"
  },
  {
    "Confidence": 84,
    "Owner": "Analytics engineering",
    "Recoverable": 9000,
    "Severity": 72,
    "Action": "Tune gateway and model refresh schedule",
    "Name": "Gateway pressure on finance model",
    "Area": "reliability"
  },
  {
    "Confidence": 80,
    "Owner": "Data governance",
    "Recoverable": 0,
    "Severity": 66,
    "Action": "Certify model and attach metric definition evidence",
    "Name": "Uncertified semantic model",
    "Area": "trust"
  }
]
};
