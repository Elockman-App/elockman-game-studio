(() => {
  'use strict';
  const D = Dispatch;
  const $ = (id) => document.getElementById(id);
  const cash = (amount) => '$' + amount.toLocaleString('en-US');
  const KEY = 'port-alder-cab-shift-v1';
  const panel = $('panel');
  const native = window.CabShiftAndroid;
  let state = D.fresh();
  let storageError = false;
  try { state = D.restore(localStorage.getItem(KEY)); } catch { storageError = true; }
  let selected = 0, showing = '', adPending = false, adNotice = '', privacyOptions = false, policyLink = false;
  let lastFrame = performance.now(), lastPaint = 0, lastSave = lastFrame, signature = '';
  let audio, cityDirty = true, mapEventUntil = 0;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches && !state.started && state.number === 1) state.motion = true;

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      storageError = false;
      return true;
    } catch {
      storageError = true;
      return false;
    }
  }

  function chime(...notes) {
    if (!state.sound) return;
    try {
      audio ||= new AudioContext();
      audio.resume().catch(() => {});
      notes.forEach((frequency,index)=>{
        const time=audio.currentTime+index*.095;
        const wave=audio.createOscillator(), volume=audio.createGain();
        wave.frequency.value=frequency;
        volume.gain.setValueAtTime(.001,time);
        volume.gain.exponentialRampToValueAtTime(.045,time+.016);
        volume.gain.exponentialRampToValueAtTime(.001,time+.17);
        wave.connect(volume); volume.connect(audio.destination); wave.start(time); wave.stop(time+.18);
      });
    } catch {}
  }
  const name = (id) => D.stops[id].name;
  const visible = () => state.calls.filter((call) => D.activeCall(state,call));
  const wait = (call) => call.wait ? Math.max(0,Math.ceil(D.deadline(state,call)-state.elapsed)) + 's to book' : 'Ready to book';
  function updateText(id, value) {
    const element = $(id);
    if (element.textContent!==value) element.textContent=value;
  }

  function mapEvent(text, stop) {
    const event=$('map-event');
    const [x,y]=PortAlder.marker(stop);
    event.style.left=`${x}%`;
    event.style.top=`${y}%`;
    event.textContent=text;
    event.hidden=false;
    mapEventUntil=performance.now()+4400;
  }

  function board(force = false) {
    const info = D.shiftInfo(state.number), open = visible();
    const changing = JSON.stringify([state.number,state.done,state.notice,state.cash,selected,storageError,adPending,
      state.cabs.map(cab=>[cab.at,cab.leg?.kind,cab.queued]),
      open.map((call) => [call.id,wait(call),D.available(state,call).map(({cab,mode}) => [cab.id,mode])]),
      info.contract ? Math.max(0,Math.ceil(info.contract.time-state.elapsed)) : null]);
    if (!force && signature === changing) return;
    signature = changing;
    cityDirty = true;
    updateText('cash',cash(state.cash));
    $('shift-number').textContent = 'SHIFT '+String(state.number).padStart(2,'0');
    $('shift-name').textContent = state.number > 4 ? 'Harbor Rush · Overtime' : info.name;
    const [baseHour, baseMinutes] = info.time.split(' ')[0].split(':').map(Number);
    const minutes=baseMinutes+Math.floor(state.elapsed/3), hour=(baseHour+Math.floor(minutes/60)-1)%12+1;
    $('clock').textContent = String(hour).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')+' '+info.time.slice(-2);
    $('desk-status').textContent = state.done ? 'Shift complete' : open.length ?
      (open.length===1?'1 open call':open.length+' open calls') : 'On shift';
    $('contract').hidden = !info.contract;
    if (info.contract) {
      const seconds=Math.max(0,Math.ceil(info.contract.time-state.elapsed));
      $('contract').textContent = state.contractEarned ? 'Contract complete · +'+cash(info.contract.bonus) :
        seconds ? `Crisis contract · ${state.rides}/${info.contract.goal} rides · ${seconds}s · +${cash(info.contract.bonus)}` :
          'Crisis contract ended · finish your shift';
    }
    const active = document.activeElement?.id;
    const candidates=open.map((call)=> {
      const [x,y]=PortAlder.marker(call.from);
      return `<button type="button" id="pin-${call.id}" class="pin" data-pin="${call.id}" style="left:${x}%;top:${y}%"
          aria-label="${name(call.from)} call, ${cash(call.fare)}" aria-pressed="${selected===call.id}">
          ${cash(call.fare)}<small>${state.number===1 && call.id===1?'RETURN FARE':call.wait?'CALL':'PICKUP'}</small></button>`;
    });
    replace($('markers'),candidates.join(''));
    replace($('fleet'),state.cabs.map((cab)=>{
      const phase=cab.leg?.kind;
      const status=phase==='ride'?'Passenger aboard':phase==='pickup'?'Picking up':
        phase==='empty'?'Empty return':phase==='park'?'Parking':cab.at==='stand'?'Parked':'Ready';
      return `<span class="cab-chip cab-${cab.id}"><b>${cab.name}</b> · ${status}${cab.queued===null?'':' · Next booked'}</span>`;
    }).join('')+(state.owned.includes('shelter')?'<span class="cab-chip stand-chip">Covered Stand</span>':''));
    const focusCall = open.find((call) => call.id===selected);
    const sorted=focusCall ? [focusCall,...open.filter((call)=>call!==focusCall)] : open;
    const calls=sorted.map((call)=>{
      const available=D.available(state,call);
      return `<article class="call ${call.id===selected?'selected':''}" id="call-${call.id}">
        <div><h3>${name(call.from)} → ${name(call.to)}</h3>
          <p><span class="fare">+${cash(call.fare)}</span> · <span id="wait-${call.id}"></span></p></div>
        <div class="actions">${available.map(({cab,mode})=>`<button type="button" id="call-${call.id}-cab-${cab.id}" class="action ${mode}"
          data-call="${call.id}" data-cab="${cab.id}" aria-label="${mode==='queue'?'Queue Next for':'Assign'} ${cab.name}: ${name(call.from)} to ${name(call.to)}">
          ${mode==='queue'?'Queue Next':'Assign '+cab.name}</button>`).join('') || '<p>Fleet busy</p>'}</div>
        ${state.number===1 && call.id===1?'<p class="return-tip">Book the ride back. Save $20.</p>':''}</article>`;
    });
    const fallback=state.done ?
      `<div class="call"><div><h3>Shift settled</h3><p>Review fares or open the next shift.</p></div>
        <div class="actions"><button class="action alt" type="button" id="summary-tab">Shift report</button>
        <button class="action" type="button" id="desk-next" ${adPending?'disabled':''}>Next Shift</button></div></div>` :
      `<p class="empty">${state.cabs.some(cab=>cab.queued!==null)
        ?'Next pickup booked. It starts after drop-off.'
        : state.number===1 && !state.rides ? 'The $110 fare arrives at the Downtown drop-off.'
        : 'Your drivers are on the road. New calls appear here.'}</p>`;
    replace($('calls'),calls.join('') || fallback);
    for (const call of open) updateText('wait-'+call.id,wait(call));
    let notice=state.notice;
    if (state.number===1 && !state.started) notice='Assign Ray. Collect $110 at drop-off.';
    else if (state.number===1 && !state.rides && open.some(call=>call.id===1)) {
      notice='Return fare ready. Queue Next to book it.';
    }
    updateText('notice',storageError ? 'Storage is unavailable. Progress may not survive closing the game.' : notice);
    if (active && document.activeElement===document.body) $(active)?.focus({preventScroll:true});
  }

  function replace(element, html) {
    if (element.contentKey!==html) { element.innerHTML=html; element.contentKey=html; }
  }

  function report() {
    const money = state.gross+state.bonus-state.spent;
    const comparison=state.number===1 ?
      `<p class="explain">Two fares pay <strong>$250 net</strong>. An empty return leaves <strong>$90 net</strong> after its $20 cost. Grow the stand with your earnings.</p>` : '';
    return `<div class="summary">
      <div><span>Passenger fares · ${state.rides} ${state.rides===1?'ride':'rides'}</span><b>+${cash(state.gross)}</b></div>
      <div><span>Empty return costs</span><b>${state.spent?'−':''}${cash(state.spent)}</b></div>
      ${state.bonus?`<div><span>Crisis contract</span><b>+${cash(state.bonus)}</b></div>`:''}
      <div><span>Shift net</span><b>+${cash(money)}</b></div></div>
      ${comparison}
      ${state.missed?`<p class="explain">${state.missed} missed ${state.missed===1?'call':'calls'}.</p>`:''}
      <div class="panel-buttons">
        <button type="button" class="action alt" id="report-stand">Open Stand</button>
        <button type="button" class="action" id="next-shift" ${adPending?'disabled':''}>Next Shift</button>
      </div>
      ${native && !state.awardClaimed ?
        `<div class="panel-buttons">${adPending?
          '<button type="button" class="action alt" id="ad-cancel">Cancel ad request</button>':
          '<button type="button" class="action alt" id="ad-start">Watch optional ad · +$35 in-game cash</button>'
        }</div>`:''}
      ${adNotice?`<p class="explain" role="status">${adNotice}</p>`:''}`;
  }

  function shop() {
    const locked=state.started&&!state.done;
    return `<p class="explain"><b>${cash(state.cash)} available</b> · ${state.cabs.length} ${state.cabs.length===1?'taxi':'taxis'}
      ${locked?' · Investments open between shifts':''}</p><div class="offers">${D.investments.map((item)=>{
      const owned=state.owned.includes(item.id), prerequisite=item.id==='cab3'&&!state.owned.includes('cab2');
      const disabled=owned||prerequisite||locked||state.cash<item.price;
      const label=owned ? item.name+', owned' : prerequisite ? item.name+', requires two taxis' :
        'Buy '+item.name+' for '+cash(item.price);
      return `<article class="offer"><div><h3>${item.name}</h3><p>${item.description}</p></div>
        <button type="button" class="action" data-buy="${item.id}" aria-label="${label}" ${disabled?'disabled':''}>
          ${owned?'Owned':prerequisite?'Needs 2 cabs':cash(item.price)}</button></article>`;
    }).join('')}</div>${state.done?'<div class="panel-buttons"><button type="button" id="report-back" class="action alt">Shift report</button><button type="button" id="next-shift" class="action">Next Shift</button></div>':''}`;
  }

  function settings() {
    return `<label class="setting">Sound effects <input type="checkbox" id="sound" ${state.sound?'checked':''}></label>
      <label class="setting">Reduce taxi motion <input type="checkbox" id="motion" ${state.motion?'checked':''}></label>
      <p class="explain">Progress is saved on this device. The regular game works offline.</p>
      <div class="panel-buttons"><button type="button" id="privacy" class="action alt">Privacy</button>
      ${privacyOptions?'<button type="button" id="privacy-options" class="action alt">Ad privacy options</button>':''}</div>`;
  }

  function show(kind) {
    showing=kind;
    $('panel-title').textContent={report:'Shift Report',stand:'Taxi Stand',settings:'Settings',privacy:'Privacy'}[kind];
    const privacy='<p class="explain">The game keeps dispatch progress and settings on this device. There is no game account.</p>'+
      (native?'<p class="explain">If you choose the optional rewarded ad, Google services can process network information, identifiers, ad interactions and diagnostics. Use Ad privacy options in Settings when available.</p>':'')+
      (policyLink?'<div class="panel-buttons"><button type="button" id="privacy-policy" class="action alt">Read the privacy policy</button></div>':'');
    $('panel-content').innerHTML={report,stand:shop,settings,privacy:()=>privacy}[kind]();
    if (!panel.open) panel.showModal();
  }

  function frame(now) {
    const seconds=Math.min(.12,(now-lastFrame)/1000);
    lastFrame=now;
    if (!document.hidden && !panel.open && state.started && !state.done && !adPending) {
      const previous=state.rides;
      const oldLegs=state.cabs.map(cab=>cab.leg);
      if (D.tick(state,seconds)) {
        save();
        if (state.rides>previous) {
          const dropoff=oldLegs.find((leg,i)=>leg?.kind==='ride' && leg!==state.cabs[i].leg);
          if (dropoff) mapEvent('Fare +'+cash(state.calls[dropoff.id].fare),dropoff.to);
          chime(523,659);
        } else if (state.cabs.some((cab,i)=>cab.leg?.kind==='ride' && cab.leg!==oldLegs[i])) {
          chime(392,494);
        }
        if (state.done) show('report');
      }
    }
    if (now-lastPaint>32 && !document.hidden) {
      lastPaint=now;
      board();
      if (cityDirty || (!state.motion && !panel.open && state.cabs.some(cab=>cab.leg))) {
        PortAlder.paint($('city'),state);
        cityDirty=false;
      }
      if (mapEventUntil && now>=mapEventUntil) {
        $('map-event').hidden=true;
        mapEventUntil=0;
      }
    }
    if (state.started&&!state.done&&now-lastSave>1200) { lastSave=now; save(); }
    requestAnimationFrame(frame);
  }

  $('markers').addEventListener('click',(event)=>{
    const id=event.target.closest('button')?.dataset.pin;
    if (id===undefined) return;
    selected=Number(id);
    board(true);
    const call=$('call-'+id);
    if (call && call.getBoundingClientRect().bottom>innerHeight-52) call.scrollIntoView({block:'nearest'});
  });
  $('calls').addEventListener('click',(event)=>{
    const button=event.target.closest('button');
    if (!button) return;
    if (button.id==='summary-tab') { show('report'); return; }
    if (button.id==='desk-next') { advanceShift(); return; }
    if (D.assign(state,Number(button.dataset.call),Number(button.dataset.cab))) {
      selected=Number(button.dataset.call);
      const queued=button.classList.contains('queue');
      if (queued) {
        mapEvent(state.number===1?'Return booked':'Next pickup booked',state.calls[selected].from);
        chime(440,587);
      } else chime(330);
      save(); board(true);
    }
  });
  $('stand-tab').onclick=()=>show('stand');
  $('dispatch-tab').onclick=()=>window.scrollTo(0,0);
  $('settings-tab').onclick=()=>{ show('settings'); native?.queryPrivacy(); };
  $('close-panel').onclick=()=>panel.close();
  panel.addEventListener('close',()=>{ showing=''; save(); });
  $('panel-content').addEventListener('change',(event)=>{
    if (event.target.id==='sound') { state.sound=event.target.checked; chime(440); }
    if (event.target.id==='motion') state.motion=event.target.checked;
    save();
  });
  function advanceShift() {
    if (adPending || !D.nextShift(state)) return;
    selected=0;
    adNotice='';
    $('map-event').hidden=true;
    mapEventUntil=0;
    save();
    if (panel.open) panel.close();
    board(true);
    window.scrollTo(0,0);
  }
  $('panel-content').addEventListener('click',(event)=>{
    const button=event.target.closest('button');
    if (!button) return;
    if (button.dataset.buy && D.buy(state,button.dataset.buy)) {
      const messages={cab2:'June joined the fleet',shelter:'Covered Stand built',radio:'Dispatch Radio installed',cab3:'Ellis joined the fleet'};
      const message=messages[button.dataset.buy];
      state.notice=message+'.';
      save(); chime(523,659,784); board(true);
      panel.close();
      window.scrollTo(0,0);
      mapEvent(message,'stand');
    }
    if (button.id==='report-stand') show('stand');
    if (button.id==='report-back') show('report');
    if (button.id==='privacy') show('privacy');
    if (button.id==='privacy-options') native?.showPrivacy();
    if (button.id==='privacy-policy') native?.openPrivacyPolicy();
    if (button.id==='ad-cancel') native?.cancelReward();
    if (button.id==='next-shift') advanceShift();
    if (button.id==='ad-start' && !adPending && !state.awardClaimed && save()) {
      adPending=true; adNotice='Checking ad availability…'; show('report');
      native.requestReward(state.number);
    }
  });
  window.cabShiftAdEvent=(status,id,shift)=>{
    if (status==='earned') {
      const awarded=D.reward(state,id,shift);
      save();
      if (awarded) adNotice='Sponsor bonus added · +$35 stand cash.';
      board(true);
    }
    if (['offline','unavailable','cancelled','blocked','done'].includes(status)) {
      adPending=false;
      const messages={offline:'You’re offline. Keep playing or try again later.',
        unavailable:'The ad is unavailable. You can continue your shift.',
        cancelled:'Ad closed. No reward was earned.',
        blocked:'Ads are unavailable with the current privacy settings.'};
      if (messages[status]) adNotice=messages[status];
    }
    if (showing==='report') show('report');
  };
  window.cabShiftPrivacy=(required,publicPolicy)=>{
    if (privacyOptions===required && policyLink===publicPolicy) return;
    privacyOptions=required;
    policyLink=publicPolicy;
    if (showing==='settings') show('settings');
  };
  window.cabShiftSave=save;
  window.cabShiftBack=()=>{
    if (!panel.open) return false;
    panel.close();
    return true;
  };
  document.addEventListener('visibilitychange',()=>{ if (document.hidden) save(); });
  new ResizeObserver(()=>{ cityDirty=true; }).observe($('map'));
  window.addEventListener('pagehide',save);
  save(); board(true);
  requestAnimationFrame(frame);
})();
