import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowLeft, ArrowRight, Bell, Bookmark, Camera, Check, ChevronRight,
  CircleUserRound, Clock3, Coins, Copy, Download, Grid2X2, Heart,
  Home, Image, LayoutTemplate, Link2, MessageCircle, MoreHorizontal,
  Palette, RefreshCw, Search, Send, Share2, Sparkles, UsersRound, WandSparkles, X
} from 'lucide-react';
import './style.css';

const A='./frames/';
const templates=[
  {id:'peach',name:'Peachy Day',by:'ONN Studio',img:'peach.png',tag:'TREND',uses:'12.8K',likes:'2.1K',cuts:4},
  {id:'aqua',name:'Aqua Pop',by:'@mood.zip',img:'aqua.png',tag:'NEW',uses:'8.4K',likes:'980',cuts:4},
  {id:'mono',name:'Film Archive',by:'ONN Studio',img:'mono.png',tag:'FREE',uses:'31.2K',likes:'4.7K',cuts:4},
  {id:'character',name:'Tiny Friends',by:'@hanna',img:'character.png',tag:'AI',uses:'6.7K',likes:'1.4K',cuts:4},
  {id:'stain',name:'Ink & Stain',by:'@dino',img:'stain.png',tag:'NEW',uses:'3.1K',likes:'620',cuts:2},
  {id:'strip',name:'Movie Strip',by:'ONN Studio',img:'strip.png',tag:'FREE',uses:'18.1K',likes:'3.2K',cuts:6},
];

function App(){
  const [route,setRoute]=useState('home');
  const [selected,setSelected]=useState(templates[0]);
  const [tokens,setTokens]=useState(28);
  const [saved,setSaved]=useState([]);
  const [history,setHistory]=useState([]);
  const go=(next,item)=>{ if(item)setSelected(item); setRoute(next); window.scrollTo({top:0,behavior:'smooth'}); };
  const ctx={go,selected,tokens,setTokens,saved,setSaved,history,setHistory};
  const screens={home:<HomeScreen {...ctx}/>,templates:<TemplateScreen {...ctx}/>,detail:<DetailScreen {...ctx}/>,create:<CreateScreen {...ctx}/>,invite:<InviteScreen {...ctx}/>,inviteReady:<InviteReadyScreen {...ctx}/>,shoot:<ShootScreen {...ctx}/>,edit:<EditScreen {...ctx}/>,complete:<CompleteScreen {...ctx}/>,gallery:<GalleryScreen {...ctx}/>};
  const immersive=['shoot','edit'].includes(route);
  return <div className={`app ${immersive?'immersive':''}`}>{screens[route]||screens.home}{!immersive&&<BottomNav route={route} go={go}/>}</div>;
}

function Header({title='ONN FOURCUT',sub,go,tokens,back=false}){
  return <header className="topbar">
    <button className="icon-btn" onClick={()=>back?go('home'):null}>{back?<ArrowLeft/>:<span className="brand-dot"/>}</button>
    <div className="top-title"><b>{title}</b>{sub&&<small>{sub}</small>}</div>
    <div className="top-actions"><button className="token-pill"><Coins/> {tokens}</button><button className="icon-btn"><Bell/></button></div>
  </header>;
}

