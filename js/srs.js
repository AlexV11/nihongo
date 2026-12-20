// Motor de Repetición Espaciada (SRS)
// Estados: 'nuevo' | 'aprendiendo' | 'difícil' | 'conocido'

const DAY_MS = 24 * 60 * 60 * 1000;

export function getCardRecord(srsMap, id) {
  return (
    srsMap[id] || {
      state: 'nuevo',
      intervalDays: 0,
      ease: 2.5,
      reps: 0,
      lapses: 0,
      nextReview: null,
      lastReview: null
    }
  );
}

export function reviewCard(srsMap, id, rating, baseIntervalDays = 1) {
  // rating: 'again' (difícil/olvidado), 'hard' (cuesta), 'good' (bien), 'easy' (fácil)
  const prev = getCardRecord(srsMap, id);
  const now = Date.now();
  let { intervalDays, ease, reps, lapses, state } = prev;

  if (rating === 'again') {
    reps = 0;
    lapses += 1;
    intervalDays = 0;
    ease = Math.max(1.3, ease - 0.2);
    state = 'difícil';
  } else if (rating === 'hard') {
    reps += 1;
    intervalDays = Math.max(baseIntervalDays, Math.round((intervalDays || baseIntervalDays) * 1.2));
    ease = Math.max(1.3, ease - 0.1);
    state = reps >= 2 ? 'aprendiendo' : 'difícil';
  } else if (rating === 'good') {
    reps += 1;
    if (reps === 1) intervalDays = baseIntervalDays;
    else if (reps === 2) intervalDays = Math.max(3, baseIntervalDays * 3);
    else intervalDays = Math.round(intervalDays * ease);
    state = intervalDays >= 14 ? 'conocido' : 'aprendiendo';
  } else if (rating === 'easy') {
    reps += 1;
    ease = Math.min(3.0, ease + 0.15);
    if (reps === 1) intervalDays = Math.max(4, baseIntervalDays * 4);
    else intervalDays = Math.round((intervalDays || baseIntervalDays) * ease * 1.3);
    state = intervalDays >= 10 ? 'conocido' : 'aprendiendo';
  }

  const nextReview =
    intervalDays === 0
      ? new Date(now + 10 * 60 * 1000).toISOString() // 10 minutos
      : new Date(now + intervalDays * DAY_MS).toISOString();

  return {
    ...srsMap,
    [id]: {
      state,
      intervalDays,
      ease,
      reps,
      lapses,
      lastReview: new Date(now).toISOString(),
      nextReview
    }
  };
}

export function buildStudyQueue(allVocab, srsMap, newPerDay = 10) {
  const now = Date.now();
  const due = [];
  const fresh = [];

  for (const item of allVocab) {
    const rec = srsMap[item.id];
    if (!rec || rec.state === 'nuevo') {
      fresh.push(item);
    } else if (!rec.nextReview || new Date(rec.nextReview).getTime() <= now) {
      due.push(item);
    }
  }

  return [...due, ...fresh.slice(0, newPerDay)];
}

export function getSrsStats(allVocab, srsMap) {
  const counts = { nuevo: 0, aprendiendo: 0, difícil: 0, conocido: 0, due: 0 };
  const now = Date.now();

  for (const item of allVocab) {
    const rec = srsMap[item.id];
    if (!rec) {
      counts.nuevo += 1;
    } else {
      counts[rec.state] = (counts[rec.state] || 0) + 1;
      if (!rec.nextReview || new Date(rec.nextReview).getTime() <= now) {
        counts.due += 1;
      }
    }
  }
  return counts;
}
