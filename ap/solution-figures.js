'use strict';

// Solution diagrams are inserted only on reveal. The step is the zero-based
// paragraph in the written solution. Repeated prompts share the same drawings.
const APSolutionFigures = (() => {
  // Register the drawing at the paragraph that uses it. Only the open question
  // builds SVG, even when the student follows a link to a repeated item.
  const drawings = new Map();
  const number = (v,d=3) => +v.toFixed(d);
  const attr = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const ink = 'currentColor', gold = 'var(--fig-gold)', blue = 'var(--fig-blue)', mint = 'var(--fig-green)';
  const soft = 'var(--soft)', grid = 'var(--fig-grid)', foreground = 'var(--text)', dash = 'stroke-dasharray="5 4"';
  const line = (x,y,x2,y2,color=ink,style='',w=1.9) =>
    `<path d="M${number(x)} ${number(y)}L${number(x2)} ${number(y2)}" stroke="${color}" stroke-width="${w}" fill="none" ${style}/>`;
  const path = (points,color=ink,style='',w=2.3,fill='none') =>
    `<path d="M${points.map(p=>p.map(t=>number(t)).join(' ')).join('L')}" stroke="${color}" stroke-width="${w}" fill="${fill}" ${style}/>`;
  const label = (x,y,str,anchor='middle',color=foreground,size=13) => {
    const content=attr(str).replace(/_\{([A-Za-z0-9]+)\}/g,'<tspan baseline-shift="sub" font-size="74%">$1</tspan>');
    return `<text x="${number(x)}" y="${number(y)}" text-anchor="${anchor}" style="font-size:${size}px;fill:${color}">${content}</text>`;
  };
  const dot = (x,y,r=3,color=ink,stroke='none') =>
    `<circle cx="${number(x)}" cy="${number(y)}" r="${r}" fill="${color}" stroke="${stroke}" stroke-width="1.25"/>`;
  const samples = (start,end,fn,n=100) => Array.from({length:n+1},(_,i)=>fn(start+(end-start)*i/n));
  const arrow = (x,y,x2,y2,c=ink,style='',weight=2) => {
    const a=Math.atan2(y2-y,x2-x),h=Math.min(7.5,Math.hypot(x2-x,y2-y)*.45);
    const side=b=>[x2-h*Math.cos(a+b),y2-h*Math.sin(a+b)];
    return line(x,y,x2,y2,c,style,weight)+path([side(-.47),[x2,y2],side(.47)],c,'',weight);
  };
  function place(keys,step,draw) {
    for (const id of keys.split(' ')) {
      const key=id+'/'+step;
      if(drawings.has(key))throw Error('Duplicate worked drawing '+key);
      drawings.set(key,draw);
    }
  }
  function frame(body,alt,caption='',height=240,width=360,after='') {
    return `<figure class="work-diagram">
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${attr(alt)}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>
      ${caption?'<figcaption>'+attr(caption)+'</figcaption>':''}${after}</figure>`;
  }

  // Axes are specified in the physical coordinates of the prompt. Entries
  // such as [2,"2T"] allow symbolic scales as well as numeric ones.
  function plot(xs,ys,xlabel,ylabel) {
    const value=t=>Array.isArray(t)?t[0]:t;
    const text=t=>Array.isArray(t)?t[1]:String(t).replace('-','−');
    const xmin=value(xs[0]), xmax=value(xs.at(-1)), ymin=value(ys[0]), ymax=value(ys.at(-1));
    const X=x=>52+(x-xmin)*286/(xmax-xmin);
    const Y=y=>186-(y-ymin)*149/(ymax-ymin);
    const coords=([x,y])=>[X(x),Y(y)];
    const trace=(points,...rest)=>path(points.map(coords),...rest);
    const curve=(a,b,f,...rest)=>trace(samples(a,b,x=>[x,f(x)]),...rest);
    const pt=(x,y,...rest)=>dot(X(x),Y(y),...rest);
    const tag=(x,y,s,...rest)=>label(X(x),Y(y),s,...rest);
    const vector=(x,y,u,v,...rest)=>arrow(X(x),Y(y),X(u),Y(v),...rest);
    let axes=label(50,20,ylabel,'start',foreground,14)+label(340,232,xlabel,'end',foreground,14);
    for (const x of xs) {
      const v=value(x);
      axes+=line(X(v),37,X(v),186,v===0||v===xmin?soft:grid,'',1);
      if(text(x))axes+=label(X(v),205,text(x),'middle',soft,12);
    }
    for (const y of ys) {
      const v=value(y);
      axes+=line(52,Y(v),338,Y(v),v===0||v===ymin?soft:grid,'',1);
      if(text(y))axes+=label(43,Y(v)+4,text(y),'end',soft,12);
    }
    return {axes,X,Y,pt,tag,vector,trace,curve,xmin,xmax,ymin,ymax};
  }

  function lamp(charging) {
    const caption = charging ? 'Circuit 1 · Close the switch to charge' : 'Circuit 2 · Open the switch after charging';
    const alt = charging ? 'A battery with internal resistance feeds a lamp and a capacitor in parallel.'
      : 'The supply is disconnected. The charged capacitor discharges through the lamp.';
    return `<figure class="work-diagram">
      <svg viewBox="0 0 350 177" role="img" aria-label="${alt}">
        <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M39 93V43H70M113 43H146M187 43H298V93M298 106V154H39V105"
            ${charging ? '' : 'opacity=".48"'}/>
          <path d="M17 93H61M28 105H50M70 43l6-8 6 16 6-16 6 16 6-16 6 16 7-8" ${charging ? '' : 'opacity=".48"'}/>
          <path d="M146 43L187 ${charging ? 43 : 22}"/>
          <path d="M220 43V78M220 118V154M271 93H325M271 106H325M220 43H298V93M298 106V154H220"/>
          <circle cx="220" cy="98" r="20" fill="var(--fig-gold)" fill-opacity=".16" stroke="var(--fig-gold)"/>
          <path d="M206 84l28 28M234 84l-28 28" stroke="var(--fig-gold)"/>
          <g fill="currentColor"><circle cx="146" cy="43" r="3"/><circle cx="187" cy="43" r="3"/>
            <circle cx="220" cy="43" r="3"/><circle cx="220" cy="154" r="3"/></g>
        </g>
        <text x="91" y="20" text-anchor="middle">r</text>
        <text x="167" y="68" text-anchor="middle">Switch</text>
        <text x="65" y="105">Battery</text>
        <text x="190" y="103" text-anchor="end">Bulb</text>
        <text x="314" y="81">C</text>
      </svg><figcaption>${caption}</figcaption></figure>`;
  }

  place('f11.2-1',0,()=>lamp(true));
  place('f11.2-1',1,()=>lamp(false));

  function render(id, step) {
    const draw=drawings.get(id+'/'+step);
    return draw ? draw() : '';
  }
  return {render,place,keys:()=>[...drawings.keys()],plot,frame,number,attr,
    line,path,label,dot,samples,arrow,ink,gold,blue,mint,soft,grid,foreground,dash};
})();
