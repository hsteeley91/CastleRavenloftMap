/* Battle-map registry. Later segments register onto RAVEN_BATTLE_MAP_SEGMENTS. */
(function (global) {
  const segments = [];
  if (global.RAVEN_BATTLE_MAP_SEGMENT1) segments.push(global.RAVEN_BATTLE_MAP_SEGMENT1);
  if (global.RAVEN_BATTLE_MAP_SEGMENT2) segments.push(global.RAVEN_BATTLE_MAP_SEGMENT2);
  if (global.RAVEN_BATTLE_MAP_SEGMENT3) segments.push(global.RAVEN_BATTLE_MAP_SEGMENT3);
  if (global.RAVEN_BATTLE_MAP_SEGMENT4) segments.push(global.RAVEN_BATTLE_MAP_SEGMENT4);
  if (global.RAVEN_BATTLE_MAP_SEGMENT5) segments.push(global.RAVEN_BATTLE_MAP_SEGMENT5);
  if (global.RAVEN_BATTLE_MAP_SEGMENT6) segments.push(global.RAVEN_BATTLE_MAP_SEGMENT6);
  if (global.RAVEN_BATTLE_MAP_SEGMENT7) segments.push(global.RAVEN_BATTLE_MAP_SEGMENT7);

  const maps = {};
  segments.forEach((segment) => {
    Object.keys(segment.maps || {}).forEach((id) => {
      maps[id] = segment.maps[id];
    });
  });

  function get(id) {
    return maps[id] || null;
  }

  function has(id) {
    return !!maps[id];
  }

  function ids() {
    return Object.keys(maps);
  }

  global.RAVEN_BATTLE_MAPS = {
    segments,
    maps,
    get,
    has,
    ids,
  };
  global.RAVENLOFT_BATTLE_MAPS = global.RAVEN_BATTLE_MAPS;
})(window);
