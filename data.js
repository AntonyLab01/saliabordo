var APP_DATA = {
  "scenes": [
    {
      "id": "0-centrale",
      "name": "Centrale",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3880,
      "initialViewParameters": {
        "yaw": 1.529604537457625,
        "pitch": 0.42845930459197135,
        "fov": 1.306075832163799
      },
      "linkHotspots": [
        {
          "yaw": -0.6303972654683427,
          "pitch": 0.19358868572838972,
          "rotation": 0,
          "target": "1-guidatore"
        },
        {
          "yaw": -2.6850276488460807,
          "pitch": 0.10245747066539224,
          "rotation": 0,
          "target": "2-passeggero"
        },
        {
          "yaw": -1.6404708784873012,
          "pitch": 0.2376807081305703,
          "rotation": 0,
          "target": "3-posteriore"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.5424177328879853,
          "pitch": 0.2204132213635024,
          "title": "Display MMI",
          "text": "Schermo multifunzione digitale"
        }
      ]
    },
    {
      "id": "1-guidatore",
      "name": "Guidatore",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3880,
      "initialViewParameters": {
        "yaw": 2.254070226392437,
        "pitch": 0.40802697112779995,
        "fov": 1.306075832163799
      },
      "linkHotspots": [
        {
          "yaw": -2.2322622435320554,
          "pitch": 0.10858538747877589,
          "rotation": 0,
          "target": "2-passeggero"
        },
        {
          "yaw": -2.495386169710784,
          "pitch": 0.8122150754782496,
          "rotation": 0,
          "target": "0-centrale"
        },
        {
          "yaw": -1.7110592702731644,
          "pitch": 0.06293573215015513,
          "rotation": 0,
          "target": "3-posteriore"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 2.723655193333183,
          "pitch": 0.2738765836507362,
          "title": "Display MMI",
          "text": "Schermo multifunzione digitale"
        }
      ]
    },
    {
      "id": "2-passeggero",
      "name": "Passeggero",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3880,
      "initialViewParameters": {
        "yaw": 2.275715032621229,
        "pitch": 0.330750301417428,
        "fov": 1.306075832163799
      },
      "linkHotspots": [
        {
          "yaw": 0.2335912043398629,
          "pitch": 0.08731034305535168,
          "rotation": 0,
          "target": "1-guidatore"
        },
        {
          "yaw": 0.4773710555491313,
          "pitch": 0.8168439478193079,
          "rotation": 0,
          "target": "0-centrale"
        },
        {
          "yaw": -0.17924657446687142,
          "pitch": 0.051588831482778374,
          "rotation": 0,
          "target": "3-posteriore"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.6924469414974812,
          "pitch": 0.28552866440050195,
          "title": "Displaly MMI",
          "text": "Schermo multifunzione digitale"
        }
      ]
    },
    {
      "id": "3-posteriore",
      "name": "Posteriore",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3880,
      "initialViewParameters": {
        "yaw": 0.11470770257797014,
        "pitch": 0.15910819344140847,
        "fov": 1.306075832163799
      },
      "linkHotspots": [
        {
          "yaw": -0.23671125346167798,
          "pitch": -0.019769683425980844,
          "rotation": 0,
          "target": "1-guidatore"
        },
        {
          "yaw": 0.5727111088658638,
          "pitch": -0.027845012038337558,
          "rotation": 0,
          "target": "2-passeggero"
        },
        {
          "yaw": 0.15333859068912403,
          "pitch": 0.4665682528315038,
          "rotation": 0,
          "target": "0-centrale"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.13016698858678666,
          "pitch": 0.170671973836507,
          "title": "Display MMI",
          "text": "Schermo multifunzione digitale"
        }
      ]
    }
  ],
  "name": "Automotive",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
