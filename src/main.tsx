import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {materials,students,duration,validSchedule,canSubmit,initialDraft} from './domain.mjs';
import {RecommendedReview, ReviewGlyph, groups} from './RecommendedReview';
import {RecommendationDetail} from './RecommendationDetail';
import {AssignedTests} from './AssignedTests';
import ReviewWorkflow from './ReviewWorkflow';
import type {RecordItem} from './hi-model.mjs';
import './style.css';
import './v4.css';
import './hi.css';
import './hi-align.css';
import './responsive.css';
import './integration.css';

type Draft=typeof initialDraft;
const icons=['imgIconCalendarDays','imgIcon','imgIcon1','imgIcon2','imgIcon3','imgIcon4','imgIcon5','imgIcon6'];
const nav=['Calendar','Groups','Assigned tests','Exercise sets','Learning content','Video lessons','Protau','Downloads'];
function Icon({name,size=16}:{name:string,size?:number}){return <img alt="" src={`${import.meta.env.BASE_URL}assets/${name}.svg`} width={size} height={size}/>;}
function Button({children,onClick,primary=false,disabled=false}:{children:React.ReactNode,onClick?:()=>void,primary?:boolean,disabled?:boolean}){return <button type="button" disabled={disabled} className={primary?'primary':''} onClick={onClick}>{children}</button>;}
function App(){
 const [page,setPage]=useState('overview');const [step,setStep]=useState(0);const [draft,setDraft]=useState<Draft>(()=>{try{const d=JSON.parse(localStorage.getItem('info5900-draft-v1')||'null');return d?{...initialDraft,...d,reviewed:false}:initialDraft;}catch{return initialDraft;}});
 const [query,setQuery]=useState('');const [type,setType]=useState('All types');const [groupIndex,setGroupIndex]=useState(0);const [flag,setFlag]=useState(false);const [dialog,setDialog]=useState<string|null>(null);const [notice,setNotice]=useState('');const [zoom,setZoom]=useState(100);const [failure,setFailure]=useState(false);const [submitted,setSubmitted]=useState(false);const [receipt,setReceipt]=useState<Draft|null>(null);
 const [assignedSnapshots,setAssignedSnapshots]=useState<Draft[]>(()=>{try{return JSON.parse(localStorage.getItem('mps-v4-assigned-snapshots')||'[]')}catch{return []}});
  const [workflowKey,setWorkflowKey]=useState(0);
  const [workflowRecipients,setWorkflowRecipients]=useState<string[]|undefined>();
  const syncRecords = (records: RecordItem[]) => {
    const snapshots=records.filter(r=>r.action==='assignment').map(r=>({
      ...initialDraft, ...r.snapshot,
      recipients:r.recipients.map(id=>({amelia:'Amelia Reed',noah:'Noah Wilson',sofia:'Sofia Martin',liam:'Liam King',olivia:'Olivia Brown'}[id]||id)),
      selected:r.sentMaterials, due:r.snapshot.end+' '+r.snapshot.endTime,
      start:r.snapshot.start+' '+r.snapshot.startTime,
      title:r.title, recordId:r.id, support:r.snapshot.recipients.map(id=>r.snapshot.support[id]||'Shared version'),
    }));
    setAssignedSnapshots(snapshots);
    try{localStorage.setItem('mps-v4-assigned-snapshots',JSON.stringify(snapshots))}catch{}
  };
  const viewAssigned=(records:RecordItem[])=>{syncRecords(records);go('assignments');};
 const [recipientOptions,setRecipientOptions]=useState(()=>[...new Set([...students,...draft.recipients])]);
 const update=(p:Partial<Draft>)=>{setDraft(d=>({...d,...p,reviewed:false}));setFailure(false);};
 const go=(p:string,s=0)=>{setPage(p);setStep(s);setNotice('');window.scrollTo(0,0);};
 const save=()=>{try{localStorage.setItem('info5900-draft-v1',JSON.stringify(draft));setNotice('Draft saved on this device.');}catch{setNotice('Storage unavailable. Keep this tab open to retain your draft.');}};
 const toggle=(id:string)=>update({selected:draft.selected.includes(id)?draft.selected.filter((i:string)=>i!==id):[...draft.selected,id]});
 const count=draft.selected.length;const mins=duration(draft.selected);const summary=`${draft.recipients.length} students · ${count} activities · ${mins} minutes`;
 const isPrep=page==='prepare';const next=()=>{setStep(step+1);window.scrollTo(0,0);};
 const labels=['Assemble material','Differentiate','Review draft','Choose action','Confirm'];
 const position=Math.min(4,step===4?3:step);
 const title=step===4?(draft.action==='plan'?'Schedule in Curriculum plan':'Assignment settings'):step===5?(draft.action==='plan'?'Confirm class plan':'Confirm assigned test'):labels[step];
 const selectedMaterials=materials.filter(material=>draft.selected.includes(material.id));
 const openOther=(label:string)=>{if(label==='Groups')go('overview');else if(label==='Calendar'){setWorkflowKey(k=>k+1);go('calendar');}else if(label==='Assigned tests')go('assignments');else setDialog(`${label} is outside this F3 prototype. Calendar and the design system are still being revised.`);};
 return <div className="shell" style={{fontSize:`${zoom}%`}}>
 <aside><img className="logo" src={`${import.meta.env.BASE_URL}assets/imgModeText.svg`} alt="elicėjus" width="103" height="32"/><button className="profile" onClick={()=>setDialog('Emma Taylor · Teacher. Sample account for usability testing.')}><span className="avatar"><Icon name="imgIconUser" size={14}/></span><span><strong>Emma Taylor</strong><small>Teacher</small></span><Icon name="imgIconChevronsUpDown" size={14}/></button>
 <nav aria-label="Teacher navigation">{nav.map((n,i)=><button key={n} aria-current={(n==='Groups'&&page!=='assignments')||(n==='Assigned tests'&&page==='assignments')?'page':undefined} onClick={()=>openOther(n)}><Icon name={icons[i]}/>{n}</button>)}</nav><div className="community"><button onClick={()=>setDialog('Teacher community is outside this local prototype.')}><Icon name="imgNameFacebookColorsOriginal"/>Facebook group<Icon name="imgIconExternalLink" size={14}/></button></div><div className="textsize"><small>Text size</small><div><button aria-label="Decrease text size" onClick={()=>setZoom(Math.max(90,zoom-10))}><Icon name="imgIconMinus" size={14}/></button><output>{zoom}%</output><button aria-label="Increase text size" onClick={()=>setZoom(Math.min(130,zoom+10))}><Icon name="imgIconPlus" size={14}/></button></div></div></aside>
 <main>
 <header>
   <button className="icon-label textlink header-back" onClick={()=>go('overview')}><ReviewGlyph name="back"/> Back</button>
   <div><strong>Group</strong><p><span className="class-avatar compact">6A</span> Class 6A</p></div>
   <Button primary onClick={()=>setDialog('To assign suggested review practice, open a review group and confirm the assignment after reviewing the draft.')}><span className="icon-label"><Icon name="imgIconPlus" size={14}/> Assign test</span></Button>
 </header>
 <div className="class-card">
   <h2><span className="class-avatar">6A</span> Class 6A</h2>
   <div className="actions">
     <Button onClick={()=>setDialog('Group editing is outside this prototype. Class 6A contains 24 sample students.')}><span className="icon-label"><ReviewGlyph name="edit"/> Edit group</span></Button>
     <Button onClick={()=>setDialog('Access codes are unavailable in this local prototype.')}><span className="icon-label"><ReviewGlyph name="code"/> Access Code <Icon name="imgIconExternalLink" size={14}/></span></Button>
   </div>
 </div>
 <div className="workspace">
 <div className="tabs">{[['Overview','24 students'],['Tests','Assigned tests'],['Recommended review','3 suggested groups'],['Curriculum plan',submitted&&receipt?.action==='plan'?'1 review planned':'No lesson planned']].map(([a,b])=>{
   const selected = a === (page === 'assignments' ? 'Tests' : page === 'plan' ? 'Curriculum plan' : 'Recommended review');
   return <button key={a} aria-current={selected?'page':undefined} className={selected?'selected':''} onClick={()=>a==='Recommended review'?go('overview'):a==='Tests'?go('assignments'):a==='Curriculum plan'?(setWorkflowKey(k=>k+1),go('plan')):setDialog('Group overview is outside the F3 test scope.')}><strong>{a}</strong><small>{b}</small></button>;
 })}</div>
 <div className="workspace-content">
 {notice&&<p className="notice" role="status">{notice}</p>}
 <div hidden={page!=='overview'}><RecommendedReview onOpen={title=>{
   setGroupIndex(groups.findIndex(group=>group.title===title));
   go('evidence');
 }}/></div>
 {page==='evidence'&&<RecommendationDetail key={groupIndex} groupIndex={groupIndex} recipients={draft.recipients}
   flagged={flag} onToggleFlag={()=>setFlag(!flag)} onBack={()=>go('overview')} onCreate={selected=>{
     if(selected){
       setRecipientOptions(options=>[...new Set([...options,...selected])]);
       update({recipients:selected});
     }
     setWorkflowRecipients(selected ?? draft.recipients);setWorkflowKey(k=>k+1);go('prepare');
   }}/>}
 {(isPrep||page==='calendar'||page==='plan')&&<ReviewWorkflow key={workflowKey} entry={page==='calendar'||page==='plan'?'calendar':'draft'} recipients={workflowRecipients} onBack={names=>{update({recipients:names});go(page==='prepare'?'evidence':'overview')}} onRecordsChange={syncRecords} onAssigned={viewAssigned}/>}
 {page==='success'&&receipt&&<section className="flow-screen">
 <article className="flow-panel">
   <h1>{receipt.action==='assignment'?'Assigned test created':'Added to Curriculum plan'}</h1>
   <p className="muted">Equivalent fractions review · {receipt.recipients.length} students · {receipt.selected.length} materials · {duration(receipt.selected)} min</p>
   <dl className="receipt-details">
     <div><dt>Recipients</dt><dd>{receipt.recipients.join(', ')}</dd></div>
     <div><dt>Availability</dt><dd>{receipt.start} → {receipt.due}</dd></div>
     <div><dt>Completed action</dt><dd>{receipt.action==='assignment'?'Assigned':'Planned'}</dd></div>
     <div><dt>Lifecycle status</dt><dd>Not started</dd></div>
   </dl>
   <p className="muted">Local prototype result only. No real assignment or calendar event was sent.</p>
 </article>
 <footer className="flow-footer"><div className="actions"><Button onClick={()=>go('overview')}>Back to group</Button><Button primary onClick={()=>go(receipt.action==='assignment'?'assignments':'plan')}>Open in {receipt.action==='assignment'?'Assigned tests':'Curriculum plan'}</Button></div></footer>
 </section>}
 {page==='assignments'&&<AssignedTests snapshots={assignedSnapshots} onBack={()=>go('overview')}/>}
 </div></div></main>{dialog&&<div className="overlay" onClick={()=>setDialog(null)}><section role="dialog" aria-modal="true" aria-label="Prototype information" className="dialog" onClick={e=>e.stopPropagation()} onKeyDown={e=>{if(e.key==='Escape')setDialog(null);}}><h2>Teacher preview</h2><p>{dialog}</p><Button primary onClick={()=>setDialog(null)}>Close</Button></section></div>}</div>;
}
createRoot(document.getElementById('root')!).render(<App/>);