function HomeScreen(p){
  return <><Header go={p.go} tokens={p.tokens}/><main className="page home-page">
    <section className="hero-copy"><span className="eyebrow">AI PHOTO PLAYGROUND</span><h1>오늘은 어떤<br/>네컷을 만들까요?</h1><p>구경하다 마음에 들면 바로 찍고,<br/>없다면 나만의 장면을 만들어요.</p></section>
    <section className="start-grid">
      <button className="start-card white" onClick={()=>p.go('templates')}><span className="start-icon"><LayoutTemplate/></span><b>프레임으로<br/>바로 찍기</b><small>인기 프레임을 골라 10초 만에 시작</small><ArrowRight className="arrow"/></button>
      <button className="start-card black" onClick={()=>p.go('create')}><span className="start-icon"><WandSparkles/></span><b>AI로 내<br/>프레임 만들기</b><small>생각한 무드를 한 문장으로</small><em>3 TOKEN</em><ArrowRight className="arrow"/></button>
      <button className="invite-banner" onClick={()=>p.go('invite')}><span><UsersRound/></span><div><em>ONLY ON ONN</em><b>내가 프레임이 되어 초대하기</b><small>내 포즈를 프레임에 담고 친구에게 링크를 보내요</small></div><ChevronRight/></button>
    </section>
    <SectionTitle title="지금 가장 많이 찍어요" sub="오늘의 실시간 인기 프레임" action={()=>p.go('templates')}/>
    <div className="h-scroll">{templates.slice(0,4).map(t=><TemplateCard key={t.id} t={t} go={p.go}/>)}</div>
    <section className="social-proof"><div className="avatars"><i/><i/><i/></div><p><b>12,840명</b>이 오늘 ONN에서<br/>자기만의 네컷을 남겼어요.</p><button onClick={()=>p.go('templates')}>둘러보기 <ArrowRight/></button></section>
    <SectionTitle title="새로 올라온 프레임" sub="매일 새로운 장면을 발견해요"/>
    <div className="feed-grid">{templates.slice(2).map(t=><FeedCard key={t.id} t={t} go={p.go}/>)}</div>
    <button className="feed-cta" onClick={()=>p.go('create')}><Sparkles/><div><b>원하는 프레임이 없나요?</b><small>AI로 30초 만에 직접 만들어보세요</small></div><ArrowRight/></button>
  </main></>;
}

function SectionTitle({title,sub,action}){return <div className="section-title"><div><h2>{title}</h2><p>{sub}</p></div>{action&&<button onClick={action}>전체보기</button>}</div>}
function TemplateCard({t,go}){return <button className="template-card" onClick={()=>go('detail',t)}><div className="card-image"><img src={A+t.img}/><span>{t.tag}</span><em>{t.cuts} CUT</em></div><b>{t.name}</b><small>{t.by} · {t.uses}회</small></button>}
function FeedCard({t,go}){return <article className="feed-card" onClick={()=>go('detail',t)}><div><img src={A+t.img}/><button><Bookmark/></button></div><b>{t.name}</b><span><Heart/> {t.likes}</span></article>}

function TemplateScreen(p){
  const [filter,setFilter]=useState('추천');
  const list=useMemo(()=>filter==='2컷'?templates.filter(x=>x.cuts===2):filter==='6컷'?templates.filter(x=>x.cuts===6):templates,[filter]);
  return <><Header title="프레임" sub="골라서 바로 촬영" go={p.go} tokens={p.tokens}/><main className="page">
    <label className="search"><Search/><input placeholder="프레임, 무드, 크리에이터 검색"/><button><Grid2X2/></button></label>
    <div className="chips">{['추천','신규','무료','2컷','4컷','6컷','웨딩'].map(x=><button key={x} className={filter===x?'active':''} onClick={()=>setFilter(x)}>{x}</button>)}</div>
    <button className="ai-inline" onClick={()=>p.go('create')}><div><Sparkles/><span><b>AI 프레임 만들기</b><small>내 취향대로 새롭게</small></span></div><ChevronRight/></button>
    <div className="masonry">{list.concat(list).map((t,i)=><article className={i%3===0?'tall':''} key={t.id+i} onClick={()=>p.go('detail',t)}><div><img src={A+t.img}/><span>{t.tag}</span><button><Heart/></button></div><b>{t.name}</b><small>{t.by} · {t.uses}회 사용</small></article>)}</div>
  </main></>;
}

function DetailScreen(p){return <><Header title="프레임 상세" back go={p.go} tokens={p.tokens}/><main className="page detail-page">
  <div className="detail-image"><img src={A+p.selected.img}/><span>{p.selected.cuts} CUT</span></div>
  <div className="detail-head"><div><h1>{p.selected.name}</h1><p>{p.selected.by}</p></div><button><Bookmark/></button></div>
  <div className="detail-stats"><span><Heart/> {p.selected.likes}</span><span><Camera/> {p.selected.uses}회 촬영</span></div>
  <p className="detail-copy">사진이 주인공이 되도록 여백과 색을 정돈한 세로형 프레임이에요. 촬영 뒤 필터와 스티커를 자유롭게 더할 수 있어요.</p>
  <div className="sticky-actions"><button className="ghost" onClick={()=>p.go('create')}><Sparkles/> 비슷하게 만들기</button><button className="primary" onClick={()=>p.go('shoot')}>이 프레임으로 촬영</button></div>
  </main></>}

