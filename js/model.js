// The flood model: what fails at each water level, which upgrades help and which routes stay open.
(() => {
  'use strict';

  const { NODES, EDGES } = RippleParts;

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

  Object.assign(RippleParts, {
    byId,
    BETWEENNESS,
    simulate,
    impactOf,
    dijkstraRoad,
    combinedScore,
    INTERVENTIONS,
    simulateWithInterventions,
    SCENARIOS,
    optimalPortfolio,
    expectedImpact,
  });
})();
