'use client';
import { useEffect, useState, useRef, useCallback } from 'react';

/** Include all search parameters in query or change scope to invalidate. */
export function useQueryTurn(query, search, {delay=240, minLength=1, scope=''}={}) {
  const term = query.trim();
  const [revision, bump] = useState(0);
  const retry = useCallback(() => bump(n=>n+1), []);
  const latest = useRef(search);
  useEffect(()=>{ latest.current = search; }, [search]);
  const [result, set] = useState(null);
  const enabled = term.length >= minLength;
  useEffect(()=>{
    if (!enabled) { set(null); return; }
    const controller = new AbortController();
    const {signal} = controller;
    const update = fields => {
      if (!signal.aborted) set({term,scope,revision,...fields});
    };
    update({status:'waiting'});
    const timer = setTimeout(async()=>{
      update({status:'loading'});
      try {
        const data = await latest.current(term,signal);
        update({status:'success',data});
      } catch (error) { update({status:'error',error}); }
    },Math.max(0,delay));
    return ()=>{clearTimeout(timer); controller.abort();};
  },[enabled,term,delay,revision,scope]);
  const current = enabled && result?.term===term && result.scope===scope &&
    result.revision===revision ? result : null;
  return {status: current?.status ?? (enabled?'waiting':'idle'),
    data:current?.data, error:current?.error, retry};
}