function CreateScreen(p){
  const [step,setStep]=useState(1),[cuts,setCuts]=useState(4),[prompt,setPrompt]=useState(''),[generated,setGenerated]=useState(false),[confirm,setConfirm]=useState(false);
  const generate=()=>{p.setTokens(Math.max(0,p.tokens-3));setGenerated(true);setConfirm(false);setStep(3)};
  return <><Header title="AI 프레임 만들기" back go={p.go} tokens={p.tokens}/><main className="page create-page">
    <div className="progress"><span style={{width:`${step/3*100}%`}}/></div><p className="step-label">STEP {step} / 3</p>
    {step===1&&<><h1>몇 컷으로<br/>만들까요?</h1><p className="lead">촬영할 인원과 분위기에 맞게 선택하세요.</p><div className="cut-options">{[2,4,6].map(c=><button className={cuts===c?'active':''} key={c} onClick={()=>setCuts(c)}><FrameMock cuts={c}/><b>{c}컷</b><small>{c===2?'둘만의 순간':c===4?'가장 익숙한 네컷':'여럿이 풍성하게'}</small></button>)}</div><button className="primary full" onClick={()=>setStep(2)}>다음</button></>}
    {step===2&&<><h1>원하는 장면을<br/>들려주세요.</h1><p className="lead">색, 분위기, 장소만 적어도 충분해요.</p><div className="prompt-box"><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="예: 여름밤 해변, 푸른 네온, 친구들과 청춘 영화처럼"/><div><span>{prompt.length}/120</span><button><Palette/> 무드 추천</button></div></div><div className="suggestions">{['웨딩 필름','Y2K 여름','졸업 앨범','팬미팅 하트'].map(x=><button onClick={()=>setPrompt(x+' 무드의 프레임')} key={x}>{x}</button>)}</div><button className="primary full token-action" onClick={()=>setConfirm(true)}>AI 프레임 생성 <em><Coins/> 3</em></button></>}
    {step===3&&<><h1>프레임이<br/>완성됐어요.</h1><p className="lead">마음에 들면 바로 촬영하거나 다시 다듬어보세요.</p><div className="generated"><img src={A+(generated?'aqua.png':'peach.png')}/><span>AI GENERATED</span></div><div className="adjust-row"><button><Palette/> 색상</button><button><Grid2X2/> 배치</button><button onClick={()=>setConfirm(true)}><RefreshCw/> 재생성</button></div><button className="primary full" onClick={()=>{p.setSelected({...templates[1],name:'My Summer Frame'});p.go('shoot')}}>이 프레임으로 촬영</button></>}
  </main>{confirm&&<BottomSheet title="AI 프레임을 생성할까요?" copy={`토큰 3개가 사용됩니다. 생성 후 잔액은 ${Math.max(0,p.tokens-3)}개예요.`} cancel={()=>setConfirm(false)} confirm={generate}/>}</>;
}

function InviteScreen(p){
  const [step,setStep]=useState(0),[event,setEvent]=useState('친구'),[format,setFormat]=useState(4);
  const labels=['목적','프레임 형식','호스트 촬영','링크'];
  return <><Header title="내가 프레임 되기" back go={p.go} tokens={p.tokens}/><main className="page invite-page">
    <section className="invite-hero"><span>HOST × GUEST</span><h1>내 모습이<br/>친구의 프레임으로.</h1><p>먼저 포즈를 찍고, 초대 링크를 보내 함께 네컷을 완성해요.</p></section>
    <div className="stepper">{labels.map((x,i)=><span className={i<=step?'on':''} key={x}><i>{i<step?<Check/>:i+1}</i>{x}</span>)}</div>
    {step===0&&<Stage title="어디에서 함께할까요?" sub="상황에 맞는 배치와 포즈를 추천해요."><div className="choice-grid">{['친구','웨딩홀','전시회','팝업스토어','팬미팅','졸업식'].map(x=><button className={event===x?'active':''} onClick={()=>setEvent(x)} key={x}><span>{x==='친구'?'🫶':x==='웨딩홀'?'💍':x==='전시회'?'🖼️':x==='팝업스토어'?'🛍️':x==='팬미팅'?'💙':'🎓'}</span><b>{x}</b></button>)}</div></Stage>}
    {step===1&&<Stage title="몇 컷 프레임으로 만들까요?" sub="선택한 컷 수만큼 내 포즈를 촬영해 초대 프레임을 만들어요."><div className="format-options">{[2,3,4].map(c=><button className={format===c?'active':''} onClick={()=>setFormat(c)} key={c}><FrameMock cuts={c}/><span><b>{c}컷 프레임</b><small>{c===2?'가볍게 둘이 완성':c===3?'포즈가 살아나는 구성':'가장 풍성한 네컷'}</small></span><i>{format===c&&<Check/>}</i></button>)}</div><aside className="camera-next-note"><Camera/><div><b>다음은 바로 호스트 촬영이에요</b><small>카메라에서 포즈 가이드를 골라 몸을 맞춰보세요.</small></div></aside></Stage>}
    <button className="primary full" onClick={()=>step===0?setStep(1):p.go('shoot',{...templates[4],id:'invite-host',cuts:format,event,pose:'큰하트'})}>{step===0?'프레임 형식 고르기':'카메라로 바로 이동'}</button>
  </main></>;
}

