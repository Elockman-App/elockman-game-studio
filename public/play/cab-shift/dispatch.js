(function (root) {
  const stops = {
    stand: { name: 'Taxi Stand', x: 122, y: 302, lane: 's' },
    ferry: { name: 'Ferry Terminal', x: 120, y: 239, lane: 'f' },
    downtown: { name: 'Downtown', x: 299, y: 144, lane: 'd' },
    market: { name: 'Bay Market', x: 249, y: 213, lane: 'm' },
    hotel: { name: 'Alder Hotel', x: 147, y: 79, lane: 'h' },
    depot: { name: 'Harbor Works', x: 317, y: 290, lane: 'w' }
  };
  const joints = {
    s: [156, 302], f: [156, 239], c: [156, 190], h: [156, 79],
    d: [299, 144], e: [299, 190], m: [249, 190], w: [317, 302]
  };
  const streets = [['s','f'],['f','c'],['c','h'],['c','m'],['m','e'],['e','d'],['s','w'],['w','e']];
  const drivers = ['Ray', 'June', 'Ellis'];
  const makeCall = (from, to, fare, wait = 22, at = 0) => ({ from, to, fare, wait, at });
  const shifts = [
    { name: 'First Ferry', time: '07:10 AM', tone: 'morning', calls: [
      makeCall('ferry','downtown',110,0), makeCall('downtown','ferry',140,19,3)
    ] },
    { name: 'Market Morning', time: '09:25 AM', tone: 'market', calls: [
      makeCall('ferry','downtown',115,0), makeCall('stand','market',90,17,1),
      makeCall('downtown','hotel',120,19,5), makeCall('market','ferry',105,19,7)
    ] },
    { name: 'Last Boat In', time: '03:40 PM', tone: 'afternoon', contract: { goal: 3, time: 29, bonus: 85 },
      calls: [makeCall('ferry','hotel',125,0), makeCall('stand','downtown',110,16,1),
        makeCall('hotel','ferry',120,13,5), makeCall('downtown','ferry',145,15,7),
        makeCall('market','stand',85,12,11)] },
    { name: 'Harbor Rush', time: '06:15 PM', tone: 'evening', contract: { goal: 4, time: 39, bonus: 110 },
      calls: [makeCall('ferry','downtown',135,0), makeCall('stand','depot',120,15,1),
        makeCall('market','hotel',105,14,3), makeCall('downtown','market',100,15,6),
        makeCall('depot','ferry',140,15,7), makeCall('hotel','stand',130,14,11),
        makeCall('ferry','downtown',125,13,17)] }
  ];
  const investments = [
    { id: 'cab2', name: 'Second Taxi', price: 210, description: 'Hire June and dispatch two rides at once.' },
    { id: 'shelter', name: 'Covered Stand', price: 140, description: 'Riders wait 5s longer. Empty returns cost $12 instead of $20.' },
    { id: 'radio', name: 'Dispatch Radio', price: 235, description: 'Cabs reach pickups and return to the stand 25% faster.' },
    { id: 'cab3', name: 'Third Taxi', price: 410, description: 'Hire Ellis and open a third bay at the stand.' }
  ];
  const parkingOffsets = [[0,0],[10,14],[-4,-14]];
  const shiftInfo = (number) => shifts[Math.min(number - 1, shifts.length - 1)];
  const home = (id) => {
    const [x,y] = parkingOffsets[id];
    return [stops.stand.x + x, stops.stand.y + y];
  };
  const point = (stop) => [stops[stop].x, stops[stop].y];
  const length = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

  function route(from, to, id) {
    function endpoint(stop) { return stop === 'stand' ? home(id) : point(stop); }
    const start = stops[from].lane;
    const finish = stops[to].lane;
    const costs = { [start]: 0 };
    const prev = {};
    const remaining = new Set(Object.keys(joints));
    while (remaining.size) {
      const node = [...remaining].sort((a, b) => (costs[a] ?? Infinity) - (costs[b] ?? Infinity))[0];
      if (node === finish) break;
      remaining.delete(node);
      for (const [a, b] of streets) {
        const next = a === node ? b : b === node ? a : null;
        if (!remaining.has(next)) continue;
        const price = costs[node] + length(joints[node], joints[next]);
        if (price < (costs[next] ?? Infinity)) { costs[next] = price; prev[next] = node; }
      }
    }
    if (from === to) return [endpoint(from), endpoint(to)];
    const path = [endpoint(to), joints[finish]];
    for (let node = finish; node !== start; ) {
      node = prev[node];
      path.push(joints[node]);
    }
    const first = endpoint(from);
    if (from === 'stand') path.push([joints.s[0], first[1]]);
    path.push(first);
    return path.reverse().filter((p, i, list) => !i || length(list[i - 1], p) > 0);
  }

  function activeCall(state, call) {
    if (!state.started) return call.at === 0 && call.status === 'open';
    return call.status === 'open' && call.at <= state.elapsed &&
      (!call.wait || state.elapsed < deadline(state, call));
  }

  function deadline(state, call) {
    return call.at + call.wait + (state.owned.includes('shelter') ? 5 : 0);
  }

  function beginShift(state) {
    const info = shiftInfo(state.number);
    state.calls = info.calls.map((call, id) => ({ ...call, id, status: 'open' }));
    state.cabs = drivers.slice(0, state.owned.includes('cab3') ? 3 : state.owned.includes('cab2') ? 2 : 1)
      .map((name, id) => ({ id, name, at: 'stand', leg: null, queued: null, idle: 0 }));
    Object.assign(state, { elapsed: 0, started: false, done: false, gross: 0, spent: 0,
      rides: 0, missed: 0, bonus: 0, contractEarned: false, awardClaimed: false });
    state.notice = 'A rider is waiting at the ferry.';
  }

  function fresh() {
    const state = { version: 1, cash: 0, number: 1, owned: [], grant: 0, sound: true, motion: false };
    beginShift(state);
    return state;
  }

  function restore(json) {
    try {
      const state = JSON.parse(json);
      const validStop = (name) => Object.hasOwn(stops, name);
      const isCall = (call, index) => call.id === index && validStop(call.from) && validStop(call.to) &&
        ['open','reserved','served','missed'].includes(call.status);
      const isCab = (cab, index) => cab.id === index && validStop(cab.at) &&
        (!cab.leg || (validStop(cab.leg.to) && ['pickup','ride','empty','park'].includes(cab.leg.kind) &&
          Array.isArray(cab.leg.path) && Number.isFinite(cab.leg.duration) && cab.leg.duration > 0));
      if (state?.version === 1 && Number.isSafeInteger(state.cash) && state.cash >= 0 &&
          Number.isSafeInteger(state.number) && state.number >= 1 && Array.isArray(state.owned) &&
          state.owned.every((id) => investments.some((item) => item.id === id)) &&
          Number.isFinite(state.elapsed) && Number.isSafeInteger(state.grant) &&
          state.calls?.length && state.calls.every(isCall) && state.cabs?.length &&
          state.cabs.length <= drivers.length && state.cabs.every(isCab)) return state;
    } catch {}
    return fresh();
  }

  function leg(state, cab, to, kind, id = null) {
    const path = route(cab.at, to, cab.id);
    const total = path.reduce((sum, p, i) => i ? sum + length(path[i - 1], p) : sum, 0);
    const rate = kind !== 'ride' && state.owned.includes('radio') ? 72.5 : 58;
    cab.leg = { kind, to, id, path, total, duration: Math.max(kind === 'ride' ? 1.4 : .65, total / rate),
      start: state.elapsed };
  }

  function available(state, call) {
    if (!activeCall(state, call) || state.done) return [];
    const availableCabs = [];
    for (const cab of state.cabs) {
      const target = cab.leg && state.calls[cab.leg.id];
      if (target?.to === call.from && cab.queued === null && ['ride','pickup'].includes(cab.leg.kind))
        availableCabs.push({ cab, mode: 'queue' });
      if (!cab.leg) availableCabs.push({ cab, mode: 'assign' });
    }
    return availableCabs.sort((a, b) => {
      const rank = ({ cab, mode }) => mode === 'queue' ? 1 : cab.at === call.from ? 0 : 2;
      return rank(a) - rank(b);
    });
  }

  function assign(state, callId, cabId) {
    const call = state.calls[callId];
    const option = call && available(state, call).find(({ cab }) => cab.id === cabId);
    if (!option) return false;
    const { cab, mode } = option;
    state.started = true;
    call.status = 'reserved';
    if (mode === 'queue') {
      cab.queued = call.id;
      state.notice = `${cab.name} · Next ride queued from ${stops[call.from].name}.`;
    } else {
      leg(state, cab, call.from, 'pickup', call.id);
      state.notice = `${cab.name} · Heading to ${stops[call.from].name}.`;
    }
    return true;
  }

  const emptyCost = (state) => state.owned.includes('shelter') ? 12 : 20;
  function arrive(state, cab) {
    const { to, kind, id } = cab.leg;
    cab.at = to;
    cab.idle = state.elapsed;
    cab.leg = null;
    if (kind === 'park') return;
    if (kind === 'empty') {
      const cost = emptyCost(state);
      state.cash -= cost;
      state.spent += cost;
      state.notice = `${cab.name} · Empty return −$${cost}.`;
      return;
    }
    const call = state.calls[id];
    if (kind === 'pickup') {
      leg(state, cab, call.to, 'ride', id);
      state.notice = `${cab.name} · Passenger aboard for ${stops[call.to].name}.`;
      return;
    }
    call.status = 'served';
    state.cash += call.fare;
    state.gross += call.fare;
    state.rides++;
    state.notice = `${cab.name} · Dropped off at ${stops[to].name} · +$${call.fare}.`;
    const contract = shiftInfo(state.number).contract;
    if (contract && !state.contractEarned && state.rides >= contract.goal && state.elapsed <= contract.time) {
      state.contractEarned = true;
      state.cash += contract.bonus;
      state.bonus += contract.bonus;
      state.notice += ` Contract +$${contract.bonus}!`;
    }
    if (cab.queued !== null) {
      const next = state.calls[cab.queued];
      cab.queued = null;
      leg(state, cab, next.from, 'pickup', next.id);
      return;
    }
    if (to === 'ferry') {
      // Ferry and stand share the terminal block. Repositioning within it has no toll.
      leg(state, cab, 'stand', 'park');
    }
  }

  function tick(state, seconds) {
    if (!state.started || state.done || seconds <= 0) return false;
    state.elapsed += seconds;
    let changed = false;
    for (const cab of state.cabs) {
      if (cab.leg && state.elapsed - cab.leg.start >= cab.leg.duration) {
        arrive(state, cab);
        changed = true;
      }
    }
    for (const call of state.calls) {
      if (call.status === 'open' && call.wait && state.elapsed >= deadline(state, call)) {
        call.status = 'missed';
        state.missed++;
        changed = true;
      }
    }
    const callsLeft = state.calls.some((call) => call.status === 'open' || call.status === 'reserved');
    for (const cab of state.cabs) {
      if (!cab.leg && cab.at !== 'stand' && (!callsLeft || state.elapsed - cab.idle >= 22)) {
        leg(state, cab, 'stand', 'empty');
        state.notice = `${cab.name} · Returning empty. Cost $${emptyCost(state)}.`;
        changed = true;
      }
    }
    if (!callsLeft && state.cabs.every((cab) => !cab.leg)) {
      state.done = true;
      changed = true;
    }
    return changed;
  }

  function nextShift(state) {
    if (!state.done) return false;
    state.number++;
    beginShift(state);
    return true;
  }

  function buy(state, id) {
    const item = investments.find((offer) => offer.id === id);
    if (!item || state.owned.includes(id) || (state.started && !state.done) ||
        (id === 'cab3' && !state.owned.includes('cab2')) || state.cash < item.price) return false;
    state.cash -= item.price;
    state.owned.push(id);
    if (id === 'cab2' || id === 'cab3') {
      const index = state.cabs.length;
      state.cabs.push({ id: index, name: drivers[index], at: 'stand', leg: null, queued: null, idle: 0 });
    }
    return true;
  }

  function reward(state, id, number) {
    if (!Number.isSafeInteger(id) || id <= state.grant) return false;
    state.grant = id;
    if (number !== state.number || !state.done || state.awardClaimed) return false;
    state.awardClaimed = true;
    state.cash += 35;
    return true;
  }

  function pose(state, cab, elapsed = state.elapsed) {
    if (!cab.leg) {
      const [x, y] = cab.at === 'stand' ? home(cab.id) : point(cab.at);
      return { x, y, direction: cab.at === 'stand' ? 0 : -Math.PI / 2 };
    }
    const { path, duration, start, total } = cab.leg;
    let distance = Math.min(1, Math.max(0, (elapsed - start) / duration)) * total;
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1], b = path[i];
      const segment = length(a, b);
      if (distance <= segment || i === path.length - 1) {
        const t = segment ? Math.min(1, distance / segment) : 0;
        return { x: a[0] + t * (b[0] - a[0]), y: a[1] + t * (b[1] - a[1]),
          direction: segment ? Math.atan2(b[1] - a[1], b[0] - a[0]) : 0 };
      }
      distance -= segment;
    }
  }

  const api = { stops, streets, joints, investments, shiftInfo, activeCall, deadline, route,
    emptyCost, available, assign, tick, fresh, restore, nextShift, buy, reward, pose };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Dispatch = api;
})(globalThis);
