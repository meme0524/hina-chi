function hiddenStream(stream) {
  const hash = stream?.sync?.hash;
  if (typeof hash !== "string" || !hash) return false;
  try {
    return JSON.parse(hash).hidden === true;
  } catch {
    return false;
  }
}

function cleanStream(stream) {
  if (!stream?.title || !stream?.date) return null;
  if (stream.status === "cancelled" || stream.status === "canceled") return null;
  if (hiddenStream(stream)) return null;
  const title = String(stream.title).trim();
  if (!title) return null;
  return {
    title,
    date: stream.date,
    startTime: stream.startTime || stream.time || "",
  };
}

function cleanEvent(event) {
  if (!event?.title) return null;
  const start = event.startDate || event.date;
  if (!start) return null;
  let end = event.endDate || start;
  if (end < start) end = start;
  const title = String(event.title).trim();
  if (!title) return null;
  return {
    title,
    startDate: start,
    endDate: end,
    desc: event.desc ? String(event.desc) : "",
  };
}

export function readScheduleFile(raw) {
  if (!raw || typeof raw !== "object") return { streams: [], events: [] };
  const legacyStreams = Array.isArray(raw.data?.streams) ? raw.data.streams : null;
  const modern = raw.formatVersion === 2 || (Array.isArray(raw.streams) && !legacyStreams);
  const streams = modern ? raw.streams : legacyStreams || [];
  const events = Array.isArray(raw.events) ? raw.events : [];
  return {
    streams: streams.map(cleanStream).filter(Boolean),
    events: events.map(cleanEvent).filter(Boolean),
  };
}