function InviteReadyScreen(p){const event=p.selected?.event||'친구',cuts=p.selected?.cuts||4,pose=p.selected?.pose||'큰하트',frameColor=p.selected?.frameColor||'#111318';return <><Header title="초대 링크 만들기" back go={p.go} tokens={p.tokens}/><main className="page invite-ready-page"><div className="ready-check"><Check/></div><span className="ready-eyebrow">HOST FRAME READY</span><h1>내 프레임이<br/>완성됐어요.</h1><p>완성된 프레임을 확인하고 친구에게 초대 링크를 보내세요.</p><div className="host-result-card" style={{'--frame-color':frameColor}}><div className={`host-result-grid c${cuts}`}>{Array.from({length:cuts},(_,i)=><i key={i}><img src={A+(p.selected?.img||'finish-preview.png')}/><span>{i+1}</span></i>)}</div>{p.selected?.deco&&<em>{p.selected.deco}</em>}<b>ONN · {event}</b></div><div className="result-meta"><span>{cuts}컷 프레임</span><span>{pose} 가이드</span><span>{p.selected?.colorName||'Midnight'}</span></div><div className="invite-link-box"><div><span>초대 링크</span><b>onn.ai/i/host-frame</b></div><button><Copy/> 복사</button></div><p className="expiry-copy"><Clock3/> 초대 링크와 업로드된 촬영 데이터는 생성 후 24시간이 지나면 자동으로 삭제됩니다.</p><div className="share-grid"><button><MessageCircle/>카카오톡</button><button><Send/>문자</button><button><Copy/>URL 복사</button></div><button className="primary full" onClick={()=>p.go('shoot',{...p.selected,id:'invite-guest'})}>게스트 화면 미리보기</button><button className="secondary full">게시판에도 공개하기</button></main></>}

function Stage({title,sub,children}){return <section className="stage"><h2>{title}</h2><p>{sub}</p>{children}</section>}
function MiniLayout({type}){return <div className={`mini-layout t${type}`}><i/><i/><i/><i/></div>}
function FrameMock({cuts}){return <div className={`frame-mock c${cuts}`}>{Array.from({length:cuts},(_,i)=><i key={i}/>)}</div>}

