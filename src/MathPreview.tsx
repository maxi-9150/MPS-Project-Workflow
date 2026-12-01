import React, {useState} from 'react';
import type {Material} from './hi-model.mjs';
export function MathText({text}:{text:string}) {
  const parts=text.split(/((?:\d+|□|\?)\/(?:\d+|□|\?))/g);
  return <>{parts.map((part,i)=>{const m=part.match(/^(\d+|□|\?)\/(\d+|□|\?)$/);return m?<span key={i} className="math-fraction" aria-label={`${m[1]} over ${m[2]}`}><span>{m[1]}</span><span>{m[2]}</span></span>:<React.Fragment key={i}>{part}</React.Fragment>})}</>;
}
export function MathPreview({material}:{material:Material}) {
  const [keyOpen,setKeyOpen]=useState(false);const [grade9,setGrade9]=useState(false);
  return <div className="math-preview">
    <p className="muted">{grade9?'Grade 9 reference topic':'Grade 6'} · {material.type} · {material.minutes} min · Prototype examples, not BBright content</p>
    {grade9?<><h3>Simplifying rational expressions</h3><p className="math-example">(x² − 9) / (x − 3) = ?</p><p>Factor the numerator, then simplify. State the excluded value.</p></>:<>
      {material.id==='lesson'&&<><h3>Equivalent values, different parts</h3><p><MathText text="1/2 = 2/4"/></p><div className="area-examples" aria-label="Area models: half and two quarters"><div className="area-model halves"><i/><i/></div><div className="area-model quarters"><i/><i/><i/><i/></div></div><p>Multiply the numerator and denominator by the same number.</p></>}
      {material.type==='Station'&&<><h3>Scale both parts together</h3><p className="math-example"><MathText text="2/3 = 4/6 = □/12"/></p><p>Use a fraction wall or draw equal-sized strips. Explain what stays the same.</p></>}
      {material.id==='numberline'&&<><h3>Question 1 of 4</h3><p>Which fractions mark the midpoint?</p><div className="number-line" aria-label="Number line from zero to one with quarter and half markers">{['0','1/4','1/2','3/4','1'].map(x=><span key={x}><MathText text={x}/></span>)}</div></>}
      {material.id==='practice'&&<><h3>Practice set · 3 questions</h3><ol className="math-questions"><li>Complete <MathText text="2/3 = □/12"/>.</li><li>Write <MathText text="3/5"/> with numerator 6.</li><li>Choose a fraction equal to <MathText text="1/2"/>: <MathText text="2/4"/> or <MathText text="2/3"/>.</li></ol></>}
      {!['lesson','practice','numberline'].includes(material.id)&&material.type!=='Station'&&<p><MathText text="Complete 1/2 = □/8 and explain your reasoning."/></p>}
    </>}
    <p className="muted">{grade9?'Verified reference topic; newly written example.':material.reason}</p>
    <button type="button" aria-expanded={keyOpen} onClick={()=>setKeyOpen(v=>!v)}>{keyOpen?'Hide':'Show'} teacher-only answer key</button>
    {keyOpen&&<div className="answer-key"><strong>Teacher-only answer key</strong><p>{grade9?'x + 3, with x ≠ 3.':<MathText text={material.id==='practice'?'1: 8/12. 2: 6/10. 3: 2/4.':material.id==='numberline'?'1/2 = 2/4.':material.id==='lesson'?'One half and two quarters represent the same value.':material.type==='Station'?'2/3 = 4/6 = 8/12.':'1/2 = 4/8.'}/>}</p></div>}
    {material.id==='practice'&&<button className="textlink grade-example" onClick={()=>{setGrade9(v=>!v);setKeyOpen(false)}}>{grade9?'Back to Grade 6 practice':'Open Grade 9 reference example'}</button>}
  </div>;
}
