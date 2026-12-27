(function () {
  'use strict';

  /* =================================================================
     DATA MODEL
     Positions, names and elevations for nodes tagged source:'osm' were
     retrieved live from OpenStreetMap (Overpass API) and NASA/USGS SRTM
     30m elevation (via OpenTopoData) for this exact stretch of coastal
     Karnataka. Nodes tagged source:'estimated' are utility infrastructure
     not tagged in OpenStreetMap for this area; their position is a
     planning placeholder near the service area they would cover, and
     their elevation is still the real SRTM reading for that placeholder
     point. Population, vulnerability weights and road-dependency flags
     are all planning estimates, not measured data.
  ================================================================== */
  var NODES = [
    {
      id: 'MAIN',
      name: 'NH66 / Karkala Road Junction',
      type: 'main',
      x: 950.0,
      y: 145.0,
      elev: 29,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
    },

    {
      id: 'SS1',
      name: 'Manipal Substation',
      type: 'substation',
      x: 839.5,
      y: 182.1,
      elev: 87,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
      cap: 18000,
    },
    {
      id: 'SS2',
      name: 'Doddanagudde Substation',
      type: 'substation',
      x: 455.3,
      y: 70.0,
      elev: 26,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
      cap: 15000,
    },
    {
      id: 'SS3',
      name: 'Muluru Substation',
      type: 'substation',
      x: 638.3,
      y: 590.0,
      elev: 15,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
      cap: 12000,
    },
    {
      id: 'SS4',
      name: 'Udupi Town Substation',
      type: 'substation',
      x: 430,
      y: 148,
      elev: 27,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'estimated',
      cap: 32000,
    },

    {
      id: 'WP1',
      name: 'Malpe Water Pumping Station',
      type: 'pump',
      x: 147.1,
      y: 125.2,
      elev: 10,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'estimated',
      cap: 13000,
    },
    {
      id: 'WP2',
      name: 'Kaup Water Works',
      type: 'pump',
      x: 457.9,
      y: 525.2,
      elev: 12,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'estimated',
      cap: 12000,
    },
    {
      id: 'WP3',
      name: 'Manipal Reservoir Pumping Station',
      type: 'pump',
      x: 872.3,
      y: 128.5,
      elev: 95,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'estimated',
      cap: 18000,
    },
    {
      id: 'WP4',
      name: 'Udupi Town Water Works',
      type: 'pump',
      x: 378,
      y: 195,
      elev: 18,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'estimated',
      cap: 40000,
    },

    {
      id: 'H1',
      name: 'District Hospital, Udupi',
      type: 'hospital',
      x: 440,
      y: 185,
      elev: 29,
      pop: 15000,
      vuln: 6,
      road: true,
      source: 'osm',
    },
    {
      id: 'H2',
      name: 'TMA Pai Hospital',
      type: 'hospital',
      x: 500,
      y: 190,
      elev: 33,
      pop: 6000,
      vuln: 4,
      road: true,
      source: 'osm',
    },
    {
      id: 'H3',
      name: 'KMC Hospital, Manipal',
      type: 'hospital',
      x: 862,
      y: 98,
      elev: 102,
      pop: 10000,
      vuln: 5,
      road: true,
      source: 'osm',
    },

    {
      id: 'S1',
      name: 'Government High School, Udupi',
      type: 'school',
      x: 400,
      y: 210,
      elev: 24,
      pop: 600,
      vuln: 3,
      road: false,
      source: 'osm',
    },
    {
      id: 'S2',
      name: 'Manipal Pre-University College',
      type: 'school',
      x: 812,
      y: 148,
      elev: 102,
      pop: 900,
      vuln: 3,
      road: false,
      source: 'osm',
    },
    {
      id: 'S3',
      name: 'Adiudupi Higher Primary School',
      type: 'school',
      x: 360.4,
      y: 128.2,
      elev: 14,
      pop: 350,
      vuln: 3,
      road: false,
      source: 'osm',
    },

    {
      id: 'SH1',
      name: 'Doddanagudde Govt. School (flood relief centre)',
      short: 'Doddanagudde Shelter',
      type: 'shelter',
      x: 558.1,
      y: 95.5,
      elev: 28,
      pop: 1200,
      vuln: 4,
      road: true,
      source: 'osm',
    },
    {
      id: 'SH2',
      name: "St Cecily's Girls High School (flood relief centre)",
      short: "St Cecily's Shelter",
      type: 'shelter',
      x: 462,
      y: 143,
      elev: 34,
      pop: 1000,
      vuln: 4,
      road: true,
      source: 'osm',
    },

    {
      id: 'R1',
      name: 'Malpe',
      type: 'residential',
      x: 110.0,
      y: 119.6,
      elev: 12,
      pop: 8000,
      vuln: 2,
      road: false,
      source: 'osm',
    },
    {
      id: 'R2',
      name: 'Kodavoor',
      type: 'residential',
      x: 165.3,
      y: 112.0,
      elev: 16,
      pop: 3000,
      vuln: 1,
      road: false,
      source: 'osm',
    },
    {
      id: 'R3',
      name: 'Kapu (Kaup)',
      type: 'residential',
      x: 495.9,
      y: 516.3,
      elev: 22,
      pop: 6000,
      vuln: 2,
      road: false,
      source: 'osm',
    },
    {
      id: 'R4',
      name: 'Katapady',
      type: 'residential',
      x: 476.9,
      y: 345.4,
      elev: 22,
      pop: 4000,
      vuln: 1,
      road: false,
      source: 'osm',
    },
    {
      id: 'R5',
      name: 'Manipal',
      type: 'residential',
      x: 798,
      y: 105,
      elev: 98,
      pop: 5000,
      vuln: 1,
      road: false,
      source: 'osm',
    },
    {
      id: 'R6',
      name: 'Indrali',
      type: 'residential',
      x: 693.6,
      y: 137.4,
      elev: 38,
      pop: 2500,
      vuln: 1,
      road: false,
      source: 'osm',
    },
    {
      id: 'R7',
      name: 'Brahmagiri',
      type: 'residential',
      x: 385,
      y: 140,
      elev: 23,
      pop: 4500,
      vuln: 1,
      road: false,
      source: 'osm',
    },

    {
      id: 'B1',
      name: 'Malpe Bridge',
      type: 'bridge',
      x: 141.9,
      y: 155.0,
      elev: 0,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
    },
    {
      id: 'B2',
      name: 'Unnamed creek crossing near Kaup',
      type: 'bridge',
      x: 358.6,
      y: 409.8,
      elev: 4,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
    },
    {
      id: 'B3',
      name: 'Malpe-Manipal Road Bridge',
      type: 'bridge',
      x: 686.7,
      y: 136.8,
      elev: 32,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
    },

    {
      id: 'RD1',
      name: 'NH66 Junction, Udupi',
      type: 'road',
      x: 490,
      y: 150.0,
      elev: 22,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
    },
    {
      id: 'RD2',
      name: 'NH66 Junction, Katapady',
      type: 'road',
      x: 475.2,
      y: 346.7,
      elev: 21,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
    },
    {
      id: 'RD3',
      name: 'Malpe-Manipal Road Junction',
      type: 'road',
      x: 768.7,
      y: 138.4,
      elev: 58,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
    },
    {
      id: 'RD4',
      name: 'Udupi-Manipal Link Junction',
      type: 'road',
      x: 596.0,
      y: 168.2,
      elev: 24,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
    },
    {
      id: 'RD5',
      name: 'Manipal Approach Junction',
      type: 'road',
      x: 794.6,
      y: 121.9,
      elev: 84,
      pop: 0,
      vuln: 0,
      road: false,
      source: 'osm',
    },
  ];

  var EDGES = [
    // power (substation -> consumer)
    { id: 'e1', a: 'SS1', b: 'H3', kind: 'power' },
    { id: 'e2', a: 'SS1', b: 'R5', kind: 'power' },
    { id: 'e3', a: 'SS1', b: 'S2', kind: 'power' },
    { id: 'e4', a: 'SS1', b: 'WP3', kind: 'power' },
    { id: 'e5', a: 'SS2', b: 'SH1', kind: 'power' },
    { id: 'e6', a: 'SS2', b: 'S3', kind: 'power' },
    { id: 'e7', a: 'SS2', b: 'R2', kind: 'power' },
    { id: 'e8', a: 'SS2', b: 'WP1', kind: 'power' },
    { id: 'e9', a: 'SS2', b: 'R1', kind: 'power' },
    { id: 'e10', a: 'SS3', b: 'R3', kind: 'power' },
    { id: 'e11', a: 'SS3', b: 'R4', kind: 'power' },
    { id: 'e12', a: 'SS3', b: 'WP2', kind: 'power' },
    { id: 'e13', a: 'SS4', b: 'H1', kind: 'power' },
    { id: 'e14', a: 'SS4', b: 'H2', kind: 'power' },
    { id: 'e15', a: 'SS4', b: 'S1', kind: 'power' },
    { id: 'e16', a: 'SS4', b: 'SH2', kind: 'power' },
    { id: 'e17', a: 'SS4', b: 'R7', kind: 'power' },
    { id: 'e18', a: 'SS4', b: 'WP4', kind: 'power' },

    // water (pump -> consumer)
    { id: 'e19', a: 'WP1', b: 'R1', kind: 'water' },
    { id: 'e20', a: 'WP1', b: 'R2', kind: 'water' },
    { id: 'e21', a: 'WP2', b: 'R3', kind: 'water' },
    { id: 'e22', a: 'WP2', b: 'R4', kind: 'water' },
    { id: 'e23', a: 'WP3', b: 'H3', kind: 'water' },
    { id: 'e24', a: 'WP3', b: 'R5', kind: 'water' },
    { id: 'e25', a: 'WP3', b: 'S2', kind: 'water' },
    { id: 'e26', a: 'WP4', b: 'H1', kind: 'water' },
    { id: 'e27', a: 'WP4', b: 'H2', kind: 'water' },
    { id: 'e28', a: 'WP4', b: 'S1', kind: 'water' },
    { id: 'e29', a: 'WP4', b: 'SH2', kind: 'water' },
    { id: 'e30', a: 'WP4', b: 'R7', kind: 'water' },

    // road network (undirected junctions along real named/verified roads)
    { id: 'e31', a: 'R1', b: 'B1', kind: 'road' },
    { id: 'e32', a: 'B1', b: 'R2', kind: 'road' },
    { id: 'e33', a: 'B1', b: 'RD1', kind: 'road' },
    { id: 'e34', a: 'R2', b: 'S3', kind: 'road' },
    { id: 'e35', a: 'S3', b: 'RD1', kind: 'road' },
    { id: 'e36', a: 'RD1', b: 'H1', kind: 'road' },
    { id: 'e37', a: 'RD1', b: 'H2', kind: 'road' },
    { id: 'e38', a: 'RD1', b: 'S1', kind: 'road' },
    { id: 'e39', a: 'H1', b: 'SH2', kind: 'road' },
    { id: 'e40', a: 'S1', b: 'R7', kind: 'road' },
    { id: 'e41', a: 'RD1', b: 'RD2', kind: 'road' },
    { id: 'e42', a: 'RD2', b: 'R4', kind: 'road' },
    { id: 'e43', a: 'RD2', b: 'B2', kind: 'road' },
    { id: 'e44', a: 'B2', b: 'R3', kind: 'road' },
    { id: 'e45', a: 'B2', b: 'WP2', kind: 'road' },
    { id: 'e46', a: 'RD1', b: 'RD4', kind: 'road' },
    { id: 'e47', a: 'RD4', b: 'RD3', kind: 'road' },
    { id: 'e48', a: 'RD4', b: 'R6', kind: 'road' },
    { id: 'e49', a: 'RD4', b: 'SH1', kind: 'road' },
    { id: 'e50', a: 'RD3', b: 'B3', kind: 'road' },
    { id: 'e51', a: 'B3', b: 'R2', kind: 'road' },
    { id: 'e52', a: 'RD3', b: 'RD5', kind: 'road' },
    { id: 'e53', a: 'RD5', b: 'R5', kind: 'road' },
    { id: 'e54', a: 'RD5', b: 'H3', kind: 'road' },
    { id: 'e55', a: 'RD5', b: 'S2', kind: 'road' },
    { id: 'e56', a: 'RD5', b: 'MAIN', kind: 'road' },

    // backup ties: emergency cross-feed capability between adjacent sources
    // of the same utility. Estimated from geographic proximity, not a
    // published utility dependency map. Kaup/Katapady has none in either
    // network - a real finding, not an omission: the southern corridor
    // has no cross-feed capability modeled here.
    { id: 'b1', a: 'SS4', b: 'SS2', kind: 'backup' },
    { id: 'b2', a: 'SS4', b: 'SS1', kind: 'backup' },
    { id: 'b3', a: 'WP4', b: 'WP1', kind: 'backup' },
    { id: 'b4', a: 'WP4', b: 'WP3', kind: 'backup' },
  ];

  var TYPE_META = {
    main: { label: 'Highway / grid anchor', r: 6, shape: 'square', label_ok: false },
    substation: { label: 'Substation (power source)', r: 6, shape: 'square', label_ok: false },
    pump: { label: 'Water pump / works', r: 6, shape: 'square', label_ok: false },
    hospital: { label: 'Hospital', shape: 'pin', size: 32, glyph: '+', label_ok: true },
    school: { label: 'School', shape: 'pin', size: 24, glyph: 'S', label_ok: true },
    shelter: {
      label: 'Designated flood relief centre',
      shape: 'pin',
      size: 26,
      glyph: 'R',
      label_ok: true,
    },
    residential: { label: 'Residential locality', r: 7, shape: 'circle', label_ok: true },
    bridge: { label: 'Bridge / crossing', r: 5, shape: 'diamond', label_ok: true },
    road: { label: 'Road junction', r: 2.5, shape: 'dot', label_ok: false },
  };
  var PIN_D = 'M12 0C7.58 0 4 3.58 4 8c0 5.25 8 16 8 16s8-10.75 8-16c0-4.42-3.58-8-8-8z';

  // Manual label placement for the handful of nodes that sit close enough
  // (in reality) that default below-marker labels would collide. Anchor
  // and offset only, positions themselves are untouched.
  var LABEL_OVERRIDE = {
    R7: { dx: -8, dy: -14, anchor: 'end' },
    SH2: { dx: 10, dy: -12, anchor: 'start' },
    H1: { dx: -14, dy: 16, anchor: 'end' },
    H2: { dx: 18, dy: 14, anchor: 'start' },
    S1: { dx: 0, dy: 20, anchor: 'middle' },
    H3: { dx: 14, dy: -10, anchor: 'start' },
    S2: { dx: 16, dy: 6, anchor: 'start' },
    R5: { dx: -12, dy: -10, anchor: 'end' },
    B3: { dx: -10, dy: -8, anchor: 'end' },
    R6: { dx: 12, dy: 10, anchor: 'start' },
  };

  var byId = {};
  NODES.forEach(function (n) {
    byId[n.id] = n;
    n.roadReq = !!n.road;
  });
  var HOSPITAL_IDS = NODES.filter(function (n) {
    return n.type === 'hospital';
  }).map(function (n) {
    return n.id;
  });

  /* ================= SIMULATION ================= */
  function simulate(waterLevel) {
    var failedNodes = {};
    NODES.forEach(function (n) {
      if (n.elev <= waterLevel) failedNodes[n.id] = 'direct';
    });

    function edgeFailed(e) {
      return !!(failedNodes[e.a] || failedNodes[e.b]);
    }

    /* ---- capacity & backup-tie resolution ----
       A failed substation/pump's customers try to fail over to a surviving
       peer over a backup tie. The receiving source can only absorb load up
       to its own capacity; anything beyond that is not rescued. A source
       carrying more than its rated capacity is flagged "strained" even if
       every consumer nominally has service - the overload itself is the
       finding, independent of any single consumer's status. */
    var rescued = {}; // consumerId -> true (utility need met via backup)
    var strained = {}; // sourceId -> true (serving beyond rated capacity)
    var sourceLoad = {}; // sourceId -> {load, cap} for the detail panel

    [
      ['power', 'substation'],
      ['water', 'pump'],
    ].forEach(function (pair) {
      var kind = pair[0],
        sourceType = pair[1];
      var sources = NODES.filter(function (n) {
        return n.type === sourceType;
      });
      var consumersOf = {};
      sources.forEach(function (s) {
        consumersOf[s.id] = [];
      });
      EDGES.forEach(function (e) {
        if (e.kind !== kind) return;
        var srcId = sources.some(function (s) {
          return s.id === e.a;
        })
          ? e.a
          : e.b;
        var consId = srcId === e.a ? e.b : e.a;
        if (consumersOf[srcId]) consumersOf[srcId].push(consId);
      });
      var load = {};
      sources.forEach(function (s) {
        load[s.id] = failedNodes[s.id]
          ? 0
          : consumersOf[s.id].reduce(function (sum, cid) {
              var c = byId[cid];
              return sum + (c.pop > 0 ? c.pop : 0);
            }, 0);
      });
      var backupEdges = EDGES.filter(function (e) {
        return (
          e.kind === 'backup' &&
          sources.some(function (s) {
            return s.id === e.a;
          }) &&
          sources.some(function (s) {
            return s.id === e.b;
          })
        );
      });
      sources.forEach(function (failedSrc) {
        if (!failedNodes[failedSrc.id]) return;
        var partners = backupEdges
          .filter(function (e) {
            return e.a === failedSrc.id || e.b === failedSrc.id;
          })
          .map(function (e) {
            return e.a === failedSrc.id ? e.b : e.a;
          })
          .filter(function (pid) {
            return !failedNodes[pid];
          });
        if (partners.length === 0) return;
        partners.sort(function (a, b) {
          return byId[b].cap - load[b] - (byId[a].cap - load[a]);
        });
        var partner = partners[0];
        var demand = consumersOf[failedSrc.id].reduce(function (sum, cid) {
          var c = byId[cid];
          return sum + (c.pop > 0 ? c.pop : 0);
        }, 0);
        var headroom = byId[partner].cap - load[partner];
        if (demand <= headroom) {
          consumersOf[failedSrc.id].forEach(function (cid) {
            rescued[cid] = true;
          });
          load[partner] += demand;
        } else {
          load[partner] += demand; // the attempted transfer overloads the whole tie, not just the new customers; consumers stay unserved
        }
      });
      sources.forEach(function (s) {
        sourceLoad[s.id] = { load: load[s.id], cap: s.cap };
        if (!failedNodes[s.id] && load[s.id] > s.cap) strained[s.id] = true;
      });
    });

    function roadConnected(nodeId, targetSet) {
      if (targetSet[nodeId]) return true;
      var seen = {};
      var q = [nodeId];
      seen[nodeId] = true;
      while (q.length) {
        var cur = q.shift();
        if (targetSet[cur]) return true;
        for (var i = 0; i < EDGES.length; i++) {
          var e = EDGES[i];
          if (e.kind !== 'road') continue;
          if (edgeFailed(e)) continue;
          var other = null;
          if (e.a === cur) other = e.b;
          else if (e.b === cur) other = e.a;
          if (other && !seen[other]) {
            seen[other] = true;
            q.push(other);
          }
        }
      }
      return false;
    }
    var MAIN_SET = { MAIN: true };

    var changed = true,
      guard = 0;
    while (changed && guard < 12) {
      changed = false;
      guard++;
      NODES.forEach(function (n) {
        if (failedNodes[n.id]) return;
        // substations/pumps are sources, not consumers: their status is
        // governed by direct flood + the capacity/backup pass above, never
        // by what happens to nodes downstream of them
        if (n.type === 'substation' || n.type === 'pump') return;
        var powerEdges = EDGES.filter(function (e) {
          return e.kind === 'power' && e.b === n.id;
        });
        var waterEdges = EDGES.filter(function (e) {
          return e.kind === 'water' && e.b === n.id;
        });
        var lostPower = powerEdges.length > 0 && powerEdges.every(edgeFailed) && !rescued[n.id];
        var lostWater = waterEdges.length > 0 && waterEdges.every(edgeFailed) && !rescued[n.id];
        var lostRoad = n.roadReq && !roadConnected(n.id, MAIN_SET);
        if (lostPower || lostWater || lostRoad) {
          failedNodes[n.id] = 'indirect';
          changed = true;
        }
      });
    }

    var failedEdges = {};
    EDGES.forEach(function (e) {
      if (edgeFailed(e)) failedEdges[e.id] = true;
    });

    // population isolated from EVERY hospital (road connectivity check, independent of roadReq)
    var hospitalSet = {};
    HOSPITAL_IDS.forEach(function (h) {
      if (!failedNodes[h]) hospitalSet[h] = true;
    });
    var isolatedIds = [];
    NODES.forEach(function (n) {
      if (n.pop <= 0 || n.type === 'hospital') return;
      var reachable =
        Object.keys(hospitalSet).length > 0 &&
        roadConnected(n.id, hospitalSet) &&
        !failedNodes[n.id];
      if (!reachable) isolatedIds.push(n.id);
    });

    return {
      failedNodes: failedNodes,
      failedEdges: failedEdges,
      isolatedIds: isolatedIds,
      rescued: rescued,
      strained: strained,
      sourceLoad: sourceLoad,
    };
  }

  function impactOf(sim) {
    var score = 0,
      people = 0,
      direct = 0,
      indirect = 0;
    NODES.forEach(function (n) {
      var st = sim.failedNodes[n.id];
      if (!st) return;
      if (st === 'direct') direct++;
      else indirect++;
      if (n.pop > 0) {
        score += n.pop * n.vuln;
        people += n.pop;
      }
    });
    var isolatedPop = 0,
      isolatedWeighted = 0;
    sim.isolatedIds.forEach(function (id) {
      var n = byId[id];
      isolatedPop += n.pop;
      isolatedWeighted += n.pop * n.vuln;
    });
    var strainedCount = Object.keys(sim.strained).length;
    var rescuedPop = Object.keys(sim.rescued).reduce(function (sum, id) {
      return sum + byId[id].pop;
    }, 0);
    return {
      score: score,
      people: people,
      direct: direct,
      indirect: indirect,
      total: direct + indirect,
      isolatedPop: isolatedPop,
      isolatedWeighted: isolatedWeighted,
      strainedCount: strainedCount,
      rescuedPop: rescuedPop,
    };
  }

  /* ================= BETWEENNESS CENTRALITY (Brandes, unweighted) ================= */
  function computeBetweenness() {
    var adj = {};
    NODES.forEach(function (n) {
      adj[n.id] = [];
    });
    EDGES.forEach(function (e) {
      adj[e.a].push(e.b);
      adj[e.b].push(e.a);
    });
    var CB = {};
    NODES.forEach(function (n) {
      CB[n.id] = 0;
    });
    NODES.forEach(function (nd) {
      var s = nd.id;
      var S = [],
        P = {},
        sigma = {},
        d = {};
      NODES.forEach(function (n) {
        P[n.id] = [];
        sigma[n.id] = 0;
        d[n.id] = -1;
      });
      sigma[s] = 1;
      d[s] = 0;
      var Q = [s];
      while (Q.length) {
        var v = Q.shift();
        S.push(v);
        adj[v].forEach(function (w) {
          if (d[w] < 0) {
            d[w] = d[v] + 1;
            Q.push(w);
          }
          if (d[w] === d[v] + 1) {
            sigma[w] += sigma[v];
            P[w].push(v);
          }
        });
      }
      var delta = {};
      NODES.forEach(function (n) {
        delta[n.id] = 0;
      });
      while (S.length) {
        var w = S.pop();
        P[w].forEach(function (v) {
          delta[v] += (sigma[v] / sigma[w]) * (1 + delta[w]);
        });
        if (w !== s) CB[w] += delta[w];
      }
    });
    return CB;
  }
  var BETWEENNESS = computeBetweenness();

  /* ================= DIJKSTRA (road network) ================= */
  function dist(a, b) {
    var dx = a.x - b.x,
      dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy) / 34;
  }

  function dijkstraRoad(startId, endId, sim) {
    var nodeIds = NODES.map(function (n) {
      return n.id;
    });
    var adj = {};
    nodeIds.forEach(function (id) {
      adj[id] = [];
    });
    EDGES.forEach(function (e) {
      if (e.kind !== 'road') return;
      if (sim && (sim.failedEdges[e.id] || sim.failedNodes[e.a] || sim.failedNodes[e.b])) return;
      var w = dist(byId[e.a], byId[e.b]);
      adj[e.a].push({ to: e.b, w: w });
      adj[e.b].push({ to: e.a, w: w });
    });
    if (sim && sim.failedNodes[startId]) return null;
    if (sim && sim.failedNodes[endId]) return null;

    var d = {},
      prev = {},
      visited = {};
    nodeIds.forEach(function (id) {
      d[id] = Infinity;
    });
    d[startId] = 0;
    while (true) {
      var u = null,
        best = Infinity;
      for (var i = 0; i < nodeIds.length; i++) {
        var id = nodeIds[i];
        if (!visited[id] && d[id] < best) {
          best = d[id];
          u = id;
        }
      }
      if (u === null) break;
      if (u === endId) break;
      visited[u] = true;
      adj[u].forEach(function (edge) {
        if (visited[edge.to]) return;
        var nd = d[u] + edge.w;
        if (nd < d[edge.to]) {
          d[edge.to] = nd;
          prev[edge.to] = u;
        }
      });
    }
    if (d[endId] === Infinity) return null;
    var path = [endId],
      cur = endId;
    while (cur !== startId) {
      cur = prev[cur];
      if (cur === undefined) break;
      path.unshift(cur);
    }
    return { dist: d[endId], path: path };
  }

  /* =================================================================
     INTERVENTIONS
     Each targets the real vulnerability the elevation data actually
     surfaced: Malpe Bridge sits at 0m and an unnamed creek crossing
     near Kaup sits at 4m, both real SRTM readings. Costs are
     illustrative planning-order-of-magnitude figures (INR lakh),
     not certified estimates.
  ================================================================== */
  var INTERVENTIONS = [
    {
      id: 'raise-b1',
      cost: 'medium',
      costLakh: 40,
      label: 'Raise the Malpe Bridge approach causeway by 2m',
      apply: function (extraEdges, overrides) {
        overrides.B1 = byId.B1.elev + 2;
      },
    },
    {
      id: 'raise-b2',
      cost: 'medium',
      costLakh: 40,
      label: 'Raise the approach causeway at the Kaup creek crossing by 2m',
      apply: function (extraEdges, overrides) {
        overrides.B2 = byId.B2.elev + 2;
      },
    },
    {
      id: 'plinth-wp1',
      cost: 'low',
      costLakh: 8,
      label: 'Raise switchgear plinth at Malpe Water Pumping Station by 3m',
      apply: function (extraEdges, overrides) {
        overrides.WP1 = byId.WP1.elev + 3;
      },
    },
    {
      id: 'bypass-kaup',
      cost: 'high',
      costLakh: 350,
      label: 'Build an inland bypass road: Kaup direct to Katapady, avoiding the creek crossing',
      apply: function (extraEdges) {
        extraEdges.push({ id: 'x1', a: 'R3', b: 'RD2', kind: 'road' });
      },
    },
    {
      id: 'backup-wp1',
      cost: 'medium',
      costLakh: 25,
      label: 'Add backup power feeder: Udupi Town Substation to Malpe Pumping Station',
      apply: function (extraEdges) {
        extraEdges.push({ id: 'x2', a: 'SS4', b: 'WP1', kind: 'power' });
      },
    },
  ];

  var SCENARIOS = [
    { id: 'normal', label: 'Normal tide', level: -1, weight: 0.55 },
    { id: 'moderate', label: 'Moderate monsoon', level: 1.5, weight: 0.3 },
    { id: 'severe', label: 'Severe cyclone', level: 4, weight: 0.12 },
    { id: 'extreme', label: 'Extreme flood (tail)', level: 10, weight: 0.03 },
  ];

  function simulateWithInterventions(waterLevel, ivs) {
    var overridesElev = {};
    var extraEdges = [];
    ivs.forEach(function (iv) {
      iv.apply(extraEdges, overridesElev);
    });

    var savedElev = {};
    Object.keys(overridesElev).forEach(function (id) {
      savedElev[id] = byId[id].elev;
      byId[id].elev = overridesElev[id];
    });
    var origLen = EDGES.length;
    extraEdges.forEach(function (e) {
      EDGES.push(e);
    });

    var sim = simulate(waterLevel);
    var imp = impactOf(sim);

    Object.keys(savedElev).forEach(function (id) {
      byId[id].elev = savedElev[id];
    });
    EDGES.length = origLen;

    return imp;
  }

  function combinedScore(imp) {
    return imp.score + imp.isolatedWeighted;
  }

  function expectedImpact(ivs) {
    var total = 0;
    SCENARIOS.forEach(function (sc) {
      var imp = simulateWithInterventions(sc.level, ivs);
      total += sc.weight * combinedScore(imp);
    });
    return total;
  }

  function optimalPortfolio(budgetLakh) {
    var n = INTERVENTIONS.length;
    var baseline = expectedImpact([]);
    var best = { reduction: -1, ivs: [], cost: 0 };
    for (var mask = 0; mask < 1 << n; mask++) {
      var chosen = [],
        cost = 0;
      for (var i = 0; i < n; i++) {
        if (mask & (1 << i)) {
          chosen.push(INTERVENTIONS[i]);
          cost += INTERVENTIONS[i].costLakh;
        }
      }
      if (cost > budgetLakh) continue;
      var reduction = baseline - expectedImpact(chosen);
      if (reduction > best.reduction) {
        best = { reduction: reduction, ivs: chosen, cost: cost };
      }
    }
    return { baseline: baseline, best: best };
  }

  /* ================= RENDERING ================= */
  var svg = document.getElementById('map');
  var svgNS = 'http://www.w3.org/2000/svg';
  var nodeEls = {},
    edgeEls = {},
    ringEls = {};

  /* ---- pan & zoom, like a real map: wheel to zoom, drag to pan ---- */
  var VB0 = { x: 0, y: 0, w: 1000, h: 640 };
  var vb = { x: 0, y: 0, w: 1000, h: 640 };
  var VB_MIN_W = 220,
    VB_MAX_W = 1150;
  function applyVB() {
    svg.setAttribute(
      'viewBox',
      vb.x.toFixed(1) + ' ' + vb.y.toFixed(1) + ' ' + vb.w.toFixed(1) + ' ' + vb.h.toFixed(1),
    );
    fitPhone();
  }
  /* On a phone the whole map is about a third of its drawn size, so pins are
     enlarged until you zoom in, and names appear once there is room for them. */
  var phone = window.matchMedia('(max-width: 640px)');
  var scaled = [];
  function fitPhone() {
    svg.classList.toggle('zoomed', vb.w <= 520);
    var s = phone.matches ? Math.max(1, Math.min(2, vb.w / 500)) : 1;
    scaled.forEach(function (p) {
      p.el.setAttribute(
        'transform',
        'translate(' +
          p.x +
          ',' +
          p.y +
          ') scale(' +
          s.toFixed(2) +
          ') translate(' +
          -p.x +
          ',' +
          -p.y +
          ')',
      );
    });
  }
  phone.addEventListener('change', fitPhone);
  /* A fingertip is wider than a pin: take the closest place within 24px. */
  function nearestNode(clientX, clientY) {
    var r = svg.getBoundingClientRect(),
      pt = svgPoint(clientX, clientY),
      best = null,
      bestD = (24 / r.width) * vb.w;
    NODES.forEach(function (n) {
      var d = Math.hypot(n.x - pt.x, n.y - pt.y);
      if (d < bestD) {
        bestD = d;
        best = n.id;
      }
    });
    return best;
  }
  function clampVB() {
    var margin = 130;
    vb.w = Math.min(VB_MAX_W, Math.max(VB_MIN_W, vb.w));
    vb.h = vb.w * (VB0.h / VB0.w);
    vb.x = Math.min(Math.max(vb.x, VB0.x - margin), VB0.x + VB0.w + margin - vb.w);
    vb.y = Math.min(Math.max(vb.y, VB0.y - margin), VB0.y + VB0.h + margin - vb.h);
  }
  function svgPoint(clientX, clientY) {
    var r = svg.getBoundingClientRect();
    return {
      x: vb.x + ((clientX - r.left) / r.width) * vb.w,
      y: vb.y + ((clientY - r.top) / r.height) * vb.h,
    };
  }
  function zoomAt(clientX, clientY, factor) {
    var pt = svgPoint(clientX, clientY);
    var newW = vb.w * factor;
    newW = Math.min(VB_MAX_W, Math.max(VB_MIN_W, newW));
    factor = newW / vb.w;
    vb.x = pt.x - (pt.x - vb.x) * factor;
    vb.y = pt.y - (pt.y - vb.y) * factor;
    vb.w = newW;
    clampVB();
    applyVB();
  }
  var mapDragged = false,
    mapDragging = false,
    dragOrigin = null,
    downTarget = null;
  svg.addEventListener(
    'wheel',
    function (e) {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 0.85 : 1.176);
    },
    { passive: false },
  );
  svg.addEventListener('pointerdown', function (e) {
    mapDragging = true;
    mapDragged = false;
    downTarget = e.target;
    dragOrigin = { cx: e.clientX, cy: e.clientY, vx: vb.x, vy: vb.y };
    svg.setPointerCapture(e.pointerId);
    svg.classList.add('grabbing');
  });
  svg.addEventListener('pointermove', function (e) {
    if (!mapDragging) return;
    var r = svg.getBoundingClientRect();
    var ddx = e.clientX - dragOrigin.cx,
      ddy = e.clientY - dragOrigin.cy;
    if (Math.abs(ddx) > 3 || Math.abs(ddy) > 3) mapDragged = true;
    vb.x = dragOrigin.vx - (ddx / r.width) * vb.w;
    vb.y = dragOrigin.vy - (ddy / r.height) * vb.h;
    clampVB();
    applyVB();
  });
  function endDrag(e) {
    mapDragging = false;
    svg.classList.remove('grabbing');
    // native 'click' never reaches the node once setPointerCapture retargets
    // events to the svg, so detect a real tap (no drag) manually here
    if (!mapDragged && downTarget) {
      var hit = downTarget.closest ? downTarget.closest('[data-id]') : null;
      var id = hit
        ? hit.getAttribute('data-id')
        : e.type === 'pointerup' && phone.matches
          ? nearestNode(e.clientX, e.clientY)
          : null;
      if (id) showDetail(id);
    }
    downTarget = null;
  }
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);
  function resetView() {
    vb = { x: VB0.x, y: VB0.y, w: VB0.w, h: VB0.h };
    applyVB();
  }
  document.getElementById('zoomIn').addEventListener('click', function () {
    var r = svg.getBoundingClientRect();
    zoomAt(r.left + r.width / 2, r.top + r.height / 2, 0.8);
  });
  document.getElementById('zoomOut').addEventListener('click', function () {
    var r = svg.getBoundingClientRect();
    zoomAt(r.left + r.width / 2, r.top + r.height / 2, 1.25);
  });
  document.getElementById('zoomReset').addEventListener('click', resetView);

  function el(tag, attrs) {
    var e = document.createElementNS(svgNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  /* Real Arabian Sea coastline for this stretch, from OpenStreetMap's
     natural=coastline data, projected into the same coordinate space as
     every node above. Not a decorative shape - this is the actual shore. */
  var SEA_POLYGON =
    '-40,-40.8 52.2,-40.8 52.1,-37.2 51.9,-36.2 51.7,-34.5 51.1,-32.4 50.7,-29.2 49.5,-25.9 48.0,-19.9 46.4,-15.2 45.6,-12.4 43.8,-7.5 41.9,-1.6 41.3,1.3 41.2,3.1 41.0,4.6 40.4,8.0 41.3,14.7 42.4,21.6 42.8,23.6 43.8,27.3 44.7,31.0 45.3,34.6 45.0,37.5 45.6,38.5 47.5,40.1 47.8,41.0 47.8,41.8 47.9,43.4 47.9,43.8 49.2,47.3 50.4,50.1 51.9,52.9 53.5,56.2 54.0,57.7 54.8,67.3 55.0,69.6 55.4,72.8 55.9,75.4 56.2,79.0 57.5,82.7 58.3,85.2 58.8,88.9 58.5,90.1 59.1,96.1 60.3,100.4 60.9,105.3 61.0,108.7 60.6,111.9 60.2,114.1 59.7,115.8 59.0,117.5 57.6,119.0 54.8,122.2 53.5,123.1 50.6,124.9 49.4,125.5 45.4,127.2 44.0,127.9 42.3,128.2 40.2,128.5 38.1,128.6 36.5,128.6 6.3,123.0 4.7,122.5 3.8,122.6 3.4,122.9 3.8,123.2 38.2,129.2 34.4,130.3 31.4,131.2 18.5,128.9 9.2,127.2 -0.2,125.5 -2.2,125.3 -3.1,125.4 -3.8,125.7 -3.6,126.0 -2.9,126.1 -0.6,126.1 3.6,126.8 5.8,127.0 6.3,127.4 6.4,127.7 4.5,129.0 3.4,130.4 3.1,131.5 3.5,131.8 4.2,131.9 4.9,131.5 5.3,130.4 6.2,129.4 7.9,129.4 10.2,129.6 14.2,130.5 18.5,131.8 23.2,133.9 29.0,137.4 37.7,140.7 50.0,143.8 78.8,149.5 100.3,154.1 122.7,161.0 136.5,166.2 144.1,169.9 152.1,175.1 163.5,182.9 170.1,188.7 175.9,193.4 180.8,197.8 188.4,205.0 192.2,209.0 200.7,218.1 208.6,227.3 213.9,233.8 218.2,240.7 226.0,253.1 230.1,260.6 233.8,266.7 236.4,272.6 239.7,278.6 243.2,285.8 244.1,288.5 247.5,297.8 248.2,301.3 248.7,302.8 248.5,304.7 249.7,308.0 251.4,312.9 251.8,315.9 252.1,319.2 253.1,323.8 254.0,325.7 254.6,327.8 257.2,333.8 261.1,340.4 262.8,342.2 265.6,345.2 268.6,348.1 270.2,350.5 269.6,350.9 269.6,351.2 270.1,351.5 270.8,351.5 271.6,351.7 272.6,352.3 275.1,354.9 275.1,355.3 275.0,355.6 275.5,355.8 276.1,355.9 277.0,356.1 278.4,358.1 279.1,358.6 279.9,358.9 280.6,359.4 281.4,360.2 281.9,361.3 281.4,361.6 280.7,361.8 280.6,362.0 280.5,362.3 281.1,362.7 282.0,362.7 282.7,362.7 283.3,362.9 284.1,363.4 284.3,364.6 284.3,365.4 284.1,365.7 284.0,366.0 284.2,366.3 284.8,366.4 285.2,366.6 286.8,367.1 289.8,370.3 293.3,373.9 299.7,379.6 302.5,381.6 305.5,384.4 310.0,389.2 314.7,394.2 320.5,402.2 325.1,409.9 327.7,414.3 328.9,416.2 332.0,421.6 336.4,428.4 338.9,432.3 342.2,438.2 344.4,440.6 345.2,441.2 345.9,442.1 346.7,443.2 348.3,445.9 348.9,447.9 351.9,454.5 354.2,460.9 356.1,466.1 359.3,473.6 365.5,484.6 368.4,490.2 372.8,499.1 374.5,503.2 377.3,508.1 378.2,509.8 379.3,513.4 383.7,520.9 387.6,525.0 390.1,528.2 392.9,532.5 393.5,535.0 393.3,535.8 393.2,536.5 392.6,536.6 390.9,536.4 390.1,536.5 389.4,536.7 388.9,537.2 389.0,537.6 389.7,538.2 391.6,538.8 392.8,539.2 393.9,539.8 394.5,540.3 396.0,540.8 396.4,541.1 396.5,541.4 395.4,541.9 395.5,542.1 396.1,542.4 397.2,542.4 398.6,542.2 399.7,542.1 401.3,541.8 402.2,542.2 403.3,543.2 405.0,545.4 406.7,548.4 408.9,551.4 411.6,555.0 412.6,557.0 414.4,559.6 417.1,563.8 418.2,565.9 419.8,567.6 421.1,570.1 421.5,570.4 422.2,571.4 422.9,572.8 424.2,575.2 424.9,576.6 425.3,577.5 426.5,580.7 427.3,582.2 428.1,583.0 428.5,583.2 428.8,583.4 429.1,583.7 429.4,584.2 430.0,585.8 433.4,590.5 437.3,597.3 440.0,602.0 446.5,611.0 447.5,612.4 451.3,618.1 453.3,622.4 454.0,623.5 454.5,624.1 455.6,626.1 456.4,627.1 458.3,630.0 459.0,631.5 459.3,633.8 458.6,635.2 458.1,636.1 458.2,636.7 459.0,637.1 459.0,637.6 459.3,642.4 459.6,643.1 460.3,644.0 462.9,644.9 464.9,646.1 467.5,647.6 472.2,651.0 475.3,653.5 475.9,654.3 476.2,655.2 476.3,655.6 476.9,656.0 478.8,656.8 479.9,657.5 481.2,658.7 486.8,662.3 490.2,665.1 493.3,667.5 497.4,671.2 501.0,674.8 503.8,678.3 508.5,684.0 511.2,687.4 516.3,694.1 521.4,700.4 522.7,702.7 524.7,705.7 529.1,711.3 531.6,715.5 532.5,717.1 535.6,721.2 537.7,724.0 539.7,727.0 541.8,729.8 544.9,734.6 545.4,735.2 546.0,735.7 547.0,737.1 551.1,742.3 555.5,747.9 558.3,752.0 561.5,757.1 564.6,763.4 565.9,765.5 567.2,767.5 568.9,770.3 571.5,774.2 573.5,777.2 577.6,782.6 -40,782.6';
  var COASTLINE_POINTS = SEA_POLYGON.split(' ').slice(1, -1).join(' ');

  var seaGrad = el('linearGradient', { id: 'seaGrad', x1: '0', y1: '0', x2: '1', y2: '0' });
  seaGrad.appendChild(el('stop', { offset: '0', 'stop-color': '#0B4E63', 'stop-opacity': '0.55' }));
  seaGrad.appendChild(
    el('stop', { offset: '0.5', 'stop-color': 'var(--accent-deep)', 'stop-opacity': '0.30' }),
  );
  seaGrad.appendChild(
    el('stop', { offset: '1', 'stop-color': 'var(--accent)', 'stop-opacity': '0.05' }),
  );
  var seaClip = el('clipPath', { id: 'seaClip' });
  seaClip.appendChild(el('polygon', { points: SEA_POLYGON }));
  var defs = el('defs', {});
  defs.appendChild(seaGrad);
  defs.appendChild(seaClip);
  svg.appendChild(defs);

  svg.appendChild(el('polygon', { points: SEA_POLYGON, fill: 'url(#seaGrad)' }));

  // faint ripple texture, clipped to the real sea shape only
  function wavePath(y, amp, wavelength, x0, x1) {
    var d = 'M ' + x0 + ' ' + y,
      x = x0,
      half = wavelength / 2,
      up = true;
    while (x < x1) {
      var nx = Math.min(x + half, x1);
      d += ' Q ' + (x + nx) / 2 + ' ' + (y + (up ? -amp : amp)) + ' ' + nx + ' ' + y;
      x = nx;
      up = !up;
    }
    return d;
  }
  var waveLayer = el('g', { 'clip-path': 'url(#seaClip)', opacity: '0.5' });
  for (var wy = 20; wy < 640; wy += 34) {
    var wl = 46 + (wy % 3) * 14;
    waveLayer.appendChild(
      el('path', {
        d: wavePath(wy, 2.6, wl, -40, 620),
        fill: 'none',
        stroke: 'var(--accent)',
        'stroke-width': 1,
        'stroke-opacity': 0.12,
      }),
    );
  }
  svg.appendChild(waveLayer);

  svg.appendChild(
    el('polyline', {
      points: COASTLINE_POINTS,
      fill: 'none',
      stroke: 'var(--accent)',
      'stroke-width': 1.5,
      'stroke-opacity': 0.55,
      'stroke-linejoin': 'round',
    }),
  );
  svg.appendChild(
    el('text', {
      x: 14,
      y: 26,
      'font-family': 'var(--font-mono)',
      'font-size': '10',
      fill: 'var(--ink-soft)',
      'letter-spacing': '0.08em',
    }),
  ).textContent = 'ARABIAN SEA';
  svg.appendChild(
    el('text', {
      x: 14,
      y: 40,
      'font-family': 'var(--font-mono)',
      'font-size': '8',
      fill: 'var(--ink-faint)',
      'letter-spacing': '0.04em',
      opacity: '0.8',
    }),
  ).textContent = 'real coastline, OpenStreetMap';

  // Dependency links (power/water/road/backup): visible by default on this
  // schematic map. The toggle exists for anyone who wants the decluttered,
  // pins-only view instead.
  var edgeLayer = el('g', { opacity: '1', style: 'transition:opacity .2s;' });
  svg.appendChild(edgeLayer);
  var linksShown = true;
  var linkToggleBtn = document.getElementById('linkToggle');
  linkToggleBtn.classList.add('active');
  linkToggleBtn.textContent = 'Hide dependency links';
  linkToggleBtn.addEventListener('click', function () {
    linksShown = !linksShown;
    edgeLayer.setAttribute('opacity', linksShown ? '1' : '0');
    edgeLayer.style.pointerEvents = linksShown ? '' : 'none';
    linkToggleBtn.classList.toggle('active', linksShown);
    linkToggleBtn.textContent = linksShown ? 'Hide dependency links' : 'Show dependency links';
  });
  var ringLayer = el('g', {});
  svg.appendChild(ringLayer);
  var statusRingLayer = el('g', {});
  svg.appendChild(statusRingLayer);
  var routeLayer = el('g', {});
  svg.appendChild(routeLayer);
  var nodeLayer = el('g', {});
  svg.appendChild(nodeLayer);
  var labelLayer = el('g', {});
  svg.appendChild(labelLayer);
  var statusRingEls = {};

  var EDGE_COLORS = { power: '#C99A3C', water: '#3E7FB0', road: '#9AA6A8' };

  // deterministic small hash per edge id, used to bend road paths so they
  // read as real roads rather than ruler-straight schematic lines
  function hash01(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return (h % 1000) / 1000;
  }

  EDGES.forEach(function (e) {
    var a = byId[e.a],
      b = byId[e.b];
    var elNode;
    if (e.kind === 'road') {
      var mx = (a.x + b.x) / 2,
        my = (a.y + b.y) / 2;
      var dx = b.x - a.x,
        dy = b.y - a.y,
        len = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / len,
        ny = dx / len;
      var bend = (hash01(e.id) - 0.5) * Math.min(len * 0.18, 22);
      var cx = mx + nx * bend,
        cy = my + ny * bend;
      elNode = el('path', {
        d: 'M ' + a.x + ' ' + a.y + ' Q ' + cx + ' ' + cy + ' ' + b.x + ' ' + b.y,
        class: 'edge-line',
        fill: 'none',
        stroke: EDGE_COLORS.road,
        'stroke-width': 2.4,
        'stroke-opacity': 0.62,
        'stroke-linecap': 'round',
      });
    } else {
      elNode = el('line', {
        x1: a.x,
        y1: a.y,
        x2: b.x,
        y2: b.y,
        class: 'edge-line',
        stroke: EDGE_COLORS[e.kind],
        'stroke-width': 1.6,
        'stroke-opacity': 0.55,
      });
    }
    edgeLayer.appendChild(elNode);
    edgeEls[e.id] = elNode;
  });

  function nodeShape(n) {
    var meta = TYPE_META[n.type];
    var g = el('g', { 'data-id': n.id });
    var shapeEl,
      anchorX = n.x,
      anchorY = n.y,
      ringR;

    if (meta.shape === 'pin') {
      var s = meta.size / 24;
      shapeEl = el('path', {
        d: PIN_D,
        transform: 'translate(' + n.x + ',' + n.y + ') scale(' + s + ') translate(-12,-24)',
        class: 'node-pin',
      });
      g.appendChild(shapeEl);
      anchorY = n.y - 16 * s; // the pin's head, where the icon sits
      var headR = meta.size * 0.27;
      g.appendChild(el('circle', { cx: anchorX, cy: anchorY, r: headR, fill: 'var(--surface)' }));
      var glyph = el('text', {
        x: anchorX,
        y: anchorY + 1,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        class: 'node-glyph',
        'font-size': (meta.size * 0.3).toFixed(1),
      });
      glyph.textContent = meta.glyph;
      g.appendChild(glyph);
      ringR = headR + 5;
    } else if (meta.shape === 'square') {
      shapeEl = el('rect', {
        x: n.x - meta.r,
        y: n.y - meta.r,
        width: meta.r * 2,
        height: meta.r * 2,
        rx: 2,
      });
      ringR = meta.r + 5;
      g.appendChild(shapeEl);
    } else if (meta.shape === 'diamond') {
      var r = meta.r;
      shapeEl = el('polygon', {
        points:
          n.x +
          ',' +
          (n.y - r) +
          ' ' +
          (n.x + r) +
          ',' +
          n.y +
          ' ' +
          n.x +
          ',' +
          (n.y + r) +
          ' ' +
          (n.x - r) +
          ',' +
          n.y,
      });
      ringR = meta.r + 5;
      g.appendChild(shapeEl);
    } else if (meta.shape === 'dot') {
      shapeEl = el('circle', { cx: n.x, cy: n.y, r: meta.r });
      ringR = meta.r + 4;
      g.appendChild(shapeEl);
    } else {
      shapeEl = el('circle', { cx: n.x, cy: n.y, r: meta.r });
      ringR = meta.r + 5;
      g.appendChild(shapeEl);
    }
    shapeEl.setAttribute(
      'class',
      shapeEl.getAttribute('class')
        ? shapeEl.getAttribute('class') + ' node-circle'
        : 'node-circle',
    );
    shapeEl.setAttribute('fill', 'var(--safe)');
    shapeEl.setAttribute('stroke', meta.shape === 'pin' ? 'var(--surface)' : 'var(--surface)');
    shapeEl.setAttribute(
      'stroke-width',
      meta.shape === 'dot' ? '1' : n.source === 'estimated' ? '1.5' : '2.5',
    );
    shapeEl.setAttribute(
      'stroke-dasharray',
      meta.shape !== 'dot' && n.source === 'estimated' ? '2,1.5' : 'none',
    );
    if (meta.shape === 'dot') {
      shapeEl.setAttribute('fill-opacity', '0.55');
    }
    shapeEl.setAttribute('data-id', n.id);

    var ring = el('circle', {
      cx: anchorX,
      cy: anchorY,
      r: ringR,
      fill: 'none',
      stroke: 'var(--accent)',
      'stroke-width': 2,
      class: 'crit-ring',
      opacity: 0,
    });
    ringLayer.appendChild(ring);
    ringEls[n.id] = ring;

    var sring = el('circle', {
      cx: anchorX,
      cy: anchorY,
      r: ringR - 1,
      fill: 'none',
      'stroke-width': 2,
      class: 'status-ring',
      opacity: 0,
    });
    statusRingLayer.appendChild(sring);
    statusRingEls[n.id] = sring;

    nodeLayer.appendChild(g);
    nodeEls[n.id] = shapeEl;
    [g, ring, sring].forEach(function (p) {
      scaled.push({ el: p, x: n.x, y: n.y });
    });

    if (meta.label_ok) {
      var ov = LABEL_OVERRIDE[n.id];
      var lx = ov ? n.x + ov.dx : n.x;
      var ly = ov ? n.y + ov.dy : meta.shape === 'pin' ? n.y + 9 : n.y + meta.r + 11;
      var anchor = ov ? ov.anchor : 'middle';
      var lbl = el('text', { x: lx, y: ly, 'text-anchor': anchor, class: 'node-label' });
      lbl.textContent = n.short || n.name.split(',')[0];
      labelLayer.appendChild(lbl);
    }

    g.style.cursor = 'pointer';
    g.addEventListener('click', function () {
      if (mapDragged) return;
      showDetail(n.id);
    });
  }
  NODES.forEach(nodeShape);
  fitPhone();

  function paintNodes(sim) {
    NODES.forEach(function (n) {
      var st = sim.failedNodes[n.id];
      var isolated = sim.isolatedIds.indexOf(n.id) !== -1;
      var color =
        st === 'direct'
          ? 'var(--danger)'
          : st === 'indirect'
            ? 'var(--warning)'
            : isolated
              ? 'var(--warning)'
              : 'var(--safe)';
      nodeEls[n.id].setAttribute('fill', color);

      var sring = statusRingEls[n.id];
      if (sim.strained[n.id]) {
        sring.setAttribute('stroke', 'var(--warning)');
        sring.setAttribute('stroke-dasharray', '3,2');
        sring.classList.add('strained');
        sring.setAttribute('opacity', '0.9');
      } else if (sim.rescued[n.id] && !st) {
        sring.setAttribute('stroke', 'var(--accent)');
        sring.setAttribute('stroke-dasharray', 'none');
        sring.classList.remove('strained');
        sring.setAttribute('opacity', '0.85');
      } else {
        sring.classList.remove('strained');
        sring.setAttribute('opacity', '0');
      }
    });
    EDGES.forEach(function (e) {
      var failed = sim.failedEdges[e.id];
      var line = edgeEls[e.id];
      if (!line) return;
      line.setAttribute('stroke', failed ? 'var(--danger)' : EDGE_COLORS[e.kind]);
      line.setAttribute('stroke-opacity', failed ? 0.85 : e.kind === 'road' ? 0.62 : 0.55);
      line.setAttribute('stroke-dasharray', failed ? '5,3' : 'none');
    });
  }

  /* legend */
  (function buildLegend() {
    var wrap = document.getElementById('legend');
    var rows = [
      ['var(--safe)', 'Operating, road-connected to a hospital'],
      ['var(--warning)', 'Cascade failure or cut off from every hospital'],
      ['var(--danger)', 'Direct flood failure'],
    ];
    rows.forEach(function (r) {
      var d = document.createElement('div');
      d.className = 'legend-row';
      d.innerHTML = '<span class="legend-dot" style="background:' + r[0] + '"></span>' + r[1];
      wrap.appendChild(d);
    });
    var div = document.createElement('div');
    div.className = 'legend-div';
    wrap.appendChild(div);
    var ringRows = [
      ['var(--accent)', 'none', 'Rescued by a backup tie'],
      ['var(--warning)', '3,2', 'Source overloaded beyond capacity'],
    ];
    ringRows.forEach(function (r) {
      var d = document.createElement('div');
      d.className = 'legend-row';
      d.innerHTML =
        '<svg width="14" height="14" style="flex:0 0 auto"><circle cx="7" cy="7" r="5.5" fill="none" stroke="' +
        r[0] +
        '" stroke-width="2" stroke-dasharray="' +
        r[1] +
        '"/></svg>' +
        r[2];
      wrap.appendChild(d);
    });
    var div2 = document.createElement('div');
    div2.className = 'legend-div';
    wrap.appendChild(div2);
    var note = document.createElement('div');
    note.className = 'legend-note';
    note.textContent =
      'Solid outline = verified OpenStreetMap position. Dashed outline = estimated utility placeholder.';
    wrap.appendChild(note);
  })();

  document.getElementById('mapCaption').textContent =
    'North at top. Coastline and node positions are real (OpenStreetMap). Axes are stretched, and a few tightly-packed real clusters (Udupi and Manipal cores) are spread apart for legibility, so this is not true-scale.';

  /* detail drawer */
  var detail = document.getElementById('detail');
  function showDetail(id) {
    var n = byId[id];
    var sim = currentSim;
    document.getElementById('dName').textContent = n.name;
    document.getElementById('dType').textContent = TYPE_META[n.type].label + '  ·  ' + n.id;
    var rows = '';
    rows +=
      '<div class="drow"><span>Elevation (SRTM)</span><span>' +
      n.elev.toFixed(0) +
      ' m</span></div>';
    if (n.pop > 0) {
      var label =
        n.type === 'shelter'
          ? 'Shelter capacity (est.)'
          : n.type === 'hospital'
            ? 'Catchment served (est.)'
            : 'Population (est.)';
      rows +=
        '<div class="drow"><span>' +
        label +
        '</span><span>~' +
        n.pop.toLocaleString() +
        '</span></div>';
      rows +=
        '<div class="drow"><span>Equity weight</span><span>&times;' + n.vuln + '</span></div>';
    }
    if (n.cap) {
      var sl = sim.sourceLoad[n.id];
      rows +=
        '<div class="drow"><span>Rated capacity (est.)</span><span>' +
        sl.cap.toLocaleString() +
        '</span></div>';
      rows +=
        '<div class="drow"><span>Current load</span><span>' +
        Math.round(sl.load).toLocaleString() +
        ' (' +
        Math.round((sl.load / sl.cap) * 100) +
        '%)</span></div>';
    }
    rows +=
      '<div class="drow"><span>How structurally important</span><span>' +
      BETWEENNESS[n.id].toFixed(1) +
      '</span></div>';
    document.getElementById('dRows').innerHTML = rows;
    document.getElementById('dProv').innerHTML =
      n.source === 'osm'
        ? '<span class="prov-badge prov-verified">Verified position</span>'
        : '<span class="prov-badge prov-estimated">Estimated position</span>';
    var st = sim.failedNodes[n.id];
    var isolated = sim.isolatedIds.indexOf(n.id) !== -1;
    var badge = sim.strained[n.id]
      ? '<span class="status-badge status-indirect">Overloaded beyond capacity</span>'
      : sim.rescued[n.id] && !st
        ? '<span class="status-badge status-ok">Operating on backup tie</span>'
        : !st && !isolated
          ? '<span class="status-badge status-ok">Operating</span>'
          : st === 'direct'
            ? '<span class="status-badge status-direct">Direct flood failure</span>'
            : st === 'indirect'
              ? '<span class="status-badge status-indirect">Cascade failure</span>'
              : '<span class="status-badge status-indirect">Cut off from every hospital</span>';
    document.getElementById('dStatus').innerHTML = badge;
    detail.classList.add('show');
  }
  document.getElementById('detailClose').addEventListener('click', function () {
    detail.classList.remove('show');
  });

  /* onboarding banner: plain-language first look, dismissible, remembered,
     and reopenable any time from the header */
  (function () {
    var banner = document.getElementById('onboardBanner');
    var closeBtn = document.getElementById('onboardClose');
    var reopenBtn = document.getElementById('helpReopen');
    var KEY = 'cascade_onboard_dismissed';
    try {
      if (localStorage.getItem(KEY)) banner.classList.add('hidden');
    } catch (e) {}
    closeBtn.addEventListener('click', function () {
      banner.classList.add('hidden');
      try {
        localStorage.setItem(KEY, '1');
      } catch (e) {}
    });
    reopenBtn.addEventListener('click', function () {
      banner.classList.remove('hidden');
      banner.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  })();

  /* ================= STATE + UI WIRING ================= */
  var currentSim = null;

  function fmt(n) {
    return Math.round(n).toLocaleString();
  }

  function update(waterLevel) {
    currentSim = simulate(waterLevel);
    var imp = impactOf(currentSim);
    paintNodes(currentSim);

    document.getElementById('statIsolated').textContent = fmt(imp.isolatedPop) + ' people';
    document.getElementById('statIsolatedCard').classList.toggle('hot', imp.isolatedPop > 0);
    document.getElementById('statFailed').textContent = imp.total;
    document.getElementById('statScore').textContent = fmt(imp.score);
    document.getElementById('statStrained').textContent = imp.strainedCount;
    document.getElementById('statStrained').className = 'v' + (imp.strainedCount > 0 ? ' w' : '');

    var headline = document.getElementById('headline');
    if (imp.isolatedPop === 0 && imp.total === 0 && imp.strainedCount === 0) {
      headline.innerHTML =
        'No assets flooded and every locality retains a road route to a hospital at this level.';
    } else if (imp.isolatedPop > 0 && imp.total === 0 && imp.strainedCount === 0) {
      headline.innerHTML =
        'No building has flooded, but <span class="num">' +
        fmt(imp.isolatedPop) +
        ' people</span> have no surviving road route to any hospital, cut off by flooded crossings alone.';
    } else {
      headline.innerHTML =
        '<span class="num">' +
        imp.total +
        (imp.total === 1 ? ' asset' : ' assets') +
        ' failed</span> directly or by cascade, and <span class="num">' +
        fmt(imp.isolatedPop) +
        ' people</span> are cut off from every hospital by road.';
      if (imp.strainedCount > 0) {
        headline.innerHTML +=
          ' <span class="num">' +
          imp.strainedCount +
          ' surviving source' +
          (imp.strainedCount > 1 ? 's are' : ' is') +
          '</span> now carrying more load than rated capacity via backup ties' +
          (imp.rescuedPop > 0
            ? ', keeping ' + fmt(imp.rescuedPop) + ' people served for now'
            : '') +
          '.';
      }
    }

    renderCriticalPanel();
    renderInterventionsScenario(waterLevel);
    renderRobustPanel();
    if (document.getElementById('routeResult').style.display === 'block') {
      runRouteCompare();
    }
  }

  /* critical assets panel */
  function renderCriticalPanel() {
    var ranked = NODES.filter(function (n) {
      return n.type !== 'main';
    })
      .slice()
      .sort(function (a, b) {
        return BETWEENNESS[b.id] - BETWEENNESS[a.id];
      })
      .slice(0, 6);
    NODES.forEach(function (n) {
      ringEls[n.id].setAttribute('opacity', 0);
    });
    var list = document.getElementById('critList');
    list.innerHTML = '';
    ranked.forEach(function (n, i) {
      ringEls[n.id].setAttribute('opacity', 1);
      var row = document.createElement('div');
      row.className = 'crit-item';
      row.innerHTML =
        '<div><div class="nm">' +
        (i + 1) +
        '. ' +
        n.name +
        '</div><div class="ty">' +
        TYPE_META[n.type].label +
        '</div></div><div class="sc">' +
        BETWEENNESS[n.id].toFixed(1) +
        '</div>';
      row.addEventListener('click', function () {
        showDetail(n.id);
      });
      list.appendChild(row);
    });
  }

  /* route panel */
  var routeA = document.getElementById('routeA'),
    routeB = document.getElementById('routeB');
  NODES.forEach(function (n) {
    var o1 = document.createElement('option');
    o1.value = n.id;
    o1.textContent = n.name;
    var o2 = o1.cloneNode(true);
    routeA.appendChild(o1);
    routeB.appendChild(o2);
  });
  routeA.value = 'R3';
  routeB.value = 'H1';

  function clearRoutes() {
    while (routeLayer.firstChild) routeLayer.removeChild(routeLayer.firstChild);
  }
  function drawPath(path, style) {
    var pts = path.map(function (id) {
      return byId[id];
    });
    var d =
      'M ' +
      pts
        .map(function (p) {
          return p.x + ' ' + p.y;
        })
        .join(' L ');
    var p = el('path', {
      d: d,
      fill: 'none',
      stroke: style.color,
      'stroke-width': style.width,
      'stroke-dasharray': style.dash || 'none',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      opacity: 0.92,
    });
    routeLayer.appendChild(p);
  }

  function runRouteCompare() {
    var a = routeA.value,
      b = routeB.value;
    clearRoutes();
    document.getElementById('routeResult').style.display = 'block';

    var shortest = dijkstraRoad(a, b, null);
    var safest = dijkstraRoad(a, b, currentSim);

    if (shortest) {
      drawPath(shortest.path, { color: '#8B9698', width: 3, dash: '7,5' });
      document.getElementById('rtShortestDist').textContent = shortest.dist.toFixed(1) + ' idx';
      document.getElementById('rtShortestLen').textContent = shortest.path.length + ' stops';
      document.getElementById('rtShortestPath').textContent = shortest.path.join(' → ');
      var blocked =
        shortest.path.some(function (id) {
          return currentSim.failedNodes[id];
        }) ||
        EDGES.some(function (e) {
          if (e.kind !== 'road') return false;
          var ia = shortest.path.indexOf(e.a),
            ib = shortest.path.indexOf(e.b);
          if (ia < 0 || ib < 0 || Math.abs(ia - ib) !== 1) return false;
          return currentSim.failedEdges[e.id];
        });
      document.getElementById('rtShortestNote').innerHTML = blocked
        ? '<div class="route-warn">Blocked at current water level: passes through failed infrastructure.</div>'
        : '<div class="route-ok">Still passable at current water level.</div>';
    } else {
      document.getElementById('rtShortestDist').textContent = 'n/a';
      document.getElementById('rtShortestLen').textContent = 'n/a';
      document.getElementById('rtShortestPath').textContent =
        'No road path exists in the base network.';
      document.getElementById('rtShortestNote').innerHTML = '';
    }

    if (safest) {
      drawPath(safest.path, { color: 'var(--safe)', width: 3.4 });
      document.getElementById('rtSafestDist').textContent = safest.dist.toFixed(1) + ' idx';
      document.getElementById('rtSafestLen').textContent = safest.path.length + ' stops';
      document.getElementById('rtSafestPath').textContent = safest.path.join(' → ');
      var detourNote =
        shortest && safest.dist > shortest.dist + 0.05
          ? '<div class="route-warn">Detour adds ' +
            (safest.dist - shortest.dist).toFixed(1) +
            ' idx vs. the pre-flood shortest route (map is schematic, not to scale).</div>'
          : '<div class="route-ok">Matches the pre-flood shortest route.</div>';
      document.getElementById('rtSafestNote').innerHTML = detourNote;
    } else {
      document.getElementById('rtSafestDist').textContent = 'n/a';
      document.getElementById('rtSafestLen').textContent = 'n/a';
      document.getElementById('rtSafestPath').textContent =
        'No surviving road path at this water level. Origin or destination is cut off.';
      document.getElementById('rtSafestNote').innerHTML =
        '<div class="route-warn">No viable route currently exists between these points.</div>';
    }
  }
  document.getElementById('routeBtn').addEventListener('click', runRouteCompare);

  /* interventions: this-scenario sub-panel */
  function renderInterventionsScenario(waterLevel) {
    var baselineImp = impactOf(currentSim);
    var baseline = combinedScore(baselineImp);
    var results = INTERVENTIONS.map(function (iv) {
      var imp = simulateWithInterventions(waterLevel, [iv]);
      return { iv: iv, reduction: baseline - combinedScore(imp) };
    });
    results.sort(function (x, y) {
      return y.reduction - x.reduction;
    });
    var list = document.getElementById('intervList');
    list.innerHTML = '';
    if (baseline === 0) {
      list.innerHTML =
        '<div class="interv-none">No impact at this water level. Nothing to mitigate yet.</div>';
      return;
    }
    var maxReduction = Math.max.apply(
      null,
      results
        .map(function (r) {
          return r.reduction;
        })
        .concat([1]),
    );
    results.forEach(function (r, i) {
      var pct = baseline > 0 ? Math.round((r.reduction / baseline) * 100) : 0;
      var barPct =
        maxReduction > 0 ? Math.max(2, Math.round((r.reduction / maxReduction) * 100)) : 2;
      var card = document.createElement('div');
      card.className = 'interv';
      card.innerHTML =
        '<div class="interv-top">' +
        '<div class="interv-rank">' +
        (i + 1) +
        '</div>' +
        '<div style="flex:1"><div class="interv-name">' +
        r.iv.label +
        '</div><div class="interv-cost">~₹' +
        r.iv.costLakh +
        'L</div></div>' +
        '<div class="cost-pill cost-' +
        r.iv.cost +
        '">' +
        r.iv.cost +
        '</div>' +
        '</div>' +
        '<div class="interv-bottom">' +
        '<div class="interv-bar-track"><div class="interv-bar-fill" style="width:' +
        barPct +
        '%"></div></div>' +
        '<div class="interv-pct">' +
        (r.reduction > 0 ? '-' + pct + '%' : '0%') +
        '</div>' +
        '</div>';
      list.appendChild(card);
    });
  }

  /* interventions: robust (multi-scenario, budget-constrained) sub-panel */
  (function buildScenarioTable() {
    var tbody = document.getElementById('scenarioTable');
    SCENARIOS.forEach(function (sc) {
      var imp = impactOf(simulate(sc.level));
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td>' +
        sc.label +
        '</td><td class="num">' +
        sc.level +
        'm</td><td class="num">' +
        Math.round(sc.weight * 100) +
        '%</td>' +
        '<td class="num">' +
        fmt(imp.isolatedPop) +
        '</td><td class="num">' +
        fmt(imp.score) +
        '</td>';
      tbody.appendChild(tr);
    });
  })();

  var budgetSlider = document.getElementById('budgetSlider');
  var budgetVal = document.getElementById('budgetVal');

  function renderRobustPanel() {
    var budget = parseFloat(budgetSlider.value);
    budgetVal.textContent = '₹' + budget + 'L';

    var result = optimalPortfolio(budget);
    var pct = result.baseline > 0 ? Math.round((result.best.reduction / result.baseline) * 100) : 0;
    document.getElementById('portfolioReduction').textContent = result.best.ivs.length
      ? '-' + pct + '% expected impact'
      : 'No mitigation fits this budget';
    var ul = document.getElementById('portfolioList');
    ul.innerHTML = '';
    if (result.best.ivs.length === 0) {
      var li = document.createElement('li');
      li.textContent = 'Increase the budget to afford a mitigation.';
      ul.appendChild(li);
    } else {
      result.best.ivs.forEach(function (iv) {
        var li = document.createElement('li');
        li.textContent = iv.label + ' (~₹' + iv.costLakh + 'L)';
        ul.appendChild(li);
      });
      var liCost = document.createElement('li');
      liCost.style.color = 'var(--ink-faint)';
      liCost.textContent = 'Total: ₹' + result.best.cost + 'L of ₹' + budget + 'L budget';
      ul.appendChild(liCost);
    }

    // per-intervention cost-effectiveness ranking (expected value, standalone)
    var chosenIds = result.best.ivs.map(function (iv) {
      return iv.id;
    });
    var rows = INTERVENTIONS.map(function (iv) {
      var reduction = result.baseline - expectedImpact([iv]);
      return { iv: iv, reduction: reduction, ratio: reduction / iv.costLakh };
    });
    rows.sort(function (x, y) {
      return y.ratio - x.ratio;
    });
    var maxRatio = Math.max.apply(
      null,
      rows
        .map(function (r) {
          return r.ratio;
        })
        .concat([0.001]),
    );
    var list = document.getElementById('intervListRobust');
    list.innerHTML = '';
    rows.forEach(function (r, i) {
      var barPct = Math.max(2, Math.round((r.ratio / maxRatio) * 100));
      var isChosen = chosenIds.indexOf(r.iv.id) !== -1;
      var card = document.createElement('div');
      card.className = 'interv' + (isChosen ? ' chosen' : '');
      card.innerHTML =
        '<div class="interv-top">' +
        '<div class="interv-rank">' +
        (i + 1) +
        '</div>' +
        '<div style="flex:1"><div class="interv-name">' +
        r.iv.label +
        (isChosen ? ' <span class="interv-check">&#10003; in plan</span>' : '') +
        '</div><div class="interv-cost">~₹' +
        r.iv.costLakh +
        'L &middot; expected reduction ' +
        fmt(r.reduction) +
        '</div></div>' +
        '<div class="cost-pill cost-' +
        r.iv.cost +
        '">' +
        r.iv.cost +
        '</div>' +
        '</div>' +
        '<div class="interv-bottom">' +
        '<div class="interv-bar-track"><div class="interv-bar-fill" style="width:' +
        barPct +
        '%"></div></div>' +
        '<div class="interv-pct">' +
        r.ratio.toFixed(1) +
        '/₹L</div>' +
        '</div>';
      list.appendChild(card);
    });
  }
  budgetSlider.addEventListener('input', renderRobustPanel);

  /* tabs */
  var tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabBtns.forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');
      document.querySelectorAll('.panel').forEach(function (p) {
        p.classList.remove('active');
      });
      document.getElementById('panel-' + btn.dataset.panel).classList.add('active');
    });
  });
  var subtabBtns = document.querySelectorAll('.subtab-btn');
  subtabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      subtabBtns.forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');
      document.querySelectorAll('.subpanel').forEach(function (p) {
        p.classList.remove('active');
      });
      document.getElementById('sub-' + btn.dataset.sub).classList.add('active');
    });
  });

  /* water level controls */
  var slider = document.getElementById('wlSlider');
  var wlVal = document.getElementById('wlVal');
  var presetBtns = document.querySelectorAll('.preset-btn');
  function setLevel(v) {
    v = parseFloat(v);
    slider.value = v;
    wlVal.innerHTML = v.toFixed(1) + '<span>m</span>';
    presetBtns.forEach(function (b) {
      b.classList.toggle('active', parseFloat(b.dataset.level) === v);
    });
    update(v);
  }
  slider.addEventListener('input', function () {
    setLevel(slider.value);
  });
  presetBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      setLevel(b.dataset.level);
    });
  });

  /* init */
  setLevel(1.5);
})();