function ShootScreen(p){
  const cuts=p.selected?.cuts||4,[shot,setShot]=useState(0),[pose,setPose]=useState(p.selected?.pose||'큰하트');
  const isHost=p.selected?.id==='invite-host',poses=['큰하트','손하트','파워레인저','만세','옆하트','브이','꽃받침','점프'];
  const finish=()=>isHost?p.go('edit',{...p.selected,pose}):p.go('edit');
  return <main className={`shoot-page ${isHost?'host-shoot':''}`}><header><button onClick={()=>p.go(isHost?'invite':'home')}><X/></button><div className="shoot-progress"><small>{isHost?'HOST FRAME':'SHOOTING'}</small><b>{Math.min(shot+1,cuts)} / {cuts}</b></div><button><MoreHorizontal/></button></header>
    <section className="camera-view"><img src={A+(p.selected?.img||'peach.png')}/><div className={`camera-grid c${cuts}`}>{Array.from({length:cuts},(_,i)=><i className={i<shot?'done':i===shot?'active':''} key={i}>{i<shot?<Check/>:i+1}</i>)}</div>{isHost&&<><div className="camera-dim"/><PoseSilhouette pose={pose}/><div className="pose-guide"><span>POSE GUIDE</span><b>{pose} 동작에 몸을 맞춰주세요</b></div></>}</section>
    <div className="shot-guide"><b>{shot<cuts?(isHost?'가이드에 맞춰 포즈를 잡아주세요':'프레임 안에 얼굴을 맞춰주세요'):'모든 컷을 촬영했어요!'}</b><small>{shot<cuts?(isHost?'아래 포즈를 누르면 가이드가 바뀌어요':'3초 후 자동으로 촬영돼요'):'마음에 들지 않으면 다시 촬영할 수 있어요'}</small></div>
    {isHost&&shot<cuts&&<><div className="pose-list-head"><b>따라 할 포즈</b><small>옆으로 밀어 8개 포즈를 확인하세요</small></div><div className="shoot-pose-list">{poses.map((x,i)=><button className={pose===x?'active':''} onClick={()=>setPose(x)} key={x}><PoseSilhouette pose={x} mini/><span><b>{x}</b><small>{i+1} / 8</small></span></button>)}</div></>}
    {shot<cuts?<button className="shutter" aria-label="촬영" onClick={()=>setShot(shot+1)}><i/></button>:<button className="primary shoot-next" onClick={finish}>{isHost?'프레임 꾸미기':'촬영 결과 확인'}</button>}
  </main>;
}

function PoseSilhouette({pose,mini=false}){return <svg className={`pose-silhouette ${mini?'mini':''}`} viewBox="0 0 180 300" aria-label={`${pose} 포즈 가이드`}><circle cx="90" cy="52" r="23"/><path d="M72 79 Q90 70 108 79 L116 163 Q90 180 64 163 Z"/><path d={pose==='점프'?'M73 157 L42 239 M107 157 L138 239':'M73 157 L59 253 M107 157 L121 253'}/>{pose==='큰하트'&&<><path d="M73 95 Q34 61 31 28 Q57 25 90 71"/><path d="M107 95 Q146 61 149 28 Q123 25 90 71"/></>}{pose==='손하트'&&<><path d="M73 96 Q52 94 54 72 Q70 69 88 91"/><path d="M107 96 Q128 94 126 72 Q110 69 92 91"/></>}{pose==='파워레인저'&&<><path d="M72 99 L25 142 L61 152"/><path d="M108 99 L155 63 L127 54"/></>}{pose==='만세'&&<><path d="M73 98 L37 32"/><path d="M107 98 L143 32"/></>}{pose==='옆하트'&&<><path d="M73 100 Q38 86 31 61 Q52 50 89 88"/><path d="M107 100 L135 126"/></>}{pose==='브이'&&<><path d="M73 99 L50 133"/><path d="M107 99 L134 50 M134 50 L123 31 M134 50 L150 34"/></>}{pose==='꽃받침'&&<><path d="M73 101 L62 67 L84 78"/><path d="M107 101 L118 67 L96 78"/></>}{pose==='점프'&&<><path d="M73 99 L32 48"/><path d="M107 99 L148 48"/></>}</svg>}

