import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createElement as h, act } from 'react';
import * as api from './index.js';

const {window} = new JSDOM('<button>Start</button><main></main>');
Object.assign(globalThis,{window,document:window.document,IS_REACT_ACT_ENVIRONMENT:true});
const {createRoot} = await import('react-dom/client');
const root = createRoot(document.querySelector('main'));
const render = element => act(()=>root.render(element));

test('an old search cannot overwrite the current result',async()=>{
  let state;
  const requests={};
  function Search({q}) {
    state=api.useQueryTurn(q,(key,signal)=>new Promise(resolve=>{
      requests[key]={signal,resolve};
    }),{delay:0});
    return null;
  }
  const search=async q=>{
    await render(h(Search,{q}));
    await act(()=>new Promise(resolve=>setTimeout(resolve,15)));
  };
  await search('a');
  await search('ab');
  assert.equal(requests.a.signal.aborted,true);
  await act(async()=>requests.ab.resolve('current'));
  await act(async()=>requests.a.resolve('old'));
  assert.equal(state.data,'current');
  await search('');
  assert.equal(state.status,'idle');
  await act(()=>root.unmount());
});