function EditScreen(p){const isHost=p.selected?.id==='invite-host',[tab,setTab]=useState(isHost?'프레임 색상':'필터'),[frameColor,setFrameColor]=useState('#111318'),[colorName,setColorName]=useState('Midnight'),[deco,setDeco]=useState('');const colors=[['Midnight','#111318'],['Cream','#eee5d3'],['Sky','#8fd4ff'],['Lime','#d9ff43'],['Cherry','#ff4d6d'],['Lavender','#9c8cff']];const done=()=>isHost?p.go('inviteReady',{...p.selected,frameColor,colorName,deco}):p.go('complete');return <main className={`edit-page ${isHost?'host-edit':''}`}><header><button onClick={()=>p.go('shoot')}><ArrowLeft/></button><div><small>{isHost?'STEP 4 / 4':'EDIT'}</small><b>{isHost?'프레임 꾸미기':'편집하기'}</b></div><button onClick={done}>완료</button></header><div className="edit-preview" style={isHost?{'--edit-frame':frameColor}:undefined}><img src={A+(p.selected?.img||'peach.png')}/>{isHost&&<><span className="edit-host-label">HOST FRAME</span>{deco&&<em className="edit-deco">{deco}</em>}<b className="edit-signature">ONN · {p.selected?.event||'친구'}</b></>}</div><div className="edit-tabs">{(isHost?['프레임 색상','필터','꾸미기']:['배경','필터','꾸미기']).map(x=><button className={tab===x?'active':''} onClick={()=>setTab(x)} key={x}>{x}</button>)}</div><div className="edit-tools">{tab==='프레임 색상'&&colors.map(([name,color])=><button className={`frame-color ${colorName===name?'active':''}`} onClick={()=>{setColorName(name);setFrameColor(color)}} key={name}><i style={{background:color}}/><b>{name}</b></button>)}{tab==='필터'&&[['원본','peach.png'],['소프트','aqua.png'],['모노','mono.png'],['AI 피부','character.png']].map((x,i)=><button key={x[0]}><img src={A+x[1]}/><b>{x[0]}</b>{i===3&&<em>2 TOKEN</em>}</button>)}{tab==='배경'&&['Cream','Sky','Midnight','Lime'].map(x=><button className="swatch" key={x}><i className={x.toLowerCase()}/><b>{x}</b></button>)}{tab==='꾸미기'&&['♡','✦','LOVE','2026','BEST DAY','ONN'].map(x=><button className={`sticker ${deco===x?'active':''}`} onClick={()=>setDeco(x)} key={x}>{x}</button>)}</div>{isHost&&<p className="edit-helper">선택한 색상과 장식은 초대받은 사람의 촬영 프레임에도 동일하게 적용돼요.</p>}</main>}

function CompleteScreen(p){const save=()=>{p.setHistory([p.selected,...p.history]);};return <><Header title="완성" back go={p.go} tokens={p.tokens}/><main className="page complete-page"><span className="success"><Check/></span><h1>우리의 네컷이<br/>완성됐어요.</h1><div className="final-photo"><img src={A+(p.selected?.img||'peach.png')}/></div><div className="complete-actions"><button onClick={save}><Download/>저장</button><button><Share2/>공유</button><button onClick={()=>p.go('invite')}><Link2/>초대 링크</button></div><button className="primary full" onClick={()=>{save();p.go('gallery')}}>내 갤러리에 보관하기</button><button className="secondary full">실물 인화 주문하기</button></main></>}

function GalleryScreen(p){const [tab,setTab]=useState('촬영본');const items=p.history.length?p.history:templates.slice(0,4);return <><Header title="내 갤러리" sub="네컷 서비스 보관함" go={p.go} tokens={p.tokens}/><main className="page gallery-page"><section className="gallery-summary"><div><b>{items.length}</b><small>촬영한 네컷</small></div><div><b>3</b><small>만든 프레임</small></div><div><b>2</b><small>초대 링크</small></div></section><div className="gallery-tabs">{['촬영본','만든 프레임','초대 링크','북마크'].map(x=><button className={tab===x?'active':''} onClick={()=>setTab(x)} key={x}>{x}</button>)}</div><div className="gallery-grid">{items.map((t,i)=><article key={t.id+i}><img src={A+t.img}/><button><MoreHorizontal/></button><b>{t.name}</b><small>{i?'2026. 07. 12':'방금 전'}</small></article>)}</div></main></>}

function BottomSheet({title,copy,cancel,confirm}){return <div className="scrim" onClick={cancel}><section className="sheet" onClick={e=>e.stopPropagation()}><span/><div className="sheet-icon"><Sparkles/></div><h2>{title}</h2><p>{copy}</p><div><button onClick={cancel}>취소</button><button onClick={confirm}>확인</button></div></section></div>}

function BottomNav({route,go}){const current=route==='templates'||route==='detail'||route==='create'?'templates':route==='invite'||route==='inviteReady'?'invite':route==='gallery'?'gallery':'home';return <nav className="bottom-nav">{[[Home,'홈','home'],[LayoutTemplate,'템플릿','templates'],[UsersRound,'내 프레임','invite'],[Image,'갤러리','gallery']].map(([Icon,label,key])=><button key={key} className={current===key?'active':''} onClick={()=>go(key)}><Icon/><span>{label}</span></button>)}</nav>}

createRoot(document.getElementById('root')).render(<App/>);
