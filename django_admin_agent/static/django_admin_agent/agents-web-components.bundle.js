var mk=Object.defineProperty;var ud=(t,e)=>{for(var n in e)mk(t,n,{get:e[n],enumerable:!0})};var dm=`
.connector-status,
.connector-state {
  font-weight: 500;
}

.skill-row[data-status="auth"] .connector-status,
.skill-row[data-status="changed"] .connector-status,
.skill-row[data-status="sign-in"] .connector-status,
.skill-row[data-status="view-changed"] .connector-status,
.connector-detail-status[data-status="auth"] .connector-status {
  color: var(--_fg);
  font-weight: 600;
}

.skill-row[data-status="refused"] .connector-status,
.connector-reason {
  color: var(--_danger);
}

.skill-row[data-status="unreachable"] .connector-status,
.skill-row[data-status="off"] .connector-status {
  color: var(--_muted);
}

.connector-reason {
  display: block;
  font-size: var(--_text-xs);
}

.connector-url {
  margin: 0;
  color: var(--_muted);
  font: var(--_text-xs) / 1.4 var(--_code-font);
  overflow-wrap: anywhere;
}

.connector-notice {
  margin: 0;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--_wash);
  font-size: var(--_text-sm);
}

.panel-view-body > .connector-notice:not(:first-child) {
  margin-top: 8px;
}

.panel-view-body > .connector-notice + .connector-tools-head {
  margin-top: 12px;
}

.connector-detail-status {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 4px 0 0;
  color: var(--_muted);
  font-size: var(--_text-xs);
}

.connector-form select {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid var(--_border);
  border-radius: 6px;
  background: var(--_input-bg);
  color: inherit;
  font: inherit;
}

.connector-form input[type="url"],
.connector-form input[type="password"] {
  box-sizing: border-box;
  width: 100%;
  padding: 6px 8px;
  border: 1px solid var(--_border);
  border-radius: 6px;
  background: var(--_input-bg);
  color: inherit;
  font: inherit;
}

.connector-form input[readonly] {
  color: var(--_muted);
}

.connector-form .skill-field--bad input {
  border-color: var(--_danger);
}

/* The skill field sets a flex display, so a field the form hides needs this. */
.connector-form .skill-field[hidden] {
  display: none;
}

.connector-wait {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 24px 8px;
  text-align: center;
}

.connector-wait h3,
.connector-wait p {
  margin: 0;
}

.connector-wait-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.connector-spinner {
  width: 24px;
  height: 24px;
  border: 2px solid var(--_line);
  border-top-color: var(--_fg);
  border-radius: 50%;
  animation: ag-ui-connector-spin var(--_tool-spin-duration) linear infinite;
}

@keyframes ag-ui-connector-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .connector-spinner {
    animation: none;
  }
}

.connector-tools-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
}

.connector-count {
  color: var(--_muted);
  font-size: var(--_text-sm);
}

.connector-tools {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.connector-app-tools {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 8px;
}

.connector-app-tools-title {
  font-weight: 600;
}

.connector-app-tools-note {
  color: var(--_muted);
  font-size: var(--_text-sm);
}

.connector-tool {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 4px 0 8px;
  border-bottom: 1px solid var(--_line);
}

.connector-tool .skill-switch {
  min-width: 0;
}

.connector-tool .skill-switch span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.connector-tool-name {
  font-family: var(--_code-font);
}

.connector-tool--off .connector-tool-name,
.connector-tool--removed {
  color: var(--_muted);
}

.connector-tool--removed .connector-tool-desc {
  font-size: var(--_text-xs);
}

.connector-tag {
  align-self: flex-start;
  padding: 0 6px;
  border: 1px solid var(--_line);
  border-radius: 999px;
  font-size: var(--_text-xs);
}

.connector-tool[data-status="changed"] .connector-tag,
.connector-tool--removed .connector-tag {
  border-color: var(--_danger);
  color: var(--_danger);
}

.connector-ask {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  color: var(--_muted);
  font-size: var(--_text-xs);
}

.connector-seg {
  display: inline-flex;
  border: 1px solid var(--_border);
  border-radius: 6px;
  overflow: hidden;
}

.connector-seg-btn {
  padding: 2px 8px;
  border: none;
  background: transparent;
  color: var(--_fg);
  font: inherit;
  line-height: 1.5;
  cursor: pointer;
}

.connector-seg-btn[aria-pressed="true"] {
  background: var(--_accent);
  color: var(--_on-accent);
}

.connector-locked {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.connector-wait[hidden],
.connector-wait-actions[hidden],
.connector-detail-status[hidden],
.connector-tools-head[hidden],
.connector-tools[hidden],
.connector-app-tools[hidden],
.connector-tool[hidden],
.connector-ask[hidden],
.connector-seg[hidden],
.connector-locked[hidden],
.connector-reason[hidden] {
  display: none;
}

/* The connector a tool call came from, a line of its own under the card's head
   in every display mode. A full row too where a step group lays the card out as
   a wrapping row, so the name and host never squeeze the head. Here rather than
   beside the card's own rules because an approval card names a connector the
   same way. */
.connector-provenance {
  flex-basis: 100%;
  min-width: 0;
  font-family: var(--_font);
  font-size: var(--_text-xs);
  color: var(--_muted);
  overflow-wrap: anywhere;
}
`;var _t="agents-web-components",Dn="ag-ui-chat",hd="ag-ui-submit",qi="ag-ui-toggle",pd="ag-ui-maximize",fd="ag-ui-bar-height",md="ag-ui-dock-width",gd="ag-ui-unread",vd="ag-ui-theme",bd="ag-ui-state",yd="ag-ui-attachments",wd="ag-ui-run-finished",xd="ag-ui-thread",Ed="ag-ui-thread-title",To="ag-ui-custom",Td="ag-ui-invalidate",_d="ag-ui-feedback",Sd="suggestions",kd="ag_ui.invalidate",um="ag_ui.skills_changed",hm="ag_ui.subagent",Oe={STARTED:"started",TOOL_CALL:"tool_call",TOOL_RESULT:"tool_result",FINISHED:"finished",FAILED:"failed",BACKGROUNDED:"backgrounded",STEERED:"steered",QUESTION:"question",ANSWERED:"answered",CANCEL_REQUESTED:"cancel_requested",RETRIED:"retried",CANCELLED:"cancelled",UNFINISHED:"unfinished"},pm=new Map([["cancelled",Oe.CANCELLED],["unfinished",Oe.UNFINISHED]]),dt={USER:"user",ASSISTANT:"assistant"},_o="x-destructive",So="x-confirm",Ke="x-summary",Ad="x-summary-template",ko="x-navigates",Ao="read_page",Yi="page_map",en="data-agent-handle",Ki="data-agent-ignore",Ro="ag-ui-",Rd={headings:30,landmarks:20,tabs:30,fields:50,buttons:50,links:50,tables:10,dialogs:5},Id=80,fm=20,mm="place",Ar=10,Un={COPY:"copy",RETRY:"retry",FEEDBACK:"feedback"},ie={PENDING:"pending",DEFERRED:"deferred",DONE:"done",ERROR:"error",DECLINED:"declined",INTERRUPTED:"interrupted"},ut={SUCCESS:"success",FAILED:"failed",DENIED:"denied",INTERRUPTED:"interrupted"},gt={UPLOADING:"uploading",READY:"ready",ERROR:"error"},Cd=10*1024*1024,tn={GROUPED:"grouped",INLINE:"inline",MINIMAL:"minimal",COMPACT:"compact",FULL:"full"},nn={INLINE:"inline",MINIMAL:"minimal",COMPACT:"compact",FULL:"full"},Nd="compaction",Od="load_capability",gm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19.5V5m-6.5 6.5L12 5l6.5 6.5"/></svg>',vm='<svg class="glyph glyph--solid" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5"/></svg>',bm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 8.5V15a5 5 0 0 1-10 0V7a3 3 0 0 1 6 0v7.5a1 1 0 0 1-2 0V8.5"/></svg>',ym='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3z"/><path d="M5 11v1a7 7 0 0 0 14 0v-1"/><path d="M12 19v3"/></svg>',wm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',xm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>',Em='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5c2 0 3.7.7 5.1 1.7M21.5 12s-3.5 6.5-9.5 6.5c-2 0-3.7-.7-5.1-1.7"/><path d="M4 20 20 4"/></svg>',Tm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',_m='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',Xi='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 10l6-6M15 4h5v5M10 14l-6 6M4 15v5h5"/></svg>',Sm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4l-6 6M14 5v5h5M4 20l6-6M5 14h5v5"/></svg>',km='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M15 4v16"/><path d="M8 9.5l2.5 2.5L8 14.5"/></svg>',Am='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16"/><path d="M16 9.5L13.5 12l2.5 2.5"/></svg>',Io='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>',Rm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14.5l6-6 6 6"/></svg>',Im='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>',Cm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>',Nm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V13"/><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-3.5 1 1-3.5z"/></svg>',Om='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12A8.5 8.5 0 1 0 6 6L3.5 8.5"/><path d="M3.5 4v4.5H8"/><path d="M12 7.5V12l3 2"/></svg>',Mm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h10l4 4v12H5z"/><path d="M9 12h6M9 16h4"/></svg>',Pm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3v5M15 3v5"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v4"/></svg>',Md='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2.5M9 3h6"/></svg>',Lm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',Rr='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',zm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',Dm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-5 4z"/></svg>',Um='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>',$m='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 4v4h-4"/></svg>',Hm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v10H4V10z"/><path d="M7 10l4.5-7a2 2 0 0 1 3.4 2L13.5 9H19a2 2 0 0 1 2 2.3l-1.1 6.4A2 2 0 0 1 17.9 20H7"/></svg>',Fm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 14V4h3v10z"/><path d="M17 14l-4.5 7a2 2 0 0 1-3.4-2l1.4-4H5a2 2 0 0 1-2-2.3l1.1-6.4A2 2 0 0 1 6.1 4H17"/></svg>',Gm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',Bm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="M4.5 17.5 9 13.5l3.5 3 3-2.5 4.5 4"/></svg>',Vm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><rect class="glyph--solid" x="7.5" y="13.5" width="9" height="4.5" rx="1"/></svg>',jm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M8.5 13.5h7M8.5 17h4.5"/></svg>',Ji="chart",$t={ENQUEUED_MESSAGES:"pydantic_ai_enqueued_messages",COMPACTION:"pydantic_ai_compaction",TOOL_AVAILABILITY_DELTA:"pydantic_ai_tool_availability_delta",MODEL_SETTINGS_DELTA:"pydantic_ai_model_settings_delta",CAPABILITY_LOAD_DELTA:"pydantic_ai_capability_load_delta",MCP_APPS:"mcp-apps"},rn=24,Zm=150,Wm=2147483001,Qi=5e3,vt=8;var Pd="ag-ui-threads-change";var Ir="ag-ui-open-thread",Co="ag-ui-agents",Ld="ag-ui-agents-change",zd="ag-ui-inbox-change",Dd="ag-ui-agent-change",Ud="ag-ui-tabs",$d=`${_t}.open-threads`;var qm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>';var Hd="ag-ui-open-editor";var Ym="ag_ui.connectors_changed",Km="ag_ui.connector_authorized";function Ze(t,e,n){let r=document.createElement("button");r.type="button",r.className=`header-btn header-btn--${t}`,r.setAttribute("part",`header-button ${t}-button`),r.title=e,r.setAttribute("aria-label",e);let o=document.createElement("slot");return o.name=`icon-${t}`,o.innerHTML=n,r.append(o),r}var Fd="ag-ui-connector",Gd="popup,width=520,height=680",gk=500,ts=class{#e;#t=null;#n=null;#r=0;#o=new Map;#i=new Map;#s=null;#a=null;#l=Promise.resolve();constructor(e){this.#e=e}get isOpen(){return this.#t!==null}get atRoot(){return this.#n==="list"}open(e){this.reset(),this.#t=new ns(e,(n,r)=>this.#e.request(n,r)),this.#m()}alwaysAllow(e,n,r){let o=new ns(e,(s,a)=>this.#e.request(s,a)),i=this.#l.then(()=>o.alwaysAllow(n,r));return this.#l=i.catch(()=>{}),i.then(s=>(s.kind==="saved"&&this.refresh(),s))}reset(){this.#p(null),this.#t=null,this.#o.clear()}back(){this.#n==="list"?this.#e.onClose():this.#m()}refresh(){this.#n==="list"&&this.#m()}get#c(){return this.#e.strings()}get#d(){return this.#t}#p(e){this.#r+=1,this.#n=e,this.#s!==null&&(window.removeEventListener("message",this.#M),this.#V(this.#s),this.#s=null)}#h(e,n){let r=this.#r;e.then(o=>{r===this.#r&&n(o)})}#g(e){return e.error??this.#c.connectorSaveFailed}#u(e){return this.#d.test(e.id).then(n=>(this.#o.set(e.id,n),n))}#m(e=""){this.#p("list"),this.#h(this.#d.available(),n=>{let r=this.#c;if(!n.ok){let s=B("p","skill-editor-unavailable",r.connectorsUnavailable);s.setAttribute("role","alert"),this.#e.view.show({title:r.connectors,body:[s]});return}let o=Ze("new-connector",r.connectorAdd,Rr);o.addEventListener("click",()=>this.#U()),this.#i.clear();let i=B("div","skill-rows");i.setAttribute("part","connector-rows");for(let s of n.value){let a=Bd(s)?this.#x(s):this.#y(s);this.#i.set(s.id,a),i.append(a)}this.#e.view.show(n.value.length===0?{title:r.connectors,actions:[o],body:[this.#b()]}:{title:r.connectors,sub:String(n.value.length),actions:[o],body:[i],footer:[this.#v("skill-editor-btn skill-editor-btn--block")]}),this.#e.view.announce(e);for(let s of n.value)Bd(s)||s.enabled&&s.authorized&&!this.#o.has(s.id)&&this.#h(this.#u(s),()=>{let a=this.#y(s);this.#i.get(s.id).replaceWith(a),this.#i.set(s.id,a)})})}#v(e){let n=Xe(e,this.#c.connectorAdd);return n.addEventListener("click",()=>this.#U()),n}#b(){let e=this.#c,n=B("div","skill-empty");return n.setAttribute("part","connector-empty"),n.append(B("h3","",e.connectorNone),B("p","",e.connectorNoneBody),this.#v("skill-editor-btn skill-editor-btn--primary")),n}#E(e){let n=this.#c,r=this.#o.get(e.id);if(!e.enabled)return["off",n.connectorOff];if(!e.authorized)return["auth",n.connectorNeedsAuth];if(r?.kind==="refused")return["refused",n.connectorRefused,r.reason];if(r?.kind==="unreachable")return["unreachable",n.connectorUnreachable];if(r?.kind==="signIn")return["sign-in",n.connectorSignInAgain];if(r!==void 0&&Jm(e,r))return["changed",n.connectorChanged];if(r!==void 0&&Xm(r))return["view-changed",n.connectorViewChanged];let o=new Set([...e.approvedTools.filter(a=>a.appOnly).map(a=>a.name),...r===void 0?[]:r.appTools.map(a=>a.name)]),i=r===void 0?e.approvedTools.filter(a=>!a.appOnly).length:r.tools.length,s=e.allowedTools.filter(a=>!o.has(a)).length;return["connected",it(n.connectorConnected,{on:s,count:i})]}#y(e){let n=this.#c,[r,o,i]=this.#E(e),s=B("div",r==="off"?"skill-row skill-row--off":"skill-row");s.setAttribute("part","connector-row"),s.dataset.status=r;let a=Xe("skill-row-open",""),c=B("span","skill-row-line");c.append(B("span","skill-row-name",e.name));let l=B("span","skill-row-meta"),d=B("span","connector-status",o);d.setAttribute("part","connector-status"),l.append(d),a.append(c,B("span","skill-row-desc",e.host),l),i!==void 0&&a.append(B("span","connector-reason",i)),a.addEventListener("click",()=>this.#L(e)),s.append(a);let p={auth:[n.connectorConnect,()=>this.#A(e)],changed:[n.connectorReview,()=>this.#L(e)],"sign-in":[n.connectorConnect,()=>this.#A(e)],"view-changed":[n.connectorReview,()=>this.#L(e)],off:[n.connectorTurnOn,()=>this.#G(e,!0)]}[r];if(p!==void 0){let f=Xe("skill-editor-btn skill-editor-btn--ghost",p[0]);f.setAttribute("part","connector-action"),f.addEventListener("click",p[1]),s.append(f)}return s}#x(e){let[n,r,o]=this.#f(e),i=B("div",e.enabled?"skill-row":"skill-row skill-row--off");i.setAttribute("part","connector-row"),i.dataset.status=n,i.dataset.readOnly="",i.dataset.enabled=String(e.enabled);let s=Xe("skill-row-open",""),a=B("span","skill-row-line");a.append(B("span","skill-row-name",e.name));let c=this.#k("span","skill-row-meta",e,r);if(s.append(a,B("span","skill-row-desc",e.host),c),s.addEventListener("click",()=>this.#D(e)),i.append(s),o!==void 0){let l=Xe("skill-editor-btn skill-editor-btn--ghost",o[0]);l.setAttribute("part","connector-action"),l.addEventListener("click",o[1]),i.append(l)}return i}#k(e,n,r,o){let i=this.#c,s=B(e,n),a=B("span","connector-state",r.enabled?i.connectorOn:i.connectorOff);a.setAttribute("part","connector-state");let c=B("span","connector-status",o);return c.setAttribute("part","connector-status"),s.append(a,c),s}#f(e){let n=this.#c;return e.sharedCredential?e.authorized?["team",n.connectorTeamConnected]:["team-missing",n.connectorTeamNotConnected]:e.authorized?["connected",n.connectorMemberConnected,[n.connectorSignOut,()=>this.#_(e)]]:["auth",n.connectorNeedsAuth,[n.connectorConnect,()=>this.#A(e)]]}#_(e){this.#h(this.#d.signOut(e.id),n=>{n.ok?this.#m(it(this.#c.connectorSignedOut,e)):this.#e.view.announce(this.#g(n))})}#R(e){let n=this.#c,r=B("div","connector-app-tools");return r.setAttribute("part","connector-app-tools"),r.append(B("div","connector-app-tools-title",n.connectorAppTools),B("small","connector-app-tools-note",n.connectorAppToolsNotice),...e),r}#D(e,n=""){this.#p("detail");let r=this.#c,[o,i,s]=this.#f(e),a=this.#k("p","connector-detail-status",e,i);a.setAttribute("part","connector-detail-status"),a.dataset.status=o;let c=[B("p","connector-url",e.host),a];if(e.tools.length===0)c.push(Et(r.connectorReadOnlyNoTools));else{c.push(Et(r.connectorReadOnlyNotice));let d=B("div","connector-tools-head");d.append(B("span","connector-count",r.connectorReadOnlyTools)),c.push(d);let u=B("div","connector-tools");u.setAttribute("part","connector-tools");for(let p of e.tools){let f=B("div","connector-tool");f.setAttribute("part","connector-tool"),f.append(B("code","connector-tool-name",p)),u.append(f)}c.push(u)}e.appTools.length>0&&c.push(this.#R(e.appTools.map(d=>{let u=B("div","connector-tool");return u.setAttribute("part","connector-tool"),u.append(B("code","connector-tool-name",d)),u})));let l=[];if(s!==void 0){let d=Xe("skill-editor-btn skill-editor-btn--primary",s[0]);d.setAttribute("part","connector-action"),d.addEventListener("click",s[1]),l.push(B("span","skill-editor-grow"),d)}this.#e.view.show({title:e.name,body:c,footer:l}),this.#e.view.announce(n)}#G(e,n){let r=this.#c;this.#h(this.#d.setEnabled(e.id,n),o=>{o.ok?this.#m(n?"":it(r.connectorIsOff,e)):this.#e.view.announce(this.#g(o))})}#U(){this.#p("add");let e=this.#c,n=bk(this.#e.presets()),r=B("form","skill-form connector-form");r.setAttribute("part","connector-form"),r.noValidate=!0;let o=No("text"),i=No("url");i.spellcheck=!1,i.placeholder=e.connectorUrlPlaceholder;let s=No("password");s.autocomplete="off";let a=es("name",e.connectorName,o,e.connectorNameHint),c=es("url",e.connectorUrl,i,e.connectorUrlHint),l=es("token",e.connectorToken,s,e.connectorTokenHint);l.wrap.hidden=!0;let d=No("checkbox");d.id="connector-field-shared";let u=B("label","skill-switch connector-shared");u.setAttribute("part","connector-shared"),u.htmlFor=d.id;let p=B("span","");p.append(B("b","",e.connectorShared),B("small","",e.connectorSharedHint)),u.append(p,d);let f=B("div","skill-form-error");f.setAttribute("role","alert"),f.hidden=!0;let g=Xe("skill-editor-btn skill-editor-btn--primary",e.connectorSaveConnect);g.addEventListener("click",()=>r.requestSubmit());let m;if(n.length>0){let w=document.createElement("select");for(let[P,F]of[["",e.connectorCustom],...n.map((y,E)=>[String(E),y.name])]){let y=B("option","",F);y.value=P,w.append(y)}w.addEventListener("change",()=>{m=w.value===""?void 0:n[Number(w.value)],o.value=m?.name??"",i.value=m?.url??"",i.readOnly=m!==void 0,c.hint.textContent=m===void 0?e.connectorUrlHint:e.connectorUrlLocked,l.wrap.hidden=m?.token!==!0,g.textContent=m?.token===!0?e.connectorSaveTest:e.connectorSaveConnect}),r.append(es("preset",e.connectorStartFrom,w,e.connectorPresetHint).wrap)}let v=Et(e.connectorAddNotice);r.append(a.wrap,c.wrap,l.wrap,u,v,f),r.addEventListener("submit",w=>{w.preventDefault();let P=[a,c,...m?.token===!0?[l]:[]].filter(E=>E.control.value.trim()==="");for(let E of[a,c,l])E.say(P.includes(E)?e.connectorRequired:null);if(f.hidden=!0,P.length>0)return;let F=m?.token===!0?s.value.trim():null,y=F===null?window.open("",Fd,Gd):null;this.#h(this.#d.create(o.value.trim(),i.value.trim(),d.checked),E=>{if(!E.ok){y?.close();let k=new Map([["name",a],["url",c]]).get(E.field??""),b=this.#g(E);k===void 0?(f.textContent=b,f.hidden=!1):k.say(b);return}F===null?this.#I(E.value,y,!0):this.#O(E.value,F)})});let T=Xe("skill-editor-btn skill-editor-btn--ghost",e.connectorCancel);T.addEventListener("click",()=>this.#m()),this.#e.view.show({title:e.connectorAdd,body:[r],footer:[B("span","skill-editor-grow"),T,g]})}#O(e,n){this.#h(this.#d.authorize(e.id,n),r=>{r.ok?this.#L({...e,authorized:!0}):this.#L(e,this.#g(r))})}#A(e){this.#I(e,window.open(this.#d.authorizeUrl(e.id),Fd,Gd))}#I(e,n,r=!1){this.#p("waiting");let o=this.#c;r&&n!==null&&(n.location.href=this.#d.authorizeUrl(e.id)),this.#s={entry:e,popup:n,timer:void 0},window.addEventListener("message",this.#M),this.#K();let i=B("div","connector-wait");i.setAttribute("part","connector-wait");let s=B("div","connector-spinner");s.setAttribute("role","progressbar"),s.setAttribute("aria-label",it(o.connectorWaiting,e));let a=Et(o.connectorBlocked);a.setAttribute("role","alert"),a.hidden=n!==null;let c=Xe("skill-editor-btn",o.connectorOpenAgain);c.addEventListener("click",()=>{let u=this.#s;u.popup=window.open(this.#d.authorizeUrl(e.id),Fd,Gd),a.textContent=o.connectorBlocked,a.hidden=u.popup!==null,this.#K()});let l=Xe("skill-editor-btn skill-editor-btn--ghost",o.connectorCancel);l.addEventListener("click",()=>this.#m());let d=B("div","connector-wait-actions");d.append(c,l),i.append(s,B("h3","",it(o.connectorWaiting,e)),B("p","",o.connectorWaitingBody),B("p","connector-url",e.host),a,d),this.#a=a,this.#e.view.show({title:it(o.connectorConnectTitle,e),body:[i]})}#M=e=>{let n=this.#s,r=typeof e.data=="object"&&e.data!==null?e.data:{};if(e.origin!==this.#d.origin||e.source!==n.popup||n.popup===null||r.type!==Km||r.id!==n.entry.id)return;if(r.ok===!0){this.#Ae({...n.entry,authorized:!0});return}let o=this.#a;o.textContent=it(this.#c.connectorNotConnected,n.entry),o.hidden=!1};#Ae(e){if(Bd(e)){this.#D(e,it(this.#c.connectorMemberSignedIn,e));return}this.#o.delete(e.id),this.#L(e,it(this.#c.connectorSignedIn,e))}#K(){let e=this.#s;this.#V(e);let n=e.popup;n!==null&&(e.timer=setInterval(()=>{n.closed&&(this.#V(e),window.addEventListener("focus",this.#X),this.#X())},gk))}#V(e){clearInterval(e.timer),window.removeEventListener("focus",this.#X)}#X=()=>{let{id:e}=this.#s.entry;if(this.#o.get(e)?.kind==="signIn"){this.#J(e);return}this.#h(this.#d.available(),n=>{let r=n.ok?n.value.find(o=>o.id===e):void 0;r?.authorized===!0&&this.#Ae(r)})};#J(e){let n=this.#s.entry;this.#h(this.#d.test(e),r=>{r.kind!=="signIn"&&(this.#o.set(e,r),this.#L(n,it(this.#c.connectorSignedIn,n)))})}#L(e,n=""){this.#p("detail");let r=this.#o.get(e.id);this.#$(e,r),this.#e.view.announce(n),r===void 0&&e.enabled&&e.authorized&&this.#h(this.#u(e),o=>{this.#$(e,o),this.#e.view.announce(n)})}#$(e,n){let r=this.#c,o=[B("p","connector-url",e.url)],i=[],s=Xe("skill-editor-btn skill-editor-btn--danger",r.connectorRemove);s.addEventListener("click",()=>{this.#h(this.#d.remove(e.id),c=>{c.ok?(this.#o.delete(e.id),this.#m(it(r.connectorRemoved,e))):this.#e.view.announce(this.#g(c))})});let a=Xe("skill-editor-btn skill-editor-btn--ghost",e.enabled?r.connectorTurnOff:r.connectorTurnOn);if(a.addEventListener("click",()=>this.#G(e,!e.enabled)),i.push(s,a),e.authorized){if(e.enabled){let c=Xe("skill-editor-btn skill-editor-btn--ghost",r.connectorTestAgain);if(c.addEventListener("click",()=>{this.#o.delete(e.id),this.#L(e)}),i.push(c,B("span","skill-editor-grow")),n===void 0)o.push(Et(r.connectorTesting));else if(n.kind==="refused")o.push(Et(n.reason,"connector-notice connector-reason"));else if(n.kind==="unreachable")o.push(Et(r.connectorUnreachableBody));else if(n.kind==="signIn"){let l=Xe("skill-editor-btn skill-editor-btn--primary",r.connectorConnect);l.addEventListener("click",()=>this.#A(e)),o.push(Et(it(r.connectorSignInAgainBody,e))),i.push(l)}else i.push(this.#pe(e,n,o))}}else{let c=Xe("skill-editor-btn skill-editor-btn--primary",r.connectorConnect);c.addEventListener("click",()=>this.#A(e)),o.push(Et(it(r.connectorNeedsAuthBody,e))),i.push(B("span","skill-editor-grow"),c)}this.#e.view.show({title:e.name,body:o,footer:i})}#pe(e,n,r){let o=this.#c,i=new Map;for(let v of n.tools){let T=v.status!=="new"&&e.allowedTools.includes(v.name),w=T&&e.alwaysAllowedTools.includes(v.name)&&v.canAlwaysAllow;i.set(v.name,{on:T,always:w})}let s=B("span","connector-count"),a=()=>{let v=[...i.values()].filter(T=>T.on).length;s.textContent=it(o.connectorToolsOn,{on:v,count:n.tools.length})},c=Jm(e,n);c&&r.push(Et(o.connectorChangedNotice));let l=Xm(n);l&&r.push(Et(o.connectorViewChangedNotice));let d=n.tools.some(v=>!v.canAlwaysAllow);r.push(Et(d?o.connectorAlwaysForbidden:o.connectorAskNotice));let u=B("div","connector-tools");u.setAttribute("part","connector-tools");let p=[];for(let v of n.tools){let[T,w]=this.#H(v,i.get(v.name),a);u.append(T),p.push(w)}let f=n.appTools.map(v=>{let T=v.status!=="new"&&e.allowedTools.includes(v.name);return{tool:v,choice:{on:T,always:!1}}});for(let v of n.removed){let T=B("div","connector-tool connector-tool--removed");T.setAttribute("part","connector-tool"),T.append(B("code","connector-tool-name",v),Vd(o.connectorToolRemoved),B("span","connector-tool-desc",o.connectorToolRemovedBody)),u.append(T)}let g=B("div","connector-tools-head");if(n.tools.length>0){let v=Xe("skill-editor-btn skill-editor-btn--ghost",o.connectorTurnAllOn);v.addEventListener("click",()=>{for(let T of p)T()}),g.append(s,v)}else g.append(B("span","connector-count",o.connectorNoTools));a(),r.push(g,u),f.length>0&&r.push(this.#R(f.map(({tool:v,choice:T})=>this.#H(v,T,()=>{},!0)[0])));let m=Xe("skill-editor-btn skill-editor-btn--primary",c||l?o.connectorApproveChanges:o.connectorSave);return m.addEventListener("click",()=>{let v=n.tools.map(T=>{let w=i.get(T.name);return{name:T.name,schemaHash:T.schemaHash,allowed:w.on,alwaysAllowed:w.on&&w.always,...T.viewListed?{viewUri:T.viewUri}:{}}});for(let{tool:T,choice:w}of f)v.push({name:T.name,schemaHash:T.schemaHash,allowed:w.on,alwaysAllowed:!1,appOnly:!0,viewUri:T.viewUri});this.#h(this.#d.update(e.id,{name:e.name,tools:v}),T=>{T.ok?(this.#o.delete(e.id),this.#m(it(o.connectorSaved,e))):tg(T)?(this.#o.set(e.id,{kind:"signIn"}),this.#L(e,this.#g(T))):vk(T)?(this.#o.delete(e.id),this.#L(e,this.#g(T))):this.#e.view.announce(this.#g(T))})}),m}#H(e,n,r,o=!1){let i=this.#c,s=B("div","connector-tool");s.setAttribute("part","connector-tool"),s.dataset.status=e.status;let a=B("label","skill-switch"),c=B("span","");c.append(B("b","connector-tool-name",e.name)),c.append(B("small","",e.description));let l=No("checkbox");l.checked=n.on;let d=o?i.connectorToolForView:i.connectorToolInRun;if(l.setAttribute("aria-label",it(d,e)),a.append(c,l),s.append(a),e.status!=="approved"){let f=e.status==="new"?i.connectorToolNew:i.connectorToolChanged;s.append(Vd(f))}else e.viewChanged&&(s.dataset.viewChanged="",s.append(Vd(i.connectorToolViewChanged)));let u=B("div","connector-ask");if(u.append(B("span","",i.connectorOnEachCall)),e.canAlwaysAllow&&!o){let f=B("span","connector-seg");f.setAttribute("part","connector-seg"),f.setAttribute("role","group"),f.setAttribute("aria-label",i.connectorOnEachCall);let g=Xe("connector-seg-btn",i.connectorAsk),m=Xe("connector-seg-btn",i.connectorAlwaysAllow),v=()=>{g.setAttribute("aria-pressed",String(!n.always)),m.setAttribute("aria-pressed",String(n.always))};for(let[T,w]of[[g,!1],[m,!0]])T.addEventListener("click",()=>{n.always=w,v()});v(),f.append(g,m),u.append(f)}else u.append(B("span","connector-locked",i.connectorAsksEveryTime));s.append(u);let p=()=>{n.on=l.checked,u.hidden=!n.on,s.classList.toggle("connector-tool--off",!n.on),r()};return l.addEventListener("change",p),u.hidden=!n.on,s.classList.toggle("connector-tool--off",!n.on),[s,()=>{l.checked=!0,p()}]}};function tg(t){return t.condition==="needs_sign_in"}function vk(t){return t.status===409&&t.field==="tools"}function Xm(t){return t.tools.some(e=>e.viewChanged)}function Bd(t){return t.editable===!1}function Jm(t,e){return t.approvedTools.length>0&&(e.removed.length>0||e.tools.some(n=>n.status!=="approved")||e.appTools.some(n=>n.status==="changed"))}function it(t,e){let n=e;return t.replace(/\{(\w+)\}/g,(r,o)=>o in n?String(n[o]):r)}function B(t,e,n=""){let r=document.createElement(t);return e!==""&&(r.className=e),r.textContent=n,r}function Et(t,e="connector-notice"){let n=B("p",e,t);return n.setAttribute("part","connector-notice"),n}function Vd(t){let e=B("span","connector-tag",t);return e.setAttribute("part","connector-tag"),e}function Xe(t,e){let n=B("button",t,e);return n.type="button",n}function No(t){let e=document.createElement("input");return e.type=t,e}function es(t,e,n,r){let o=B("div","skill-field");o.dataset.field=t;let i=B("label","skill-field-label",e);n.id=`connector-field-${t}`,i.htmlFor=n.id;let s=B("div","skill-field-error");s.setAttribute("role","alert"),s.hidden=!0;let a=B("div","skill-field-hint",r);return o.append(i,n,s,a),{wrap:o,control:n,hint:a,say(c){s.textContent=c??"",s.hidden=c===null,o.classList.toggle("skill-field--bad",c!==null)}}}function bk(t){let e;try{e=JSON.parse(t??"[]")}catch{return[]}return(Array.isArray(e)?e:[]).flatMap(n=>{let{name:r,url:o,token:i}=n??{};return typeof r=="string"&&typeof o=="string"?[{name:r,url:o,token:i===!0}]:[]})}var yk={"Content-Type":"application/json"},ns=class{#e;#t;origin;constructor(e,n){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n,this.origin=new URL(this.#e,document.baseURI).origin}authorizeUrl(e){return`${this.#n(e)}authorize/`}list(){return this.#o(this.#e,{method:"GET"},e=>Qm(e,Zd))}available(){return this.#o(`${this.#e}available/`,{method:"GET"},e=>Qm(e,wk))}create(e,n,r){let o=r?{name:e,url:n,sharedCredential:r}:{name:e,url:n};return this.#r(this.#e,"POST",o,jd)}signOut(e){return this.#o(this.authorizeUrl(e),{method:"DELETE"},()=>null,!0)}update(e,n){return this.#r(this.#n(e),"PUT",n,jd)}async alwaysAllow(e,n){let r=await this.list(),o=r.ok?r.value.find(a=>a.id===e):void 0;if(o===void 0||!o.allowedTools.includes(n)||!o.approvedTools.some(a=>a.name===n))return{kind:"failed"};let i=o.approvedTools.map(({name:a,schemaHash:c})=>({name:a,schemaHash:c,allowed:o.allowedTools.includes(a),alwaysAllowed:a===n||o.alwaysAllowedTools.includes(a)})),s=await this.update(e,{name:o.name,tools:i});return s.ok?{kind:"saved"}:s.status===403&&s.error!==null?{kind:"forbidden",rule:s.error}:{kind:"failed"}}setEnabled(e,n){return this.#r(this.#n(e),"PATCH",{enabled:n},jd)}remove(e){return this.#o(this.#n(e),{method:"DELETE"},()=>null,!0)}authorize(e,n){return this.#r(this.authorizeUrl(e),"POST",{token:n},()=>null,!0)}async test(e){let n=await this.#r(`${this.#n(e)}test/`,"POST",{},xk);return n.ok?n.value:tg(n)?{kind:"signIn"}:n.status===422?{kind:"refused",reason:n.error??""}:{kind:"unreachable"}}#n(e){return`${this.#e}${encodeURIComponent(e)}/`}#r(e,n,r,o,i=!1){let s={method:n,headers:yk,body:JSON.stringify(r)};return this.#o(e,s,o,i)}async#o(e,n,r,o=!1){let i;try{i=await this.#t(e,n)}catch{return{ok:!1,status:0,error:null,field:null,condition:null}}let s=await i.json().catch(()=>null);if(!i.ok){let{error:c,field:l,status:d}=s??{};return{ok:!1,status:i.status,error:typeof c=="string"?c:null,field:typeof l=="string"?l:null,condition:typeof d=="string"?d:null}}let a=r(s);return a===null&&!o?{ok:!1,status:i.status,error:null,field:null,condition:null}:{ok:!0,value:a}}};function Oo(t){return Array.isArray(t)?t.filter(e=>typeof e=="string"):[]}function Qm(t,e){let n=t?.connectors;return Array.isArray(n)?n.flatMap(e):null}function wk(t){let e=t??{};if(e.editable!==!1)return Zd(t);let{id:n,name:r}=e;return typeof n!="string"||typeof r!="string"?[]:[{id:n,name:r,host:typeof e.host=="string"?e.host:"",enabled:e.enabled!==!1,editable:!1,sharedCredential:e.sharedCredential===!0,authorized:e.authorized===!0,tools:Oo(e.tools),appTools:Oo(e.appTools)}]}function Zd(t){let e=t??{},{id:n,name:r,url:o}=e;if(typeof n!="string"||typeof r!="string"||typeof o!="string")return[];let i=Array.isArray(e.approvedTools)?e.approvedTools:[];return[{id:n,name:r,url:o,host:typeof e.host=="string"?e.host:"",enabled:e.enabled!==!1,authorized:e.authorized===!0,sharedCredential:e.sharedCredential===!0,allowedTools:Oo(e.allowedTools),approvedTools:i.flatMap(s=>{let{name:a,schemaHash:c,appOnly:l}=s??{};return typeof a=="string"&&typeof c=="string"?[{name:a,schemaHash:c,appOnly:l===!0}]:[]}),alwaysAllowedTools:Oo(e.alwaysAllowedTools)}]}function jd(t){return Zd(t)[0]??null}function xk(t){let{tools:e,appTools:n,removed:r}=t??{};return Array.isArray(e)?{kind:"tools",tools:eg(e),appTools:Array.isArray(n)?eg(n):[],removed:Oo(r)}:null}function eg(t){return t.flatMap(e=>{let n=e??{},{name:r,schemaHash:o,status:i}=n;return typeof r!="string"||typeof o!="string"?[]:[{name:r,schemaHash:o,description:typeof n.description=="string"?n.description:"",status:i==="approved"||i==="changed"?i:"new",allowed:n.allowed===!0,alwaysAllowed:n.alwaysAllowed===!0,canAlwaysAllow:n.canAlwaysAllow===!0,viewUri:typeof n.viewUri=="string"?n.viewUri:null,viewChanged:n.viewChanged===!0,viewListed:"viewUri"in n}]})}var Ek=/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;function G(t,e){return t.replace(Ek,(n,r)=>Object.hasOwn(e,r)?String(e[r]):n)}var Tk=/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;function ng(t,e){let n=[];return{text:t.replace(Tk,(o,i)=>{let s=e[i];return s==null||s===""?(n.includes(i)||n.push(i),o):String(s)}),missing:n}}function _k(t){if(typeof t!="object"||t===null)return!1;let e=t;return typeof e.name=="string"&&typeof e.title=="string"&&(e.prompt===void 0||typeof e.prompt=="string")}function Wd(t){return Array.isArray(t)?t.filter(_k):[]}var rs=class{#e;#t=[];#n=[];#r=[];#o=new Map;#i=0;constructor(e){this.#e=e}setClientSkills(e){this.#r=e,this.#a()}init(){this.#e.menu.enableChips(this.#e.flag("data-prompt-chips")),this.#e.menu.enableSlash(this.#e.flag("data-slash-commands")),this.#n=this.#s(),this.#a()}async fetch(){let e=this.#e.element.getAttribute("data-skills-url");if(e===null)return;this.#i+=1;let n=this.#i;try{let r=await this.#e.request(e),o=Wd(await r.json());n===this.#i&&(this.#t=o,this.#a())}catch{}}forget(){this.#i+=1,this.#t=[],this.#a()}apply(e){let{input:n,hint:r}=this.#e;if(e.prompt===void 0){r.hidden=!0,n.value.startsWith("/")&&(n.value="",this.#e.autoGrow()),this.#e.send(`/${e.name}`);return}let{text:o,missing:i}=ng(e.prompt,this.#e.context());if(i.length>0){r.textContent=G(this.#e.strings().skillNeeds,{title:e.title,fields:i.join(", ")}),r.hidden=!1,n.value=o,this.#e.autoGrow(),n.focus(),this.#l(o);return}if(r.hidden=!0,n.value=o,this.#e.autoGrow(),e.sendImmediately===!1){n.focus();return}this.#e.submit()}#s(){return Wd(this.#e.readJsonAttribute("data-skills"))}title(e){return this.#o.get(e)?.title}#a(){this.#o.clear();for(let e of[...this.#t,...this.#n,...this.#r])this.#o.set(e.name,e);this.#e.menu.setSkills([...this.#o.values()])}#l(e){let n=e.indexOf("{");this.#e.input.setSelectionRange(n,e.indexOf("}",n)+1)}};function qd(t){if(typeof t!="object"||t===null)return null;let e=t,{id:n,name:r,description:o,body:i,userInvocable:s,modelInvocable:a,enabled:c}=e;if(typeof n!="string"||typeof r!="string"||typeof o!="string"||typeof i!="string"||typeof s!="boolean"||typeof a!="boolean"||typeof c!="boolean")return null;let{scope:l}=e;return{id:n,name:r,description:o,body:i,userInvocable:s,modelInvocable:a,enabled:c,...typeof l=="string"&&l!==""?{scope:l}:{}}}var os=class{#e;#t;constructor(e,n){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n}list(){return this.#o(this.#e,{method:"GET"},e=>{let n=e?.skills;return Array.isArray(n)?n.map(qd).filter(r=>r!==null):null})}create(e){return this.#r(this.#e,"POST",e)}update(e,n){return this.#r(this.#n(e),"PUT",n)}setEnabled(e,n){return this.#r(this.#n(e),"PATCH",{enabled:n})}#n(e){return`${this.#e}${encodeURIComponent(e)}/`}#r(e,n,r){let o={method:n,headers:{"Content-Type":"application/json"},body:JSON.stringify(r)};return this.#o(e,o,qd)}async#o(e,n,r){let o;try{o=await this.#t(e,n)}catch{return{ok:!1,status:0,message:null,field:null}}let i=await o.json().catch(()=>null);if(o.ok){let l=r(i);if(l!==null)return{ok:!0,value:l}}let s=typeof i=="object"&&i!==null?i:{},{error:a,field:c}=s;return{ok:!1,status:o.status,message:typeof a=="string"?a:null,field:typeof c=="string"?c:null}}};var is=["top-left","top-right","bottom-left","bottom-right"];function rg(t){return is.includes(t)}function Yd(t){return[{name:"read_chat_surface",description:"Describe the chat panel you are speaking from: its placement, whether it is collapsed, whether it can be moved, and the box it occupies. Read this before moving or minimising yourself, since a full-screen panel has nowhere to move to. Read-only.",parameters:{type:"object",properties:{},required:[],[Ke]:"Read the chat's own position"},handler:()=>t.describeSurface()},{name:"move_chat",description:"Move your own panel to a corner, to uncover something the user needs to see. `corner` is top-left, top-right, bottom-left or bottom-right. Answers `moved: false` with a reason when the placement owns its position or the panel fills the screen; check `read_chat_surface` first, and prefer minimise_chat when there is nowhere to move to.",parameters:{type:"object",properties:{corner:{type:"string",enum:[...is]}},required:["corner"],[Ke]:"Move the chat out of the way"},handler:e=>{let n=String(e.corner??""),r=t.describeSurface();return rg(n)?r.movable?{moved:t.moveTo(n,{announce:!0}),corner:n}:{moved:!1,reason:r.fullBleed?"the panel fills the screen, so there is nowhere to move it to":r.draggable===!1?"this page has turned off moving the panel":`the "${r.placement??""}" placement owns the panel's position`,suggestion:r.collapsible?"minimise_chat":null}:{moved:!1,reason:`"${n}" is not a corner; use one of ${is.join(", ")}`}}},{name:"minimise_chat",description:"Collapse your own panel, so the user can see the whole page. The user reopens it from where it collapsed to (a launcher, a rail, a bottom bar or the page's own control). Answers `minimised: false` when the placement has no collapsed state, which is the case for a full-page chat.",parameters:{type:"object",properties:{},required:[],[Ke]:"Minimise the chat"},handler:()=>t.describeSurface().collapsible?(t.setCollapsed(!0,{announce:!0}),{minimised:!0}):{minimised:!1,reason:"this placement has no collapsed state, so there is nothing to minimise to"}},{name:"restore_chat",description:"Open your own panel again after minimising it.",parameters:{type:"object",properties:{},required:[],[Ke]:"Restore the chat"},handler:()=>(t.setCollapsed(!1),{restored:!0})}]}var Mo=class{#e=new Map;register(e){this.#e.set(e.name,e)}has(e){return this.#e.has(e)}get(e){let n=this.#e.get(e);if(n===void 0)throw new Error(`tool "${e}" is not registered`);return n}tools(){return[...this.#e.values()].map(e=>({name:e.name,description:e.description,parameters:e.parameters}))}};var Kd=new Set,Cr=class{#e;constructor(e){this.#e=e}join(){Kd.add(this.#e)}leave(){Kd.delete(this.#e)}static latest(){let e=null;for(let n of Kd)e=n;return e}};var og="--ag-ui-highlight-ring-color",Sk="--ag-ui-accent",Jd="--_accent",ig="#4f46e5";function Nr(t,e){let n=tu(t,og);if(n!=="")return n;let r=e??Cr.latest(),o=r===null?"":ss(r,og);if(o!=="")return o;let i=tu(t,Sk);if(i!=="")return i;if(r===null)return ig;let s=ss(r,Jd);return s===""?ig:Ak(r,s,t)}var kk=3,sg=.1;function Ak(t,e,n){let r=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});if(r===null)return e;let o=T=>{r.clearRect(0,0,1,1),r.fillStyle="rgb(0 0 0 / 0)",r.fillStyle=T,r.fillRect(0,0,1,1);let[w=0,P=0,F=0,y=0]=r.getImageData(0,0,1,1).data;return[w,P,F,y/255]},i=Rk(n,o),s=T=>Xd(Qd(T,i),i)>=kk,c=[e,ss(t,Jd,"light"),ss(t,Jd,"dark")].find(T=>s(o(T)));if(c!==void 0)return c;let l=Qd(o(e),i),d=[0,0,0,1],u=[255,255,255,1],p=Xd(d,i)>Xd(u,i)?d:u,f=1;for(;!s(eu(l,p,f*sg));)f+=1;let[g,m,v]=eu(l,p,f*sg);return`rgb(${g}, ${m}, ${v})`}function Rk(t,e){let n=[];for(let i=ag(t);i!==null;i=ag(i)){let s=e(window.getComputedStyle(i).backgroundColor);if(n.push(s),s[3]===1)break}let r=document.createElement("span");r.hidden=!0,r.style.color="Canvas",document.documentElement.appendChild(r);let o=e(window.getComputedStyle(r).color);r.remove();for(let i of n.reverse())o=Qd(i,o);return o}function ag(t){if(t.parentElement!==null)return t.parentElement;let e=t.getRootNode();return e instanceof ShadowRoot?e.host:null}function Qd(t,e){return eu(e,t,t[3])}function eu(t,e,n){let r=o=>Math.round(t[o]+(e[o]-t[o])*n);return[r(0),r(1),r(2),1]}function lg([t,e,n]){let r=o=>{let i=o/255;return i<=.04045?i/12.92:((i+.055)/1.055)**2.4};return .2126*r(t)+.7152*r(e)+.0722*r(n)}function Xd(t,e){let[n,r]=[lg(t),lg(e)];return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)}function tu(t,e){return window.getComputedStyle(t).getPropertyValue(e).trim()}function ss(t,e,n){let r=tu(t,e),o=t.shadowRoot;if(r===""||o===null)return r;let i=document.createElement("span");if(i.hidden=!0,n!==void 0&&(i.style.colorScheme=n),i.style.color=r,i.style.color==="")return"";o.appendChild(i);let s=window.getComputedStyle(i).color;return i.remove(),s}function Po(t,e,n){let r=window.getComputedStyle(t).getPropertyValue(e).trim();return r===""?n:r}var Ik=4;function nu(t,e={}){let n=document.createElement("div");n.setAttribute("data-ag-ui-highlight",""),n.setAttribute("aria-hidden","true"),n.style.cssText=["position: fixed","inset: 0","pointer-events: none",`z-index: ${Po(t,"--ag-ui-highlight-z-index",String(Wm))}`].join(";");let r=document.createElement("div"),o=document.createElement("div");n.className="ag-ui-highlight",r.className="ag-ui-highlight-scrim",o.className="ag-ui-highlight-ring",e.scrim===!0&&n.append(r),n.append(o);let i=e.ringWidth??Number.parseFloat(Po(t,"--ag-ui-highlight-ring-width","3")),s=e.flowMs??Number.parseFloat(Po(t,"--ag-ui-highlight-flow-ms","2400")),a=()=>{let d=t.getBoundingClientRect(),u=e.padding??Ik,p=e.radius??Number.parseFloat(getComputedStyle(t).borderRadius),f=d.left-u,g=d.top-u,m=d.width+u*2,v=d.height+u*2;e.scrim===!0&&(r.style.cssText=["position: absolute","inset: 0",`background: ${Po(t,"--ag-ui-highlight-scrim","rgba(15, 15, 25, 0.45)")}`,`clip-path: path(evenodd, '${Ok(f,g,m,v,p+u)}')`].join(";")),o.style.cssText=["position: absolute",`left: ${f}px`,`top: ${g}px`,`width: ${m}px`,`height: ${v}px`,`border-radius: ${p+u}px`,`border: ${i}px solid transparent`,"box-sizing: border-box",Nk(t,e)].join(";")};a();let c=null;e.gradient===!0&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(c=o.animate([{backgroundPosition:"100% 0"},{backgroundPosition:"-100% 0"}],{duration:s,iterations:Number.POSITIVE_INFINITY,easing:"linear"}));let l={capture:!0,passive:!0};return window.addEventListener("scroll",a,l),window.addEventListener("resize",a,l),document.body.appendChild(n),()=>{window.removeEventListener("scroll",a,l),window.removeEventListener("resize",a,l),c?.cancel(),n.remove()}}function Ck(t){return t===void 0?null:CSS.supports("color",t)?t:null}function Nk(t,e){let n=Ck(e.color)??Nr(t,e.chat);if(e.gradient!==!0)return`border-color: ${n}`;let r=Po(t,"--ag-ui-highlight-gradient",`linear-gradient(115deg, transparent 20%, ${n} 50%, transparent 80%)`),o="linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)";return[`background-image: ${r}`,"background-origin: border-box","background-size: 300% 100%",`-webkit-mask: ${o}`,`mask: ${o}`,"-webkit-mask-composite: xor","mask-composite: exclude","background-position: 50% 0"].join(";")}function Ok(t,e,n,r,o){let i=Math.max(0,Math.min(o,n/2,r/2)),s=t+n,a=e+r,c=`M 0 0 H ${window.innerWidth} V ${window.innerHeight} H 0 Z`,l=[`M ${t+i} ${e}`,`H ${s-i}`,`A ${i} ${i} 0 0 1 ${s} ${e+i}`,`V ${a-i}`,`A ${i} ${i} 0 0 1 ${s-i} ${a}`,`H ${t+i}`,`A ${i} ${i} 0 0 1 ${t} ${a-i}`,`V ${e+i}`,`A ${i} ${i} 0 0 1 ${t+i} ${e}`,"Z"].join(" ");return`${c} ${l}`}function as(t,e){return Object.getOwnPropertyDescriptor(t,e).set}var Mk=as(HTMLInputElement.prototype,"value"),Pk=as(HTMLTextAreaElement.prototype,"value"),Lk=as(HTMLSelectElement.prototype,"value"),zk=as(HTMLInputElement.prototype,"checked");function $n(t,e){t instanceof HTMLTextAreaElement?Pk.call(t,e):t instanceof HTMLSelectElement?Lk.call(t,e):Mk.call(t,e)}function Lo(t,e){zk.call(t,e)}function zo(t){t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}))}function Or(t){return new Promise(e=>{setTimeout(e,t)})}function ls(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ru(t){return t<=0||ls()?Promise.resolve():Or(t)}function cg(t,e){return`0 0 0 3px color-mix(in srgb, ${Nr(t,e)} 40%, transparent)`}function dg(t,e){let n=t.style.outline,r=t.style.outlineOffset;return t.style.outline=`2px solid ${Nr(t,e)}`,t.style.outlineOffset="2px",()=>{t.style.outline=n,t.style.outlineOffset=r}}async function ou(t,e,n={}){let r=n.charDelayMs??35;$n(t,""),t.dispatchEvent(new Event("input",{bubbles:!0}));for(let o of e)$n(t,t.value+o),t.dispatchEvent(new Event("input",{bubbles:!0})),r>0&&await Or(r);t.dispatchEvent(new Event("change",{bubbles:!0}))}function ug(t){if(typeof t.click=="function"){t.click();return}t.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0}))}async function iu(t,e={}){let n=dg(t,e.chat);await Or(e.highlightMs??280),n(),ug(t)}var Dk=600,Uk=100;function on(t,e={}){let n=ls();return t.scrollIntoView({block:"center",inline:"nearest",behavior:n?"auto":"smooth"}),n?Promise.resolve():new Promise(r=>{let o,i=()=>{clearTimeout(o),document.removeEventListener("scroll",s,!0),document.removeEventListener("scrollend",i,!0),r()},s=()=>{document.removeEventListener("scroll",s,!0),clearTimeout(o),o=setTimeout(i,e.settleMs??Dk)};o=setTimeout(i,Uk),document.addEventListener("scroll",s,!0),document.addEventListener("scrollend",i,!0)})}var $k=1200,Hk=1/3;async function hg(t,e,n){(e.focus??n)&&t.focus({preventScroll:!0});let r=e.flashMs??$k;if(r<=0)return;if(e.scrim===!0||e.gradient===!0){let l=nu(t,{scrim:e.scrim===!0,gradient:e.gradient===!0,...e.color===void 0?{}:{color:e.color},...e.ringPadding===void 0?{}:{padding:e.ringPadding},...e.chat===void 0?{}:{chat:e.chat}});await Or(r),l();return}let o=t.style.outline,i=t.style.outlineOffset,s=t.style.transition,a=e.color??Nr(t,e.chat);t.style.outline=`3px solid ${a}`,t.style.outlineOffset="2px";let c=ls()?0:Math.round(r*Hk);await Or(r-c),c>0&&(t.style.transition=`outline-color ${c}ms ease-out`,t.style.outline="3px solid transparent",await Or(c)),t.style.outline=o,t.style.outlineOffset=i,t.style.transition=s}function Fk(t,e={}){return hg(t,e,!1)}function su(t,e={}){return hg(t,e,!0)}async function au(t,e={}){let n=e.pressMs??140,r=t.style.transform,o=t.style.transition,i=t.style.boxShadow;t.style.transition="transform 80ms ease",t.style.transform="scale(0.96)",t.style.boxShadow=cg(t,e.chat),await ru(n),t.style.transform=r,t.style.transition=o,t.style.boxShadow=i,ug(t)}function Gk(t,e){for(let n of Array.from(t.options))if(n.value===e||n.text===e)return n;return null}async function lu(t,e,n={}){let r=Gk(t,e);if(r===null)throw new Error(`no <option> matching "${e}"`);let o=dg(t,n.chat);await ru(n.highlightMs??220),$n(t,r.value),zo(t),o()}async function cu(t,e,n={}){let r=n.flashMs??200,o=t.style.boxShadow;t.style.boxShadow=cg(t,n.chat),await ru(r),Lo(t,e),zo(t),t.style.boxShadow=o}var Uo={SCROLL:"scroll",DRAG:"drag",CHAT:"chat"};function du(t,e){let n=[];return t.has(Uo.SCROLL)&&n.push(Bk(e)),t.has(Uo.DRAG)&&n.push(Vk(e)),n}function Bk(t){return{name:"scroll_to",description:"Scroll a target into view. `target` is `top`, `bottom`, or a CSS selector / page-map element id. Read-only: it changes nothing on the page.",parameters:{type:"object",properties:{target:{type:"string"}},required:["target"],[Ke]:"Scroll into view"},handler:e=>{let n=String(e.target??"");if(n==="top"||n==="bottom"){let o=n==="top"?0:document.body.scrollHeight;return window.scrollTo({top:o,behavior:"smooth"}),{scrolled:!0,target:n}}let r=t(n);if(r===null)throw new Error(`no element matching "${n}"`);return on(r),{scrolled:!0,target:n}}}}function Vk(t){return{name:"drag_and_drop",description:"Drag the `from` element onto the `to` element (CSS selectors or page-map element ids), firing the page's native drag-and-drop. Use for reordering sortable lists. The page decides what the drop commits.",parameters:{type:"object",properties:{from:{type:"string"},to:{type:"string"}},required:["from","to"],[Ke]:"Drag and drop"},handler:e=>{let n=String(e.from??""),r=String(e.to??""),o=t(n);if(o===null)throw new Error(`no element matching "${n}"`);let i=t(r);if(i===null)throw new Error(`no element matching "${r}"`);return jk(o,i),{dragged:!0,from:n,to:r}}}}function jk(t,e){let n=new DataTransfer;Do(t,"dragstart",n),Do(e,"dragenter",n),Do(e,"dragover",n),Do(e,"drop",n),Do(t,"dragend",n)}function Do(t,e,n){let r=new Event(e,{bubbles:!0,cancelable:!0});r.dataTransfer=n,t.dispatchEvent(r)}function uu(t,e){return!e||t===null?[]:[{description:Yi,value:JSON.stringify(t())}]}function hu(t){let e=[{name:`read_${t.name}`,description:`Read the "${t.name}" state.`,parameters:{type:"object",properties:{},required:[],[Ke]:`Read ${t.name}`},handler:()=>t.read()}],n=t.write;return n!==void 0&&e.push({name:`set_${t.name}`,description:`Update the "${t.name}" state.`,parameters:{...t.schema??{type:"object"},[_o]:!0,[Ke]:`Update ${t.name}`},handler:r=>n(r)}),e}var Zk=new RegExp(`^\\[${en}="\\d+"\\]$`);function pu(t){let e=document.querySelector(t);return e===null&&Zk.test(t)?pg(document,t):e}function pg(t,e){for(let n of t.querySelectorAll("*"))if(n.shadowRoot!==null&&!n.localName.startsWith(Ro)){let r=n.shadowRoot.querySelector(e)??pg(n.shadowRoot,e);if(r!==null)return r}return null}var fg=/:([A-Za-z_][A-Za-z0-9_]*)/g;function Wk(t){return[...t.matchAll(fg)].map(e=>e[0].slice(1))}function qk(t,e,n){let r={...n};return{path:e.replace(fg,(i,s)=>{let a=n[s];if(a==null||String(a)==="")throw new Error(`route "${t}" requires path param "${s}"`);return delete r[s],encodeURIComponent(String(a))}),leftover:r}}function Yk(t,e){let n=new URLSearchParams;for(let[o,i]of Object.entries(e))n.set(o,String(i));let r=n.toString();return r===""?t:`${t}?${r}`}function fu(t,e){return[{name:"list_routes",description:"List the routes the app can navigate to. Each route's `pathParams` names the dynamic segments to pass as `params` to `navigate_to_route`.",parameters:{type:"object",properties:{},required:[],[Ke]:"List pages"},handler:()=>t().map(n=>({...n,pathParams:Wk(n.path)}))},{name:"navigate_to_route",description:"Navigate to one of the app's routes by its id, filling any dynamic `:name` path segments (and extra query params) from `params`.",parameters:{type:"object",properties:{route_id:{type:"string"},params:{type:"object"}},required:["route_id"],[ko]:!0,[Ke]:"Navigate"},handler:n=>{let r=n.route_id,o=t().find(d=>d.id===r);if(o===void 0)throw new Error(`unknown route "${String(r)}"`);let i=n.params??{},{path:s,leftover:a}=qk(o.id,o.path,i),c=Yk(s,a),l=e();return l!==null?l(c):window.location.assign(c),{navigated:!0,path:c}}}]}var tt=[];for(let t=0;t<256;++t)tt.push((t+256).toString(16).slice(1));function mg(t,e=0){return(tt[t[e+0]]+tt[t[e+1]]+tt[t[e+2]]+tt[t[e+3]]+"-"+tt[t[e+4]]+tt[t[e+5]]+"-"+tt[t[e+6]]+tt[t[e+7]]+"-"+tt[t[e+8]]+tt[t[e+9]]+"-"+tt[t[e+10]]+tt[t[e+11]]+tt[t[e+12]]+tt[t[e+13]]+tt[t[e+14]]+tt[t[e+15]]).toLowerCase()}var mu,Kk=new Uint8Array(16);function gu(){if(!mu){if(typeof crypto>"u"||!crypto.getRandomValues)throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");mu=crypto.getRandomValues.bind(crypto)}return mu(Kk)}var Xk=typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto),vu={randomUUID:Xk};function Jk(t,e,n){if(vu.randomUUID&&!e&&!t)return vu.randomUUID();t=t||{};let r=t.random??t.rng?.()??gu();if(r.length<16)throw new Error("Random bytes length must be >= 16");if(r[6]=r[6]&15|64,r[8]=r[8]&63|128,e){if(n=n||0,n<0||n+16>e.length)throw new RangeError(`UUID byte range ${n}:${n+15} is out of buffer bounds`);for(let o=0;o<16;++o)e[n+o]=r[o];return e}return mg(r)}var mn=Jk;var x=(function(t){return t.TEXT_MESSAGE_START="TEXT_MESSAGE_START",t.TEXT_MESSAGE_CONTENT="TEXT_MESSAGE_CONTENT",t.TEXT_MESSAGE_END="TEXT_MESSAGE_END",t.TEXT_MESSAGE_CHUNK="TEXT_MESSAGE_CHUNK",t.TOOL_CALL_START="TOOL_CALL_START",t.TOOL_CALL_ARGS="TOOL_CALL_ARGS",t.TOOL_CALL_END="TOOL_CALL_END",t.TOOL_CALL_CHUNK="TOOL_CALL_CHUNK",t.TOOL_CALL_RESULT="TOOL_CALL_RESULT",t.STATE_SNAPSHOT="STATE_SNAPSHOT",t.STATE_DELTA="STATE_DELTA",t.MESSAGES_SNAPSHOT="MESSAGES_SNAPSHOT",t.ACTIVITY_SNAPSHOT="ACTIVITY_SNAPSHOT",t.ACTIVITY_DELTA="ACTIVITY_DELTA",t.RAW="RAW",t.CUSTOM="CUSTOM",t.RUN_STARTED="RUN_STARTED",t.RUN_FINISHED="RUN_FINISHED",t.RUN_ERROR="RUN_ERROR",t.STEP_STARTED="STEP_STARTED",t.STEP_FINISHED="STEP_FINISHED",t.REASONING_START="REASONING_START",t.REASONING_MESSAGE_START="REASONING_MESSAGE_START",t.REASONING_MESSAGE_CONTENT="REASONING_MESSAGE_CONTENT",t.REASONING_MESSAGE_END="REASONING_MESSAGE_END",t.REASONING_MESSAGE_CHUNK="REASONING_MESSAGE_CHUNK",t.REASONING_END="REASONING_END",t.REASONING_ENCRYPTED_VALUE="REASONING_ENCRYPTED_VALUE",t.SUBAGENT_STARTED="SUBAGENT_STARTED",t.SUBAGENT_FINISHED="SUBAGENT_FINISHED",t.SUBAGENT_ERROR="SUBAGENT_ERROR",t})({}),Hn="1.0";var Qk={TextMessageStartEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","role","name"],fields:{}},TextMessageContentEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},TextMessageEndEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},TextMessageChunkEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","messageId","role","delta","name"],fields:{}},ToolCallStartEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","parentMessageId"],fields:{}},ToolCallArgsEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ToolCallEndEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ToolCallChunkEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","toolCallId","toolCallName","parentMessageId","delta"],fields:{}},TextPart:{optional:["id","metadata"],fields:{}},DataSource:{optional:[],fields:{}},UrlSource:{optional:["mimeType"],fields:{}},FileSource:{optional:["provider","mimeType"],fields:{}},PartSource:{discriminator:"type",variants:{data:"DataSource",url:"UrlSource",file:"FileSource"}},ImagePart:{optional:["id","metadata"],fields:{source:"PartSource"}},AudioPart:{optional:["id","metadata"],fields:{source:"PartSource"}},VideoPart:{optional:["id","metadata"],fields:{source:"PartSource"}},DocumentPart:{optional:["id","metadata"],fields:{source:"PartSource"}},ContentPart:{discriminator:"type",variants:{text:"TextPart",image:"ImagePart",audio:"AudioPart",video:"VideoPart",document:"DocumentPart"}},ToolCallResultEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","role"],fields:{content:{array:"ContentPart"}}},StateSnapshotEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},AddOperation:{optional:[],fields:{}},RemoveOperation:{optional:[],fields:{}},ReplaceOperation:{optional:[],fields:{}},MoveOperation:{optional:[],fields:{}},CopyOperation:{optional:[],fields:{}},TestOperation:{optional:[],fields:{}},JsonPatchOperation:{discriminator:"op",variants:{add:"AddOperation",remove:"RemoveOperation",replace:"ReplaceOperation",move:"MoveOperation",copy:"CopyOperation",test:"TestOperation"}},StateDeltaEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{delta:{array:"JsonPatchOperation"}}},DeveloperMessage:{optional:["subagentRunId","name","encryptedValue","metadata"],fields:{}},SystemMessage:{optional:["subagentRunId","name","encryptedValue","metadata"],fields:{}},FunctionCall:{optional:[],fields:{}},ToolCall:{optional:["encryptedValue","metadata"],fields:{function:"FunctionCall"}},AssistantMessage:{optional:["subagentRunId","name","encryptedValue","metadata","content","toolCalls"],fields:{toolCalls:{array:"ToolCall"}}},UserMessage:{optional:["subagentRunId","name","encryptedValue","metadata"],fields:{content:{array:"ContentPart"}}},ToolMessage:{optional:["subagentRunId","error","encryptedValue","metadata"],fields:{content:{array:"ContentPart"}}},ActivityMessage:{optional:["subagentRunId","metadata"],fields:{}},ReasoningMessage:{optional:["subagentRunId","encryptedValue","metadata"],fields:{}},Message:{discriminator:"role",variants:{developer:"DeveloperMessage",system:"SystemMessage",assistant:"AssistantMessage",user:"UserMessage",tool:"ToolMessage",activity:"ActivityMessage",reasoning:"ReasoningMessage"}},MessagesSnapshotEvent:{optional:["timestamp","rawEvent","metadata"],fields:{messages:{array:"Message"}}},ActivitySnapshotEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","replace"],fields:{}},ActivityDeltaEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{patch:{array:"JsonPatchOperation"}}},RawEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","source"],fields:{}},CustomEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},Tool:{optional:["parameters","metadata"],fields:{}},Context:{optional:[],fields:{}},ResumeEntry:{optional:["payload","metadata"],fields:{}},RunAgentInput:{optional:["protocolVersion","parentRunId","state","tools","context","forwardedProps","resume"],fields:{messages:{array:"Message"},tools:{array:"Tool"},context:{array:"Context"},resume:{array:"ResumeEntry"}}},RunStartedEvent:{optional:["timestamp","rawEvent","metadata","protocolVersion","parentRunId","input"],fields:{input:"RunAgentInput"}},RunFinishedSuccessOutcome:{optional:["pendingToolCallIds"],fields:{}},Interrupt:{optional:["subagentRunId","message","toolCallId","responseSchema","expiresAt","metadata"],fields:{}},RunFinishedInterruptOutcome:{optional:[],fields:{interrupts:{array:"Interrupt"}}},RunFinishedCancelledOutcome:{optional:[],fields:{}},RunFinishedOutcome:{discriminator:"type",variants:{success:"RunFinishedSuccessOutcome",interrupt:"RunFinishedInterruptOutcome",cancelled:"RunFinishedCancelledOutcome"}},TokenUsage:{optional:["provider","model","inputTokens","outputTokens","totalTokens","reasoningTokens","cachedInputTokens","cacheWriteInputTokens"],fields:{}},RunFinishedEvent:{optional:["timestamp","rawEvent","metadata","result","outcome","usage"],fields:{outcome:"RunFinishedOutcome",usage:{array:"TokenUsage"}}},RunErrorEvent:{optional:["timestamp","rawEvent","metadata","code","usage"],fields:{usage:{array:"TokenUsage"}}},StepStartedEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},StepFinishedEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningStartEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningMessageStartEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningMessageContentEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningMessageEndEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningMessageChunkEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","messageId","delta"],fields:{}},ReasoningEndEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningEncryptedValueEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},SubagentStartedEvent:{optional:["timestamp","rawEvent","metadata","description","parentSubagentRunId","parentToolCallId","parentMessageId"],fields:{}},SubagentFinishedSuccessOutcome:{optional:[],fields:{}},SubagentFinishedSuspendedOutcome:{optional:["interruptIds"],fields:{}},SubagentFinishedOutcome:{discriminator:"type",variants:{success:"SubagentFinishedSuccessOutcome",suspended:"SubagentFinishedSuspendedOutcome"}},SubagentFinishedEvent:{optional:["timestamp","rawEvent","metadata","result","outcome"],fields:{outcome:"SubagentFinishedOutcome"}},SubagentErrorEvent:{optional:["timestamp","rawEvent","metadata","code"],fields:{}},Event:{discriminator:"type",variants:{TEXT_MESSAGE_START:"TextMessageStartEvent",TEXT_MESSAGE_CONTENT:"TextMessageContentEvent",TEXT_MESSAGE_END:"TextMessageEndEvent",TEXT_MESSAGE_CHUNK:"TextMessageChunkEvent",TOOL_CALL_START:"ToolCallStartEvent",TOOL_CALL_ARGS:"ToolCallArgsEvent",TOOL_CALL_END:"ToolCallEndEvent",TOOL_CALL_CHUNK:"ToolCallChunkEvent",TOOL_CALL_RESULT:"ToolCallResultEvent",STATE_SNAPSHOT:"StateSnapshotEvent",STATE_DELTA:"StateDeltaEvent",MESSAGES_SNAPSHOT:"MessagesSnapshotEvent",ACTIVITY_SNAPSHOT:"ActivitySnapshotEvent",ACTIVITY_DELTA:"ActivityDeltaEvent",RAW:"RawEvent",CUSTOM:"CustomEvent",RUN_STARTED:"RunStartedEvent",RUN_FINISHED:"RunFinishedEvent",RUN_ERROR:"RunErrorEvent",STEP_STARTED:"StepStartedEvent",STEP_FINISHED:"StepFinishedEvent",REASONING_START:"ReasoningStartEvent",REASONING_MESSAGE_START:"ReasoningMessageStartEvent",REASONING_MESSAGE_CONTENT:"ReasoningMessageContentEvent",REASONING_MESSAGE_END:"ReasoningMessageEndEvent",REASONING_MESSAGE_CHUNK:"ReasoningMessageChunkEvent",REASONING_END:"ReasoningEndEvent",REASONING_ENCRYPTED_VALUE:"ReasoningEncryptedValueEvent",SUBAGENT_STARTED:"SubagentStartedEvent",SUBAGENT_FINISHED:"SubagentFinishedEvent",SUBAGENT_ERROR:"SubagentErrorEvent"}},SubagentInfo:{optional:["description"],fields:{}},IdentityCapabilities:{optional:["name","type","description","version","provider","documentationUrl","metadata"],fields:{}},TransportCapabilities:{optional:["streaming","websocket","httpBinary","pushNotifications","resumable"],fields:{}},ToolsCapabilities:{optional:["supported","items","parallelCalls","clientProvided"],fields:{items:{array:"Tool"}}},OutputCapabilities:{optional:["structuredOutput","supportedMimeTypes"],fields:{}},StateCapabilities:{optional:["snapshots","deltas","memory","persistentState"],fields:{}},MultiAgentCapabilities:{optional:["supported","delegation","handoffs","subagents"],fields:{subagents:{array:"SubagentInfo"}}},ReasoningCapabilities:{optional:["supported","streaming","encrypted"],fields:{}},MultimodalInputCapabilities:{optional:["image","audio","video","pdf","file"],fields:{}},MultimodalOutputCapabilities:{optional:["image","audio"],fields:{}},MultimodalCapabilities:{optional:["input","output"],fields:{input:"MultimodalInputCapabilities",output:"MultimodalOutputCapabilities"}},ExecutionCapabilities:{optional:["codeExecution","sandboxed","maxIterations","maxExecutionTime"],fields:{}},HumanInTheLoopCapabilities:{optional:["supported","approvals","interventions","feedback","interrupts","approveWithEdits"],fields:{}},AgentCapabilities:{optional:["identity","transport","tools","output","state","multiAgent","reasoning","multimodal","execution","humanInTheLoop","custom"],fields:{identity:"IdentityCapabilities",transport:"TransportCapabilities",tools:"ToolsCapabilities",output:"OutputCapabilities",state:"StateCapabilities",multiAgent:"MultiAgentCapabilities",reasoning:"ReasoningCapabilities",multimodal:"MultimodalCapabilities",execution:"ExecutionCapabilities",humanInTheLoop:"HumanInTheLoopCapabilities"}}};function $o(t,e){if(typeof e=="string")return $o(t,Qk[e]);if("array"in e){if(!Array.isArray(t))return t;let o=t.map(i=>$o(i,e.array));return o.every((i,s)=>i===t[s])?t:o}if(typeof t!="object"||t===null||Array.isArray(t))return t;let n=t;if("discriminator"in e){let o=n[e.discriminator];return typeof o=="string"&&Object.prototype.hasOwnProperty.call(e.variants,o)?$o(t,e.variants[o]):t}let r=n;for(let o of e.optional)Object.prototype.hasOwnProperty.call(n,o)&&n[o]===null&&(r===n&&(r={...n}),delete r[o]);for(let[o,i]of Object.entries(e.fields)){if(!Object.prototype.hasOwnProperty.call(r,o))continue;let s=$o(r[o],i);s!==r[o]&&(r===n&&(r={...n}),r[o]=s)}return r}function bu(t,e){return $o(t,e)}var re=class extends Error{constructor(t){super(t)}},yu=class extends re{constructor(){super("Connect not implemented. This method is not supported by the current agent.")}};function gg(t,e){return e===void 0?t:t===void 0?{...e}:{...t,...e}}function Mr(t){return t===void 0?"":typeof t=="string"?t:t.filter(e=>e.type==="text").map(e=>e.text).join("")}function vg(t){return Array.isArray(t)&&t.some(e=>e.type!=="text")}var wu={};ud(wu,{JsonPatchError:()=>He,_areEquals:()=>Go,applyOperation:()=>Fn,applyPatch:()=>ms,applyReducer:()=>o0,deepClone:()=>n0,getValueByPointer:()=>ps,validate:()=>yg,validator:()=>fs});var e0=(function(){var t=function(e,n){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,o){r.__proto__=o}||function(r,o){for(var i in o)o.hasOwnProperty(i)&&(r[i]=o[i])},t(e,n)};return function(e,n){t(e,n);function r(){this.constructor=e}e.prototype=n===null?Object.create(n):(r.prototype=n.prototype,new r)}})(),t0=Object.prototype.hasOwnProperty;function ds(t,e){return t0.call(t,e)}function us(t){if(Array.isArray(t)){for(var e=new Array(t.length),n=0;n<e.length;n++)e[n]=""+n;return e}if(Object.keys)return Object.keys(t);var r=[];for(var o in t)ds(t,o)&&r.push(o);return r}function nt(t){switch(typeof t){case"object":return JSON.parse(JSON.stringify(t));case"undefined":return null;default:return t}}function hs(t){for(var e=0,n=t.length,r;e<n;){if(r=t.charCodeAt(e),r>=48&&r<=57){e++;continue}return!1}return!0}function Ht(t){return t.indexOf("/")===-1&&t.indexOf("~")===-1?t:t.replace(/~/g,"~0").replace(/\//g,"~1")}function Ho(t){return t.replace(/~1/g,"/").replace(/~0/g,"~")}function cs(t){if(t===void 0)return!0;if(t){if(Array.isArray(t)){for(var e=0,n=t.length;e<n;e++)if(cs(t[e]))return!0}else if(typeof t=="object"){for(var r=us(t),o=r.length,i=0;i<o;i++)if(cs(t[r[i]]))return!0}}return!1}function bg(t,e){var n=[t];for(var r in e){var o=typeof e[r]=="object"?JSON.stringify(e[r],null,2):e[r];typeof o<"u"&&n.push(r+": "+o)}return n.join(`
`)}var Fo=(function(t){e0(e,t);function e(n,r,o,i,s){var a=this.constructor,c=t.call(this,bg(n,{name:r,index:o,operation:i,tree:s}))||this;return c.name=r,c.index=o,c.operation=i,c.tree=s,Object.setPrototypeOf(c,a.prototype),c.message=bg(n,{name:r,index:o,operation:i,tree:s}),c}return e})(Error);var He=Fo,n0=nt,Pr={add:function(t,e,n){return t[e]=this.value,{newDocument:n}},remove:function(t,e,n){var r=t[e];return delete t[e],{newDocument:n,removed:r}},replace:function(t,e,n){var r=t[e];return t[e]=this.value,{newDocument:n,removed:r}},move:function(t,e,n){var r=ps(n,this.path);r&&(r=nt(r));var o=Fn(n,{op:"remove",path:this.from}).removed;return Fn(n,{op:"add",path:this.path,value:o}),{newDocument:n,removed:r}},copy:function(t,e,n){var r=ps(n,this.from);return Fn(n,{op:"add",path:this.path,value:nt(r)}),{newDocument:n}},test:function(t,e,n){return{newDocument:n,test:Go(t[e],this.value)}},_get:function(t,e,n){return this.value=t[e],{newDocument:n}}},r0={add:function(t,e,n){return hs(e)?t.splice(e,0,this.value):t[e]=this.value,{newDocument:n,index:e}},remove:function(t,e,n){var r=t.splice(e,1);return{newDocument:n,removed:r[0]}},replace:function(t,e,n){var r=t[e];return t[e]=this.value,{newDocument:n,removed:r}},move:Pr.move,copy:Pr.copy,test:Pr.test,_get:Pr._get};function ps(t,e){if(e=="")return t;var n={op:"_get",path:e};return Fn(t,n),n.value}function Fn(t,e,n,r,o,i){if(n===void 0&&(n=!1),r===void 0&&(r=!0),o===void 0&&(o=!0),i===void 0&&(i=0),n&&(typeof n=="function"?n(e,0,t,e.path):fs(e,0)),e.path===""){var s={newDocument:t};if(e.op==="add")return s.newDocument=e.value,s;if(e.op==="replace")return s.newDocument=e.value,s.removed=t,s;if(e.op==="move"||e.op==="copy")return s.newDocument=ps(t,e.from),e.op==="move"&&(s.removed=t),s;if(e.op==="test"){if(s.test=Go(t,e.value),s.test===!1)throw new He("Test operation failed","TEST_OPERATION_FAILED",i,e,t);return s.newDocument=t,s}else{if(e.op==="remove")return s.removed=t,s.newDocument=null,s;if(e.op==="_get")return e.value=t,s;if(n)throw new He("Operation `op` property is not one of operations defined in RFC-6902","OPERATION_OP_INVALID",i,e,t);return s}}else{r||(t=nt(t));var a=e.path||"",c=a.split("/"),l=t,d=1,u=c.length,p=void 0,f=void 0,g=void 0;for(typeof n=="function"?g=n:g=fs;;){if(f=c[d],f&&f.indexOf("~")!=-1&&(f=Ho(f)),o&&(f=="__proto__"||f=="prototype"&&d>0&&c[d-1]=="constructor"))throw new TypeError("JSON-Patch: modifying `__proto__` or `constructor/prototype` prop is banned for security reasons, if this was on purpose, please set `banPrototypeModifications` flag false and pass it to this function. More info in fast-json-patch README");if(n&&p===void 0&&(l[f]===void 0?p=c.slice(0,d).join("/"):d==u-1&&(p=e.path),p!==void 0&&g(e,0,t,p)),d++,Array.isArray(l)){if(f==="-")f=l.length;else{if(n&&!hs(f))throw new He("Expected an unsigned base-10 integer value, making the new referenced value the array element with the zero-based index","OPERATION_PATH_ILLEGAL_ARRAY_INDEX",i,e,t);hs(f)&&(f=~~f)}if(d>=u){if(n&&e.op==="add"&&f>l.length)throw new He("The specified index MUST NOT be greater than the number of elements in the array","OPERATION_VALUE_OUT_OF_BOUNDS",i,e,t);var s=r0[e.op].call(e,l,f,t);if(s.test===!1)throw new He("Test operation failed","TEST_OPERATION_FAILED",i,e,t);return s}}else if(d>=u){var s=Pr[e.op].call(e,l,f,t);if(s.test===!1)throw new He("Test operation failed","TEST_OPERATION_FAILED",i,e,t);return s}if(l=l[f],n&&d<u&&(!l||typeof l!="object"))throw new He("Cannot perform operation at the desired path","OPERATION_PATH_UNRESOLVABLE",i,e,t)}}}function ms(t,e,n,r,o){if(r===void 0&&(r=!0),o===void 0&&(o=!0),n&&!Array.isArray(e))throw new He("Patch sequence must be an array","SEQUENCE_NOT_AN_ARRAY");r||(t=nt(t));for(var i=new Array(e.length),s=0,a=e.length;s<a;s++)i[s]=Fn(t,e[s],n,!0,o,s),t=i[s].newDocument;return i.newDocument=t,i}function o0(t,e,n){var r=Fn(t,e);if(r.test===!1)throw new He("Test operation failed","TEST_OPERATION_FAILED",n,e,t);return r.newDocument}function fs(t,e,n,r){if(typeof t!="object"||t===null||Array.isArray(t))throw new He("Operation is not an object","OPERATION_NOT_AN_OBJECT",e,t,n);if(Pr[t.op]){if(typeof t.path!="string")throw new He("Operation `path` property is not a string","OPERATION_PATH_INVALID",e,t,n);if(t.path.indexOf("/")!==0&&t.path.length>0)throw new He('Operation `path` property must start with "/"',"OPERATION_PATH_INVALID",e,t,n);if((t.op==="move"||t.op==="copy")&&typeof t.from!="string")throw new He("Operation `from` property is not present (applicable in `move` and `copy` operations)","OPERATION_FROM_REQUIRED",e,t,n);if((t.op==="add"||t.op==="replace"||t.op==="test")&&t.value===void 0)throw new He("Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)","OPERATION_VALUE_REQUIRED",e,t,n);if((t.op==="add"||t.op==="replace"||t.op==="test")&&cs(t.value))throw new He("Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)","OPERATION_VALUE_CANNOT_CONTAIN_UNDEFINED",e,t,n);if(n){if(t.op=="add"){var o=t.path.split("/").length,i=r.split("/").length;if(o!==i+1&&o!==i)throw new He("Cannot perform an `add` operation at the desired path","OPERATION_PATH_CANNOT_ADD",e,t,n)}else if(t.op==="replace"||t.op==="remove"||t.op==="_get"){if(t.path!==r)throw new He("Cannot perform the operation at a path that does not exist","OPERATION_PATH_UNRESOLVABLE",e,t,n)}else if(t.op==="move"||t.op==="copy"){var s={op:"_get",path:t.from,value:void 0},a=yg([s],n);if(a&&a.name==="OPERATION_PATH_UNRESOLVABLE")throw new He("Cannot perform the operation from a path that does not exist","OPERATION_FROM_UNRESOLVABLE",e,t,n)}}}else throw new He("Operation `op` property is not one of operations defined in RFC-6902","OPERATION_OP_INVALID",e,t,n)}function yg(t,e,n){try{if(!Array.isArray(t))throw new He("Patch sequence must be an array","SEQUENCE_NOT_AN_ARRAY");if(e)ms(nt(e),nt(t),n||!0);else{n=n||fs;for(var r=0;r<t.length;r++)n(t[r],r,e,void 0)}}catch(o){if(o instanceof He)return o;throw o}}function Go(t,e){if(t===e)return!0;if(t&&e&&typeof t=="object"&&typeof e=="object"){var n=Array.isArray(t),r=Array.isArray(e),o,i,s;if(n&&r){if(i=t.length,i!=e.length)return!1;for(o=i;o--!==0;)if(!Go(t[o],e[o]))return!1;return!0}if(n!=r)return!1;var a=Object.keys(t);if(i=a.length,i!==Object.keys(e).length)return!1;for(o=i;o--!==0;)if(!e.hasOwnProperty(a[o]))return!1;for(o=i;o--!==0;)if(s=a[o],!Go(t[s],e[s]))return!1;return!0}return t!==t&&e!==e}var _u={};ud(_u,{compare:()=>h0,generate:()=>xu,observe:()=>u0,unobserve:()=>d0});var Eu=new WeakMap,i0=(function(){function t(e){this.observers=new Map,this.obj=e}return t})(),s0=(function(){function t(e,n){this.callback=e,this.observer=n}return t})();function a0(t){return Eu.get(t)}function l0(t,e){return t.observers.get(e)}function c0(t,e){t.observers.delete(e.callback)}function d0(t,e){e.unobserve()}function u0(t,e){var n=[],r,o=a0(t);if(!o)o=new i0(t),Eu.set(t,o);else{var i=l0(o,e);r=i&&i.observer}if(r)return r;if(r={},o.value=nt(t),e){r.callback=e,r.next=null;var s=function(){xu(r)},a=function(){clearTimeout(r.next),r.next=setTimeout(s)};typeof window<"u"&&(window.addEventListener("mouseup",a),window.addEventListener("keyup",a),window.addEventListener("mousedown",a),window.addEventListener("keydown",a),window.addEventListener("change",a))}return r.patches=n,r.object=t,r.unobserve=function(){xu(r),clearTimeout(r.next),c0(o,r),typeof window<"u"&&(window.removeEventListener("mouseup",a),window.removeEventListener("keyup",a),window.removeEventListener("mousedown",a),window.removeEventListener("keydown",a),window.removeEventListener("change",a))},o.observers.set(e,new s0(e,r)),r}function xu(t,e){e===void 0&&(e=!1);var n=Eu.get(t.object);Tu(n.value,t.object,t.patches,"",e),t.patches.length&&ms(n.value,t.patches);var r=t.patches;return r.length>0&&(t.patches=[],t.callback&&t.callback(r)),r}function Tu(t,e,n,r,o){if(e!==t){typeof e.toJSON=="function"&&(e=e.toJSON());for(var i=us(e),s=us(t),a=!1,c=!1,l=s.length-1;l>=0;l--){var d=s[l],u=t[d];if(ds(e,d)&&!(e[d]===void 0&&u!==void 0&&Array.isArray(e)===!1)){var p=e[d];typeof u=="object"&&u!=null&&typeof p=="object"&&p!=null&&Array.isArray(u)===Array.isArray(p)?Tu(u,p,n,r+"/"+Ht(d),o):u!==p&&(a=!0,o&&n.push({op:"test",path:r+"/"+Ht(d),value:nt(u)}),n.push({op:"replace",path:r+"/"+Ht(d),value:nt(p)}))}else Array.isArray(t)===Array.isArray(e)?(o&&n.push({op:"test",path:r+"/"+Ht(d),value:nt(u)}),n.push({op:"remove",path:r+"/"+Ht(d)}),c=!0):(o&&n.push({op:"test",path:r,value:t}),n.push({op:"replace",path:r,value:e}),a=!0)}if(!(!c&&i.length==s.length))for(var l=0;l<i.length;l++){var d=i[l];!ds(t,d)&&e[d]!==void 0&&n.push({op:"add",path:r+"/"+Ht(d),value:nt(e[d])})}}}function h0(t,e,n){n===void 0&&(n=!1);var r=[];return Tu(t,e,r,"",n),r}var gs=Object.assign({},wu,_u,{JsonPatchError:Fo,deepClone:nt,escapePathComponent:Ht,unescapePathComponent:Ho});var Su=function(t,e){return Su=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(n,r){n.__proto__=r}||function(n,r){for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(n[o]=r[o])},Su(t,e)};function Ft(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");Su(t,e);function n(){this.constructor=t}t.prototype=e===null?Object.create(e):(n.prototype=e.prototype,new n)}function wg(t,e,n,r){function o(i){return i instanceof n?i:new n(function(s){s(i)})}return new(n||(n=Promise))(function(i,s){function a(d){try{l(r.next(d))}catch(u){s(u)}}function c(d){try{l(r.throw(d))}catch(u){s(u)}}function l(d){d.done?i(d.value):o(d.value).then(a,c)}l((r=r.apply(t,e||[])).next())})}function vs(t,e){var n={label:0,sent:function(){if(i[0]&1)throw i[1];return i[1]},trys:[],ops:[]},r,o,i,s=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return s.next=a(0),s.throw=a(1),s.return=a(2),typeof Symbol=="function"&&(s[Symbol.iterator]=function(){return this}),s;function a(l){return function(d){return c([l,d])}}function c(l){if(r)throw new TypeError("Generator is already executing.");for(;s&&(s=0,l[0]&&(n=0)),n;)try{if(r=1,o&&(i=l[0]&2?o.return:l[0]?o.throw||((i=o.return)&&i.call(o),0):o.next)&&!(i=i.call(o,l[1])).done)return i;switch(o=0,i&&(l=[l[0]&2,i.value]),l[0]){case 0:case 1:i=l;break;case 4:return n.label++,{value:l[1],done:!1};case 5:n.label++,o=l[1],l=[0];continue;case 7:l=n.ops.pop(),n.trys.pop();continue;default:if(i=n.trys,!(i=i.length>0&&i[i.length-1])&&(l[0]===6||l[0]===2)){n=0;continue}if(l[0]===3&&(!i||l[1]>i[0]&&l[1]<i[3])){n.label=l[1];break}if(l[0]===6&&n.label<i[1]){n.label=i[1],i=l;break}if(i&&n.label<i[2]){n.label=i[2],n.ops.push(l);break}i[2]&&n.ops.pop(),n.trys.pop();continue}l=e.call(t,n)}catch(d){l=[6,d],o=0}finally{r=i=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function sn(t){var e=typeof Symbol=="function"&&Symbol.iterator,n=e&&t[e],r=0;if(n)return n.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&r>=t.length&&(t=void 0),{value:t&&t[r++],done:!t}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function Gt(t,e){var n=typeof Symbol=="function"&&t[Symbol.iterator];if(!n)return t;var r=n.call(t),o,i=[],s;try{for(;(e===void 0||e-- >0)&&!(o=r.next()).done;)i.push(o.value)}catch(a){s={error:a}}finally{try{o&&!o.done&&(n=r.return)&&n.call(r)}finally{if(s)throw s.error}}return i}function Bt(t,e,n){if(n||arguments.length===2)for(var r=0,o=e.length,i;r<o;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}function Gn(t){return this instanceof Gn?(this.v=t,this):new Gn(t)}function xg(t,e,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=n.apply(t,e||[]),o,i=[];return o=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),a("next"),a("throw"),a("return",s),o[Symbol.asyncIterator]=function(){return this},o;function s(f){return function(g){return Promise.resolve(g).then(f,u)}}function a(f,g){r[f]&&(o[f]=function(m){return new Promise(function(v,T){i.push([f,m,v,T])>1||c(f,m)})},g&&(o[f]=g(o[f])))}function c(f,g){try{l(r[f](g))}catch(m){p(i[0][3],m)}}function l(f){f.value instanceof Gn?Promise.resolve(f.value.v).then(d,u):p(i[0][2],f)}function d(f){c("next",f)}function u(f){c("throw",f)}function p(f,g){f(g),i.shift(),i.length&&c(i[0][0],i[0][1])}}function Eg(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=t[Symbol.asyncIterator],n;return e?e.call(t):(t=typeof sn=="function"?sn(t):t[Symbol.iterator](),n={},r("next"),r("throw"),r("return"),n[Symbol.asyncIterator]=function(){return this},n);function r(i){n[i]=t[i]&&function(s){return new Promise(function(a,c){s=t[i](s),o(a,c,s.done,s.value)})}}function o(i,s,a,c){Promise.resolve(c).then(function(l){i({value:l,done:a})},s)}}function le(t){return typeof t=="function"}function Lr(t){var e=function(r){Error.call(r),r.stack=new Error().stack},n=t(e);return n.prototype=Object.create(Error.prototype),n.prototype.constructor=n,n}var bs=Lr(function(t){return function(n){t(this),this.message=n?n.length+` errors occurred during unsubscription:
`+n.map(function(r,o){return o+1+") "+r.toString()}).join(`
  `):"",this.name="UnsubscriptionError",this.errors=n}});function Bo(t,e){if(t){var n=t.indexOf(e);0<=n&&t.splice(n,1)}}var zr=(function(){function t(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}return t.prototype.unsubscribe=function(){var e,n,r,o,i;if(!this.closed){this.closed=!0;var s=this._parentage;if(s)if(this._parentage=null,Array.isArray(s))try{for(var a=sn(s),c=a.next();!c.done;c=a.next()){var l=c.value;l.remove(this)}}catch(m){e={error:m}}finally{try{c&&!c.done&&(n=a.return)&&n.call(a)}finally{if(e)throw e.error}}else s.remove(this);var d=this.initialTeardown;if(le(d))try{d()}catch(m){i=m instanceof bs?m.errors:[m]}var u=this._finalizers;if(u){this._finalizers=null;try{for(var p=sn(u),f=p.next();!f.done;f=p.next()){var g=f.value;try{Tg(g)}catch(m){i=i??[],m instanceof bs?i=Bt(Bt([],Gt(i)),Gt(m.errors)):i.push(m)}}}catch(m){r={error:m}}finally{try{f&&!f.done&&(o=p.return)&&o.call(p)}finally{if(r)throw r.error}}}if(i)throw new bs(i)}},t.prototype.add=function(e){var n;if(e&&e!==this)if(this.closed)Tg(e);else{if(e instanceof t){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(n=this._finalizers)!==null&&n!==void 0?n:[]).push(e)}},t.prototype._hasParent=function(e){var n=this._parentage;return n===e||Array.isArray(n)&&n.includes(e)},t.prototype._addParent=function(e){var n=this._parentage;this._parentage=Array.isArray(n)?(n.push(e),n):n?[n,e]:e},t.prototype._removeParent=function(e){var n=this._parentage;n===e?this._parentage=null:Array.isArray(n)&&Bo(n,e)},t.prototype.remove=function(e){var n=this._finalizers;n&&Bo(n,e),e instanceof t&&e._removeParent(this)},t.EMPTY=(function(){var e=new t;return e.closed=!0,e})(),t})();var ku=zr.EMPTY;function ys(t){return t instanceof zr||t&&"closed"in t&&le(t.remove)&&le(t.add)&&le(t.unsubscribe)}function Tg(t){le(t)?t():t.unsubscribe()}var St={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var Dr={setTimeout:function(t,e){for(var n=[],r=2;r<arguments.length;r++)n[r-2]=arguments[r];var o=Dr.delegate;return o?.setTimeout?o.setTimeout.apply(o,Bt([t,e],Gt(n))):setTimeout.apply(void 0,Bt([t,e],Gt(n)))},clearTimeout:function(t){var e=Dr.delegate;return(e?.clearTimeout||clearTimeout)(t)},delegate:void 0};function ws(t){Dr.setTimeout(function(){var e=St.onUnhandledError;if(e)e(t);else throw t})}function Vo(){}var _g=(function(){return Au("C",void 0,void 0)})();function Sg(t){return Au("E",void 0,t)}function kg(t){return Au("N",t,void 0)}function Au(t,e,n){return{kind:t,value:e,error:n}}var Bn=null;function Ur(t){if(St.useDeprecatedSynchronousErrorHandling){var e=!Bn;if(e&&(Bn={errorThrown:!1,error:null}),t(),e){var n=Bn,r=n.errorThrown,o=n.error;if(Bn=null,r)throw o}}else t()}function Ag(t){St.useDeprecatedSynchronousErrorHandling&&Bn&&(Bn.errorThrown=!0,Bn.error=t)}var jo=(function(t){Ft(e,t);function e(n){var r=t.call(this)||this;return r.isStopped=!1,n?(r.destination=n,ys(n)&&n.add(r)):r.destination=g0,r}return e.create=function(n,r,o){return new Es(n,r,o)},e.prototype.next=function(n){this.isStopped?Iu(kg(n),this):this._next(n)},e.prototype.error=function(n){this.isStopped?Iu(Sg(n),this):(this.isStopped=!0,this._error(n))},e.prototype.complete=function(){this.isStopped?Iu(_g,this):(this.isStopped=!0,this._complete())},e.prototype.unsubscribe=function(){this.closed||(this.isStopped=!0,t.prototype.unsubscribe.call(this),this.destination=null)},e.prototype._next=function(n){this.destination.next(n)},e.prototype._error=function(n){try{this.destination.error(n)}finally{this.unsubscribe()}},e.prototype._complete=function(){try{this.destination.complete()}finally{this.unsubscribe()}},e})(zr);var p0=Function.prototype.bind;function Ru(t,e){return p0.call(t,e)}var f0=(function(){function t(e){this.partialObserver=e}return t.prototype.next=function(e){var n=this.partialObserver;if(n.next)try{n.next(e)}catch(r){xs(r)}},t.prototype.error=function(e){var n=this.partialObserver;if(n.error)try{n.error(e)}catch(r){xs(r)}else xs(e)},t.prototype.complete=function(){var e=this.partialObserver;if(e.complete)try{e.complete()}catch(n){xs(n)}},t})(),Es=(function(t){Ft(e,t);function e(n,r,o){var i=t.call(this)||this,s;if(le(n)||!n)s={next:n??void 0,error:r??void 0,complete:o??void 0};else{var a;i&&St.useDeprecatedNextContext?(a=Object.create(n),a.unsubscribe=function(){return i.unsubscribe()},s={next:n.next&&Ru(n.next,a),error:n.error&&Ru(n.error,a),complete:n.complete&&Ru(n.complete,a)}):s=n}return i.destination=new f0(s),i}return e})(jo);function xs(t){St.useDeprecatedSynchronousErrorHandling?Ag(t):ws(t)}function m0(t){throw t}function Iu(t,e){var n=St.onStoppedNotification;n&&Dr.setTimeout(function(){return n(t,e)})}var g0={closed:!0,next:Vo,error:m0,complete:Vo};var $r=(function(){return typeof Symbol=="function"&&Symbol.observable||"@@observable"})();function Hr(t){return t}function Ts(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];return Cu(t)}function Cu(t){return t.length===0?Hr:t.length===1?t[0]:function(n){return t.reduce(function(r,o){return o(r)},n)}}var Se=(function(){function t(e){e&&(this._subscribe=e)}return t.prototype.lift=function(e){var n=new t;return n.source=this,n.operator=e,n},t.prototype.subscribe=function(e,n,r){var o=this,i=b0(e)?e:new Es(e,n,r);return Ur(function(){var s=o,a=s.operator,c=s.source;i.add(a?a.call(i,c):c?o._subscribe(i):o._trySubscribe(i))}),i},t.prototype._trySubscribe=function(e){try{return this._subscribe(e)}catch(n){e.error(n)}},t.prototype.forEach=function(e,n){var r=this;return n=Rg(n),new n(function(o,i){var s=new Es({next:function(a){try{e(a)}catch(c){i(c),s.unsubscribe()}},error:i,complete:o});r.subscribe(s)})},t.prototype._subscribe=function(e){var n;return(n=this.source)===null||n===void 0?void 0:n.subscribe(e)},t.prototype[$r]=function(){return this},t.prototype.pipe=function(){for(var e=[],n=0;n<arguments.length;n++)e[n]=arguments[n];return Cu(e)(this)},t.prototype.toPromise=function(e){var n=this;return e=Rg(e),new e(function(r,o){var i;n.subscribe(function(s){return i=s},function(s){return o(s)},function(){return r(i)})})},t.create=function(e){return new t(e)},t})();function Rg(t){var e;return(e=t??St.Promise)!==null&&e!==void 0?e:Promise}function v0(t){return t&&le(t.next)&&le(t.error)&&le(t.complete)}function b0(t){return t&&t instanceof jo||v0(t)&&ys(t)}function y0(t){return le(t?.lift)}function Me(t){return function(e){if(y0(e))return e.lift(function(n){try{return t(n,this)}catch(r){this.error(r)}});throw new TypeError("Unable to lift unknown Observable type")}}function We(t,e,n,r,o){return new w0(t,e,n,r,o)}var w0=(function(t){Ft(e,t);function e(n,r,o,i,s,a){var c=t.call(this,n)||this;return c.onFinalize=s,c.shouldUnsubscribe=a,c._next=r?function(l){try{r(l)}catch(d){n.error(d)}}:t.prototype._next,c._error=i?function(l){try{i(l)}catch(d){n.error(d)}finally{this.unsubscribe()}}:t.prototype._error,c._complete=o?function(){try{o()}catch(l){n.error(l)}finally{this.unsubscribe()}}:t.prototype._complete,c}return e.prototype.unsubscribe=function(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){var r=this.closed;t.prototype.unsubscribe.call(this),!r&&((n=this.onFinalize)===null||n===void 0||n.call(this))}},e})(jo);var Ig=Lr(function(t){return function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"}});var Vt=(function(t){Ft(e,t);function e(){var n=t.call(this)||this;return n.closed=!1,n.currentObservers=null,n.observers=[],n.isStopped=!1,n.hasError=!1,n.thrownError=null,n}return e.prototype.lift=function(n){var r=new Cg(this,this);return r.operator=n,r},e.prototype._throwIfClosed=function(){if(this.closed)throw new Ig},e.prototype.next=function(n){var r=this;Ur(function(){var o,i;if(r._throwIfClosed(),!r.isStopped){r.currentObservers||(r.currentObservers=Array.from(r.observers));try{for(var s=sn(r.currentObservers),a=s.next();!a.done;a=s.next()){var c=a.value;c.next(n)}}catch(l){o={error:l}}finally{try{a&&!a.done&&(i=s.return)&&i.call(s)}finally{if(o)throw o.error}}}})},e.prototype.error=function(n){var r=this;Ur(function(){if(r._throwIfClosed(),!r.isStopped){r.hasError=r.isStopped=!0,r.thrownError=n;for(var o=r.observers;o.length;)o.shift().error(n)}})},e.prototype.complete=function(){var n=this;Ur(function(){if(n._throwIfClosed(),!n.isStopped){n.isStopped=!0;for(var r=n.observers;r.length;)r.shift().complete()}})},e.prototype.unsubscribe=function(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null},Object.defineProperty(e.prototype,"observed",{get:function(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0},enumerable:!1,configurable:!0}),e.prototype._trySubscribe=function(n){return this._throwIfClosed(),t.prototype._trySubscribe.call(this,n)},e.prototype._subscribe=function(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)},e.prototype._innerSubscribe=function(n){var r=this,o=this,i=o.hasError,s=o.isStopped,a=o.observers;return i||s?ku:(this.currentObservers=null,a.push(n),new zr(function(){r.currentObservers=null,Bo(a,n)}))},e.prototype._checkFinalizedStatuses=function(n){var r=this,o=r.hasError,i=r.thrownError,s=r.isStopped;o?n.error(i):s&&n.complete()},e.prototype.asObservable=function(){var n=new Se;return n.source=this,n},e.create=function(n,r){return new Cg(n,r)},e})(Se);var Cg=(function(t){Ft(e,t);function e(n,r){var o=t.call(this)||this;return o.destination=n,o.source=r,o}return e.prototype.next=function(n){var r,o;(o=(r=this.destination)===null||r===void 0?void 0:r.next)===null||o===void 0||o.call(r,n)},e.prototype.error=function(n){var r,o;(o=(r=this.destination)===null||r===void 0?void 0:r.error)===null||o===void 0||o.call(r,n)},e.prototype.complete=function(){var n,r;(r=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||r===void 0||r.call(n)},e.prototype._subscribe=function(n){var r,o;return(o=(r=this.source)===null||r===void 0?void 0:r.subscribe(n))!==null&&o!==void 0?o:ku},e})(Vt);var Nu={now:function(){return(Nu.delegate||Date).now()},delegate:void 0};var _s=(function(t){Ft(e,t);function e(n,r,o){n===void 0&&(n=1/0),r===void 0&&(r=1/0),o===void 0&&(o=Nu);var i=t.call(this)||this;return i._bufferSize=n,i._windowTime=r,i._timestampProvider=o,i._buffer=[],i._infiniteTimeWindow=!0,i._infiniteTimeWindow=r===1/0,i._bufferSize=Math.max(1,n),i._windowTime=Math.max(1,r),i}return e.prototype.next=function(n){var r=this,o=r.isStopped,i=r._buffer,s=r._infiniteTimeWindow,a=r._timestampProvider,c=r._windowTime;o||(i.push(n),!s&&i.push(a.now()+c)),this._trimBuffer(),t.prototype.next.call(this,n)},e.prototype._subscribe=function(n){this._throwIfClosed(),this._trimBuffer();for(var r=this._innerSubscribe(n),o=this,i=o._infiniteTimeWindow,s=o._buffer,a=s.slice(),c=0;c<a.length&&!n.closed;c+=i?1:2)n.next(a[c]);return this._checkFinalizedStatuses(n),r},e.prototype._trimBuffer=function(){var n=this,r=n._bufferSize,o=n._timestampProvider,i=n._buffer,s=n._infiniteTimeWindow,a=(s?1:2)*r;if(r<1/0&&a<i.length&&i.splice(0,i.length-a),!s){for(var c=o.now(),l=0,d=1;d<i.length&&i[d]<=c;d+=2)l=d;l&&i.splice(0,l+1)}},e})(Vt);var gn=new Se(function(t){return t.complete()});function Ng(t){return t&&le(t.schedule)}function x0(t){return t[t.length-1]}function Ss(t){return Ng(x0(t))?t.pop():void 0}var ks=(function(t){return t&&typeof t.length=="number"&&typeof t!="function"});function As(t){return le(t?.then)}function Rs(t){return le(t[$r])}function Is(t){return Symbol.asyncIterator&&le(t?.[Symbol.asyncIterator])}function Cs(t){return new TypeError("You provided "+(t!==null&&typeof t=="object"?"an invalid object":"'"+t+"'")+" where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")}function E0(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var Ns=E0();function Os(t){return le(t?.[Ns])}function Ms(t){return xg(this,arguments,function(){var n,r,o,i;return vs(this,function(s){switch(s.label){case 0:n=t.getReader(),s.label=1;case 1:s.trys.push([1,,9,10]),s.label=2;case 2:return[4,Gn(n.read())];case 3:return r=s.sent(),o=r.value,i=r.done,i?[4,Gn(void 0)]:[3,5];case 4:return[2,s.sent()];case 5:return[4,Gn(o)];case 6:return[4,s.sent()];case 7:return s.sent(),[3,2];case 8:return[3,10];case 9:return n.releaseLock(),[7];case 10:return[2]}})})}function Ps(t){return le(t?.getReader)}function Qe(t){if(t instanceof Se)return t;if(t!=null){if(Rs(t))return T0(t);if(ks(t))return _0(t);if(As(t))return S0(t);if(Is(t))return Og(t);if(Os(t))return k0(t);if(Ps(t))return A0(t)}throw Cs(t)}function T0(t){return new Se(function(e){var n=t[$r]();if(le(n.subscribe))return n.subscribe(e);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function _0(t){return new Se(function(e){for(var n=0;n<t.length&&!e.closed;n++)e.next(t[n]);e.complete()})}function S0(t){return new Se(function(e){t.then(function(n){e.closed||(e.next(n),e.complete())},function(n){return e.error(n)}).then(null,ws)})}function k0(t){return new Se(function(e){var n,r;try{for(var o=sn(t),i=o.next();!i.done;i=o.next()){var s=i.value;if(e.next(s),e.closed)return}}catch(a){n={error:a}}finally{try{i&&!i.done&&(r=o.return)&&r.call(o)}finally{if(n)throw n.error}}e.complete()})}function Og(t){return new Se(function(e){R0(t,e).catch(function(n){return e.error(n)})})}function A0(t){return Og(Ms(t))}function R0(t,e){var n,r,o,i;return wg(this,void 0,void 0,function(){var s,a;return vs(this,function(c){switch(c.label){case 0:c.trys.push([0,5,6,11]),n=Eg(t),c.label=1;case 1:return[4,n.next()];case 2:if(r=c.sent(),!!r.done)return[3,4];if(s=r.value,e.next(s),e.closed)return[2];c.label=3;case 3:return[3,1];case 4:return[3,11];case 5:return a=c.sent(),o={error:a},[3,11];case 6:return c.trys.push([6,,9,10]),r&&!r.done&&(i=n.return)?[4,i.call(n)]:[3,8];case 7:c.sent(),c.label=8;case 8:return[3,10];case 9:if(o)throw o.error;return[7];case 10:return[7];case 11:return e.complete(),[2]}})})}function Tt(t,e,n,r,o){r===void 0&&(r=0),o===void 0&&(o=!1);var i=e.schedule(function(){n(),o?t.add(this.schedule(null,r)):this.unsubscribe()},r);if(t.add(i),!o)return i}function Ls(t,e){return e===void 0&&(e=0),Me(function(n,r){n.subscribe(We(r,function(o){return Tt(r,t,function(){return r.next(o)},e)},function(){return Tt(r,t,function(){return r.complete()},e)},function(o){return Tt(r,t,function(){return r.error(o)},e)}))})}function zs(t,e){return e===void 0&&(e=0),Me(function(n,r){r.add(t.schedule(function(){return n.subscribe(r)},e))})}function Mg(t,e){return Qe(t).pipe(zs(e),Ls(e))}function Pg(t,e){return Qe(t).pipe(zs(e),Ls(e))}function Lg(t,e){return new Se(function(n){var r=0;return e.schedule(function(){r===t.length?n.complete():(n.next(t[r++]),n.closed||this.schedule())})})}function zg(t,e){return new Se(function(n){var r;return Tt(n,e,function(){r=t[Ns](),Tt(n,e,function(){var o,i,s;try{o=r.next(),i=o.value,s=o.done}catch(a){n.error(a);return}s?n.complete():n.next(i)},0,!0)}),function(){return le(r?.return)&&r.return()}})}function Ds(t,e){if(!t)throw new Error("Iterable cannot be null");return new Se(function(n){Tt(n,e,function(){var r=t[Symbol.asyncIterator]();Tt(n,e,function(){r.next().then(function(o){o.done?n.complete():n.next(o.value)})},0,!0)})})}function Dg(t,e){return Ds(Ms(t),e)}function Ug(t,e){if(t!=null){if(Rs(t))return Mg(t,e);if(ks(t))return Lg(t,e);if(As(t))return Pg(t,e);if(Is(t))return Ds(t,e);if(Os(t))return zg(t,e);if(Ps(t))return Dg(t,e)}throw Cs(t)}function an(t,e){return e?Ug(t,e):Qe(t)}function we(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var n=Ss(t);return an(t,n)}function X(t,e){var n=le(t)?t:function(){return t},r=function(o){return o.error(n())};return new Se(e?function(o){return e.schedule(r,0,o)}:r)}var $g=Lr(function(t){return function(){t(this),this.name="EmptyError",this.message="no elements in sequence"}});function Us(t,e){var n=typeof e=="object";return new Promise(function(r,o){var i=!1,s;t.subscribe({next:function(a){s=a,i=!0},error:o,complete:function(){i?r(s):n?r(e.defaultValue):o(new $g)}})})}function jt(t,e){return Me(function(n,r){var o=0;n.subscribe(We(r,function(i){r.next(t.call(e,i,o++))}))})}function Hg(t,e,n,r,o,i,s,a){var c=[],l=0,d=0,u=!1,p=function(){u&&!c.length&&!l&&e.complete()},f=function(m){return l<r?g(m):c.push(m)},g=function(m){i&&e.next(m),l++;var v=!1;Qe(n(m,d++)).subscribe(We(e,function(T){o?.(T),i?f(T):e.next(T)},function(){v=!0},void 0,function(){if(v)try{l--;for(var T=function(){var w=c.shift();s?Tt(e,s,function(){return g(w)}):g(w)};c.length&&l<r;)T();p()}catch(w){e.error(w)}}))};return t.subscribe(We(e,f,function(){u=!0,p()})),function(){a?.()}}function ht(t,e,n){return n===void 0&&(n=1/0),le(e)?ht(function(r,o){return jt(function(i,s){return e(r,i,o,s)})(Qe(t(r,o)))},n):(typeof e=="number"&&(n=e),Me(function(r,o){return Hg(r,o,t,n)}))}function Fg(t){return t===void 0&&(t=1/0),ht(Hr,t)}function Gg(){return Fg(1)}function Vn(t){return new Se(function(e){Qe(t()).subscribe(e)})}function Ou(t,e){return Me(function(n,r){var o=0;n.subscribe(We(r,function(i){return t.call(e,i,o++)&&r.next(i)}))})}function Fr(t){return Me(function(e,n){var r=null,o=!1,i;r=e.subscribe(We(n,void 0,void 0,function(s){i=Qe(t(s,Fr(t)(e))),r?(r.unsubscribe(),r=null,i.subscribe(n)):o=!0})),o&&(r.unsubscribe(),r=null,i.subscribe(n))})}function Mu(t,e){return le(e)?ht(t,e,1):ht(t,1)}function Bg(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var n=Ss(t);return Me(function(r,o){Gg()(an(Bt([r],Gt(t)),n)).subscribe(o)})}function Pu(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];return Bg.apply(void 0,Bt([],Gt(t)))}function Lu(t){return Me(function(e,n){var r=!1;e.subscribe(We(n,function(o){r=!0,n.next(o)},function(){r||n.next(t),n.complete()}))})}function jn(t){return Me(function(e,n){try{e.subscribe(n)}finally{n.add(t)}})}function zu(t,e){return Me(function(n,r){var o=null,i=0,s=!1,a=function(){return s&&!o&&r.complete()};n.subscribe(We(r,function(c){o?.unsubscribe();var l=0,d=i++;Qe(t(c,d)).subscribe(o=We(r,function(u){return r.next(e?e(c,u,d,l++):u)},function(){o=null,a()}))},function(){s=!0,a()}))})}function $s(t){return Me(function(e,n){Qe(t).subscribe(We(n,function(){return n.complete()},Vo)),!n.closed&&e.subscribe(n)})}function Hs(t,e,n){var r=le(t)||e||n?{next:t,error:e,complete:n}:t;return r?Me(function(o,i){var s;(s=r.subscribe)===null||s===void 0||s.call(r);var a=!0;o.subscribe(We(i,function(c){var l;(l=r.next)===null||l===void 0||l.call(r,c),i.next(c)},function(){var c;a=!1,(c=r.complete)===null||c===void 0||c.call(r),i.complete()},function(c){var l;a=!1,(l=r.error)===null||l===void 0||l.call(r,c),i.error(c)},function(){var c,l;a&&((c=r.unsubscribe)===null||c===void 0||c.call(r)),(l=r.finalize)===null||l===void 0||l.call(r)}))}):Hr}function Vg(t){return` \r
	`.indexOf(t)>=0}function Fs(t){for(var e=["topLevel"],n=0,r,o,i,s=function(w){return e.push(w)},a=function(w){return e[e.length-1]=w},c=function(w){r==null&&(r=n,o=e.length,i=w)},l=function(w){w===i&&(r=void 0,o=void 0,i=void 0)},d=function(){return e.pop()},u=function(){return n--},p=function(w){if("0"<=w&&w<="9"){s("number");return}switch(w){case'"':s("string");return;case"-":s("numberNeedsDigit");return;case"t":s("true");return;case"f":s("false");return;case"n":s("null");return;case"[":s("arrayNeedsValue");return;case"{":s("objectNeedsKey");return}},f=t.length;n<f;n++){var g=t[n];switch(e[e.length-1]){case"topLevel":p(g);break;case"string":switch(g){case'"':d();break;case"\\":c("stringEscape"),s("stringEscaped");break}break;case"stringEscaped":g==="u"?s("stringUnicode"):(l("stringEscape"),d());break;case"stringUnicode":n-t.lastIndexOf("u",n)===4&&(l("stringEscape"),d());break;case"number":g==="."?a("numberNeedsDigit"):g==="e"||g==="E"?a("numberNeedsExponent"):(g<"0"||g>"9")&&(u(),d());break;case"numberNeedsDigit":a("number");break;case"numberNeedsExponent":a(g==="+"||g==="-"?"numberNeedsDigit":"number");break;case"true":case"false":case"null":(g<"a"||g>"z")&&(u(),d());break;case"arrayNeedsValue":g==="]"?d():Vg(g)||(l("collectionItem"),a("arrayNeedsComma"),p(g));break;case"arrayNeedsComma":g==="]"?d():g===","&&(c("collectionItem"),a("arrayNeedsValue"));break;case"objectNeedsKey":g==="}"?d():g==='"'&&(c("collectionItem"),a("objectNeedsColon"),s("string"));break;case"objectNeedsColon":g===":"&&a("objectNeedsValue");break;case"objectNeedsValue":Vg(g)||(l("collectionItem"),a("objectNeedsComma"),p(g));break;case"objectNeedsComma":g==="}"?d():g===","&&(c("collectionItem"),a("objectNeedsKey"));break}}o!=null&&(e.length=o);for(var m=[r!=null?t.slice(0,r):t],v=function(w){return m.push(w.slice(t.length-t.lastIndexOf(w[0])))},T=e.length-1;T>=0;T--)switch(e[T]){case"string":m.push('"');break;case"numberNeedsDigit":case"numberNeedsExponent":m.push("0");break;case"true":v("true");break;case"false":v("false");break;case"null":v("null");break;case"arrayNeedsValue":case"arrayNeedsComma":m.push("]");break;case"objectNeedsKey":case"objectNeedsColon":case"objectNeedsValue":case"objectNeedsComma":m.push("}");break}return m.join("")}var I0=Object.freeze({status:"aborted"});function C(t,e,n){function r(a,c){var l;Object.defineProperty(a,"_zod",{value:a._zod??{},enumerable:!1}),(l=a._zod).traits??(l.traits=new Set),a._zod.traits.add(t),e(a,c);for(let d in s.prototype)d in a||Object.defineProperty(a,d,{value:s.prototype[d].bind(a)});a._zod.constr=s,a._zod.def=c}let o=n?.Parent??Object;class i extends o{}Object.defineProperty(i,"name",{value:t});function s(a){var c;let l=n?.Parent?new i:this;r(l,a),(c=l._zod).deferred??(c.deferred=[]);for(let d of l._zod.deferred)d();return l}return Object.defineProperty(s,"init",{value:r}),Object.defineProperty(s,Symbol.hasInstance,{value:a=>n?.Parent&&a instanceof n.Parent?!0:a?._zod?.traits?.has(t)}),Object.defineProperty(s,"name",{value:t}),s}var ln=class extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}},Gs={};function rt(t){return t&&Object.assign(Gs,t),Gs}var ye={};ud(ye,{BIGINT_FORMAT_RANGES:()=>Zg,Class:()=>Uu,NUMBER_FORMAT_RANGES:()=>Zu,aborted:()=>Wn,allowsEval:()=>Bu,assert:()=>P0,assertEqual:()=>C0,assertIs:()=>O0,assertNever:()=>M0,assertNotEqual:()=>N0,assignProp:()=>Gu,cached:()=>Wo,captureStackTrace:()=>Vs,cleanEnum:()=>W0,cleanRegex:()=>Yo,clone:()=>kt,createTransparentProxy:()=>H0,defineLazy:()=>be,esc:()=>Zn,escapeRegex:()=>vn,extend:()=>B0,finalizeIssue:()=>At,floatSafeRemainder:()=>Fu,getElementAtPath:()=>L0,getEnumValues:()=>$u,getLengthableOrigin:()=>Ko,getParsedType:()=>$0,getSizableOrigin:()=>Wg,isObject:()=>Gr,isPlainObject:()=>Br,issue:()=>Wu,joinValues:()=>Bs,jsonStringifyReplacer:()=>Hu,merge:()=>V0,normalizeParams:()=>Q,nullish:()=>qo,numKeys:()=>U0,omit:()=>G0,optionalKeys:()=>ju,partial:()=>j0,pick:()=>F0,prefixIssues:()=>Zt,primitiveTypes:()=>jg,promiseAllObject:()=>z0,propertyKeyTypes:()=>Vu,randomString:()=>D0,required:()=>Z0,stringifyPrimitive:()=>js,unwrapMessage:()=>Zo});function C0(t){return t}function N0(t){return t}function O0(t){}function M0(t){throw new Error}function P0(t){}function $u(t){let e=Object.values(t).filter(r=>typeof r=="number");return Object.entries(t).filter(([r,o])=>e.indexOf(+r)===-1).map(([r,o])=>o)}function Bs(t,e="|"){return t.map(n=>js(n)).join(e)}function Hu(t,e){return typeof e=="bigint"?e.toString():e}function Wo(t){return{get value(){{let n=t();return Object.defineProperty(this,"value",{value:n}),n}throw new Error("cached value already set")}}}function qo(t){return t==null}function Yo(t){let e=t.startsWith("^")?1:0,n=t.endsWith("$")?t.length-1:t.length;return t.slice(e,n)}function Fu(t,e){let n=(t.toString().split(".")[1]||"").length,r=(e.toString().split(".")[1]||"").length,o=n>r?n:r,i=Number.parseInt(t.toFixed(o).replace(".","")),s=Number.parseInt(e.toFixed(o).replace(".",""));return i%s/10**o}function be(t,e,n){Object.defineProperty(t,e,{get(){{let o=n();return t[e]=o,o}throw new Error("cached value already set")},set(o){Object.defineProperty(t,e,{value:o})},configurable:!0})}function Gu(t,e,n){Object.defineProperty(t,e,{value:n,writable:!0,enumerable:!0,configurable:!0})}function L0(t,e){return e?e.reduce((n,r)=>n?.[r],t):t}function z0(t){let e=Object.keys(t),n=e.map(r=>t[r]);return Promise.all(n).then(r=>{let o={};for(let i=0;i<e.length;i++)o[e[i]]=r[i];return o})}function D0(t=10){let e="abcdefghijklmnopqrstuvwxyz",n="";for(let r=0;r<t;r++)n+=e[Math.floor(Math.random()*e.length)];return n}function Zn(t){return JSON.stringify(t)}var Vs=Error.captureStackTrace?Error.captureStackTrace:(...t)=>{};function Gr(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}var Bu=Wo(()=>{if(typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{let t=Function;return new t(""),!0}catch{return!1}});function Br(t){if(Gr(t)===!1)return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;return!(Gr(n)===!1||Object.prototype.hasOwnProperty.call(n,"isPrototypeOf")===!1)}function U0(t){let e=0;for(let n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}var $0=t=>{let e=typeof t;switch(e){case"undefined":return"undefined";case"string":return"string";case"number":return Number.isNaN(t)?"nan":"number";case"boolean":return"boolean";case"function":return"function";case"bigint":return"bigint";case"symbol":return"symbol";case"object":return Array.isArray(t)?"array":t===null?"null":t.then&&typeof t.then=="function"&&t.catch&&typeof t.catch=="function"?"promise":typeof Map<"u"&&t instanceof Map?"map":typeof Set<"u"&&t instanceof Set?"set":typeof Date<"u"&&t instanceof Date?"date":typeof File<"u"&&t instanceof File?"file":"object";default:throw new Error(`Unknown data type: ${e}`)}},Vu=new Set(["string","number","symbol"]),jg=new Set(["string","number","bigint","boolean","symbol","undefined"]);function vn(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function kt(t,e,n){let r=new t._zod.constr(e??t._zod.def);return(!e||n?.parent)&&(r._zod.parent=t),r}function Q(t){let e=t;if(!e)return{};if(typeof e=="string")return{error:()=>e};if(e?.message!==void 0){if(e?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");e.error=e.message}return delete e.message,typeof e.error=="string"?{...e,error:()=>e.error}:e}function H0(t){let e;return new Proxy({},{get(n,r,o){return e??(e=t()),Reflect.get(e,r,o)},set(n,r,o,i){return e??(e=t()),Reflect.set(e,r,o,i)},has(n,r){return e??(e=t()),Reflect.has(e,r)},deleteProperty(n,r){return e??(e=t()),Reflect.deleteProperty(e,r)},ownKeys(n){return e??(e=t()),Reflect.ownKeys(e)},getOwnPropertyDescriptor(n,r){return e??(e=t()),Reflect.getOwnPropertyDescriptor(e,r)},defineProperty(n,r,o){return e??(e=t()),Reflect.defineProperty(e,r,o)}})}function js(t){return typeof t=="bigint"?t.toString()+"n":typeof t=="string"?`"${t}"`:`${t}`}function ju(t){return Object.keys(t).filter(e=>t[e]._zod.optin==="optional"&&t[e]._zod.optout==="optional")}var Zu={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},Zg={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function F0(t,e){let n={},r=t._zod.def;for(let o in e){if(!(o in r.shape))throw new Error(`Unrecognized key: "${o}"`);e[o]&&(n[o]=r.shape[o])}return kt(t,{...t._zod.def,shape:n,checks:[]})}function G0(t,e){let n={...t._zod.def.shape},r=t._zod.def;for(let o in e){if(!(o in r.shape))throw new Error(`Unrecognized key: "${o}"`);e[o]&&delete n[o]}return kt(t,{...t._zod.def,shape:n,checks:[]})}function B0(t,e){if(!Br(e))throw new Error("Invalid input to extend: expected a plain object");let n={...t._zod.def,get shape(){let r={...t._zod.def.shape,...e};return Gu(this,"shape",r),r},checks:[]};return kt(t,n)}function V0(t,e){return kt(t,{...t._zod.def,get shape(){let n={...t._zod.def.shape,...e._zod.def.shape};return Gu(this,"shape",n),n},catchall:e._zod.def.catchall,checks:[]})}function j0(t,e,n){let r=e._zod.def.shape,o={...r};if(n)for(let i in n){if(!(i in r))throw new Error(`Unrecognized key: "${i}"`);n[i]&&(o[i]=t?new t({type:"optional",innerType:r[i]}):r[i])}else for(let i in r)o[i]=t?new t({type:"optional",innerType:r[i]}):r[i];return kt(e,{...e._zod.def,shape:o,checks:[]})}function Z0(t,e,n){let r=e._zod.def.shape,o={...r};if(n)for(let i in n){if(!(i in o))throw new Error(`Unrecognized key: "${i}"`);n[i]&&(o[i]=new t({type:"nonoptional",innerType:r[i]}))}else for(let i in r)o[i]=new t({type:"nonoptional",innerType:r[i]});return kt(e,{...e._zod.def,shape:o,checks:[]})}function Wn(t,e=0){for(let n=e;n<t.issues.length;n++)if(t.issues[n]?.continue!==!0)return!0;return!1}function Zt(t,e){return e.map(n=>{var r;return(r=n).path??(r.path=[]),n.path.unshift(t),n})}function Zo(t){return typeof t=="string"?t:t?.message}function At(t,e,n){let r={...t,path:t.path??[]};if(!t.message){let o=Zo(t.inst?._zod.def?.error?.(t))??Zo(e?.error?.(t))??Zo(n.customError?.(t))??Zo(n.localeError?.(t))??"Invalid input";r.message=o}return delete r.inst,delete r.continue,e?.reportInput||delete r.input,r}function Wg(t){return t instanceof Set?"set":t instanceof Map?"map":t instanceof File?"file":"unknown"}function Ko(t){return Array.isArray(t)?"array":typeof t=="string"?"string":"unknown"}function Wu(...t){let[e,n,r]=t;return typeof e=="string"?{message:e,code:"custom",input:n,inst:r}:{...e}}function W0(t){return Object.entries(t).filter(([e,n])=>Number.isNaN(Number.parseInt(e,10))).map(e=>e[1])}var Uu=class{constructor(...e){}};var qg=(t,e)=>{t.name="$ZodError",Object.defineProperty(t,"_zod",{value:t._zod,enumerable:!1}),Object.defineProperty(t,"issues",{value:e,enumerable:!1}),Object.defineProperty(t,"message",{get(){return JSON.stringify(e,Hu,2)},enumerable:!0}),Object.defineProperty(t,"toString",{value:()=>t.message,enumerable:!1})},Zs=C("$ZodError",qg),qu=C("$ZodError",qg,{Parent:Error});function Yu(t,e=n=>n.message){let n={},r=[];for(let o of t.issues)o.path.length>0?(n[o.path[0]]=n[o.path[0]]||[],n[o.path[0]].push(e(o))):r.push(e(o));return{formErrors:r,fieldErrors:n}}function Ku(t,e){let n=e||function(i){return i.message},r={_errors:[]},o=i=>{for(let s of i.issues)if(s.code==="invalid_union"&&s.errors.length)s.errors.map(a=>o({issues:a}));else if(s.code==="invalid_key")o({issues:s.issues});else if(s.code==="invalid_element")o({issues:s.issues});else if(s.path.length===0)r._errors.push(n(s));else{let a=r,c=0;for(;c<s.path.length;){let l=s.path[c];c===s.path.length-1?(a[l]=a[l]||{_errors:[]},a[l]._errors.push(n(s))):a[l]=a[l]||{_errors:[]},a=a[l],c++}}};return o(t),r}var Yg=t=>(e,n,r,o)=>{let i=r?Object.assign(r,{async:!1}):{async:!1},s=e._zod.run({value:n,issues:[]},i);if(s instanceof Promise)throw new ln;if(s.issues.length){let a=new(o?.Err??t)(s.issues.map(c=>At(c,i,rt())));throw Vs(a,o?.callee),a}return s.value};var Kg=t=>async(e,n,r,o)=>{let i=r?Object.assign(r,{async:!0}):{async:!0},s=e._zod.run({value:n,issues:[]},i);if(s instanceof Promise&&(s=await s),s.issues.length){let a=new(o?.Err??t)(s.issues.map(c=>At(c,i,rt())));throw Vs(a,o?.callee),a}return s.value};var Xu=t=>(e,n,r)=>{let o=r?{...r,async:!1}:{async:!1},i=e._zod.run({value:n,issues:[]},o);if(i instanceof Promise)throw new ln;return i.issues.length?{success:!1,error:new(t??Zs)(i.issues.map(s=>At(s,o,rt())))}:{success:!0,data:i.value}},Xg=Xu(qu),Ju=t=>async(e,n,r)=>{let o=r?Object.assign(r,{async:!0}):{async:!0},i=e._zod.run({value:n,issues:[]},o);return i instanceof Promise&&(i=await i),i.issues.length?{success:!1,error:new t(i.issues.map(s=>At(s,o,rt())))}:{success:!0,data:i.value}},Jg=Ju(qu);var Qg=/^[cC][^\s-]{8,}$/,ev=/^[0-9a-z]+$/,tv=/^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,nv=/^[0-9a-vA-V]{20}$/,rv=/^[A-Za-z0-9]{27}$/,ov=/^[a-zA-Z0-9_-]{21}$/,iv=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;var sv=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Qu=t=>t?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${t}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/;var av=/^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;var Y0="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";function lv(){return new RegExp(Y0,"u")}var cv=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,dv=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/,uv=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,hv=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,pv=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,eh=/^[A-Za-z0-9_-]*$/,fv=/^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/;var mv=/^\+(?:[0-9]){6,14}[0-9]$/,gv="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",vv=new RegExp(`^${gv}$`);function bv(t){let e="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof t.precision=="number"?t.precision===-1?`${e}`:t.precision===0?`${e}:[0-5]\\d`:`${e}:[0-5]\\d\\.\\d{${t.precision}}`:`${e}(?::[0-5]\\d(?:\\.\\d+)?)?`}function yv(t){return new RegExp(`^${bv(t)}$`)}function wv(t){let e=bv({precision:t.precision}),n=["Z"];t.local&&n.push(""),t.offset&&n.push("([+-]\\d{2}:\\d{2})");let r=`${e}(?:${n.join("|")})`;return new RegExp(`^${gv}T(?:${r})$`)}var xv=t=>{let e=t?`[\\s\\S]{${t?.minimum??0},${t?.maximum??""}}`:"[\\s\\S]*";return new RegExp(`^${e}$`)};var Ev=/^\d+$/,Tv=/^-?\d+(?:\.\d+)?/i,_v=/true|false/i;var Sv=/^[^A-Z]*$/,kv=/^[^a-z]*$/;var st=C("$ZodCheck",(t,e)=>{var n;t._zod??(t._zod={}),t._zod.def=e,(n=t._zod).onattach??(n.onattach=[])}),Av={number:"number",bigint:"bigint",object:"date"},th=C("$ZodCheckLessThan",(t,e)=>{st.init(t,e);let n=Av[typeof e.value];t._zod.onattach.push(r=>{let o=r._zod.bag,i=(e.inclusive?o.maximum:o.exclusiveMaximum)??Number.POSITIVE_INFINITY;e.value<i&&(e.inclusive?o.maximum=e.value:o.exclusiveMaximum=e.value)}),t._zod.check=r=>{(e.inclusive?r.value<=e.value:r.value<e.value)||r.issues.push({origin:n,code:"too_big",maximum:e.value,input:r.value,inclusive:e.inclusive,inst:t,continue:!e.abort})}}),nh=C("$ZodCheckGreaterThan",(t,e)=>{st.init(t,e);let n=Av[typeof e.value];t._zod.onattach.push(r=>{let o=r._zod.bag,i=(e.inclusive?o.minimum:o.exclusiveMinimum)??Number.NEGATIVE_INFINITY;e.value>i&&(e.inclusive?o.minimum=e.value:o.exclusiveMinimum=e.value)}),t._zod.check=r=>{(e.inclusive?r.value>=e.value:r.value>e.value)||r.issues.push({origin:n,code:"too_small",minimum:e.value,input:r.value,inclusive:e.inclusive,inst:t,continue:!e.abort})}}),Rv=C("$ZodCheckMultipleOf",(t,e)=>{st.init(t,e),t._zod.onattach.push(n=>{var r;(r=n._zod.bag).multipleOf??(r.multipleOf=e.value)}),t._zod.check=n=>{if(typeof n.value!=typeof e.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof n.value=="bigint"?n.value%e.value===BigInt(0):Fu(n.value,e.value)===0)||n.issues.push({origin:typeof n.value,code:"not_multiple_of",divisor:e.value,input:n.value,inst:t,continue:!e.abort})}}),Iv=C("$ZodCheckNumberFormat",(t,e)=>{st.init(t,e),e.format=e.format||"float64";let n=e.format?.includes("int"),r=n?"int":"number",[o,i]=Zu[e.format];t._zod.onattach.push(s=>{let a=s._zod.bag;a.format=e.format,a.minimum=o,a.maximum=i,n&&(a.pattern=Ev)}),t._zod.check=s=>{let a=s.value;if(n){if(!Number.isInteger(a)){s.issues.push({expected:r,format:e.format,code:"invalid_type",input:a,inst:t});return}if(!Number.isSafeInteger(a)){a>0?s.issues.push({input:a,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:t,origin:r,continue:!e.abort}):s.issues.push({input:a,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:t,origin:r,continue:!e.abort});return}}a<o&&s.issues.push({origin:"number",input:a,code:"too_small",minimum:o,inclusive:!0,inst:t,continue:!e.abort}),a>i&&s.issues.push({origin:"number",input:a,code:"too_big",maximum:i,inst:t})}});var Cv=C("$ZodCheckMaxLength",(t,e)=>{var n;st.init(t,e),(n=t._zod.def).when??(n.when=r=>{let o=r.value;return!qo(o)&&o.length!==void 0}),t._zod.onattach.push(r=>{let o=r._zod.bag.maximum??Number.POSITIVE_INFINITY;e.maximum<o&&(r._zod.bag.maximum=e.maximum)}),t._zod.check=r=>{let o=r.value;if(o.length<=e.maximum)return;let s=Ko(o);r.issues.push({origin:s,code:"too_big",maximum:e.maximum,inclusive:!0,input:o,inst:t,continue:!e.abort})}}),Nv=C("$ZodCheckMinLength",(t,e)=>{var n;st.init(t,e),(n=t._zod.def).when??(n.when=r=>{let o=r.value;return!qo(o)&&o.length!==void 0}),t._zod.onattach.push(r=>{let o=r._zod.bag.minimum??Number.NEGATIVE_INFINITY;e.minimum>o&&(r._zod.bag.minimum=e.minimum)}),t._zod.check=r=>{let o=r.value;if(o.length>=e.minimum)return;let s=Ko(o);r.issues.push({origin:s,code:"too_small",minimum:e.minimum,inclusive:!0,input:o,inst:t,continue:!e.abort})}}),Ov=C("$ZodCheckLengthEquals",(t,e)=>{var n;st.init(t,e),(n=t._zod.def).when??(n.when=r=>{let o=r.value;return!qo(o)&&o.length!==void 0}),t._zod.onattach.push(r=>{let o=r._zod.bag;o.minimum=e.length,o.maximum=e.length,o.length=e.length}),t._zod.check=r=>{let o=r.value,i=o.length;if(i===e.length)return;let s=Ko(o),a=i>e.length;r.issues.push({origin:s,...a?{code:"too_big",maximum:e.length}:{code:"too_small",minimum:e.length},inclusive:!0,exact:!0,input:r.value,inst:t,continue:!e.abort})}}),Xo=C("$ZodCheckStringFormat",(t,e)=>{var n,r;st.init(t,e),t._zod.onattach.push(o=>{let i=o._zod.bag;i.format=e.format,e.pattern&&(i.patterns??(i.patterns=new Set),i.patterns.add(e.pattern))}),e.pattern?(n=t._zod).check??(n.check=o=>{e.pattern.lastIndex=0,!e.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:e.format,input:o.value,...e.pattern?{pattern:e.pattern.toString()}:{},inst:t,continue:!e.abort})}):(r=t._zod).check??(r.check=()=>{})}),Mv=C("$ZodCheckRegex",(t,e)=>{Xo.init(t,e),t._zod.check=n=>{e.pattern.lastIndex=0,!e.pattern.test(n.value)&&n.issues.push({origin:"string",code:"invalid_format",format:"regex",input:n.value,pattern:e.pattern.toString(),inst:t,continue:!e.abort})}}),Pv=C("$ZodCheckLowerCase",(t,e)=>{e.pattern??(e.pattern=Sv),Xo.init(t,e)}),Lv=C("$ZodCheckUpperCase",(t,e)=>{e.pattern??(e.pattern=kv),Xo.init(t,e)}),zv=C("$ZodCheckIncludes",(t,e)=>{st.init(t,e);let n=vn(e.includes),r=new RegExp(typeof e.position=="number"?`^.{${e.position}}${n}`:n);e.pattern=r,t._zod.onattach.push(o=>{let i=o._zod.bag;i.patterns??(i.patterns=new Set),i.patterns.add(r)}),t._zod.check=o=>{o.value.includes(e.includes,e.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:e.includes,input:o.value,inst:t,continue:!e.abort})}}),Dv=C("$ZodCheckStartsWith",(t,e)=>{st.init(t,e);let n=new RegExp(`^${vn(e.prefix)}.*`);e.pattern??(e.pattern=n),t._zod.onattach.push(r=>{let o=r._zod.bag;o.patterns??(o.patterns=new Set),o.patterns.add(n)}),t._zod.check=r=>{r.value.startsWith(e.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:e.prefix,input:r.value,inst:t,continue:!e.abort})}}),Uv=C("$ZodCheckEndsWith",(t,e)=>{st.init(t,e);let n=new RegExp(`.*${vn(e.suffix)}$`);e.pattern??(e.pattern=n),t._zod.onattach.push(r=>{let o=r._zod.bag;o.patterns??(o.patterns=new Set),o.patterns.add(n)}),t._zod.check=r=>{r.value.endsWith(e.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:e.suffix,input:r.value,inst:t,continue:!e.abort})}});var $v=C("$ZodCheckOverwrite",(t,e)=>{st.init(t,e),t._zod.check=n=>{n.value=e.tx(n.value)}});var qs=class{constructor(e=[]){this.content=[],this.indent=0,this&&(this.args=e)}indented(e){this.indent+=1,e(this),this.indent-=1}write(e){if(typeof e=="function"){e(this,{execution:"sync"}),e(this,{execution:"async"});return}let r=e.split(`
`).filter(s=>s),o=Math.min(...r.map(s=>s.length-s.trimStart().length)),i=r.map(s=>s.slice(o)).map(s=>" ".repeat(this.indent*2)+s);for(let s of i)this.content.push(s)}compile(){let e=Function,n=this?.args,o=[...(this?.content??[""]).map(i=>`  ${i}`)];return new e(...n,o.join(`
`))}};var Fv={major:4,minor:0,patch:0};var Te=C("$ZodType",(t,e)=>{var n;t??(t={}),t._zod.def=e,t._zod.bag=t._zod.bag||{},t._zod.version=Fv;let r=[...t._zod.def.checks??[]];t._zod.traits.has("$ZodCheck")&&r.unshift(t);for(let o of r)for(let i of o._zod.onattach)i(t);if(r.length===0)(n=t._zod).deferred??(n.deferred=[]),t._zod.deferred?.push(()=>{t._zod.run=t._zod.parse});else{let o=(i,s,a)=>{let c=Wn(i),l;for(let d of s){if(d._zod.def.when){if(!d._zod.def.when(i))continue}else if(c)continue;let u=i.issues.length,p=d._zod.check(i);if(p instanceof Promise&&a?.async===!1)throw new ln;if(l||p instanceof Promise)l=(l??Promise.resolve()).then(async()=>{await p,i.issues.length!==u&&(c||(c=Wn(i,u)))});else{if(i.issues.length===u)continue;c||(c=Wn(i,u))}}return l?l.then(()=>i):i};t._zod.run=(i,s)=>{let a=t._zod.parse(i,s);if(a instanceof Promise){if(s.async===!1)throw new ln;return a.then(c=>o(c,r,s))}return o(a,r,s)}}t["~standard"]={validate:o=>{try{let i=Xg(t,o);return i.success?{value:i.data}:{issues:i.error?.issues}}catch{return Jg(t,o).then(s=>s.success?{value:s.data}:{issues:s.error?.issues})}},vendor:"zod",version:1}}),Ks=C("$ZodString",(t,e)=>{Te.init(t,e),t._zod.pattern=[...t?._zod.bag?.patterns??[]].pop()??xv(t._zod.bag),t._zod.parse=(n,r)=>{if(e.coerce)try{n.value=String(n.value)}catch{}return typeof n.value=="string"||n.issues.push({expected:"string",code:"invalid_type",input:n.value,inst:t}),n}}),Re=C("$ZodStringFormat",(t,e)=>{Xo.init(t,e),Ks.init(t,e)}),Xv=C("$ZodGUID",(t,e)=>{e.pattern??(e.pattern=sv),Re.init(t,e)}),Jv=C("$ZodUUID",(t,e)=>{if(e.version){let r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[e.version];if(r===void 0)throw new Error(`Invalid UUID version: "${e.version}"`);e.pattern??(e.pattern=Qu(r))}else e.pattern??(e.pattern=Qu());Re.init(t,e)}),Qv=C("$ZodEmail",(t,e)=>{e.pattern??(e.pattern=av),Re.init(t,e)}),eb=C("$ZodURL",(t,e)=>{Re.init(t,e),t._zod.check=n=>{try{let r=n.value,o=new URL(r),i=o.href;e.hostname&&(e.hostname.lastIndex=0,e.hostname.test(o.hostname)||n.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:fv.source,input:n.value,inst:t,continue:!e.abort})),e.protocol&&(e.protocol.lastIndex=0,e.protocol.test(o.protocol.endsWith(":")?o.protocol.slice(0,-1):o.protocol)||n.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:e.protocol.source,input:n.value,inst:t,continue:!e.abort})),!r.endsWith("/")&&i.endsWith("/")?n.value=i.slice(0,-1):n.value=i;return}catch{n.issues.push({code:"invalid_format",format:"url",input:n.value,inst:t,continue:!e.abort})}}}),tb=C("$ZodEmoji",(t,e)=>{e.pattern??(e.pattern=lv()),Re.init(t,e)}),nb=C("$ZodNanoID",(t,e)=>{e.pattern??(e.pattern=ov),Re.init(t,e)}),rb=C("$ZodCUID",(t,e)=>{e.pattern??(e.pattern=Qg),Re.init(t,e)}),ob=C("$ZodCUID2",(t,e)=>{e.pattern??(e.pattern=ev),Re.init(t,e)}),ib=C("$ZodULID",(t,e)=>{e.pattern??(e.pattern=tv),Re.init(t,e)}),sb=C("$ZodXID",(t,e)=>{e.pattern??(e.pattern=nv),Re.init(t,e)}),ab=C("$ZodKSUID",(t,e)=>{e.pattern??(e.pattern=rv),Re.init(t,e)}),lb=C("$ZodISODateTime",(t,e)=>{e.pattern??(e.pattern=wv(e)),Re.init(t,e)}),cb=C("$ZodISODate",(t,e)=>{e.pattern??(e.pattern=vv),Re.init(t,e)}),db=C("$ZodISOTime",(t,e)=>{e.pattern??(e.pattern=yv(e)),Re.init(t,e)}),ub=C("$ZodISODuration",(t,e)=>{e.pattern??(e.pattern=iv),Re.init(t,e)}),hb=C("$ZodIPv4",(t,e)=>{e.pattern??(e.pattern=cv),Re.init(t,e),t._zod.onattach.push(n=>{let r=n._zod.bag;r.format="ipv4"})}),pb=C("$ZodIPv6",(t,e)=>{e.pattern??(e.pattern=dv),Re.init(t,e),t._zod.onattach.push(n=>{let r=n._zod.bag;r.format="ipv6"}),t._zod.check=n=>{try{new URL(`http://[${n.value}]`)}catch{n.issues.push({code:"invalid_format",format:"ipv6",input:n.value,inst:t,continue:!e.abort})}}}),fb=C("$ZodCIDRv4",(t,e)=>{e.pattern??(e.pattern=uv),Re.init(t,e)}),mb=C("$ZodCIDRv6",(t,e)=>{e.pattern??(e.pattern=hv),Re.init(t,e),t._zod.check=n=>{let[r,o]=n.value.split("/");try{if(!o)throw new Error;let i=Number(o);if(`${i}`!==o)throw new Error;if(i<0||i>128)throw new Error;new URL(`http://[${r}]`)}catch{n.issues.push({code:"invalid_format",format:"cidrv6",input:n.value,inst:t,continue:!e.abort})}}});function gb(t){if(t==="")return!0;if(t.length%4!==0)return!1;try{return atob(t),!0}catch{return!1}}var vb=C("$ZodBase64",(t,e)=>{e.pattern??(e.pattern=pv),Re.init(t,e),t._zod.onattach.push(n=>{n._zod.bag.contentEncoding="base64"}),t._zod.check=n=>{gb(n.value)||n.issues.push({code:"invalid_format",format:"base64",input:n.value,inst:t,continue:!e.abort})}});function K0(t){if(!eh.test(t))return!1;let e=t.replace(/[-_]/g,r=>r==="-"?"+":"/"),n=e.padEnd(Math.ceil(e.length/4)*4,"=");return gb(n)}var bb=C("$ZodBase64URL",(t,e)=>{e.pattern??(e.pattern=eh),Re.init(t,e),t._zod.onattach.push(n=>{n._zod.bag.contentEncoding="base64url"}),t._zod.check=n=>{K0(n.value)||n.issues.push({code:"invalid_format",format:"base64url",input:n.value,inst:t,continue:!e.abort})}}),yb=C("$ZodE164",(t,e)=>{e.pattern??(e.pattern=mv),Re.init(t,e)});function X0(t,e=null){try{let n=t.split(".");if(n.length!==3)return!1;let[r]=n;if(!r)return!1;let o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||e&&(!("alg"in o)||o.alg!==e))}catch{return!1}}var wb=C("$ZodJWT",(t,e)=>{Re.init(t,e),t._zod.check=n=>{X0(n.value,e.alg)||n.issues.push({code:"invalid_format",format:"jwt",input:n.value,inst:t,continue:!e.abort})}});var oh=C("$ZodNumber",(t,e)=>{Te.init(t,e),t._zod.pattern=t._zod.bag.pattern??Tv,t._zod.parse=(n,r)=>{if(e.coerce)try{n.value=Number(n.value)}catch{}let o=n.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return n;let i=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:"Infinity":void 0;return n.issues.push({expected:"number",code:"invalid_type",input:o,inst:t,...i?{received:i}:{}}),n}}),xb=C("$ZodNumber",(t,e)=>{Iv.init(t,e),oh.init(t,e)}),Eb=C("$ZodBoolean",(t,e)=>{Te.init(t,e),t._zod.pattern=_v,t._zod.parse=(n,r)=>{if(e.coerce)try{n.value=!!n.value}catch{}let o=n.value;return typeof o=="boolean"||n.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:t}),n}});var Tb=C("$ZodAny",(t,e)=>{Te.init(t,e),t._zod.parse=n=>n}),_b=C("$ZodUnknown",(t,e)=>{Te.init(t,e),t._zod.parse=n=>n}),Sb=C("$ZodNever",(t,e)=>{Te.init(t,e),t._zod.parse=(n,r)=>(n.issues.push({expected:"never",code:"invalid_type",input:n.value,inst:t}),n)});function Gv(t,e,n){t.issues.length&&e.issues.push(...Zt(n,t.issues)),e.value[n]=t.value}var kb=C("$ZodArray",(t,e)=>{Te.init(t,e),t._zod.parse=(n,r)=>{let o=n.value;if(!Array.isArray(o))return n.issues.push({expected:"array",code:"invalid_type",input:o,inst:t}),n;n.value=Array(o.length);let i=[];for(let s=0;s<o.length;s++){let a=o[s],c=e.element._zod.run({value:a,issues:[]},r);c instanceof Promise?i.push(c.then(l=>Gv(l,n,s))):Gv(c,n,s)}return i.length?Promise.all(i).then(()=>n):n}});function Ys(t,e,n){t.issues.length&&e.issues.push(...Zt(n,t.issues)),e.value[n]=t.value}function Bv(t,e,n,r){t.issues.length?r[n]===void 0?n in r?e.value[n]=void 0:e.value[n]=t.value:e.issues.push(...Zt(n,t.issues)):t.value===void 0?n in r&&(e.value[n]=void 0):e.value[n]=t.value}var Ab=C("$ZodObject",(t,e)=>{Te.init(t,e);let n=Wo(()=>{let u=Object.keys(e.shape);for(let f of u)if(!(e.shape[f]instanceof Te))throw new Error(`Invalid element at key "${f}": expected a Zod schema`);let p=ju(e.shape);return{shape:e.shape,keys:u,keySet:new Set(u),numKeys:u.length,optionalKeys:new Set(p)}});be(t._zod,"propValues",()=>{let u=e.shape,p={};for(let f in u){let g=u[f]._zod;if(g.values){p[f]??(p[f]=new Set);for(let m of g.values)p[f].add(m)}}return p});let r=u=>{let p=new qs(["shape","payload","ctx"]),f=n.value,g=w=>{let P=Zn(w);return`shape[${P}]._zod.run({ value: input[${P}], issues: [] }, ctx)`};p.write("const input = payload.value;");let m=Object.create(null),v=0;for(let w of f.keys)m[w]=`key_${v++}`;p.write("const newResult = {}");for(let w of f.keys)if(f.optionalKeys.has(w)){let P=m[w];p.write(`const ${P} = ${g(w)};`);let F=Zn(w);p.write(`
        if (${P}.issues.length) {
          if (input[${F}] === undefined) {
            if (${F} in input) {
              newResult[${F}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${P}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${F}, ...iss.path] : [${F}],
              }))
            );
          }
        } else if (${P}.value === undefined) {
          if (${F} in input) newResult[${F}] = undefined;
        } else {
          newResult[${F}] = ${P}.value;
        }
        `)}else{let P=m[w];p.write(`const ${P} = ${g(w)};`),p.write(`
          if (${P}.issues.length) payload.issues = payload.issues.concat(${P}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${Zn(w)}, ...iss.path] : [${Zn(w)}]
          })));`),p.write(`newResult[${Zn(w)}] = ${P}.value`)}p.write("payload.value = newResult;"),p.write("return payload;");let T=p.compile();return(w,P)=>T(u,w,P)},o,i=Gr,s=!Gs.jitless,c=s&&Bu.value,l=e.catchall,d;t._zod.parse=(u,p)=>{d??(d=n.value);let f=u.value;if(!i(f))return u.issues.push({expected:"object",code:"invalid_type",input:f,inst:t}),u;let g=[];if(s&&c&&p?.async===!1&&p.jitless!==!0)o||(o=r(e.shape)),u=o(u,p);else{u.value={};let P=d.shape;for(let F of d.keys){let y=P[F],E=y._zod.run({value:f[F],issues:[]},p),k=y._zod.optin==="optional"&&y._zod.optout==="optional";E instanceof Promise?g.push(E.then(b=>k?Bv(b,u,F,f):Ys(b,u,F))):k?Bv(E,u,F,f):Ys(E,u,F)}}if(!l)return g.length?Promise.all(g).then(()=>u):u;let m=[],v=d.keySet,T=l._zod,w=T.def.type;for(let P of Object.keys(f)){if(v.has(P))continue;if(w==="never"){m.push(P);continue}let F=T.run({value:f[P],issues:[]},p);F instanceof Promise?g.push(F.then(y=>Ys(y,u,P))):Ys(F,u,P)}return m.length&&u.issues.push({code:"unrecognized_keys",keys:m,input:f,inst:t}),g.length?Promise.all(g).then(()=>u):u}});function Vv(t,e,n,r){for(let o of t)if(o.issues.length===0)return e.value=o.value,e;return e.issues.push({code:"invalid_union",input:e.value,inst:n,errors:t.map(o=>o.issues.map(i=>At(i,r,rt())))}),e}var ih=C("$ZodUnion",(t,e)=>{Te.init(t,e),be(t._zod,"optin",()=>e.options.some(n=>n._zod.optin==="optional")?"optional":void 0),be(t._zod,"optout",()=>e.options.some(n=>n._zod.optout==="optional")?"optional":void 0),be(t._zod,"values",()=>{if(e.options.every(n=>n._zod.values))return new Set(e.options.flatMap(n=>Array.from(n._zod.values)))}),be(t._zod,"pattern",()=>{if(e.options.every(n=>n._zod.pattern)){let n=e.options.map(r=>r._zod.pattern);return new RegExp(`^(${n.map(r=>Yo(r.source)).join("|")})$`)}}),t._zod.parse=(n,r)=>{let o=!1,i=[];for(let s of e.options){let a=s._zod.run({value:n.value,issues:[]},r);if(a instanceof Promise)i.push(a),o=!0;else{if(a.issues.length===0)return a;i.push(a)}}return o?Promise.all(i).then(s=>Vv(s,n,t,r)):Vv(i,n,t,r)}}),Rb=C("$ZodDiscriminatedUnion",(t,e)=>{ih.init(t,e);let n=t._zod.parse;be(t._zod,"propValues",()=>{let o={};for(let i of e.options){let s=i._zod.propValues;if(!s||Object.keys(s).length===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(i)}"`);for(let[a,c]of Object.entries(s)){o[a]||(o[a]=new Set);for(let l of c)o[a].add(l)}}return o});let r=Wo(()=>{let o=e.options,i=new Map;for(let s of o){let a=s._zod.propValues[e.discriminator];if(!a||a.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(s)}"`);for(let c of a){if(i.has(c))throw new Error(`Duplicate discriminator value "${String(c)}"`);i.set(c,s)}}return i});t._zod.parse=(o,i)=>{let s=o.value;if(!Gr(s))return o.issues.push({code:"invalid_type",expected:"object",input:s,inst:t}),o;let a=r.value.get(s?.[e.discriminator]);return a?a._zod.run(o,i):e.unionFallback?n(o,i):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",input:s,path:[e.discriminator],inst:t}),o)}}),Ib=C("$ZodIntersection",(t,e)=>{Te.init(t,e),t._zod.parse=(n,r)=>{let o=n.value,i=e.left._zod.run({value:o,issues:[]},r),s=e.right._zod.run({value:o,issues:[]},r);return i instanceof Promise||s instanceof Promise?Promise.all([i,s]).then(([c,l])=>jv(n,c,l)):jv(n,i,s)}});function rh(t,e){if(t===e)return{valid:!0,data:t};if(t instanceof Date&&e instanceof Date&&+t==+e)return{valid:!0,data:t};if(Br(t)&&Br(e)){let n=Object.keys(e),r=Object.keys(t).filter(i=>n.indexOf(i)!==-1),o={...t,...e};for(let i of r){let s=rh(t[i],e[i]);if(!s.valid)return{valid:!1,mergeErrorPath:[i,...s.mergeErrorPath]};o[i]=s.data}return{valid:!0,data:o}}if(Array.isArray(t)&&Array.isArray(e)){if(t.length!==e.length)return{valid:!1,mergeErrorPath:[]};let n=[];for(let r=0;r<t.length;r++){let o=t[r],i=e[r],s=rh(o,i);if(!s.valid)return{valid:!1,mergeErrorPath:[r,...s.mergeErrorPath]};n.push(s.data)}return{valid:!0,data:n}}return{valid:!1,mergeErrorPath:[]}}function jv(t,e,n){if(e.issues.length&&t.issues.push(...e.issues),n.issues.length&&t.issues.push(...n.issues),Wn(t))return t;let r=rh(e.value,n.value);if(!r.valid)throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`);return t.value=r.data,t}var Cb=C("$ZodRecord",(t,e)=>{Te.init(t,e),t._zod.parse=(n,r)=>{let o=n.value;if(!Br(o))return n.issues.push({expected:"record",code:"invalid_type",input:o,inst:t}),n;let i=[];if(e.keyType._zod.values){let s=e.keyType._zod.values;n.value={};for(let c of s)if(typeof c=="string"||typeof c=="number"||typeof c=="symbol"){let l=e.valueType._zod.run({value:o[c],issues:[]},r);l instanceof Promise?i.push(l.then(d=>{d.issues.length&&n.issues.push(...Zt(c,d.issues)),n.value[c]=d.value})):(l.issues.length&&n.issues.push(...Zt(c,l.issues)),n.value[c]=l.value)}let a;for(let c in o)s.has(c)||(a=a??[],a.push(c));a&&a.length>0&&n.issues.push({code:"unrecognized_keys",input:o,inst:t,keys:a})}else{n.value={};for(let s of Reflect.ownKeys(o)){if(s==="__proto__")continue;let a=e.keyType._zod.run({value:s,issues:[]},r);if(a instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(a.issues.length){n.issues.push({origin:"record",code:"invalid_key",issues:a.issues.map(l=>At(l,r,rt())),input:s,path:[s],inst:t}),n.value[a.value]=a.value;continue}let c=e.valueType._zod.run({value:o[s],issues:[]},r);c instanceof Promise?i.push(c.then(l=>{l.issues.length&&n.issues.push(...Zt(s,l.issues)),n.value[a.value]=l.value})):(c.issues.length&&n.issues.push(...Zt(s,c.issues)),n.value[a.value]=c.value)}}return i.length?Promise.all(i).then(()=>n):n}});var Nb=C("$ZodEnum",(t,e)=>{Te.init(t,e);let n=$u(e.entries);t._zod.values=new Set(n),t._zod.pattern=new RegExp(`^(${n.filter(r=>Vu.has(typeof r)).map(r=>typeof r=="string"?vn(r):r.toString()).join("|")})$`),t._zod.parse=(r,o)=>{let i=r.value;return t._zod.values.has(i)||r.issues.push({code:"invalid_value",values:n,input:i,inst:t}),r}}),Ob=C("$ZodLiteral",(t,e)=>{Te.init(t,e),t._zod.values=new Set(e.values),t._zod.pattern=new RegExp(`^(${e.values.map(n=>typeof n=="string"?vn(n):n?n.toString():String(n)).join("|")})$`),t._zod.parse=(n,r)=>{let o=n.value;return t._zod.values.has(o)||n.issues.push({code:"invalid_value",values:e.values,input:o,inst:t}),n}});var Mb=C("$ZodTransform",(t,e)=>{Te.init(t,e),t._zod.parse=(n,r)=>{let o=e.transform(n.value,n);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(s=>(n.value=s,n));if(o instanceof Promise)throw new ln;return n.value=o,n}}),Pb=C("$ZodOptional",(t,e)=>{Te.init(t,e),t._zod.optin="optional",t._zod.optout="optional",be(t._zod,"values",()=>e.innerType._zod.values?new Set([...e.innerType._zod.values,void 0]):void 0),be(t._zod,"pattern",()=>{let n=e.innerType._zod.pattern;return n?new RegExp(`^(${Yo(n.source)})?$`):void 0}),t._zod.parse=(n,r)=>e.innerType._zod.optin==="optional"?e.innerType._zod.run(n,r):n.value===void 0?n:e.innerType._zod.run(n,r)}),Lb=C("$ZodNullable",(t,e)=>{Te.init(t,e),be(t._zod,"optin",()=>e.innerType._zod.optin),be(t._zod,"optout",()=>e.innerType._zod.optout),be(t._zod,"pattern",()=>{let n=e.innerType._zod.pattern;return n?new RegExp(`^(${Yo(n.source)}|null)$`):void 0}),be(t._zod,"values",()=>e.innerType._zod.values?new Set([...e.innerType._zod.values,null]):void 0),t._zod.parse=(n,r)=>n.value===null?n:e.innerType._zod.run(n,r)}),zb=C("$ZodDefault",(t,e)=>{Te.init(t,e),t._zod.optin="optional",be(t._zod,"values",()=>e.innerType._zod.values),t._zod.parse=(n,r)=>{if(n.value===void 0)return n.value=e.defaultValue,n;let o=e.innerType._zod.run(n,r);return o instanceof Promise?o.then(i=>Zv(i,e)):Zv(o,e)}});function Zv(t,e){return t.value===void 0&&(t.value=e.defaultValue),t}var Db=C("$ZodPrefault",(t,e)=>{Te.init(t,e),t._zod.optin="optional",be(t._zod,"values",()=>e.innerType._zod.values),t._zod.parse=(n,r)=>(n.value===void 0&&(n.value=e.defaultValue),e.innerType._zod.run(n,r))}),Ub=C("$ZodNonOptional",(t,e)=>{Te.init(t,e),be(t._zod,"values",()=>{let n=e.innerType._zod.values;return n?new Set([...n].filter(r=>r!==void 0)):void 0}),t._zod.parse=(n,r)=>{let o=e.innerType._zod.run(n,r);return o instanceof Promise?o.then(i=>Wv(i,t)):Wv(o,t)}});function Wv(t,e){return!t.issues.length&&t.value===void 0&&t.issues.push({code:"invalid_type",expected:"nonoptional",input:t.value,inst:e}),t}var $b=C("$ZodCatch",(t,e)=>{Te.init(t,e),t._zod.optin="optional",be(t._zod,"optout",()=>e.innerType._zod.optout),be(t._zod,"values",()=>e.innerType._zod.values),t._zod.parse=(n,r)=>{let o=e.innerType._zod.run(n,r);return o instanceof Promise?o.then(i=>(n.value=i.value,i.issues.length&&(n.value=e.catchValue({...n,error:{issues:i.issues.map(s=>At(s,r,rt()))},input:n.value}),n.issues=[]),n)):(n.value=o.value,o.issues.length&&(n.value=e.catchValue({...n,error:{issues:o.issues.map(i=>At(i,r,rt()))},input:n.value}),n.issues=[]),n)}});var Hb=C("$ZodPipe",(t,e)=>{Te.init(t,e),be(t._zod,"values",()=>e.in._zod.values),be(t._zod,"optin",()=>e.in._zod.optin),be(t._zod,"optout",()=>e.out._zod.optout),t._zod.parse=(n,r)=>{let o=e.in._zod.run(n,r);return o instanceof Promise?o.then(i=>qv(i,e,r)):qv(o,e,r)}});function qv(t,e,n){return Wn(t)?t:e.out._zod.run({value:t.value,issues:t.issues},n)}var Fb=C("$ZodReadonly",(t,e)=>{Te.init(t,e),be(t._zod,"propValues",()=>e.innerType._zod.propValues),be(t._zod,"values",()=>e.innerType._zod.values),be(t._zod,"optin",()=>e.innerType._zod.optin),be(t._zod,"optout",()=>e.innerType._zod.optout),t._zod.parse=(n,r)=>{let o=e.innerType._zod.run(n,r);return o instanceof Promise?o.then(Yv):Yv(o)}});function Yv(t){return t.value=Object.freeze(t.value),t}var Gb=C("$ZodLazy",(t,e)=>{Te.init(t,e),be(t._zod,"innerType",()=>e.getter()),be(t._zod,"pattern",()=>t._zod.innerType._zod.pattern),be(t._zod,"propValues",()=>t._zod.innerType._zod.propValues),be(t._zod,"optin",()=>t._zod.innerType._zod.optin),be(t._zod,"optout",()=>t._zod.innerType._zod.optout),t._zod.parse=(n,r)=>t._zod.innerType._zod.run(n,r)}),Bb=C("$ZodCustom",(t,e)=>{st.init(t,e),Te.init(t,e),t._zod.parse=(n,r)=>n,t._zod.check=n=>{let r=n.value,o=e.fn(r);if(o instanceof Promise)return o.then(i=>Kv(i,n,r,t));Kv(o,n,r,t)}});function Kv(t,e,n,r){if(!t){let o={code:"custom",input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),e.issues.push(Wu(o))}}var J0=t=>{let e=typeof t;switch(e){case"number":return Number.isNaN(t)?"NaN":"number";case"object":{if(Array.isArray(t))return"array";if(t===null)return"null";if(Object.getPrototypeOf(t)!==Object.prototype&&t.constructor)return t.constructor.name}}return e},Q0=()=>{let t={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"}};function e(r){return t[r]??null}let n={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",jwt:"JWT",template_literal:"input"};return r=>{switch(r.code){case"invalid_type":return`Invalid input: expected ${r.expected}, received ${J0(r.input)}`;case"invalid_value":return r.values.length===1?`Invalid input: expected ${js(r.values[0])}`:`Invalid option: expected one of ${Bs(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",i=e(r.origin);return i?`Too big: expected ${r.origin??"value"} to have ${o}${r.maximum.toString()} ${i.unit??"elements"}`:`Too big: expected ${r.origin??"value"} to be ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",i=e(r.origin);return i?`Too small: expected ${r.origin} to have ${o}${r.minimum.toString()} ${i.unit}`:`Too small: expected ${r.origin} to be ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Invalid string: must start with "${o.prefix}"`:o.format==="ends_with"?`Invalid string: must end with "${o.suffix}"`:o.format==="includes"?`Invalid string: must include "${o.includes}"`:o.format==="regex"?`Invalid string: must match pattern ${o.pattern}`:`Invalid ${n[o.format]??r.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${r.divisor}`;case"unrecognized_keys":return`Unrecognized key${r.keys.length>1?"s":""}: ${Bs(r.keys,", ")}`;case"invalid_key":return`Invalid key in ${r.origin}`;case"invalid_union":return"Invalid input";case"invalid_element":return`Invalid value in ${r.origin}`;default:return"Invalid input"}}};function Vr(){return{localeError:Q0()}}var sh=class{constructor(){this._map=new Map,this._idmap=new Map}add(e,...n){let r=n[0];if(this._map.set(e,r),r&&typeof r=="object"&&"id"in r){if(this._idmap.has(r.id))throw new Error(`ID ${r.id} already exists in the registry`);this._idmap.set(r.id,e)}return this}clear(){return this._map=new Map,this._idmap=new Map,this}remove(e){let n=this._map.get(e);return n&&typeof n=="object"&&"id"in n&&this._idmap.delete(n.id),this._map.delete(e),this}get(e){let n=e._zod.parent;if(n){let r={...this.get(n)??{}};return delete r.id,{...r,...this._map.get(e)}}return this._map.get(e)}has(e){return this._map.has(e)}};function Vb(){return new sh}var jr=Vb();function jb(t,e){return new t({type:"string",...Q(e)})}function Zb(t,e){return new t({type:"string",format:"email",check:"string_format",abort:!1,...Q(e)})}function ah(t,e){return new t({type:"string",format:"guid",check:"string_format",abort:!1,...Q(e)})}function Wb(t,e){return new t({type:"string",format:"uuid",check:"string_format",abort:!1,...Q(e)})}function qb(t,e){return new t({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...Q(e)})}function Yb(t,e){return new t({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...Q(e)})}function Kb(t,e){return new t({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...Q(e)})}function Xb(t,e){return new t({type:"string",format:"url",check:"string_format",abort:!1,...Q(e)})}function Jb(t,e){return new t({type:"string",format:"emoji",check:"string_format",abort:!1,...Q(e)})}function Qb(t,e){return new t({type:"string",format:"nanoid",check:"string_format",abort:!1,...Q(e)})}function ey(t,e){return new t({type:"string",format:"cuid",check:"string_format",abort:!1,...Q(e)})}function ty(t,e){return new t({type:"string",format:"cuid2",check:"string_format",abort:!1,...Q(e)})}function ny(t,e){return new t({type:"string",format:"ulid",check:"string_format",abort:!1,...Q(e)})}function ry(t,e){return new t({type:"string",format:"xid",check:"string_format",abort:!1,...Q(e)})}function oy(t,e){return new t({type:"string",format:"ksuid",check:"string_format",abort:!1,...Q(e)})}function iy(t,e){return new t({type:"string",format:"ipv4",check:"string_format",abort:!1,...Q(e)})}function sy(t,e){return new t({type:"string",format:"ipv6",check:"string_format",abort:!1,...Q(e)})}function ay(t,e){return new t({type:"string",format:"cidrv4",check:"string_format",abort:!1,...Q(e)})}function ly(t,e){return new t({type:"string",format:"cidrv6",check:"string_format",abort:!1,...Q(e)})}function cy(t,e){return new t({type:"string",format:"base64",check:"string_format",abort:!1,...Q(e)})}function dy(t,e){return new t({type:"string",format:"base64url",check:"string_format",abort:!1,...Q(e)})}function uy(t,e){return new t({type:"string",format:"e164",check:"string_format",abort:!1,...Q(e)})}function hy(t,e){return new t({type:"string",format:"jwt",check:"string_format",abort:!1,...Q(e)})}function py(t,e){return new t({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...Q(e)})}function fy(t,e){return new t({type:"string",format:"date",check:"string_format",...Q(e)})}function my(t,e){return new t({type:"string",format:"time",check:"string_format",precision:null,...Q(e)})}function gy(t,e){return new t({type:"string",format:"duration",check:"string_format",...Q(e)})}function vy(t,e){return new t({type:"number",check:"number_format",abort:!1,format:"safeint",...Q(e)})}function by(t,e){return new t({type:"boolean",...Q(e)})}function yy(t){return new t({type:"any"})}function wy(t){return new t({type:"unknown"})}function xy(t,e){return new t({type:"never",...Q(e)})}function Xs(t,e){return new th({check:"less_than",...Q(e),value:t,inclusive:!1})}function Jo(t,e){return new th({check:"less_than",...Q(e),value:t,inclusive:!0})}function Js(t,e){return new nh({check:"greater_than",...Q(e),value:t,inclusive:!1})}function Qo(t,e){return new nh({check:"greater_than",...Q(e),value:t,inclusive:!0})}function Qs(t,e){return new Rv({check:"multiple_of",...Q(e),value:t})}function ea(t,e){return new Cv({check:"max_length",...Q(e),maximum:t})}function Zr(t,e){return new Nv({check:"min_length",...Q(e),minimum:t})}function ta(t,e){return new Ov({check:"length_equals",...Q(e),length:t})}function lh(t,e){return new Mv({check:"string_format",format:"regex",...Q(e),pattern:t})}function ch(t){return new Pv({check:"string_format",format:"lowercase",...Q(t)})}function dh(t){return new Lv({check:"string_format",format:"uppercase",...Q(t)})}function uh(t,e){return new zv({check:"string_format",format:"includes",...Q(e),includes:t})}function hh(t,e){return new Dv({check:"string_format",format:"starts_with",...Q(e),prefix:t})}function ph(t,e){return new Uv({check:"string_format",format:"ends_with",...Q(e),suffix:t})}function qn(t){return new $v({check:"overwrite",tx:t})}function fh(t){return qn(e=>e.normalize(t))}function mh(){return qn(t=>t.trim())}function gh(){return qn(t=>t.toLowerCase())}function vh(){return qn(t=>t.toUpperCase())}function Ey(t,e,n){return new t({type:"array",element:e,...Q(n)})}function Ty(t,e,n){let r=Q(n);return r.abort??(r.abort=!0),new t({type:"custom",check:"custom",fn:e,...r})}function _y(t,e,n){return new t({type:"custom",check:"custom",fn:e,...Q(n)})}var sA=C("ZodISODateTime",(t,e)=>{lb.init(t,e),Pe.init(t,e)});function Sy(t){return py(sA,t)}var aA=C("ZodISODate",(t,e)=>{cb.init(t,e),Pe.init(t,e)});function ky(t){return fy(aA,t)}var lA=C("ZodISOTime",(t,e)=>{db.init(t,e),Pe.init(t,e)});function Ay(t){return my(lA,t)}var cA=C("ZodISODuration",(t,e)=>{ub.init(t,e),Pe.init(t,e)});function Ry(t){return gy(cA,t)}var Cy=(t,e)=>{Zs.init(t,e),t.name="ZodError",Object.defineProperties(t,{format:{value:n=>Ku(t,n)},flatten:{value:n=>Yu(t,n)},addIssue:{value:n=>t.issues.push(n)},addIssues:{value:n=>t.issues.push(...n)},isEmpty:{get(){return t.issues.length===0}}})},GH=C("ZodError",Cy),ti=C("ZodError",Cy,{Parent:Error});var Ny=Yg(ti),Oy=Kg(ti),My=Xu(ti),Py=Ju(ti);var Le=C("ZodType",(t,e)=>(Te.init(t,e),t.def=e,Object.defineProperty(t,"_def",{value:e}),t.check=(...n)=>t.clone({...e,checks:[...e.checks??[],...n.map(r=>typeof r=="function"?{_zod:{check:r,def:{check:"custom"},onattach:[]}}:r)]}),t.clone=(n,r)=>kt(t,n,r),t.brand=()=>t,t.register=((n,r)=>(n.add(t,r),t)),t.parse=(n,r)=>Ny(t,n,r,{callee:t.parse}),t.safeParse=(n,r)=>My(t,n,r),t.parseAsync=async(n,r)=>Oy(t,n,r,{callee:t.parseAsync}),t.safeParseAsync=async(n,r)=>Py(t,n,r),t.spa=t.safeParseAsync,t.refine=(n,r)=>t.check(YA(n,r)),t.superRefine=n=>t.check(KA(n)),t.overwrite=n=>t.check(qn(n)),t.optional=()=>zy(t),t.nullable=()=>Dy(t),t.nullish=()=>zy(Dy(t)),t.nonoptional=n=>jA(t,n),t.array=()=>qe(t),t.or=n=>ni([t,n]),t.and=n=>$A(t,n),t.transform=n=>Uy(t,FA(n)),t.default=n=>GA(t,n),t.prefault=n=>VA(t,n),t.catch=n=>ZA(t,n),t.pipe=n=>Uy(t,n),t.readonly=()=>WA(t),t.describe=n=>{let r=t.clone();return jr.add(r,{description:n}),r},Object.defineProperty(t,"description",{get(){return jr.get(t)?.description},configurable:!0}),t.meta=(...n)=>{if(n.length===0)return jr.get(t);let r=t.clone();return jr.add(r,n[0]),r},t.isOptional=()=>t.safeParse(void 0).success,t.isNullable=()=>t.safeParse(null).success,t)),$y=C("_ZodString",(t,e)=>{Ks.init(t,e),Le.init(t,e);let n=t._zod.bag;t.format=n.format??null,t.minLength=n.minimum??null,t.maxLength=n.maximum??null,t.regex=(...r)=>t.check(lh(...r)),t.includes=(...r)=>t.check(uh(...r)),t.startsWith=(...r)=>t.check(hh(...r)),t.endsWith=(...r)=>t.check(ph(...r)),t.min=(...r)=>t.check(Zr(...r)),t.max=(...r)=>t.check(ea(...r)),t.length=(...r)=>t.check(ta(...r)),t.nonempty=(...r)=>t.check(Zr(1,...r)),t.lowercase=r=>t.check(ch(r)),t.uppercase=r=>t.check(dh(r)),t.trim=()=>t.check(mh()),t.normalize=(...r)=>t.check(fh(...r)),t.toLowerCase=()=>t.check(gh()),t.toUpperCase=()=>t.check(vh())}),hA=C("ZodString",(t,e)=>{Ks.init(t,e),$y.init(t,e),t.email=n=>t.check(Zb(pA,n)),t.url=n=>t.check(Xb(fA,n)),t.jwt=n=>t.check(hy(IA,n)),t.emoji=n=>t.check(Jb(mA,n)),t.guid=n=>t.check(ah(Ly,n)),t.uuid=n=>t.check(Wb(na,n)),t.uuidv4=n=>t.check(qb(na,n)),t.uuidv6=n=>t.check(Yb(na,n)),t.uuidv7=n=>t.check(Kb(na,n)),t.nanoid=n=>t.check(Qb(gA,n)),t.guid=n=>t.check(ah(Ly,n)),t.cuid=n=>t.check(ey(vA,n)),t.cuid2=n=>t.check(ty(bA,n)),t.ulid=n=>t.check(ny(yA,n)),t.base64=n=>t.check(cy(kA,n)),t.base64url=n=>t.check(dy(AA,n)),t.xid=n=>t.check(ry(wA,n)),t.ksuid=n=>t.check(oy(xA,n)),t.ipv4=n=>t.check(iy(EA,n)),t.ipv6=n=>t.check(sy(TA,n)),t.cidrv4=n=>t.check(ay(_A,n)),t.cidrv6=n=>t.check(ly(SA,n)),t.e164=n=>t.check(uy(RA,n)),t.datetime=n=>t.check(Sy(n)),t.date=n=>t.check(ky(n)),t.time=n=>t.check(Ay(n)),t.duration=n=>t.check(Ry(n))});function I(t){return jb(hA,t)}var Pe=C("ZodStringFormat",(t,e)=>{Re.init(t,e),$y.init(t,e)}),pA=C("ZodEmail",(t,e)=>{Qv.init(t,e),Pe.init(t,e)});var Ly=C("ZodGUID",(t,e)=>{Xv.init(t,e),Pe.init(t,e)});var na=C("ZodUUID",(t,e)=>{Jv.init(t,e),Pe.init(t,e)});var fA=C("ZodURL",(t,e)=>{eb.init(t,e),Pe.init(t,e)});var mA=C("ZodEmoji",(t,e)=>{tb.init(t,e),Pe.init(t,e)});var gA=C("ZodNanoID",(t,e)=>{nb.init(t,e),Pe.init(t,e)});var vA=C("ZodCUID",(t,e)=>{rb.init(t,e),Pe.init(t,e)});var bA=C("ZodCUID2",(t,e)=>{ob.init(t,e),Pe.init(t,e)});var yA=C("ZodULID",(t,e)=>{ib.init(t,e),Pe.init(t,e)});var wA=C("ZodXID",(t,e)=>{sb.init(t,e),Pe.init(t,e)});var xA=C("ZodKSUID",(t,e)=>{ab.init(t,e),Pe.init(t,e)});var EA=C("ZodIPv4",(t,e)=>{hb.init(t,e),Pe.init(t,e)});var TA=C("ZodIPv6",(t,e)=>{pb.init(t,e),Pe.init(t,e)});var _A=C("ZodCIDRv4",(t,e)=>{fb.init(t,e),Pe.init(t,e)});var SA=C("ZodCIDRv6",(t,e)=>{mb.init(t,e),Pe.init(t,e)});var kA=C("ZodBase64",(t,e)=>{vb.init(t,e),Pe.init(t,e)});var AA=C("ZodBase64URL",(t,e)=>{bb.init(t,e),Pe.init(t,e)});var RA=C("ZodE164",(t,e)=>{yb.init(t,e),Pe.init(t,e)});var IA=C("ZodJWT",(t,e)=>{wb.init(t,e),Pe.init(t,e)});var CA=C("ZodNumber",(t,e)=>{oh.init(t,e),Le.init(t,e),t.gt=(r,o)=>t.check(Js(r,o)),t.gte=(r,o)=>t.check(Qo(r,o)),t.min=(r,o)=>t.check(Qo(r,o)),t.lt=(r,o)=>t.check(Xs(r,o)),t.lte=(r,o)=>t.check(Jo(r,o)),t.max=(r,o)=>t.check(Jo(r,o)),t.int=r=>t.check(oe(r)),t.safe=r=>t.check(oe(r)),t.positive=r=>t.check(Js(0,r)),t.nonnegative=r=>t.check(Qo(0,r)),t.negative=r=>t.check(Xs(0,r)),t.nonpositive=r=>t.check(Jo(0,r)),t.multipleOf=(r,o)=>t.check(Qs(r,o)),t.step=(r,o)=>t.check(Qs(r,o)),t.finite=()=>t;let n=t._zod.bag;t.minValue=Math.max(n.minimum??Number.NEGATIVE_INFINITY,n.exclusiveMinimum??Number.NEGATIVE_INFINITY)??null,t.maxValue=Math.min(n.maximum??Number.POSITIVE_INFINITY,n.exclusiveMaximum??Number.POSITIVE_INFINITY)??null,t.isInt=(n.format??"").includes("int")||Number.isSafeInteger(n.multipleOf??.5),t.isFinite=!0,t.format=n.format??null});var NA=C("ZodNumberFormat",(t,e)=>{xb.init(t,e),CA.init(t,e)});function oe(t){return vy(NA,t)}var OA=C("ZodBoolean",(t,e)=>{Eb.init(t,e),Le.init(t,e)});function de(t){return by(OA,t)}var MA=C("ZodAny",(t,e)=>{Tb.init(t,e),Le.init(t,e)});function ee(){return yy(MA)}var PA=C("ZodUnknown",(t,e)=>{_b.init(t,e),Le.init(t,e)});function bh(){return wy(PA)}var LA=C("ZodNever",(t,e)=>{Sb.init(t,e),Le.init(t,e)});function zA(t){return xy(LA,t)}var ra=C("ZodArray",(t,e)=>{kb.init(t,e),Le.init(t,e),t.element=e.element,t.min=(n,r)=>t.check(Zr(n,r)),t.nonempty=n=>t.check(Zr(1,n)),t.max=(n,r)=>t.check(ea(n,r)),t.length=(n,r)=>t.check(ta(n,r)),t.unwrap=()=>t.element});function qe(t,e){return Ey(ra,t,e)}var Wr=C("ZodObject",(t,e)=>{Ab.init(t,e),Le.init(t,e),ye.defineLazy(t,"shape",()=>e.shape),t.keyof=()=>Yn(Object.keys(t._zod.def.shape)),t.catchall=n=>t.clone({...t._zod.def,catchall:n}),t.passthrough=()=>t.clone({...t._zod.def,catchall:bh()}),t.loose=()=>t.clone({...t._zod.def,catchall:bh()}),t.strict=()=>t.clone({...t._zod.def,catchall:zA()}),t.strip=()=>t.clone({...t._zod.def,catchall:void 0}),t.extend=n=>ye.extend(t,n),t.merge=n=>ye.merge(t,n),t.pick=n=>ye.pick(t,n),t.omit=n=>ye.omit(t,n),t.partial=(...n)=>ye.partial(ia,t,n[0]),t.required=(...n)=>ye.required(Fy,t,n[0])});function $(t,e){return new Wr({type:"object",get shape(){return ye.assignProp(this,"shape",{...t}),this.shape},catchall:bh(),...ye.normalizeParams(e)})}var oa=C("ZodUnion",(t,e)=>{ih.init(t,e),Le.init(t,e),t.options=e.options});function ni(t,e){return new oa({type:"union",options:t,...ye.normalizeParams(e)})}var DA=C("ZodDiscriminatedUnion",(t,e)=>{oa.init(t,e),Rb.init(t,e)});function bn(t,e,n){return new DA({type:"union",options:e,discriminator:t,...ye.normalizeParams(n)})}var UA=C("ZodIntersection",(t,e)=>{Ib.init(t,e),Le.init(t,e)});function $A(t,e){return new UA({type:"intersection",left:t,right:e})}var Hy=C("ZodRecord",(t,e)=>{Cb.init(t,e),Le.init(t,e),t.keyType=e.keyType,t.valueType=e.valueType});var yh=C("ZodEnum",(t,e)=>{Nb.init(t,e),Le.init(t,e),t.enum=e.entries,t.options=Object.values(e.entries);let n=new Set(Object.keys(e.entries));t.extract=(r,o)=>{let i={};for(let s of r)if(n.has(s))i[s]=e.entries[s];else throw new Error(`Key ${s} not found in enum`);return new yh({...e,checks:[],...ye.normalizeParams(o),entries:i})},t.exclude=(r,o)=>{let i={...e.entries};for(let s of r)if(n.has(s))delete i[s];else throw new Error(`Key ${s} not found in enum`);return new yh({...e,checks:[],...ye.normalizeParams(o),entries:i})}});function Yn(t,e){let n=Array.isArray(t)?Object.fromEntries(t.map(r=>[r,r])):t;return new yh({type:"enum",entries:n,...ye.normalizeParams(e)})}var wh=C("ZodLiteral",(t,e)=>{Ob.init(t,e),Le.init(t,e),t.values=new Set(e.values),Object.defineProperty(t,"value",{get(){if(e.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return e.values[0]}})});function W(t,e){return new wh({type:"literal",values:Array.isArray(t)?t:[t],...ye.normalizeParams(e)})}var HA=C("ZodTransform",(t,e)=>{Mb.init(t,e),Le.init(t,e),t._zod.parse=(n,r)=>{n.addIssue=i=>{if(typeof i=="string")n.issues.push(ye.issue(i,n.value,e));else{let s=i;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),s.input??(s.input=n.value),s.inst??(s.inst=t),s.continue??(s.continue=!0),n.issues.push(ye.issue(s))}};let o=e.transform(n.value,n);return o instanceof Promise?o.then(i=>(n.value=i,n)):(n.value=o,n)}});function FA(t){return new HA({type:"transform",transform:t})}var ia=C("ZodOptional",(t,e)=>{Pb.init(t,e),Le.init(t,e),t.unwrap=()=>t._zod.def.innerType});function zy(t){return new ia({type:"optional",innerType:t})}var xh=C("ZodNullable",(t,e)=>{Lb.init(t,e),Le.init(t,e),t.unwrap=()=>t._zod.def.innerType});function Dy(t){return new xh({type:"nullable",innerType:t})}var Eh=C("ZodDefault",(t,e)=>{zb.init(t,e),Le.init(t,e),t.unwrap=()=>t._zod.def.innerType,t.removeDefault=t.unwrap});function GA(t,e){return new Eh({type:"default",innerType:t,get defaultValue(){return typeof e=="function"?e():e}})}var BA=C("ZodPrefault",(t,e)=>{Db.init(t,e),Le.init(t,e),t.unwrap=()=>t._zod.def.innerType});function VA(t,e){return new BA({type:"prefault",innerType:t,get defaultValue(){return typeof e=="function"?e():e}})}var Fy=C("ZodNonOptional",(t,e)=>{Ub.init(t,e),Le.init(t,e),t.unwrap=()=>t._zod.def.innerType});function jA(t,e){return new Fy({type:"nonoptional",innerType:t,...ye.normalizeParams(e)})}var Th=C("ZodCatch",(t,e)=>{$b.init(t,e),Le.init(t,e),t.unwrap=()=>t._zod.def.innerType,t.removeCatch=t.unwrap});function ZA(t,e){return new Th({type:"catch",innerType:t,catchValue:typeof e=="function"?e:()=>e})}var _h=C("ZodPipe",(t,e)=>{Hb.init(t,e),Le.init(t,e),t.in=e.in,t.out=e.out});function Uy(t,e){return new _h({type:"pipe",in:t,out:e})}var Sh=C("ZodReadonly",(t,e)=>{Fb.init(t,e),Le.init(t,e)});function WA(t){return new Sh({type:"readonly",innerType:t})}var Gy=C("ZodLazy",(t,e)=>{Gb.init(t,e),Le.init(t,e),t.unwrap=()=>t._zod.def.getter()});var By=C("ZodCustom",(t,e)=>{Bb.init(t,e),Le.init(t,e)});function qA(t){let e=new st({check:"custom"});return e._zod.check=t,e}function qr(t,e){return Ty(By,t??(()=>!0),e)}function YA(t,e={}){return _y(By,t,e)}function KA(t){let e=qA(n=>(n.addIssue=r=>{if(typeof r=="string")n.issues.push(ye.issue(r,n.value,e._zod.def));else{let o=r;o.fatal&&(o.continue=!1),o.code??(o.code="custom"),o.input??(o.input=n.value),o.inst??(o.inst=e),o.continue??(o.continue=!e._zod.def.abort),n.issues.push(ye.issue(o))}},t(n.value,n)));return e}rt(Vr());var JA=Yn(x),te=qr(t=>typeof t=="object"&&t!==null&&!Array.isArray(t)),ce=I(),Vy=Yn(["developer","system","assistant","user"]),QA=$({type:W(x.TEXT_MESSAGE_START),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I(),role:Vy.optional(),name:I().optional()}),eR=$({type:W(x.TEXT_MESSAGE_CONTENT),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I(),delta:I()}),tR=$({type:W(x.TEXT_MESSAGE_END),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I()}),kh=$({type:W(x.TEXT_MESSAGE_CHUNK),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I().optional(),role:Vy.optional(),delta:I().optional(),name:I().optional()}),nR=$({type:W(x.TOOL_CALL_START),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),toolCallId:I(),toolCallName:I(),parentMessageId:I().optional()}),rR=$({type:W(x.TOOL_CALL_ARGS),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),toolCallId:I(),delta:I()}),oR=$({type:W(x.TOOL_CALL_END),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),toolCallId:I()}),Ah=$({type:W(x.TOOL_CALL_CHUNK),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),toolCallId:I().optional(),toolCallName:I().optional(),parentMessageId:I().optional(),delta:I().optional()}),iR=$({type:W("text"),id:I().optional(),text:I(),metadata:ee().refine(t=>t!==null).optional()}),sR=$({type:W("data"),value:I(),mimeType:I()}),aR=$({type:W("url"),value:I(),mimeType:I().optional()}),lR=$({type:W("file"),value:I(),provider:I().optional(),mimeType:I().optional()}),sa=bn("type",[sR,aR,lR]),cR=$({type:W("image"),id:I().optional(),source:sa,metadata:ee().refine(t=>t!==null).optional()}),dR=$({type:W("audio"),id:I().optional(),source:sa,metadata:ee().refine(t=>t!==null).optional()}),uR=$({type:W("video"),id:I().optional(),source:sa,metadata:ee().refine(t=>t!==null).optional()}),hR=$({type:W("document"),id:I().optional(),source:sa,metadata:ee().refine(t=>t!==null).optional()}),Rh=bn("type",[iR,cR,dR,uR,hR]),pR=$({type:W(x.TOOL_CALL_RESULT),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I(),toolCallId:I(),content:ni([I(),qe(Rh)]),role:W("tool").optional()}),jy=ee(),fR=$({type:W(x.STATE_SNAPSHOT),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),snapshot:jy.refine(t=>t!==void 0)}),yn=I().regex(new RegExp("^(/([^/~]|~[01])*)*$")),mR=$({op:W("add"),path:yn,value:ee().refine(t=>t!==void 0)}).meta({specOpen:!0}),gR=$({op:W("remove"),path:yn}).meta({specOpen:!0}),vR=$({op:W("replace"),path:yn,value:ee().refine(t=>t!==void 0)}).meta({specOpen:!0}),bR=$({op:W("move"),from:yn,path:yn}).meta({specOpen:!0}),yR=$({op:W("copy"),from:yn,path:yn}).meta({specOpen:!0}),wR=$({op:W("test"),path:yn,value:ee().refine(t=>t!==void 0)}).meta({specOpen:!0}),xR=bn("op",[mR,gR,vR,bR,yR,wR]),Zy=qe(xR),ER=$({type:W(x.STATE_DELTA),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),delta:Zy}),TR=$({subagentRunId:ce.optional(),id:I(),role:W("developer"),name:I().optional(),encryptedValue:I().optional(),metadata:te.optional(),content:I()}),_R=$({subagentRunId:ce.optional(),id:I(),role:W("system"),name:I().optional(),encryptedValue:I().optional(),metadata:te.optional(),content:I()}),SR=$({name:I(),arguments:I()}),kR=$({id:I(),type:W("function"),function:SR,encryptedValue:I().optional(),metadata:te.optional()}),AR=$({subagentRunId:ce.optional(),id:I(),role:W("assistant"),name:I().optional(),encryptedValue:I().optional(),metadata:te.optional(),content:I().optional(),toolCalls:qe(kR).optional()}),RR=$({subagentRunId:ce.optional(),id:I(),role:W("user"),name:I().optional(),encryptedValue:I().optional(),metadata:te.optional(),content:ni([I(),qe(Rh)])}),IR=$({subagentRunId:ce.optional(),id:I(),role:W("tool"),content:ni([I(),qe(Rh)]),toolCallId:I(),error:I().optional(),encryptedValue:I().optional(),metadata:te.optional()}),CR=$({subagentRunId:ce.optional(),id:I(),role:W("activity"),activityType:I(),content:qr(t=>typeof t=="object"&&t!==null&&!Array.isArray(t)),metadata:te.optional()}),NR=$({subagentRunId:ce.optional(),id:I(),role:W("reasoning"),content:I(),encryptedValue:I().optional(),metadata:te.optional()}),Wy=bn("role",[TR,_R,AR,RR,IR,CR,NR]),OR=$({type:W(x.MESSAGES_SNAPSHOT),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),messages:qe(Wy)}),MR=$({type:W(x.ACTIVITY_SNAPSHOT),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I(),activityType:I(),content:qr(t=>typeof t=="object"&&t!==null&&!Array.isArray(t)),replace:de().optional()}),PR=$({type:W(x.ACTIVITY_DELTA),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I(),activityType:I(),patch:Zy}),LR=$({type:W(x.RAW),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),event:ee().refine(t=>t!==void 0),source:I().optional()}),zR=$({type:W(x.CUSTOM),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),name:I(),value:ee().refine(t=>t!==void 0)}),qy=$({name:I(),description:I(),parameters:ee().refine(t=>t!==null).optional(),metadata:te.optional()}),DR=$({description:I(),value:I()}),UR=$({interruptId:I(),status:Yn(["resolved","cancelled"]),payload:ee().refine(t=>t!==null).optional(),metadata:te.optional()}),aa=$({threadId:I(),runId:I(),protocolVersion:I().optional(),parentRunId:I().optional(),state:jy.refine(t=>t!==null).nullable().transform(t=>t??void 0).optional(),messages:qe(Wy),tools:qe(qy).default(()=>[]),context:qe(DR).default(()=>[]),forwardedProps:ee().refine(t=>t!==null).optional(),resume:qe(UR).optional()}),$R=$({type:W(x.RUN_STARTED),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),threadId:I(),runId:I(),protocolVersion:I().optional(),parentRunId:I().optional(),input:aa.optional()}),HR=$({type:W("success"),pendingToolCallIds:qe(I()).optional()}),FR=$({subagentRunId:ce.optional(),id:I(),reason:I(),message:I().optional(),toolCallId:I().optional(),responseSchema:qr(t=>typeof t=="object"&&t!==null&&!Array.isArray(t)).optional(),expiresAt:I().optional(),metadata:te.optional()}),GR=$({type:W("interrupt"),interrupts:qe(FR).min(1)}),BR=$({type:W("cancelled")}),VR=bn("type",[HR,GR,BR]),Yy=$({provider:I().optional(),model:I().optional(),inputTokens:oe().min(0).max(9007199254740991).optional(),outputTokens:oe().min(0).max(9007199254740991).optional(),totalTokens:oe().min(0).max(9007199254740991).optional(),reasoningTokens:oe().min(0).max(9007199254740991).optional(),cachedInputTokens:oe().min(0).max(9007199254740991).optional(),cacheWriteInputTokens:oe().min(0).max(9007199254740991).optional()}),jR=$({type:W(x.RUN_FINISHED),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),threadId:I(),runId:I(),result:ee().refine(t=>t!==null).optional(),outcome:VR.optional(),usage:qe(Yy).optional()}),ZR=$({type:W(x.RUN_ERROR),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),message:I(),code:I().optional(),usage:qe(Yy).optional()}),WR=$({type:W(x.STEP_STARTED),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),stepName:I()}),qR=$({type:W(x.STEP_FINISHED),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),stepName:I()}),YR=$({type:W(x.REASONING_START),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I()}),KR=$({type:W(x.REASONING_MESSAGE_START),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I(),role:W("reasoning")}),XR=$({type:W(x.REASONING_MESSAGE_CONTENT),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I(),delta:I()}),JR=$({type:W(x.REASONING_MESSAGE_END),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I()}),Ih=$({type:W(x.REASONING_MESSAGE_CHUNK),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I().optional(),delta:I().optional()}),QR=$({type:W(x.REASONING_END),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),messageId:I()}),eI=Yn(["tool-call","message"]),tI=$({type:W(x.REASONING_ENCRYPTED_VALUE),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce.optional(),subtype:eI,entityId:I(),encryptedValue:I()}),nI=$({type:W(x.SUBAGENT_STARTED),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce,name:I(),description:I().optional(),parentSubagentRunId:ce.optional(),parentToolCallId:I().optional(),parentMessageId:I().optional()}),rI=$({type:W("success")}),oI=$({type:W("suspended"),interruptIds:qe(I()).optional()}),iI=bn("type",[rI,oI]),sI=$({type:W(x.SUBAGENT_FINISHED),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce,result:ee().refine(t=>t!==null).optional(),outcome:iI.optional()}),aI=$({type:W(x.SUBAGENT_ERROR),timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional(),subagentRunId:ce,message:I(),code:I().optional()}),Ch=bn("type",[QA,eR,tR,kh,nR,rR,oR,Ah,pR,fR,ER,OR,MR,PR,LR,zR,$R,jR,ZR,WR,qR,YR,KR,XR,JR,Ih,QR,tI,nI,sI,aI]),V3=Yn(["developer","system","assistant","user","tool","activity","reasoning"]),lI=$({name:I(),description:I().optional()}),cI=$({name:I().optional(),type:I().optional(),description:I().optional(),version:I().optional(),provider:I().optional(),documentationUrl:I().optional(),metadata:te.optional()}),dI=$({streaming:de().optional(),websocket:de().optional(),httpBinary:de().optional(),pushNotifications:de().optional(),resumable:de().optional()}),uI=$({supported:de().optional(),items:qe(qy).optional(),parallelCalls:de().optional(),clientProvided:de().optional()}),hI=$({structuredOutput:de().optional(),supportedMimeTypes:qe(I()).optional()}),pI=$({snapshots:de().optional(),deltas:de().optional(),memory:de().optional(),persistentState:de().optional()}),fI=$({supported:de().optional(),delegation:de().optional(),handoffs:de().optional(),subagents:qe(lI).optional()}),mI=$({supported:de().optional(),streaming:de().optional(),encrypted:de().optional()}),gI=$({image:de().optional(),audio:de().optional(),video:de().optional(),pdf:de().optional(),file:de().optional()}),vI=$({image:de().optional(),audio:de().optional()}),bI=$({input:gI.optional(),output:vI.optional()}),yI=$({codeExecution:de().optional(),sandboxed:de().optional(),maxIterations:oe().min(0).max(9007199254740991).optional(),maxExecutionTime:oe().min(0).max(9007199254740991).optional()}),wI=$({supported:de().optional(),approvals:de().optional(),interventions:de().optional(),feedback:de().optional(),interrupts:de().optional(),approveWithEdits:de().optional()}),j3=$({identity:cI.optional(),transport:dI.optional(),tools:uI.optional(),output:hI.optional(),state:pI.optional(),multiAgent:fI.optional(),reasoning:mI.optional(),multimodal:bI.optional(),execution:yI.optional(),humanInTheLoop:wI.optional(),custom:qr(t=>typeof t=="object"&&t!==null&&!Array.isArray(t)).optional()}),Z3=$({subagentRunId:ce.optional()}),W3=$({type:JA,timestamp:oe().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:ee().refine(t=>t!==null).optional(),metadata:te.optional()}),q3=$({subagentRunId:ce.optional(),id:I(),role:I(),name:I().optional(),encryptedValue:I().optional(),metadata:te.optional()}),Y3=te.optional();rt(Vr());function Xy(){let t=this.buf,e=this.pos,n=0,r=0;for(let i=0;i<28;i+=7){let s=t[e++];if(n|=(s&127)<<i,(s&128)==0){this.pos=e,this.assertBounds(),this.varint64Lo=n,this.varint64Hi=r;return}}let o=t[e++];if(n|=(o&15)<<28,r=(o&112)>>4,(o&128)==0){this.pos=e,this.assertBounds(),this.varint64Lo=n,this.varint64Hi=r;return}for(let i=3;i<=31;i+=7){let s=t[e++];if(r|=(s&127)<<i,(s&128)==0){this.pos=e,this.assertBounds(),this.varint64Lo=n,this.varint64Hi=r;return}}throw new Error("invalid varint")}var la=4294967296;function Nh(t){let e=t[0]==="-";e&&(t=t.slice(1));let n=1e6,r=0,o=0;function i(s,a){let c=Number(t.slice(s,a));o*=n,r=r*n+c,r>=la&&(o=o+(r/la|0),r=r%la)}return i(-24,-18),i(-18,-12),i(-12,-6),i(-6),e?Qy(r,o):Mh(r,o)}function Jy(t,e){let n=Mh(t,e),r=n.hi&2147483648;r&&(n=Qy(n.lo,n.hi));let o=Oh(n.lo,n.hi);return r?"-"+o:o}function Oh(t,e){if({lo:t,hi:e}=xI(t,e),e<=2097151)return String(la*e+t);let n=t&16777215,r=(t>>>24|e<<8)&16777215,o=e>>16&65535,i=n+r*6777216+o*6710656,s=r+o*8147497,a=o*2,c=1e7;return i>=c&&(s+=Math.floor(i/c),i%=c),s>=c&&(a+=Math.floor(s/c),s%=c),a.toString()+Ky(s)+Ky(i)}function xI(t,e){return{lo:t>>>0,hi:e>>>0}}function Mh(t,e){return{lo:t|0,hi:e|0}}function Qy(t,e){return e=~e,t?t=~t+1:e+=1,Mh(t,e)}var Ky=t=>{let e=String(t);return"0000000".slice(e.length)+e};function ew(){let t=this.buf[this.pos++];if((t&128)===0)return this.assertBounds(),t;let e=t&127;if(t=this.buf[this.pos++],e|=(t&127)<<7,(t&128)===0)return this.assertBounds(),e;if(t=this.buf[this.pos++],e|=(t&127)<<14,(t&128)===0)return this.assertBounds(),e;if(t=this.buf[this.pos++],e|=(t&127)<<21,(t&128)===0)return this.assertBounds(),e;t=this.buf[this.pos++],e|=(t&15)<<28;for(let n=5;(t&128)!==0&&n<10;n++)t=this.buf[this.pos++];if((t&128)!==0)throw new Error("invalid varint");return this.assertBounds(),e>>>0}var Rt=EI();function EI(){let t=new DataView(new ArrayBuffer(8));if(typeof BigInt=="function"&&typeof t.getBigInt64=="function"&&typeof t.getBigUint64=="function"&&typeof t.setBigInt64=="function"&&typeof t.setBigUint64=="function"&&(!!globalThis.Deno||!!globalThis.Bun||typeof process!="object"||typeof process.env!="object"||process.env.BUF_BIGINT_DISABLE!=="1")){let n=BigInt("-9223372036854775808"),r=BigInt("9223372036854775807"),o=BigInt("0"),i=BigInt("18446744073709551615");return{zero:BigInt(0),supported:!0,parse(s){let a=typeof s=="bigint"?s:BigInt(s);if(a>r||a<n)throw new Error(`invalid int64: ${s}`);return a},uParse(s){let a=typeof s=="bigint"?s:BigInt(s);if(a>i||a<o)throw new Error(`invalid uint64: ${s}`);return a},enc(s){return t.setBigInt64(0,this.parse(s),!0),{lo:t.getInt32(0,!0),hi:t.getInt32(4,!0)}},uEnc(s){return t.setBigInt64(0,this.uParse(s),!0),{lo:t.getInt32(0,!0),hi:t.getInt32(4,!0)}},dec(s,a){return t.setInt32(0,s,!0),t.setInt32(4,a,!0),t.getBigInt64(0,!0)},uDec(s,a){return t.setInt32(0,s,!0),t.setInt32(4,a,!0),t.getBigUint64(0,!0)}}}return{zero:"0",supported:!1,parse(n){return typeof n!="string"&&(n=n.toString()),tw(n),n},uParse(n){return typeof n!="string"&&(n=n.toString()),nw(n),n},enc(n){return typeof n!="string"&&(n=n.toString()),tw(n),Nh(n)},uEnc(n){return typeof n!="string"&&(n=n.toString()),nw(n),Nh(n)},dec(n,r){return Jy(n,r)},uDec(n,r){return Oh(n,r)}}}function tw(t){if(!/^-?[0-9]+$/.test(t))throw new Error("invalid int64: "+t)}function nw(t){if(!/^[0-9]+$/.test(t))throw new Error("invalid uint64: "+t)}var Ph;function TI(t){var e;Ph=Object.assign(Object.assign({},t),{encodeUtf8Into:(e=t.encodeUtf8Into)!==null&&e!==void 0?e:zh(t.encodeUtf8.bind(t))})}function Lh(){if(!Ph){let t=globalThis;if(!t.TextEncoder||!t.TextDecoder)throw new Error("encoding API missing: install TextEncoder and TextDecoder on globalThis");let e=new t.TextEncoder,n=new t.TextDecoder("utf-8",{ignoreBOM:!0}),r,o={encodeUtf8(s){return e.encode(s)},decodeUtf8(s,a){return a?(r||(r=new t.TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0})),r.decode(s)):n.decode(s)},checkUtf8(s){try{return encodeURIComponent(s),!0}catch{return!1}}};e.encodeInto&&(o.encodeUtf8Into=e.encodeInto.bind(e));let i=String.prototype.isWellFormed;i&&(o.checkUtf8=s=>i.call(s)),TI(o)}return Ph}function zh(t){return(e,n)=>{let r=t(e);return n.set(r),{written:r.byteLength}}}var wn;(function(t){t[t.Varint=0]="Varint",t[t.Bit64=1]="Bit64",t[t.LengthDelimited=2]="LengthDelimited",t[t.StartGroup=3]="StartGroup",t[t.EndGroup=4]="EndGroup",t[t.Bit32=5]="Bit32"})(wn||(wn={}));var _I=4294967295,SI=2147483647,kI=-2147483648,q=class{constructor(e){this.stackPos=[],this.encodeUtf8Into=e?zh(e):Lh().encodeUtf8Into,this.buffer=ow,this.viewCache=RI,this.pos=0}ensureCapacity(e){let n=this.pos+e;if(n>this.buffer.length){let r=this.buffer.length||AI;for(;r<n;)r*=2;let o=new Uint8Array(r);this.pos>0&&o.set(this.buffer),this.buffer=o}}view(){let e=this.buffer,n=this.viewCache;if(n.byteLength===e.byteLength)return n;let r=new DataView(e.buffer);return this.viewCache=r,r}finish(){let e=this.buffer.slice(0,this.pos);return this.pos=0,this.stackPos=[],e}fork(){return this.stackPos.push(this.pos),this.ensureCapacity(ri),this.buffer[this.pos++]=0,this}join(){let e=this.stackPos.pop();if(e===void 0)throw new Error("invalid state, fork stack empty");let n=this.pos-e-ri,r=Dh(n);return r>ri&&(this.ensureCapacity(r-ri),this.buffer.copyWithin(e+r,e+ri,this.pos)),this.pos=e,this.uint32(n),this.pos+=n,this}tag(e,n){return this.uint32((e<<3|n)>>>0)}raw(e){return this.ensureCapacity(e.length),this.buffer.set(e,this.pos),this.pos+=e.length,this}uint32(e){if(rw(e),this.ensureCapacity(5),e<128)return this.buffer[this.pos++]=e,this;for(;e>127;)this.buffer[this.pos++]=e&127|128,e>>>=7;return this.buffer[this.pos++]=e,this}int32(e){if(Uh(e),e>=0)return this.uint32(e);this.ensureCapacity(10);for(let n=0;n<9;n++)this.buffer[this.pos++]=e&127|128,e>>=7;return this.buffer[this.pos++]=1,this}bool(e){return this.ensureCapacity(1),this.buffer[this.pos++]=e?1:0,this}bytes(e){return this.uint32(e.byteLength),this.raw(e)}string(e){typeof e!="string"&&(e=String(e));let n=e.length;if(n<=iw){this.ensureCapacity(n+1);let c=this.buffer,l=this.pos;c[l++]=n;let d=0;for(;d<n;d++){let u=e.charCodeAt(d);if(u>127)break;c[l++]=u}if(d==n)return this.pos=l,this}this.ensureCapacity(n*3+5);let r=Dh(n),o=this.buffer,i=this.pos,{written:s}=this.encodeUtf8Into(e,o.subarray(i+r)),a=Dh(s);return a!=r&&o.copyWithin(i+a,i+r,i+r+s),this.uint32(s),this.pos+=s,this}float(e){return II(e),this.ensureCapacity(4),this.view().setFloat32(this.pos,e,!0),this.pos+=4,this}double(e){return this.ensureCapacity(8),this.view().setFloat64(this.pos,e,!0),this.pos+=8,this}fixed32(e){return rw(e),this.ensureCapacity(4),this.view().setUint32(this.pos,e,!0),this.pos+=4,this}sfixed32(e){return Uh(e),this.ensureCapacity(4),this.view().setInt32(this.pos,e,!0),this.pos+=4,this}sint32(e){return Uh(e),this.uint32((e<<1^e>>31)>>>0)}sfixed64(e){let n=Rt.enc(e);this.ensureCapacity(8);let r=this.view();return r.setInt32(this.pos,n.lo,!0),r.setInt32(this.pos+4,n.hi,!0),this.pos+=8,this}fixed64(e){let n=Rt.uEnc(e);this.ensureCapacity(8);let r=this.view();return r.setInt32(this.pos,n.lo,!0),r.setInt32(this.pos+4,n.hi,!0),this.pos+=8,this}int64(e){let n=Rt.enc(e);return this.writeVarint64(n.lo,n.hi)}sint64(e){let n=Rt.enc(e),r=n.hi>>31,o=n.lo<<1^r,i=(n.hi<<1|n.lo>>>31)^r;return this.writeVarint64(o,i)}uint64(e){let n=Rt.uEnc(e);return this.writeVarint64(n.lo,n.hi)}writeVarint64(e,n){this.ensureCapacity(10);let r=this.buffer,o=this.pos;for(let a=0;a<28;a=a+7){let c=e>>>a,l=!(!(c>>>7)&&n==0);if(r[o++]=(l?c|128:c)&255,!l)return this.pos=o,this}let i=e>>>28&15|(n&7)<<4,s=n>>3!=0;if(r[o++]=(s?i|128:i)&255,!s)return this.pos=o,this;for(let a=3;a<31;a=a+7){let c=n>>>a,l=!!(c>>>7);if(r[o++]=(l?c|128:c)&255,!l)return this.pos=o,this}return r[o++]=n>>>31&1,this.pos=o,this}},AI=128,ri=1,ow=new Uint8Array(0),RI=new DataView(ow.buffer),iw=32;function Dh(t){return t<128?1:t<16384?2:t<2097152?3:t<268435456?4:5}var M=class{constructor(e,n=Lh().decodeUtf8){this.decodeUtf8=n,this.varint64Lo=0,this.varint64Hi=0,this.varint64=Xy,this.uint32=ew,this.buf=e,this.len=e.length,this.pos=0,this.view=new DataView(e.buffer,e.byteOffset,e.byteLength)}tag(){let e=this.pos,n=this.uint32(),r=this.pos-e;if(r>5||r==5&&this.buf[this.pos-1]>15)throw new Error("illegal tag: varint overflows uint32");let o=n>>>3,i=n&7;if(o<=0||i>5)throw new Error("illegal tag: field no "+o+" wire type "+i);return[o,i]}skip(e,n,r=100){let o=this.pos;switch(e){case wn.Varint:for(;this.buf[this.pos++]&128;);break;case wn.Bit64:this.pos+=4;case wn.Bit32:this.pos+=4;break;case wn.LengthDelimited:let i=this.uint32();this.pos+=i;break;case wn.StartGroup:if(r<=0)throw new Error("maximum recursion depth reached");for(;;){let[s,a]=this.tag();if(a===wn.EndGroup){if(n!==void 0&&s!==n)throw new Error("invalid end group tag");break}this.skip(a,s,r-1)}break;default:throw new Error("cant skip wire type "+e)}return this.assertBounds(),this.buf.subarray(o,this.pos)}assertBounds(){if(this.pos>this.len)throw new RangeError("premature EOF")}int32(){return this.uint32()|0}sint32(){let e=this.uint32();return e>>>1^-(e&1)}int64(){return this.varint64(),Rt.dec(this.varint64Lo,this.varint64Hi)}uint64(){return this.varint64(),Rt.uDec(this.varint64Lo,this.varint64Hi)}sint64(){this.varint64();let e=this.varint64Lo,n=this.varint64Hi,r=-(e&1);return e=(e>>>1|(n&1)<<31)^r,n=n>>>1^r,Rt.dec(e,n)}bool(){let e=this.buf[this.pos];return e<128?(this.pos++,e!==0):(this.varint64(),this.varint64Lo!==0||this.varint64Hi!==0)}fixed32(){return this.view.getUint32((this.pos+=4)-4,!0)}sfixed32(){return this.view.getInt32((this.pos+=4)-4,!0)}fixed64(){return Rt.uDec(this.sfixed32(),this.sfixed32())}sfixed64(){return Rt.dec(this.sfixed32(),this.sfixed32())}float(){return this.view.getFloat32((this.pos+=4)-4,!0)}double(){return this.view.getFloat64((this.pos+=8)-8,!0)}bytes(){let e=this.uint32(),n=this.pos;return this.pos+=e,this.assertBounds(),this.buf.subarray(n,n+e)}string(e){let n=this.uint32(),r=this.pos;this.pos+=n,this.assertBounds();let o=this.buf;if(n<=iw){let i=new Array(n);for(let s=0;s<n;s++){let a=o[r+s];if(a>127)return this.decodeUtf8(o.subarray(r,this.pos),e);i[s]=a}return String.fromCharCode.apply(String,i)}return this.decodeUtf8(o.subarray(r,this.pos),e)}};function Uh(t){if(typeof t=="string")t=Number(t);else if(typeof t!="number")throw new Error("invalid int32: "+typeof t);if(!Number.isInteger(t)||t>SI||t<kI)throw new Error("invalid int32: "+t)}function rw(t){if(typeof t=="string")t=Number(t);else if(typeof t!="number")throw new Error("invalid uint32: "+typeof t);if(!Number.isInteger(t)||t>_I||t<0)throw new Error("invalid uint32: "+t)}function II(t){if(typeof t=="string"){let e=t;if(t=Number(t),Number.isNaN(t)&&e!=="NaN")throw new Error("invalid float32: "+e)}else if(typeof t!="number")throw new Error("invalid float32: "+typeof t);if(!Number.isFinite(Math.fround(t))&&Number.isFinite(t))throw new Error("invalid float32: "+t)}var CI=(function(t){return t[t.NULL_VALUE=0]="NULL_VALUE",t[t.UNRECOGNIZED=-1]="UNRECOGNIZED",t})({});function $h(){return{fields:{}}}var he={encode(t,e=new q){return Object.entries(t.fields).forEach(([n,r])=>{r!==void 0&&Gh.encode({key:n,value:r},e.uint32(10).fork()).join()}),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=$h();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:{if(i!==10)break;let s=Gh.decode(n,n.uint32());s.value!==void 0&&(o.fields[s.key]=s.value);continue}}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return he.fromPartial(t??{})},fromPartial(t){let e=$h();return e.fields=Object.entries(t.fields??{}).reduce((n,[r,o])=>(o!==void 0&&(n[r]=o),n),{}),e},wrap(t){let e=$h();if(t!==void 0)for(let n of Object.keys(t))e.fields[n]=t[n];return e},unwrap(t){let e={};if(t.fields)for(let n of Object.keys(t.fields))e[n]=t.fields[n];return e}};function sw(){return{key:"",value:void 0}}var Gh={encode(t,e=new q){return t.key!==""&&e.uint32(10).string(t.key),t.value!==void 0&&H.encode(H.wrap(t.value),e.uint32(18).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=sw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.key=n.string();continue;case 2:if(i!==18)break;o.value=H.unwrap(H.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Gh.fromPartial(t??{})},fromPartial(t){let e=sw();return e.key=t.key??"",e.value=t.value??void 0,e}};function Hh(){return{nullValue:void 0,numberValue:void 0,stringValue:void 0,boolValue:void 0,structValue:void 0,listValue:void 0}}var H={encode(t,e=new q){return t.nullValue!==void 0&&e.uint32(8).int32(t.nullValue),t.numberValue!==void 0&&e.uint32(17).double(t.numberValue),t.stringValue!==void 0&&e.uint32(26).string(t.stringValue),t.boolValue!==void 0&&e.uint32(32).bool(t.boolValue),t.structValue!==void 0&&he.encode(he.wrap(t.structValue),e.uint32(42).fork()).join(),t.listValue!==void 0&&oi.encode(oi.wrap(t.listValue),e.uint32(50).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Hh();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==8)break;o.nullValue=n.int32();continue;case 2:if(i!==17)break;o.numberValue=n.double();continue;case 3:if(i!==26)break;o.stringValue=n.string();continue;case 4:if(i!==32)break;o.boolValue=n.bool();continue;case 5:if(i!==42)break;o.structValue=he.unwrap(he.decode(n,n.uint32()));continue;case 6:if(i!==50)break;o.listValue=oi.unwrap(oi.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return H.fromPartial(t??{})},fromPartial(t){let e=Hh();return e.nullValue=t.nullValue??void 0,e.numberValue=t.numberValue??void 0,e.stringValue=t.stringValue??void 0,e.boolValue=t.boolValue??void 0,e.structValue=t.structValue??void 0,e.listValue=t.listValue??void 0,e},wrap(t){let e=Hh();if(t===null)e.nullValue=CI.NULL_VALUE;else if(typeof t=="boolean")e.boolValue=t;else if(typeof t=="number")e.numberValue=t;else if(typeof t=="string")e.stringValue=t;else if(globalThis.Array.isArray(t))e.listValue=t;else if(typeof t=="object")e.structValue=t;else if(typeof t<"u")throw new globalThis.Error("Unsupported any value type: "+typeof t);return e},unwrap(t){if(t.stringValue!==void 0)return t.stringValue;if(t?.numberValue!==void 0)return t.numberValue;if(t?.boolValue!==void 0)return t.boolValue;if(t?.structValue!==void 0)return t.structValue;if(t?.listValue!==void 0)return t.listValue;if(t?.nullValue!==void 0)return null}};function Fh(){return{values:[]}}var oi={encode(t,e=new q){for(let n of t.values)H.encode(H.wrap(n),e.uint32(10).fork()).join();return e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Fh();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.values.push(H.unwrap(H.decode(n,n.uint32())));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return oi.fromPartial(t??{})},fromPartial(t){let e=Fh();return e.values=t.values?.map(n=>n)||[],e},wrap(t){let e=Fh();return e.values=t??[],e},unwrap(t){return t?.hasOwnProperty("values")&&globalThis.Array.isArray(t.values)?t.values:t}},aw=(function(t){return t[t.ADD=0]="ADD",t[t.REMOVE=1]="REMOVE",t[t.REPLACE=2]="REPLACE",t[t.MOVE=3]="MOVE",t[t.COPY=4]="COPY",t[t.TEST=5]="TEST",t[t.UNRECOGNIZED=-1]="UNRECOGNIZED",t})({});function lw(){return{op:0,path:"",from:void 0,value:void 0}}var Jn={encode(t,e=new q){return t.op!==0&&e.uint32(8).int32(t.op),t.path!==""&&e.uint32(18).string(t.path),t.from!==void 0&&e.uint32(26).string(t.from),t.value!==void 0&&H.encode(H.wrap(t.value),e.uint32(34).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=lw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==8)break;o.op=n.int32();continue;case 2:if(i!==18)break;o.path=n.string();continue;case 3:if(i!==26)break;o.from=n.string();continue;case 4:if(i!==34)break;o.value=H.unwrap(H.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Jn.fromPartial(t??{})},fromPartial(t){let e=lw();return e.op=t.op??0,e.path=t.path??"",e.from=t.from??void 0,e.value=t.value??void 0,e}};function cw(){return{text:"",id:void 0,metadata:void 0}}var ca={encode(t,e=new q){return t.text!==""&&e.uint32(10).string(t.text),t.id!==void 0&&e.uint32(18).string(t.id),t.metadata!==void 0&&H.encode(H.wrap(t.metadata),e.uint32(26).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=cw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.text=n.string();continue;case 2:if(i!==18)break;o.id=n.string();continue;case 3:if(i!==26)break;o.metadata=H.unwrap(H.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ca.fromPartial(t??{})},fromPartial(t){let e=cw();return e.text=t.text??"",e.id=t.id??void 0,e.metadata=t.metadata??void 0,e}};function dw(){return{source:void 0,metadata:void 0,id:void 0}}var da={encode(t,e=new q){return t.source!==void 0&&bt.encode(t.source,e.uint32(10).fork()).join(),t.metadata!==void 0&&H.encode(H.wrap(t.metadata),e.uint32(18).fork()).join(),t.id!==void 0&&e.uint32(26).string(t.id),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=dw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.source=bt.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.metadata=H.unwrap(H.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.id=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return da.fromPartial(t??{})},fromPartial(t){let e=dw();return e.source=t.source!==void 0&&t.source!==null?bt.fromPartial(t.source):void 0,e.metadata=t.metadata??void 0,e.id=t.id??void 0,e}};function uw(){return{value:"",mimeType:""}}var ua={encode(t,e=new q){return t.value!==""&&e.uint32(10).string(t.value),t.mimeType!==""&&e.uint32(18).string(t.mimeType),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=uw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.value=n.string();continue;case 2:if(i!==18)break;o.mimeType=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ua.fromPartial(t??{})},fromPartial(t){let e=uw();return e.value=t.value??"",e.mimeType=t.mimeType??"",e}};function hw(){return{value:"",mimeType:void 0}}var ha={encode(t,e=new q){return t.value!==""&&e.uint32(10).string(t.value),t.mimeType!==void 0&&e.uint32(18).string(t.mimeType),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=hw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.value=n.string();continue;case 2:if(i!==18)break;o.mimeType=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ha.fromPartial(t??{})},fromPartial(t){let e=hw();return e.value=t.value??"",e.mimeType=t.mimeType??void 0,e}};function pw(){return{value:"",provider:void 0,mimeType:void 0}}var pa={encode(t,e=new q){return t.value!==""&&e.uint32(10).string(t.value),t.provider!==void 0&&e.uint32(18).string(t.provider),t.mimeType!==void 0&&e.uint32(26).string(t.mimeType),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=pw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.value=n.string();continue;case 2:if(i!==18)break;o.provider=n.string();continue;case 3:if(i!==26)break;o.mimeType=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return pa.fromPartial(t??{})},fromPartial(t){let e=pw();return e.value=t.value??"",e.provider=t.provider??void 0,e.mimeType=t.mimeType??void 0,e}};function fw(){return{data:void 0,url:void 0,file:void 0}}var bt={encode(t,e=new q){return t.data!==void 0&&ua.encode(t.data,e.uint32(10).fork()).join(),t.url!==void 0&&ha.encode(t.url,e.uint32(18).fork()).join(),t.file!==void 0&&pa.encode(t.file,e.uint32(26).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=fw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.data=ua.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.url=ha.decode(n,n.uint32());continue;case 3:if(i!==26)break;o.file=pa.decode(n,n.uint32());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return bt.fromPartial(t??{})},fromPartial(t){let e=fw();return e.data=t.data!==void 0&&t.data!==null?ua.fromPartial(t.data):void 0,e.url=t.url!==void 0&&t.url!==null?ha.fromPartial(t.url):void 0,e.file=t.file!==void 0&&t.file!==null?pa.fromPartial(t.file):void 0,e}};function mw(){return{source:void 0,metadata:void 0,id:void 0}}var fa={encode(t,e=new q){return t.source!==void 0&&bt.encode(t.source,e.uint32(10).fork()).join(),t.metadata!==void 0&&H.encode(H.wrap(t.metadata),e.uint32(18).fork()).join(),t.id!==void 0&&e.uint32(26).string(t.id),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=mw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.source=bt.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.metadata=H.unwrap(H.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.id=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return fa.fromPartial(t??{})},fromPartial(t){let e=mw();return e.source=t.source!==void 0&&t.source!==null?bt.fromPartial(t.source):void 0,e.metadata=t.metadata??void 0,e.id=t.id??void 0,e}};function gw(){return{source:void 0,metadata:void 0,id:void 0}}var ma={encode(t,e=new q){return t.source!==void 0&&bt.encode(t.source,e.uint32(10).fork()).join(),t.metadata!==void 0&&H.encode(H.wrap(t.metadata),e.uint32(18).fork()).join(),t.id!==void 0&&e.uint32(26).string(t.id),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=gw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.source=bt.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.metadata=H.unwrap(H.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.id=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ma.fromPartial(t??{})},fromPartial(t){let e=gw();return e.source=t.source!==void 0&&t.source!==null?bt.fromPartial(t.source):void 0,e.metadata=t.metadata??void 0,e.id=t.id??void 0,e}};function vw(){return{source:void 0,metadata:void 0,id:void 0}}var ga={encode(t,e=new q){return t.source!==void 0&&bt.encode(t.source,e.uint32(10).fork()).join(),t.metadata!==void 0&&H.encode(H.wrap(t.metadata),e.uint32(18).fork()).join(),t.id!==void 0&&e.uint32(26).string(t.id),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=vw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.source=bt.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.metadata=H.unwrap(H.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.id=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ga.fromPartial(t??{})},fromPartial(t){let e=vw();return e.source=t.source!==void 0&&t.source!==null?bt.fromPartial(t.source):void 0,e.metadata=t.metadata??void 0,e.id=t.id??void 0,e}};function bw(){return{text:void 0,image:void 0,audio:void 0,video:void 0,document:void 0}}var Qn={encode(t,e=new q){return t.text!==void 0&&ca.encode(t.text,e.uint32(10).fork()).join(),t.image!==void 0&&da.encode(t.image,e.uint32(18).fork()).join(),t.audio!==void 0&&fa.encode(t.audio,e.uint32(26).fork()).join(),t.video!==void 0&&ma.encode(t.video,e.uint32(34).fork()).join(),t.document!==void 0&&ga.encode(t.document,e.uint32(42).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=bw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.text=ca.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.image=da.decode(n,n.uint32());continue;case 3:if(i!==26)break;o.audio=fa.decode(n,n.uint32());continue;case 4:if(i!==34)break;o.video=ma.decode(n,n.uint32());continue;case 5:if(i!==42)break;o.document=ga.decode(n,n.uint32());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Qn.fromPartial(t??{})},fromPartial(t){let e=bw();return e.text=t.text!==void 0&&t.text!==null?ca.fromPartial(t.text):void 0,e.image=t.image!==void 0&&t.image!==null?da.fromPartial(t.image):void 0,e.audio=t.audio!==void 0&&t.audio!==null?fa.fromPartial(t.audio):void 0,e.video=t.video!==void 0&&t.video!==null?ma.fromPartial(t.video):void 0,e.document=t.document!==void 0&&t.document!==null?ga.fromPartial(t.document):void 0,e}};function yw(){return{id:"",type:"",function:void 0,metadata:void 0,encryptedValue:void 0}}var va={encode(t,e=new q){return t.id!==""&&e.uint32(10).string(t.id),t.type!==""&&e.uint32(18).string(t.type),t.function!==void 0&&ba.encode(t.function,e.uint32(26).fork()).join(),t.metadata!==void 0&&he.encode(he.wrap(t.metadata),e.uint32(34).fork()).join(),t.encryptedValue!==void 0&&e.uint32(42).string(t.encryptedValue),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=yw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.id=n.string();continue;case 2:if(i!==18)break;o.type=n.string();continue;case 3:if(i!==26)break;o.function=ba.decode(n,n.uint32());continue;case 4:if(i!==34)break;o.metadata=he.unwrap(he.decode(n,n.uint32()));continue;case 5:if(i!==42)break;o.encryptedValue=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return va.fromPartial(t??{})},fromPartial(t){let e=yw();return e.id=t.id??"",e.type=t.type??"",e.function=t.function!==void 0&&t.function!==null?ba.fromPartial(t.function):void 0,e.metadata=t.metadata??void 0,e.encryptedValue=t.encryptedValue??void 0,e}};function ww(){return{name:"",arguments:""}}var ba={encode(t,e=new q){return t.name!==""&&e.uint32(10).string(t.name),t.arguments!==""&&e.uint32(18).string(t.arguments),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=ww();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.name=n.string();continue;case 2:if(i!==18)break;o.arguments=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ba.fromPartial(t??{})},fromPartial(t){let e=ww();return e.name=t.name??"",e.arguments=t.arguments??"",e}};function xw(){return{id:"",role:"",content:void 0,name:void 0,toolCalls:[],toolCallId:void 0,error:void 0,contentParts:[],metadata:void 0,subagentRunId:void 0,encryptedValue:void 0,activityType:void 0,activityContent:void 0}}var er={encode(t,e=new q){t.id!==""&&e.uint32(10).string(t.id),t.role!==""&&e.uint32(18).string(t.role),t.content!==void 0&&e.uint32(26).string(t.content),t.name!==void 0&&e.uint32(34).string(t.name);for(let n of t.toolCalls)va.encode(n,e.uint32(42).fork()).join();t.toolCallId!==void 0&&e.uint32(50).string(t.toolCallId),t.error!==void 0&&e.uint32(58).string(t.error);for(let n of t.contentParts)Qn.encode(n,e.uint32(66).fork()).join();return t.metadata!==void 0&&he.encode(he.wrap(t.metadata),e.uint32(74).fork()).join(),t.subagentRunId!==void 0&&e.uint32(82).string(t.subagentRunId),t.encryptedValue!==void 0&&e.uint32(90).string(t.encryptedValue),t.activityType!==void 0&&e.uint32(98).string(t.activityType),t.activityContent!==void 0&&he.encode(he.wrap(t.activityContent),e.uint32(106).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=xw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.id=n.string();continue;case 2:if(i!==18)break;o.role=n.string();continue;case 3:if(i!==26)break;o.content=n.string();continue;case 4:if(i!==34)break;o.name=n.string();continue;case 5:if(i!==42)break;o.toolCalls.push(va.decode(n,n.uint32()));continue;case 6:if(i!==50)break;o.toolCallId=n.string();continue;case 7:if(i!==58)break;o.error=n.string();continue;case 8:if(i!==66)break;o.contentParts.push(Qn.decode(n,n.uint32()));continue;case 9:if(i!==74)break;o.metadata=he.unwrap(he.decode(n,n.uint32()));continue;case 10:if(i!==82)break;o.subagentRunId=n.string();continue;case 11:if(i!==90)break;o.encryptedValue=n.string();continue;case 12:if(i!==98)break;o.activityType=n.string();continue;case 13:if(i!==106)break;o.activityContent=he.unwrap(he.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return er.fromPartial(t??{})},fromPartial(t){let e=xw();return e.id=t.id??"",e.role=t.role??"",e.content=t.content??void 0,e.name=t.name??void 0,e.toolCalls=t.toolCalls?.map(n=>va.fromPartial(n))||[],e.toolCallId=t.toolCallId??void 0,e.error=t.error??void 0,e.contentParts=t.contentParts?.map(n=>Qn.fromPartial(n))||[],e.metadata=t.metadata??void 0,e.subagentRunId=t.subagentRunId??void 0,e.encryptedValue=t.encryptedValue??void 0,e.activityType=t.activityType??void 0,e.activityContent=t.activityContent??void 0,e}};function Ew(){return{name:"",description:"",parameters:void 0,metadata:void 0}}var ya={encode(t,e=new q){return t.name!==""&&e.uint32(10).string(t.name),t.description!==""&&e.uint32(18).string(t.description),t.parameters!==void 0&&H.encode(H.wrap(t.parameters),e.uint32(26).fork()).join(),t.metadata!==void 0&&he.encode(he.wrap(t.metadata),e.uint32(34).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Ew();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.name=n.string();continue;case 2:if(i!==18)break;o.description=n.string();continue;case 3:if(i!==26)break;o.parameters=H.unwrap(H.decode(n,n.uint32()));continue;case 4:if(i!==34)break;o.metadata=he.unwrap(he.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ya.fromPartial(t??{})},fromPartial(t){let e=Ew();return e.name=t.name??"",e.description=t.description??"",e.parameters=t.parameters??void 0,e.metadata=t.metadata??void 0,e}};function Tw(){return{description:"",value:""}}var wa={encode(t,e=new q){return t.description!==""&&e.uint32(10).string(t.description),t.value!==""&&e.uint32(18).string(t.value),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Tw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.description=n.string();continue;case 2:if(i!==18)break;o.value=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return wa.fromPartial(t??{})},fromPartial(t){let e=Tw();return e.description=t.description??"",e.value=t.value??"",e}};function _w(){return{interruptId:"",status:"",payload:void 0,metadata:void 0}}var xa={encode(t,e=new q){return t.interruptId!==""&&e.uint32(10).string(t.interruptId),t.status!==""&&e.uint32(18).string(t.status),t.payload!==void 0&&H.encode(H.wrap(t.payload),e.uint32(26).fork()).join(),t.metadata!==void 0&&he.encode(he.wrap(t.metadata),e.uint32(34).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=_w();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.interruptId=n.string();continue;case 2:if(i!==18)break;o.status=n.string();continue;case 3:if(i!==26)break;o.payload=H.unwrap(H.decode(n,n.uint32()));continue;case 4:if(i!==34)break;o.metadata=he.unwrap(he.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return xa.fromPartial(t??{})},fromPartial(t){let e=_w();return e.interruptId=t.interruptId??"",e.status=t.status??"",e.payload=t.payload??void 0,e.metadata=t.metadata??void 0,e}};function Sw(){return{threadId:"",runId:"",parentRunId:void 0,state:void 0,messages:[],tools:[],context:[],forwardedProps:void 0,resume:[],protocolVersion:void 0}}var Ea={encode(t,e=new q){t.threadId!==""&&e.uint32(10).string(t.threadId),t.runId!==""&&e.uint32(18).string(t.runId),t.parentRunId!==void 0&&e.uint32(26).string(t.parentRunId),t.state!==void 0&&H.encode(H.wrap(t.state),e.uint32(34).fork()).join();for(let n of t.messages)er.encode(n,e.uint32(42).fork()).join();for(let n of t.tools)ya.encode(n,e.uint32(50).fork()).join();for(let n of t.context)wa.encode(n,e.uint32(58).fork()).join();t.forwardedProps!==void 0&&H.encode(H.wrap(t.forwardedProps),e.uint32(66).fork()).join();for(let n of t.resume)xa.encode(n,e.uint32(74).fork()).join();return t.protocolVersion!==void 0&&e.uint32(82).string(t.protocolVersion),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Sw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.threadId=n.string();continue;case 2:if(i!==18)break;o.runId=n.string();continue;case 3:if(i!==26)break;o.parentRunId=n.string();continue;case 4:if(i!==34)break;o.state=H.unwrap(H.decode(n,n.uint32()));continue;case 5:if(i!==42)break;o.messages.push(er.decode(n,n.uint32()));continue;case 6:if(i!==50)break;o.tools.push(ya.decode(n,n.uint32()));continue;case 7:if(i!==58)break;o.context.push(wa.decode(n,n.uint32()));continue;case 8:if(i!==66)break;o.forwardedProps=H.unwrap(H.decode(n,n.uint32()));continue;case 9:if(i!==74)break;o.resume.push(xa.decode(n,n.uint32()));continue;case 10:if(i!==82)break;o.protocolVersion=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ea.fromPartial(t??{})},fromPartial(t){let e=Sw();return e.threadId=t.threadId??"",e.runId=t.runId??"",e.parentRunId=t.parentRunId??void 0,e.state=t.state??void 0,e.messages=t.messages?.map(n=>er.fromPartial(n))||[],e.tools=t.tools?.map(n=>ya.fromPartial(n))||[],e.context=t.context?.map(n=>wa.fromPartial(n))||[],e.forwardedProps=t.forwardedProps??void 0,e.resume=t.resume?.map(n=>xa.fromPartial(n))||[],e.protocolVersion=t.protocolVersion??void 0,e}};function kw(){return{id:"",reason:"",message:void 0,toolCallId:void 0,responseSchema:void 0,expiresAt:void 0,metadata:void 0,subagentRunId:void 0}}var Ta={encode(t,e=new q){return t.id!==""&&e.uint32(10).string(t.id),t.reason!==""&&e.uint32(18).string(t.reason),t.message!==void 0&&e.uint32(26).string(t.message),t.toolCallId!==void 0&&e.uint32(34).string(t.toolCallId),t.responseSchema!==void 0&&H.encode(H.wrap(t.responseSchema),e.uint32(42).fork()).join(),t.expiresAt!==void 0&&e.uint32(50).string(t.expiresAt),t.metadata!==void 0&&H.encode(H.wrap(t.metadata),e.uint32(58).fork()).join(),t.subagentRunId!==void 0&&e.uint32(66).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=kw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.id=n.string();continue;case 2:if(i!==18)break;o.reason=n.string();continue;case 3:if(i!==26)break;o.message=n.string();continue;case 4:if(i!==34)break;o.toolCallId=n.string();continue;case 5:if(i!==42)break;o.responseSchema=H.unwrap(H.decode(n,n.uint32()));continue;case 6:if(i!==50)break;o.expiresAt=n.string();continue;case 7:if(i!==58)break;o.metadata=H.unwrap(H.decode(n,n.uint32()));continue;case 8:if(i!==66)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ta.fromPartial(t??{})},fromPartial(t){let e=kw();return e.id=t.id??"",e.reason=t.reason??"",e.message=t.message??void 0,e.toolCallId=t.toolCallId??void 0,e.responseSchema=t.responseSchema??void 0,e.expiresAt=t.expiresAt??void 0,e.metadata=t.metadata??void 0,e.subagentRunId=t.subagentRunId??void 0,e}},NI=(function(t){return t[t.TEXT_MESSAGE_START=0]="TEXT_MESSAGE_START",t[t.TEXT_MESSAGE_CONTENT=1]="TEXT_MESSAGE_CONTENT",t[t.TEXT_MESSAGE_END=2]="TEXT_MESSAGE_END",t[t.TOOL_CALL_START=3]="TOOL_CALL_START",t[t.TOOL_CALL_ARGS=4]="TOOL_CALL_ARGS",t[t.TOOL_CALL_END=5]="TOOL_CALL_END",t[t.STATE_SNAPSHOT=6]="STATE_SNAPSHOT",t[t.STATE_DELTA=7]="STATE_DELTA",t[t.MESSAGES_SNAPSHOT=8]="MESSAGES_SNAPSHOT",t[t.RAW=9]="RAW",t[t.CUSTOM=10]="CUSTOM",t[t.RUN_STARTED=11]="RUN_STARTED",t[t.RUN_FINISHED=12]="RUN_FINISHED",t[t.RUN_ERROR=13]="RUN_ERROR",t[t.STEP_STARTED=14]="STEP_STARTED",t[t.STEP_FINISHED=15]="STEP_FINISHED",t[t.SUBAGENT_STARTED=16]="SUBAGENT_STARTED",t[t.SUBAGENT_FINISHED=17]="SUBAGENT_FINISHED",t[t.SUBAGENT_ERROR=18]="SUBAGENT_ERROR",t[t.TEXT_MESSAGE_CHUNK=19]="TEXT_MESSAGE_CHUNK",t[t.TOOL_CALL_CHUNK=20]="TOOL_CALL_CHUNK",t[t.TOOL_CALL_RESULT=21]="TOOL_CALL_RESULT",t[t.ACTIVITY_SNAPSHOT=22]="ACTIVITY_SNAPSHOT",t[t.ACTIVITY_DELTA=23]="ACTIVITY_DELTA",t[t.REASONING_START=24]="REASONING_START",t[t.REASONING_MESSAGE_START=25]="REASONING_MESSAGE_START",t[t.REASONING_MESSAGE_CONTENT=26]="REASONING_MESSAGE_CONTENT",t[t.REASONING_MESSAGE_END=27]="REASONING_MESSAGE_END",t[t.REASONING_MESSAGE_CHUNK=28]="REASONING_MESSAGE_CHUNK",t[t.REASONING_END=29]="REASONING_END",t[t.REASONING_ENCRYPTED_VALUE=30]="REASONING_ENCRYPTED_VALUE",t[t.UNRECOGNIZED=-1]="UNRECOGNIZED",t})({});function Aw(){return{type:0,timestamp:void 0,rawEvent:void 0,metadata:void 0}}var L={encode(t,e=new q){return t.type!==0&&e.uint32(8).int32(t.type),t.timestamp!==void 0&&e.uint32(16).int64(t.timestamp),t.rawEvent!==void 0&&H.encode(H.wrap(t.rawEvent),e.uint32(26).fork()).join(),t.metadata!==void 0&&he.encode(he.wrap(t.metadata),e.uint32(34).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Aw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==8)break;o.type=n.int32();continue;case 2:if(i!==16)break;o.timestamp=Kn(n.int64());continue;case 3:if(i!==26)break;o.rawEvent=H.unwrap(H.decode(n,n.uint32()));continue;case 4:if(i!==34)break;o.metadata=he.unwrap(he.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return L.fromPartial(t??{})},fromPartial(t){let e=Aw();return e.type=t.type??0,e.timestamp=t.timestamp??void 0,e.rawEvent=t.rawEvent??void 0,e.metadata=t.metadata??void 0,e}};function Rw(){return{baseEvent:void 0,messageId:"",role:void 0,name:void 0,subagentRunId:void 0}}var _a={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.messageId!==""&&e.uint32(18).string(t.messageId),t.role!==void 0&&e.uint32(26).string(t.role),t.name!==void 0&&e.uint32(34).string(t.name),t.subagentRunId!==void 0&&e.uint32(42).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Rw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.messageId=n.string();continue;case 3:if(i!==26)break;o.role=n.string();continue;case 4:if(i!==34)break;o.name=n.string();continue;case 5:if(i!==42)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return _a.fromPartial(t??{})},fromPartial(t){let e=Rw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.messageId=t.messageId??"",e.role=t.role??void 0,e.name=t.name??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Iw(){return{baseEvent:void 0,messageId:"",delta:"",subagentRunId:void 0}}var Sa={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.messageId!==""&&e.uint32(18).string(t.messageId),t.delta!==""&&e.uint32(26).string(t.delta),t.subagentRunId!==void 0&&e.uint32(34).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Iw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.messageId=n.string();continue;case 3:if(i!==26)break;o.delta=n.string();continue;case 4:if(i!==34)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Sa.fromPartial(t??{})},fromPartial(t){let e=Iw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.messageId=t.messageId??"",e.delta=t.delta??"",e.subagentRunId=t.subagentRunId??void 0,e}};function Cw(){return{baseEvent:void 0,messageId:"",subagentRunId:void 0}}var ka={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.messageId!==""&&e.uint32(18).string(t.messageId),t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Cw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.messageId=n.string();continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ka.fromPartial(t??{})},fromPartial(t){let e=Cw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.messageId=t.messageId??"",e.subagentRunId=t.subagentRunId??void 0,e}};function Nw(){return{baseEvent:void 0,messageId:void 0,role:void 0,delta:void 0,name:void 0,subagentRunId:void 0}}var Aa={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.messageId!==void 0&&e.uint32(18).string(t.messageId),t.role!==void 0&&e.uint32(26).string(t.role),t.delta!==void 0&&e.uint32(34).string(t.delta),t.name!==void 0&&e.uint32(42).string(t.name),t.subagentRunId!==void 0&&e.uint32(50).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Nw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.messageId=n.string();continue;case 3:if(i!==26)break;o.role=n.string();continue;case 4:if(i!==34)break;o.delta=n.string();continue;case 5:if(i!==42)break;o.name=n.string();continue;case 6:if(i!==50)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Aa.fromPartial(t??{})},fromPartial(t){let e=Nw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.messageId=t.messageId??void 0,e.role=t.role??void 0,e.delta=t.delta??void 0,e.name=t.name??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Ow(){return{baseEvent:void 0,toolCallId:"",toolCallName:"",parentMessageId:void 0,subagentRunId:void 0}}var Ra={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.toolCallId!==""&&e.uint32(18).string(t.toolCallId),t.toolCallName!==""&&e.uint32(26).string(t.toolCallName),t.parentMessageId!==void 0&&e.uint32(34).string(t.parentMessageId),t.subagentRunId!==void 0&&e.uint32(42).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Ow();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.toolCallId=n.string();continue;case 3:if(i!==26)break;o.toolCallName=n.string();continue;case 4:if(i!==34)break;o.parentMessageId=n.string();continue;case 5:if(i!==42)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ra.fromPartial(t??{})},fromPartial(t){let e=Ow();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.toolCallId=t.toolCallId??"",e.toolCallName=t.toolCallName??"",e.parentMessageId=t.parentMessageId??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Mw(){return{baseEvent:void 0,toolCallId:"",delta:"",subagentRunId:void 0}}var Ia={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.toolCallId!==""&&e.uint32(18).string(t.toolCallId),t.delta!==""&&e.uint32(26).string(t.delta),t.subagentRunId!==void 0&&e.uint32(34).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Mw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.toolCallId=n.string();continue;case 3:if(i!==26)break;o.delta=n.string();continue;case 4:if(i!==34)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ia.fromPartial(t??{})},fromPartial(t){let e=Mw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.toolCallId=t.toolCallId??"",e.delta=t.delta??"",e.subagentRunId=t.subagentRunId??void 0,e}};function Pw(){return{baseEvent:void 0,toolCallId:"",subagentRunId:void 0}}var Ca={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.toolCallId!==""&&e.uint32(18).string(t.toolCallId),t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Pw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.toolCallId=n.string();continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ca.fromPartial(t??{})},fromPartial(t){let e=Pw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.toolCallId=t.toolCallId??"",e.subagentRunId=t.subagentRunId??void 0,e}};function Lw(){return{baseEvent:void 0,toolCallId:void 0,toolCallName:void 0,parentMessageId:void 0,delta:void 0,subagentRunId:void 0}}var Na={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.toolCallId!==void 0&&e.uint32(18).string(t.toolCallId),t.toolCallName!==void 0&&e.uint32(26).string(t.toolCallName),t.parentMessageId!==void 0&&e.uint32(34).string(t.parentMessageId),t.delta!==void 0&&e.uint32(42).string(t.delta),t.subagentRunId!==void 0&&e.uint32(50).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Lw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.toolCallId=n.string();continue;case 3:if(i!==26)break;o.toolCallName=n.string();continue;case 4:if(i!==34)break;o.parentMessageId=n.string();continue;case 5:if(i!==42)break;o.delta=n.string();continue;case 6:if(i!==50)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Na.fromPartial(t??{})},fromPartial(t){let e=Lw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.toolCallId=t.toolCallId??void 0,e.toolCallName=t.toolCallName??void 0,e.parentMessageId=t.parentMessageId??void 0,e.delta=t.delta??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function zw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:"",toolCallId:"",content:void 0,role:void 0,contentParts:[]}}var Oa={encode(t,e=new q){t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),t.toolCallId!==""&&e.uint32(34).string(t.toolCallId),t.content!==void 0&&e.uint32(42).string(t.content),t.role!==void 0&&e.uint32(50).string(t.role);for(let n of t.contentParts)Qn.encode(n,e.uint32(58).fork()).join();return e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=zw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.toolCallId=n.string();continue;case 5:if(i!==42)break;o.content=n.string();continue;case 6:if(i!==50)break;o.role=n.string();continue;case 7:if(i!==58)break;o.contentParts.push(Qn.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Oa.fromPartial(t??{})},fromPartial(t){let e=zw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e.toolCallId=t.toolCallId??"",e.content=t.content??void 0,e.role=t.role??void 0,e.contentParts=t.contentParts?.map(n=>Qn.fromPartial(n))||[],e}};function Dw(){return{baseEvent:void 0,snapshot:void 0,subagentRunId:void 0}}var Ma={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.snapshot!==void 0&&H.encode(H.wrap(t.snapshot),e.uint32(18).fork()).join(),t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Dw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.snapshot=H.unwrap(H.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ma.fromPartial(t??{})},fromPartial(t){let e=Dw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.snapshot=t.snapshot??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Uw(){return{baseEvent:void 0,delta:[],subagentRunId:void 0}}var Pa={encode(t,e=new q){t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join();for(let n of t.delta)Jn.encode(n,e.uint32(18).fork()).join();return t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Uw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.delta.push(Jn.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Pa.fromPartial(t??{})},fromPartial(t){let e=Uw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.delta=t.delta?.map(n=>Jn.fromPartial(n))||[],e.subagentRunId=t.subagentRunId??void 0,e}};function $w(){return{baseEvent:void 0,messages:[]}}var La={encode(t,e=new q){t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join();for(let n of t.messages)er.encode(n,e.uint32(18).fork()).join();return e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=$w();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.messages.push(er.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return La.fromPartial(t??{})},fromPartial(t){let e=$w();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.messages=t.messages?.map(n=>er.fromPartial(n))||[],e}};function Hw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:"",activityType:"",content:void 0,replace:void 0}}var za={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),t.activityType!==""&&e.uint32(34).string(t.activityType),t.content!==void 0&&he.encode(he.wrap(t.content),e.uint32(42).fork()).join(),t.replace!==void 0&&e.uint32(48).bool(t.replace),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Hw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.activityType=n.string();continue;case 5:if(i!==42)break;o.content=he.unwrap(he.decode(n,n.uint32()));continue;case 6:if(i!==48)break;o.replace=n.bool();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return za.fromPartial(t??{})},fromPartial(t){let e=Hw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e.activityType=t.activityType??"",e.content=t.content??void 0,e.replace=t.replace??void 0,e}};function Fw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:"",activityType:"",patch:[]}}var Da={encode(t,e=new q){t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),t.activityType!==""&&e.uint32(34).string(t.activityType);for(let n of t.patch)Jn.encode(n,e.uint32(42).fork()).join();return e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Fw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.activityType=n.string();continue;case 5:if(i!==42)break;o.patch.push(Jn.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Da.fromPartial(t??{})},fromPartial(t){let e=Fw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e.activityType=t.activityType??"",e.patch=t.patch?.map(n=>Jn.fromPartial(n))||[],e}};function Gw(){return{baseEvent:void 0,event:void 0,source:void 0,subagentRunId:void 0}}var Ua={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.event!==void 0&&H.encode(H.wrap(t.event),e.uint32(18).fork()).join(),t.source!==void 0&&e.uint32(26).string(t.source),t.subagentRunId!==void 0&&e.uint32(34).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Gw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.event=H.unwrap(H.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.source=n.string();continue;case 4:if(i!==34)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ua.fromPartial(t??{})},fromPartial(t){let e=Gw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.event=t.event??void 0,e.source=t.source??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Bw(){return{baseEvent:void 0,name:"",value:void 0,subagentRunId:void 0}}var $a={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.name!==""&&e.uint32(18).string(t.name),t.value!==void 0&&H.encode(H.wrap(t.value),e.uint32(26).fork()).join(),t.subagentRunId!==void 0&&e.uint32(34).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Bw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.name=n.string();continue;case 3:if(i!==26)break;o.value=H.unwrap(H.decode(n,n.uint32()));continue;case 4:if(i!==34)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return $a.fromPartial(t??{})},fromPartial(t){let e=Bw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.name=t.name??"",e.value=t.value??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Vw(){return{baseEvent:void 0,threadId:"",runId:"",parentRunId:void 0,input:void 0,protocolVersion:void 0}}var Ha={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.threadId!==""&&e.uint32(18).string(t.threadId),t.runId!==""&&e.uint32(26).string(t.runId),t.parentRunId!==void 0&&e.uint32(34).string(t.parentRunId),t.input!==void 0&&Ea.encode(t.input,e.uint32(42).fork()).join(),t.protocolVersion!==void 0&&e.uint32(50).string(t.protocolVersion),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Vw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.threadId=n.string();continue;case 3:if(i!==26)break;o.runId=n.string();continue;case 4:if(i!==34)break;o.parentRunId=n.string();continue;case 5:if(i!==42)break;o.input=Ea.decode(n,n.uint32());continue;case 6:if(i!==50)break;o.protocolVersion=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ha.fromPartial(t??{})},fromPartial(t){let e=Vw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.threadId=t.threadId??"",e.runId=t.runId??"",e.parentRunId=t.parentRunId??void 0,e.input=t.input!==void 0&&t.input!==null?Ea.fromPartial(t.input):void 0,e.protocolVersion=t.protocolVersion??void 0,e}};function jw(){return{baseEvent:void 0,threadId:"",runId:"",result:void 0,outcome:"",interrupts:[],usage:[],pendingToolCallIds:[]}}var Fa={encode(t,e=new q){t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.threadId!==""&&e.uint32(18).string(t.threadId),t.runId!==""&&e.uint32(26).string(t.runId),t.result!==void 0&&H.encode(H.wrap(t.result),e.uint32(34).fork()).join(),t.outcome!==""&&e.uint32(42).string(t.outcome);for(let n of t.interrupts)Ta.encode(n,e.uint32(50).fork()).join();for(let n of t.usage)tr.encode(n,e.uint32(58).fork()).join();for(let n of t.pendingToolCallIds)e.uint32(66).string(n);return e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=jw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.threadId=n.string();continue;case 3:if(i!==26)break;o.runId=n.string();continue;case 4:if(i!==34)break;o.result=H.unwrap(H.decode(n,n.uint32()));continue;case 5:if(i!==42)break;o.outcome=n.string();continue;case 6:if(i!==50)break;o.interrupts.push(Ta.decode(n,n.uint32()));continue;case 7:if(i!==58)break;o.usage.push(tr.decode(n,n.uint32()));continue;case 8:if(i!==66)break;o.pendingToolCallIds.push(n.string());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Fa.fromPartial(t??{})},fromPartial(t){let e=jw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.threadId=t.threadId??"",e.runId=t.runId??"",e.result=t.result??void 0,e.outcome=t.outcome??"",e.interrupts=t.interrupts?.map(n=>Ta.fromPartial(n))||[],e.usage=t.usage?.map(n=>tr.fromPartial(n))||[],e.pendingToolCallIds=t.pendingToolCallIds?.map(n=>n)||[],e}};function Zw(){return{baseEvent:void 0,code:void 0,message:"",usage:[]}}var Ga={encode(t,e=new q){t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.code!==void 0&&e.uint32(18).string(t.code),t.message!==""&&e.uint32(26).string(t.message);for(let n of t.usage)tr.encode(n,e.uint32(34).fork()).join();return e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Zw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.code=n.string();continue;case 3:if(i!==26)break;o.message=n.string();continue;case 4:if(i!==34)break;o.usage.push(tr.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ga.fromPartial(t??{})},fromPartial(t){let e=Zw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.code=t.code??void 0,e.message=t.message??"",e.usage=t.usage?.map(n=>tr.fromPartial(n))||[],e}};function Ww(){return{baseEvent:void 0,stepName:"",subagentRunId:void 0}}var Ba={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.stepName!==""&&e.uint32(18).string(t.stepName),t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Ww();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.stepName=n.string();continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ba.fromPartial(t??{})},fromPartial(t){let e=Ww();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.stepName=t.stepName??"",e.subagentRunId=t.subagentRunId??void 0,e}};function qw(){return{baseEvent:void 0,stepName:"",subagentRunId:void 0}}var Va={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.stepName!==""&&e.uint32(18).string(t.stepName),t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=qw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.stepName=n.string();continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Va.fromPartial(t??{})},fromPartial(t){let e=qw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.stepName=t.stepName??"",e.subagentRunId=t.subagentRunId??void 0,e}};function Yw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:""}}var ja={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Yw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ja.fromPartial(t??{})},fromPartial(t){let e=Yw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e}};function Kw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:"",role:""}}var Za={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),t.role!==""&&e.uint32(34).string(t.role),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Kw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.role=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Za.fromPartial(t??{})},fromPartial(t){let e=Kw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e.role=t.role??"",e}};function Xw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:"",delta:""}}var Wa={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),t.delta!==""&&e.uint32(34).string(t.delta),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Xw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.delta=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Wa.fromPartial(t??{})},fromPartial(t){let e=Xw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e.delta=t.delta??"",e}};function Jw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:""}}var qa={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Jw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return qa.fromPartial(t??{})},fromPartial(t){let e=Jw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e}};function Qw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:void 0,delta:void 0}}var Ya={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==void 0&&e.uint32(26).string(t.messageId),t.delta!==void 0&&e.uint32(34).string(t.delta),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=Qw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.delta=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ya.fromPartial(t??{})},fromPartial(t){let e=Qw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??void 0,e.delta=t.delta??void 0,e}};function ex(){return{baseEvent:void 0,subagentRunId:void 0,messageId:""}}var Ka={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=ex();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ka.fromPartial(t??{})},fromPartial(t){let e=ex();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e}};function tx(){return{baseEvent:void 0,subagentRunId:void 0,subtype:"",entityId:"",encryptedValue:""}}var Xa={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.subtype!==""&&e.uint32(26).string(t.subtype),t.entityId!==""&&e.uint32(34).string(t.entityId),t.encryptedValue!==""&&e.uint32(42).string(t.encryptedValue),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=tx();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.subtype=n.string();continue;case 4:if(i!==34)break;o.entityId=n.string();continue;case 5:if(i!==42)break;o.encryptedValue=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Xa.fromPartial(t??{})},fromPartial(t){let e=tx();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.subtype=t.subtype??"",e.entityId=t.entityId??"",e.encryptedValue=t.encryptedValue??"",e}};function nx(){return{baseEvent:void 0,subagentRunId:"",name:"",description:void 0,parentSubagentRunId:void 0,parentToolCallId:void 0,parentMessageId:void 0}}var Ja={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==""&&e.uint32(18).string(t.subagentRunId),t.name!==""&&e.uint32(26).string(t.name),t.description!==void 0&&e.uint32(34).string(t.description),t.parentSubagentRunId!==void 0&&e.uint32(42).string(t.parentSubagentRunId),t.parentToolCallId!==void 0&&e.uint32(50).string(t.parentToolCallId),t.parentMessageId!==void 0&&e.uint32(58).string(t.parentMessageId),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=nx();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.name=n.string();continue;case 4:if(i!==34)break;o.description=n.string();continue;case 5:if(i!==42)break;o.parentSubagentRunId=n.string();continue;case 6:if(i!==50)break;o.parentToolCallId=n.string();continue;case 7:if(i!==58)break;o.parentMessageId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ja.fromPartial(t??{})},fromPartial(t){let e=nx();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??"",e.name=t.name??"",e.description=t.description??void 0,e.parentSubagentRunId=t.parentSubagentRunId??void 0,e.parentToolCallId=t.parentToolCallId??void 0,e.parentMessageId=t.parentMessageId??void 0,e}};function rx(){return{baseEvent:void 0,subagentRunId:"",result:void 0,outcome:"",interruptIds:[]}}var Qa={encode(t,e=new q){t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==""&&e.uint32(18).string(t.subagentRunId),t.result!==void 0&&H.encode(H.wrap(t.result),e.uint32(26).fork()).join(),t.outcome!==""&&e.uint32(34).string(t.outcome);for(let n of t.interruptIds)e.uint32(42).string(n);return e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=rx();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.result=H.unwrap(H.decode(n,n.uint32()));continue;case 4:if(i!==34)break;o.outcome=n.string();continue;case 5:if(i!==42)break;o.interruptIds.push(n.string());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Qa.fromPartial(t??{})},fromPartial(t){let e=rx();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??"",e.result=t.result??void 0,e.outcome=t.outcome??"",e.interruptIds=t.interruptIds?.map(n=>n)||[],e}};function ox(){return{baseEvent:void 0,subagentRunId:"",message:"",code:void 0}}var el={encode(t,e=new q){return t.baseEvent!==void 0&&L.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==""&&e.uint32(18).string(t.subagentRunId),t.message!==""&&e.uint32(26).string(t.message),t.code!==void 0&&e.uint32(34).string(t.code),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=ox();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=L.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.message=n.string();continue;case 4:if(i!==34)break;o.code=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return el.fromPartial(t??{})},fromPartial(t){let e=ox();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?L.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??"",e.message=t.message??"",e.code=t.code??void 0,e}};function ix(){return{textMessageStart:void 0,textMessageContent:void 0,textMessageEnd:void 0,toolCallStart:void 0,toolCallArgs:void 0,toolCallEnd:void 0,stateSnapshot:void 0,stateDelta:void 0,messagesSnapshot:void 0,raw:void 0,custom:void 0,runStarted:void 0,runFinished:void 0,runError:void 0,stepStarted:void 0,stepFinished:void 0,textMessageChunk:void 0,toolCallChunk:void 0,subagentStarted:void 0,subagentFinished:void 0,subagentError:void 0,toolCallResult:void 0,activitySnapshot:void 0,activityDelta:void 0,reasoningStart:void 0,reasoningMessageStart:void 0,reasoningMessageContent:void 0,reasoningMessageEnd:void 0,reasoningMessageChunk:void 0,reasoningEnd:void 0,reasoningEncryptedValue:void 0}}var lx={encode(t,e=new q){return t.textMessageStart!==void 0&&_a.encode(t.textMessageStart,e.uint32(10).fork()).join(),t.textMessageContent!==void 0&&Sa.encode(t.textMessageContent,e.uint32(18).fork()).join(),t.textMessageEnd!==void 0&&ka.encode(t.textMessageEnd,e.uint32(26).fork()).join(),t.toolCallStart!==void 0&&Ra.encode(t.toolCallStart,e.uint32(34).fork()).join(),t.toolCallArgs!==void 0&&Ia.encode(t.toolCallArgs,e.uint32(42).fork()).join(),t.toolCallEnd!==void 0&&Ca.encode(t.toolCallEnd,e.uint32(50).fork()).join(),t.stateSnapshot!==void 0&&Ma.encode(t.stateSnapshot,e.uint32(58).fork()).join(),t.stateDelta!==void 0&&Pa.encode(t.stateDelta,e.uint32(66).fork()).join(),t.messagesSnapshot!==void 0&&La.encode(t.messagesSnapshot,e.uint32(74).fork()).join(),t.raw!==void 0&&Ua.encode(t.raw,e.uint32(82).fork()).join(),t.custom!==void 0&&$a.encode(t.custom,e.uint32(90).fork()).join(),t.runStarted!==void 0&&Ha.encode(t.runStarted,e.uint32(98).fork()).join(),t.runFinished!==void 0&&Fa.encode(t.runFinished,e.uint32(106).fork()).join(),t.runError!==void 0&&Ga.encode(t.runError,e.uint32(114).fork()).join(),t.stepStarted!==void 0&&Ba.encode(t.stepStarted,e.uint32(122).fork()).join(),t.stepFinished!==void 0&&Va.encode(t.stepFinished,e.uint32(130).fork()).join(),t.textMessageChunk!==void 0&&Aa.encode(t.textMessageChunk,e.uint32(138).fork()).join(),t.toolCallChunk!==void 0&&Na.encode(t.toolCallChunk,e.uint32(146).fork()).join(),t.subagentStarted!==void 0&&Ja.encode(t.subagentStarted,e.uint32(154).fork()).join(),t.subagentFinished!==void 0&&Qa.encode(t.subagentFinished,e.uint32(162).fork()).join(),t.subagentError!==void 0&&el.encode(t.subagentError,e.uint32(170).fork()).join(),t.toolCallResult!==void 0&&Oa.encode(t.toolCallResult,e.uint32(178).fork()).join(),t.activitySnapshot!==void 0&&za.encode(t.activitySnapshot,e.uint32(186).fork()).join(),t.activityDelta!==void 0&&Da.encode(t.activityDelta,e.uint32(194).fork()).join(),t.reasoningStart!==void 0&&ja.encode(t.reasoningStart,e.uint32(202).fork()).join(),t.reasoningMessageStart!==void 0&&Za.encode(t.reasoningMessageStart,e.uint32(210).fork()).join(),t.reasoningMessageContent!==void 0&&Wa.encode(t.reasoningMessageContent,e.uint32(218).fork()).join(),t.reasoningMessageEnd!==void 0&&qa.encode(t.reasoningMessageEnd,e.uint32(226).fork()).join(),t.reasoningMessageChunk!==void 0&&Ya.encode(t.reasoningMessageChunk,e.uint32(234).fork()).join(),t.reasoningEnd!==void 0&&Ka.encode(t.reasoningEnd,e.uint32(242).fork()).join(),t.reasoningEncryptedValue!==void 0&&Xa.encode(t.reasoningEncryptedValue,e.uint32(250).fork()).join(),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=ix();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.textMessageStart=_a.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.textMessageContent=Sa.decode(n,n.uint32());continue;case 3:if(i!==26)break;o.textMessageEnd=ka.decode(n,n.uint32());continue;case 4:if(i!==34)break;o.toolCallStart=Ra.decode(n,n.uint32());continue;case 5:if(i!==42)break;o.toolCallArgs=Ia.decode(n,n.uint32());continue;case 6:if(i!==50)break;o.toolCallEnd=Ca.decode(n,n.uint32());continue;case 7:if(i!==58)break;o.stateSnapshot=Ma.decode(n,n.uint32());continue;case 8:if(i!==66)break;o.stateDelta=Pa.decode(n,n.uint32());continue;case 9:if(i!==74)break;o.messagesSnapshot=La.decode(n,n.uint32());continue;case 10:if(i!==82)break;o.raw=Ua.decode(n,n.uint32());continue;case 11:if(i!==90)break;o.custom=$a.decode(n,n.uint32());continue;case 12:if(i!==98)break;o.runStarted=Ha.decode(n,n.uint32());continue;case 13:if(i!==106)break;o.runFinished=Fa.decode(n,n.uint32());continue;case 14:if(i!==114)break;o.runError=Ga.decode(n,n.uint32());continue;case 15:if(i!==122)break;o.stepStarted=Ba.decode(n,n.uint32());continue;case 16:if(i!==130)break;o.stepFinished=Va.decode(n,n.uint32());continue;case 17:if(i!==138)break;o.textMessageChunk=Aa.decode(n,n.uint32());continue;case 18:if(i!==146)break;o.toolCallChunk=Na.decode(n,n.uint32());continue;case 19:if(i!==154)break;o.subagentStarted=Ja.decode(n,n.uint32());continue;case 20:if(i!==162)break;o.subagentFinished=Qa.decode(n,n.uint32());continue;case 21:if(i!==170)break;o.subagentError=el.decode(n,n.uint32());continue;case 22:if(i!==178)break;o.toolCallResult=Oa.decode(n,n.uint32());continue;case 23:if(i!==186)break;o.activitySnapshot=za.decode(n,n.uint32());continue;case 24:if(i!==194)break;o.activityDelta=Da.decode(n,n.uint32());continue;case 25:if(i!==202)break;o.reasoningStart=ja.decode(n,n.uint32());continue;case 26:if(i!==210)break;o.reasoningMessageStart=Za.decode(n,n.uint32());continue;case 27:if(i!==218)break;o.reasoningMessageContent=Wa.decode(n,n.uint32());continue;case 28:if(i!==226)break;o.reasoningMessageEnd=qa.decode(n,n.uint32());continue;case 29:if(i!==234)break;o.reasoningMessageChunk=Ya.decode(n,n.uint32());continue;case 30:if(i!==242)break;o.reasoningEnd=Ka.decode(n,n.uint32());continue;case 31:if(i!==250)break;o.reasoningEncryptedValue=Xa.decode(n,n.uint32());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return lx.fromPartial(t??{})},fromPartial(t){let e=ix();return e.textMessageStart=t.textMessageStart!==void 0&&t.textMessageStart!==null?_a.fromPartial(t.textMessageStart):void 0,e.textMessageContent=t.textMessageContent!==void 0&&t.textMessageContent!==null?Sa.fromPartial(t.textMessageContent):void 0,e.textMessageEnd=t.textMessageEnd!==void 0&&t.textMessageEnd!==null?ka.fromPartial(t.textMessageEnd):void 0,e.toolCallStart=t.toolCallStart!==void 0&&t.toolCallStart!==null?Ra.fromPartial(t.toolCallStart):void 0,e.toolCallArgs=t.toolCallArgs!==void 0&&t.toolCallArgs!==null?Ia.fromPartial(t.toolCallArgs):void 0,e.toolCallEnd=t.toolCallEnd!==void 0&&t.toolCallEnd!==null?Ca.fromPartial(t.toolCallEnd):void 0,e.stateSnapshot=t.stateSnapshot!==void 0&&t.stateSnapshot!==null?Ma.fromPartial(t.stateSnapshot):void 0,e.stateDelta=t.stateDelta!==void 0&&t.stateDelta!==null?Pa.fromPartial(t.stateDelta):void 0,e.messagesSnapshot=t.messagesSnapshot!==void 0&&t.messagesSnapshot!==null?La.fromPartial(t.messagesSnapshot):void 0,e.raw=t.raw!==void 0&&t.raw!==null?Ua.fromPartial(t.raw):void 0,e.custom=t.custom!==void 0&&t.custom!==null?$a.fromPartial(t.custom):void 0,e.runStarted=t.runStarted!==void 0&&t.runStarted!==null?Ha.fromPartial(t.runStarted):void 0,e.runFinished=t.runFinished!==void 0&&t.runFinished!==null?Fa.fromPartial(t.runFinished):void 0,e.runError=t.runError!==void 0&&t.runError!==null?Ga.fromPartial(t.runError):void 0,e.stepStarted=t.stepStarted!==void 0&&t.stepStarted!==null?Ba.fromPartial(t.stepStarted):void 0,e.stepFinished=t.stepFinished!==void 0&&t.stepFinished!==null?Va.fromPartial(t.stepFinished):void 0,e.textMessageChunk=t.textMessageChunk!==void 0&&t.textMessageChunk!==null?Aa.fromPartial(t.textMessageChunk):void 0,e.toolCallChunk=t.toolCallChunk!==void 0&&t.toolCallChunk!==null?Na.fromPartial(t.toolCallChunk):void 0,e.subagentStarted=t.subagentStarted!==void 0&&t.subagentStarted!==null?Ja.fromPartial(t.subagentStarted):void 0,e.subagentFinished=t.subagentFinished!==void 0&&t.subagentFinished!==null?Qa.fromPartial(t.subagentFinished):void 0,e.subagentError=t.subagentError!==void 0&&t.subagentError!==null?el.fromPartial(t.subagentError):void 0,e.toolCallResult=t.toolCallResult!==void 0&&t.toolCallResult!==null?Oa.fromPartial(t.toolCallResult):void 0,e.activitySnapshot=t.activitySnapshot!==void 0&&t.activitySnapshot!==null?za.fromPartial(t.activitySnapshot):void 0,e.activityDelta=t.activityDelta!==void 0&&t.activityDelta!==null?Da.fromPartial(t.activityDelta):void 0,e.reasoningStart=t.reasoningStart!==void 0&&t.reasoningStart!==null?ja.fromPartial(t.reasoningStart):void 0,e.reasoningMessageStart=t.reasoningMessageStart!==void 0&&t.reasoningMessageStart!==null?Za.fromPartial(t.reasoningMessageStart):void 0,e.reasoningMessageContent=t.reasoningMessageContent!==void 0&&t.reasoningMessageContent!==null?Wa.fromPartial(t.reasoningMessageContent):void 0,e.reasoningMessageEnd=t.reasoningMessageEnd!==void 0&&t.reasoningMessageEnd!==null?qa.fromPartial(t.reasoningMessageEnd):void 0,e.reasoningMessageChunk=t.reasoningMessageChunk!==void 0&&t.reasoningMessageChunk!==null?Ya.fromPartial(t.reasoningMessageChunk):void 0,e.reasoningEnd=t.reasoningEnd!==void 0&&t.reasoningEnd!==null?Ka.fromPartial(t.reasoningEnd):void 0,e.reasoningEncryptedValue=t.reasoningEncryptedValue!==void 0&&t.reasoningEncryptedValue!==null?Xa.fromPartial(t.reasoningEncryptedValue):void 0,e}};function sx(){return{provider:void 0,model:void 0,inputTokens:void 0,outputTokens:void 0,totalTokens:void 0,reasoningTokens:void 0,cachedInputTokens:void 0,cacheWriteInputTokens:void 0}}var tr={encode(t,e=new q){return t.provider!==void 0&&e.uint32(10).string(t.provider),t.model!==void 0&&e.uint32(18).string(t.model),t.inputTokens!==void 0&&e.uint32(24).int64(t.inputTokens),t.outputTokens!==void 0&&e.uint32(32).int64(t.outputTokens),t.totalTokens!==void 0&&e.uint32(40).int64(t.totalTokens),t.reasoningTokens!==void 0&&e.uint32(48).int64(t.reasoningTokens),t.cachedInputTokens!==void 0&&e.uint32(56).int64(t.cachedInputTokens),t.cacheWriteInputTokens!==void 0&&e.uint32(64).int64(t.cacheWriteInputTokens),e},decode(t,e){let n=t instanceof M?t:new M(t),r=e===void 0?n.len:n.pos+e,o=sx();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.provider=n.string();continue;case 2:if(i!==18)break;o.model=n.string();continue;case 3:if(i!==24)break;o.inputTokens=Kn(n.int64());continue;case 4:if(i!==32)break;o.outputTokens=Kn(n.int64());continue;case 5:if(i!==40)break;o.totalTokens=Kn(n.int64());continue;case 6:if(i!==48)break;o.reasoningTokens=Kn(n.int64());continue;case 7:if(i!==56)break;o.cachedInputTokens=Kn(n.int64());continue;case 8:if(i!==64)break;o.cacheWriteInputTokens=Kn(n.int64());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return tr.fromPartial(t??{})},fromPartial(t){let e=sx();return e.provider=t.provider??void 0,e.model=t.model??void 0,e.inputTokens=t.inputTokens??void 0,e.outputTokens=t.outputTokens??void 0,e.totalTokens=t.totalTokens??void 0,e.reasoningTokens=t.reasoningTokens??void 0,e.cachedInputTokens=t.cachedInputTokens??void 0,e.cacheWriteInputTokens=t.cacheWriteInputTokens??void 0,e}};function Kn(t){let e=globalThis.Number(t.toString());if(e>globalThis.Number.MAX_SAFE_INTEGER)throw new globalThis.Error("Value is larger than Number.MAX_SAFE_INTEGER");if(e<globalThis.Number.MIN_SAFE_INTEGER)throw new globalThis.Error("Value is smaller than Number.MIN_SAFE_INTEGER");return e}var Kr=t=>t&&typeof t=="object"?t:void 0,ke=t=>Array.isArray(t)?t:[],OI=()=>typeof process<"u"&&typeof process.env<"u"&&!!process.env.SUPPRESS_TRANSFORMATION_WARNINGS,cx=()=>{OI()||console.warn("[ag-ui][proto] Dropped a content part this build does not know: the protocol has a variant this SDK predates.")};var c4=new Set(Object.values(x)),MI={textMessageStart:"TEXT_MESSAGE_START",textMessageContent:"TEXT_MESSAGE_CONTENT",textMessageEnd:"TEXT_MESSAGE_END",textMessageChunk:"TEXT_MESSAGE_CHUNK",toolCallStart:"TOOL_CALL_START",toolCallArgs:"TOOL_CALL_ARGS",toolCallEnd:"TOOL_CALL_END",toolCallChunk:"TOOL_CALL_CHUNK",toolCallResult:"TOOL_CALL_RESULT",stateSnapshot:"STATE_SNAPSHOT",stateDelta:"STATE_DELTA",messagesSnapshot:"MESSAGES_SNAPSHOT",activitySnapshot:"ACTIVITY_SNAPSHOT",activityDelta:"ACTIVITY_DELTA",raw:"RAW",custom:"CUSTOM",runStarted:"RUN_STARTED",runFinished:"RUN_FINISHED",runError:"RUN_ERROR",stepStarted:"STEP_STARTED",stepFinished:"STEP_FINISHED",reasoningStart:"REASONING_START",reasoningMessageStart:"REASONING_MESSAGE_START",reasoningMessageContent:"REASONING_MESSAGE_CONTENT",reasoningMessageEnd:"REASONING_MESSAGE_END",reasoningMessageChunk:"REASONING_MESSAGE_CHUNK",reasoningEnd:"REASONING_END",reasoningEncryptedValue:"REASONING_ENCRYPTED_VALUE",subagentStarted:"SUBAGENT_STARTED",subagentFinished:"SUBAGENT_FINISHED",subagentError:"SUBAGENT_ERROR"},Xn=new Set([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]);var xn=t=>{let e=Kr(t);if(e){if([e.data,e.url,e.file].filter(Boolean).length>1)throw new Error("Invalid event: source carries more than one arm");if(e.data){let n=e.data;return{type:"data",value:n.value,mimeType:n.mimeType}}if(e.url){let n=e.url;return{type:"url",value:n.value,mimeType:n.mimeType}}if(e.file){let n=e.file;return{type:"file",value:n.value,provider:n.provider,mimeType:n.mimeType}}}};var dx=t=>{let e=Kr(t);if(e){if([e.text,e.image,e.audio,e.video,e.document].filter(Boolean).length>1)throw new Error("Invalid event: content part carries more than one arm");if(e.text){let n=e.text;return{type:"text",id:n.id,text:n.text,metadata:n.metadata}}if(e.image){let n=e.image;return n.source!==void 0&&xn(n.source)===void 0?void 0:{type:"image",id:n.id,source:xn(n.source),metadata:n.metadata}}if(e.audio){let n=e.audio;return n.source!==void 0&&xn(n.source)===void 0?void 0:{type:"audio",id:n.id,source:xn(n.source),metadata:n.metadata}}if(e.video){let n=e.video;return n.source!==void 0&&xn(n.source)===void 0?void 0:{type:"video",id:n.id,source:xn(n.source),metadata:n.metadata}}if(e.document){let n=e.document;return n.source!==void 0&&xn(n.source)===void 0?void 0:{type:"document",id:n.id,source:xn(n.source),metadata:n.metadata}}}},PI=new Set(["activity"]),LI=new Set(["user","tool"]),zI=new Set(["developer","system","assistant","user","tool","activity","reasoning"]);var ux=t=>{let e=Kr(t)??{},n={...e},r=typeof e.role=="string"?e.role:"",o=zI.has(r),i=o?LI.has(r):ke(e.contentParts).length>0,s=o?PI.has(r):!i&&e.activityContent!==void 0;if(!o&&(e.content!==void 0?1:0)+(ke(e.contentParts).length>0?1:0)+(e.activityContent!==void 0?1:0)>1)throw new Error("Invalid event: message carries more than one content form");if(o){if(!i&&ke(e.contentParts).length>0)throw new Error("Invalid event: message carries content parts for a role that has none");if(e.activityContent!==void 0&&!s)throw new Error("Invalid event: message carries activity content for a non-activity role");if(s&&e.content!==void 0)throw new Error("Invalid event: activity content cannot ride with other content forms");if(i&&e.content!==void 0&&ke(e.contentParts).length>0)throw new Error("Invalid event: message carries both string content and content parts")}return i&&e.content===void 0&&(n.content=ke(e.contentParts).map(a=>{let c=dx(a);return c===void 0&&cx(),c}).filter(a=>a!==void 0)),s&&e.activityContent!==void 0&&(n.content=e.activityContent),delete n.activityContent,delete n.contentParts,ke(e.toolCalls).length===0&&delete n.toolCalls,Object.keys(n).forEach(a=>{n[a]===void 0&&delete n[a]}),n},Bh=t=>{if(Array.isArray(t)){for(let n of t)Bh(n);return}let e=Kr(t);if(e)for(let n of Object.keys(e))e[n]===void 0?delete e[n]:Bh(e[n])};var DI=t=>{let e=Kr(t);if(!e)return;let n={};return e.threadId!==void 0&&(n.threadId=e.threadId),e.runId!==void 0&&(n.runId=e.runId),e.protocolVersion!==void 0&&(n.protocolVersion=e.protocolVersion),e.parentRunId!==void 0&&(n.parentRunId=e.parentRunId),e.state!==void 0&&(n.state=e.state),n.messages=ke(e.messages).map(ux).filter(r=>r!==void 0),n.tools=ke(e.tools),n.context=ke(e.context),e.forwardedProps!==void 0&&(n.forwardedProps=e.forwardedProps),n.resume=ke(e.resume),n};var Vh={TextMessageStartEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},BaseEvent:{singular:new Set([3,4]),descend:{},google:{3:"google.protobuf.Value",4:"google.protobuf.Struct"}},TextMessageContentEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},TextMessageEndEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ToolCallStartEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ToolCallArgsEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ToolCallEndEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},StateSnapshotEvent:{singular:new Set([1,2]),descend:{1:"BaseEvent"},google:{2:"google.protobuf.Value"}},StateDeltaEvent:{singular:new Set([1]),descend:{1:"BaseEvent",2:"JsonPatchOperation"}},JsonPatchOperation:{singular:new Set([4]),descend:{},google:{4:"google.protobuf.Value"}},MessagesSnapshotEvent:{singular:new Set([1]),descend:{1:"BaseEvent",2:"Message"}},Message:{singular:new Set([9,13]),descend:{5:"ToolCall",8:"InputContent"},google:{9:"google.protobuf.Struct",13:"google.protobuf.Struct"}},ToolCall:{singular:new Set([3,4]),descend:{},google:{4:"google.protobuf.Struct"}},InputContent:{singular:new Set([1,2,3,4,5]),descend:{1:"TextInputPart",2:"ImageInputPart",3:"AudioInputPart",4:"VideoInputPart",5:"DocumentInputPart"},arms:new Set([1,2,3,4,5])},TextInputPart:{singular:new Set([3]),descend:{},google:{3:"google.protobuf.Value"}},ImageInputPart:{singular:new Set([1,2]),descend:{1:"InputContentSource"},google:{2:"google.protobuf.Value"}},InputContentSource:{singular:new Set([1,2,3]),descend:{},arms:new Set([1,2,3])},AudioInputPart:{singular:new Set([1,2]),descend:{1:"InputContentSource"},google:{2:"google.protobuf.Value"}},VideoInputPart:{singular:new Set([1,2]),descend:{1:"InputContentSource"},google:{2:"google.protobuf.Value"}},DocumentInputPart:{singular:new Set([1,2]),descend:{1:"InputContentSource"},google:{2:"google.protobuf.Value"}},RawEvent:{singular:new Set([1,2]),descend:{1:"BaseEvent"},google:{2:"google.protobuf.Value"}},CustomEvent:{singular:new Set([1,3]),descend:{1:"BaseEvent"},google:{3:"google.protobuf.Value"}},RunStartedEvent:{singular:new Set([1,5]),descend:{1:"BaseEvent",5:"RunAgentInput"}},RunAgentInput:{singular:new Set([4,8]),descend:{5:"Message",6:"Tool",9:"ResumeEntry"},google:{4:"google.protobuf.Value",8:"google.protobuf.Value"}},Tool:{singular:new Set([3,4]),descend:{},google:{3:"google.protobuf.Value",4:"google.protobuf.Struct"}},ResumeEntry:{singular:new Set([3,4]),descend:{},google:{3:"google.protobuf.Value",4:"google.protobuf.Struct"}},RunFinishedEvent:{singular:new Set([1,4]),descend:{1:"BaseEvent",6:"Interrupt"},google:{4:"google.protobuf.Value"}},Interrupt:{singular:new Set([5,7]),descend:{},google:{5:"google.protobuf.Value",7:"google.protobuf.Value"}},RunErrorEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},StepStartedEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},StepFinishedEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},TextMessageChunkEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ToolCallChunkEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},SubagentStartedEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},SubagentFinishedEvent:{singular:new Set([1,3]),descend:{1:"BaseEvent"},google:{3:"google.protobuf.Value"}},SubagentErrorEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ToolCallResultEvent:{singular:new Set([1]),descend:{1:"BaseEvent",7:"InputContent"}},ActivitySnapshotEvent:{singular:new Set([1,5]),descend:{1:"BaseEvent"},google:{5:"google.protobuf.Struct"}},ActivityDeltaEvent:{singular:new Set([1]),descend:{1:"BaseEvent",5:"JsonPatchOperation"}},ReasoningStartEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningMessageStartEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningMessageContentEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningMessageEndEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningMessageChunkEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningEndEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningEncryptedValueEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},"google.protobuf.Struct":{singular:new Set,descend:{1:"google.protobuf.Struct.FieldsEntry"}},"google.protobuf.Struct.FieldsEntry":{singular:new Set([2]),descend:{2:"google.protobuf.Value"}},"google.protobuf.Value":{singular:new Set([5,6]),descend:{5:"google.protobuf.Struct",6:"google.protobuf.ListValue"},arms:new Set([1,2,3,4,5,6]),armWireTypes:{1:0,2:1,3:2,4:0,5:2,6:2}},"google.protobuf.ListValue":{singular:new Set,descend:{1:"google.protobuf.Value"}}},hx={1:"TextMessageStartEvent",2:"TextMessageContentEvent",3:"TextMessageEndEvent",4:"ToolCallStartEvent",5:"ToolCallArgsEvent",6:"ToolCallEndEvent",7:"StateSnapshotEvent",8:"StateDeltaEvent",9:"MessagesSnapshotEvent",10:"RawEvent",11:"CustomEvent",12:"RunStartedEvent",13:"RunFinishedEvent",14:"RunErrorEvent",15:"StepStartedEvent",16:"StepFinishedEvent",17:"TextMessageChunkEvent",18:"ToolCallChunkEvent",19:"SubagentStartedEvent",20:"SubagentFinishedEvent",21:"SubagentErrorEvent",22:"ToolCallResultEvent",23:"ActivitySnapshotEvent",24:"ActivityDeltaEvent",25:"ReasoningStartEvent",26:"ReasoningMessageStartEvent",27:"ReasoningMessageContentEvent",28:"ReasoningMessageEndEvent",29:"ReasoningMessageChunkEvent",30:"ReasoningEndEvent",31:"ReasoningEncryptedValueEvent"};function Yr(t,e){let n=0,r=0;for(;;){if(e.offset>=t.length)throw new Error("Invalid event");let o=t[e.offset++];if(r<28?n+=(o&127)*2**r:r===28&&(n+=(o&15)*2**28),r+=7,(o&128)===0)return n}}function px(t,e){let n={offset:0},r=0,o=0;for(;n.offset<t.length;){let i=Yr(t,n),s=Math.floor(i/8),a=i%8;if(s===0)throw new Error("Invalid event");if(a===3){r+=1;continue}if(a===4){if(r-=1,r<0)throw new Error("Invalid event");continue}if(a===0)Yr(t,n);else if(a===1)n.offset+=8;else if(a===2){let c=Yr(t,n);if(n.offset+c>t.length)throw new Error("Invalid event");if(r===0){if(e.arms?.has(s)){if(o!==0&&o!==s)throw new Error("Invalid event");o=s}let l=e.descend[s];if(l!==void 0){let d=Vh[l];d!==void 0&&px(t.subarray(n.offset,n.offset+c),d)}}n.offset+=c}else if(a===5)n.offset+=4;else throw new Error("Invalid event");if(n.offset>t.length)throw new Error("Invalid event")}if(r!==0)throw new Error("Invalid event")}function UI(t){let e=new Set,n={offset:0},r=0;for(;n.offset<t.length;){let o=Yr(t,n),i=Math.floor(o/8),s=o%8;if(i===0)throw new Error("Invalid event");if(s===3){r+=1;continue}if(s===4){if(r-=1,r<0)throw new Error("Invalid event");continue}if(r===0&&Xn.has(i)){if(e.size>0&&!e.has(i))throw new Error("Invalid event");e.add(i)}if(s===0)Yr(t,n);else if(s===1)n.offset+=8;else if(s===2){let a=Yr(t,n);if(n.offset+a>t.length)throw new Error("Invalid event");if(r===0){let c=hx[i];if(c!==void 0){let l=Vh[c];l!==void 0&&px(t.subarray(n.offset,n.offset+a),l)}}n.offset+=a}else if(s===5)n.offset+=4;else throw new Error("Invalid event");if(n.offset>t.length)throw new Error("Invalid event")}if(r!==0)throw new Error("Invalid event")}function ax(t){if(t.length===1)return t[0];let e=new Uint8Array(t.reduce((r,o)=>r+o.length,0)),n=0;for(let r of t)e.set(r,n),n+=r.length;return e}function fx(t,e){let n=new M(t),r=[],o=new Map,i,s=!1;for(;n.pos<n.len;){let c=n.pos,[l,d]=n.tag(),u=d===2?n.bytes():void 0;u===void 0&&n.skip(d,l);let p=e.arms?.has(l)&&d===(e.armWireTypes?.[l]??2);if(p){if(i!==void 0&&i!==l){let T=o.get(i);T!==void 0&&(r[T]=void 0),o.delete(i),s=!0}if(i=l,!e.singular.has(l)){let T=o.get(l);T!==void 0&&(r[T]=void 0,o.delete(l),s=!0)}}let f=e.descend[l]??e.google?.[l],g=u!==void 0&&(e.singular.has(l)||f!==void 0),m=o.get(l),v=m===void 0?void 0:r[m]?.payloads;if(g&&e.singular.has(l)&&v!==void 0){v.push(u),s=!0;continue}(g||p)&&o.set(l,r.length),r.push({number:l,raw:t.subarray(c,n.pos),...g&&{payloads:[u]},child:f===void 0?void 0:Vh[f]})}let a=[];for(let c of r)if(c!==void 0){if(c.payloads!==void 0){let l=ax(c.payloads),d=c.child===void 0?l:fx(l,c.child);if(c.payloads.length>1||d!==l){a.push(new q().uint32(c.number*8+2).bytes(d).finish()),s=!0;continue}}a.push(c.raw)}return s?ax(a):t}var jh=class extends Error{constructor(t="Unknown event type"){super(t),this.name="AGUIUnknownEventTypeError"}};function mx(t,e,n,r){let o=0,i=0,s=0;for(;;){if(e.offset>=t.length||s>=n)return-1;let a=t[e.offset++];if(s+=1,s===n&&a>r)return-1;if(o+=(a&127)*2**i,i+=7,(a&128)===0)return o}}var tl=(t,e)=>mx(t,e,5,15),gx=(t,e)=>mx(t,e,10,1);function $I(t){let e={offset:0},n=[];for(;e.offset<t.length;){let r=tl(t,e);if(r<0)return!1;let o=Math.floor(r/8),i=r%8;if(o===0)return!1;if(i===3)n.push(o);else if(i===4){if(n.pop()!==o)return!1}else if(i===0){if(gx(t,e)<0)return!1}else if(i===1)e.offset+=8;else if(i===5)e.offset+=4;else if(i===2){let s=tl(t,e);if(s<0||e.offset+s>t.length)return!1;e.offset+=s}else return!1;if(e.offset>t.length)return!1}return n.length===0}function HI(t){let e={offset:0},n=[],r=0;for(;e.offset<t.length;){let o=tl(t,e);if(o<0)return!1;let i=Math.floor(o/8),s=o%8;if(i===0)return!1;let a=n.length===0;if(s===3){if(a&&Xn.has(i))return!1;n.push(i)}else if(s===4){if(n.pop()!==i)return!1}else if(s===0){if(a&&Xn.has(i)||gx(t,e)<0)return!1}else if(s===1){if(a&&Xn.has(i))return!1;e.offset+=8}else if(s===5){if(a&&Xn.has(i))return!1;e.offset+=4}else if(s===2){let c=tl(t,e);if(c<0||e.offset+c>t.length)return!1;if(a){if(Xn.has(i)||!$I(t.subarray(e.offset,e.offset+c)))return!1;r+=1}e.offset+=c}else return!1;if(e.offset>t.length)return!1}return n.length===0&&r>0}function vx(t){UI(t);let e=lx.decode(fx(t,{singular:Xn,descend:hx})),n=Object.entries(e).filter(([,c])=>c!==void 0);if(n.length!==1)throw n.length===0&&HI(t)?new jh:new Error("Invalid event");let r=n[0],o=MI[r[0]];if(o===void 0)throw new Error("Invalid event");let i=r[1],s=Kr(i.baseEvent);if(!s)throw new Error("Invalid event");let a=NI[s.type];if(a!==o)throw new Error("Invalid event: envelope carries "+o+" but the base event declares "+String(a));if(i.type=o,i.timestamp=s.timestamp,i.rawEvent=s.rawEvent,s.metadata!==void 0&&(i.metadata=s.metadata),delete i.baseEvent,i.type==="MESSAGES_SNAPSHOT"&&Array.isArray(i.messages)&&(i.messages=i.messages.map(ux).filter(c=>c!==void 0)),i.type==="RUN_FINISHED"){let c=i,l=typeof c.outcome=="string"&&c.outcome!==""?c.outcome:void 0,d={};d.pendingToolCallIds=c.pendingToolCallIds,delete c.pendingToolCallIds,d.interrupts=c.interrupts,delete c.interrupts,delete c.outcome,l===void 0&&(ke(d.pendingToolCallIds).length>0&&(c.pendingToolCallIds=d.pendingToolCallIds),ke(d.interrupts).length>0&&(c.interrupts=d.interrupts)),l==="success"&&(c.outcome={type:"success",...ke(d.pendingToolCallIds).length>0?{pendingToolCallIds:d.pendingToolCallIds}:{},...ke(d.interrupts).length>0?{interrupts:d.interrupts}:{}}),l==="interrupt"&&(c.outcome={type:"interrupt",interrupts:ke(d.interrupts),...ke(d.pendingToolCallIds).length>0?{pendingToolCallIds:d.pendingToolCallIds}:{}}),l==="cancelled"&&(c.outcome={type:"cancelled",...ke(d.pendingToolCallIds).length>0?{pendingToolCallIds:d.pendingToolCallIds}:{},...ke(d.interrupts).length>0?{interrupts:d.interrupts}:{}}),l!==void 0&&!["success","interrupt","cancelled"].includes(l)&&(c.outcome={type:l,...ke(d.pendingToolCallIds).length>0?{pendingToolCallIds:d.pendingToolCallIds}:{},...ke(d.interrupts).length>0?{interrupts:d.interrupts}:{}})}if(i.type==="SUBAGENT_FINISHED"){let c=i,l=typeof c.outcome=="string"&&c.outcome!==""?c.outcome:void 0,d={};d.interruptIds=c.interruptIds,delete c.interruptIds,delete c.outcome,l===void 0&&ke(d.interruptIds).length>0&&(c.interruptIds=d.interruptIds),l==="success"&&(c.outcome={type:"success",...ke(d.interruptIds).length>0?{interruptIds:d.interruptIds}:{}}),l==="suspended"&&(c.outcome={type:"suspended",...ke(d.interruptIds).length>0?{interruptIds:d.interruptIds}:{}}),l!==void 0&&!["success","suspended"].includes(l)&&(c.outcome={type:l,...ke(d.interruptIds).length>0?{interruptIds:d.interruptIds}:{}})}if(i.type==="STATE_DELTA"&&Array.isArray(i.delta)&&(i.delta=i.delta.map(c=>{let l=aw[c.op];return c.op=typeof l=="string"&&l!=="UNRECOGNIZED"?l.toLowerCase():String(c.op),Object.keys(c).forEach(d=>{c[d]===void 0&&delete c[d]}),c})),i.type==="ACTIVITY_DELTA"&&Array.isArray(i.patch)&&(i.patch=i.patch.map(c=>{let l=aw[c.op];return c.op=typeof l=="string"&&l!=="UNRECOGNIZED"?l.toLowerCase():String(c.op),Object.keys(c).forEach(d=>{c[d]===void 0&&delete c[d]}),c})),i.type==="RUN_FINISHED"&&Array.isArray(i.usage)&&i.usage.length===0&&delete i.usage,i.type==="RUN_ERROR"&&Array.isArray(i.usage)&&i.usage.length===0&&delete i.usage,i.type==="TOOL_CALL_RESULT"){let c=i;if(c.content!==void 0&&ke(c.contentParts).length>0)throw new Error("Invalid event: content carries both string content and content parts");c.content===void 0&&(c.content=ke(c.contentParts).map(l=>{let d=dx(l);return d===void 0&&cx(),d}).filter(l=>l!==void 0)),delete c.contentParts}return i.type==="RUN_STARTED"&&i.input!==void 0&&(i.input=DI(i.input)),Bh(i),i}var Zh="application/vnd.ag-ui.event+proto";var Wh=/^[v^~<>=]*?(\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+))?(?:-([\da-z\-]+(?:\.[\da-z\-]+)*))?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i,qh=t=>{if(typeof t!="string")throw new TypeError("Invalid argument expected string");let e=t.match(Wh);if(!e)throw new Error(`Invalid argument not valid semver ('${t}' received)`);return e.shift(),e},bx=t=>t==="*"||t==="x"||t==="X",yx=t=>{let e=parseInt(t,10);return isNaN(e)?t:e},GI=(t,e)=>typeof t!=typeof e?[String(t),String(e)]:[t,e],BI=(t,e)=>{if(bx(t)||bx(e))return 0;let[n,r]=GI(yx(t),yx(e));return n>r?1:n<r?-1:0},Yh=(t,e)=>{for(let n=0;n<Math.max(t.length,e.length);n++){let r=BI(t[n]||"0",e[n]||"0");if(r!==0)return r}return 0};var nr=(t,e)=>{let n=qh(t),r=qh(e),o=n.pop(),i=r.pop(),s=Yh(n,r);return s!==0?s:o&&i?Yh(o.split("."),i.split(".")):o||i?o?-1:1:0};var Kh=t=>typeof t=="string"&&/^[v\d]/.test(t)&&Wh.test(t);var wx="@ag-ui/client";function VI(t){if(!t.metadata||!Object.prototype.hasOwnProperty.call(t.metadata,wx))return;let e=t.metadata?.[wx];if(!e||typeof e!="object"||Array.isArray(e))return[];if(!Object.prototype.hasOwnProperty.call(e,"authoritativeActivityTypes"))return;let n=e.authoritativeActivityTypes;return n===null?null:Array.isArray(n)&&n.every(r=>typeof r=="string")?n:[]}var ae=t=>{if(typeof structuredClone=="function")return structuredClone(t);try{return JSON.parse(JSON.stringify(t))}catch{return Array.isArray(t)?[...t]:{...t}}};function ze(){return mn()}function jI(t){return t instanceof TypeError?/read[- ]?only|not extensible|cannot add property|cannot delete property|can't be deleted|unable to delete property|object is frozen|is not writable/i.test(t.message):!1}function lp(t){if(Object.freeze(t),typeof t=="object"&&t)for(let e of Object.values(t))typeof e=="object"&&e&&!Object.isFrozen(e)&&lp(e);return t}var xx=512*1024;function Ex(t,e,n){let r=0,o=[t,e],i=new WeakSet;for(;o.length>0;){let s=o.pop();if(typeof s=="string"){if(r+=s.length,r>n)return!0}else if(typeof s=="object"&&s){if(i.has(s))continue;if(i.add(s),Array.isArray(s))for(let a=0;a<s.length;a++)o.push(s[a]);else{let a=Object.keys(s);for(let c=0;c<a.length;c++){let l=a[c];if(r+=l.length,r>n)return!0;o.push(s[l])}}}}return!1}async function fe(t,e,n,r){let o=typeof process<"u"&&process.env!==void 0,i=o&&!!process.env.VITEST_WORKER_ID,s=o&&!!process.env.VITEST_WORKER_ID,a=s&&!Ex(e,n,xx),c=a?ae(e):e,l=a?ae(n):n,d=!1,u=!1,p;for(let f of t)try{a&&(lp(c),lp(l));let g=await r(f,c,l);if(g===void 0)continue;let m=!1;if(g.messages!==void 0&&g.messages!==c&&(c=ae(g.messages),d=!0,m=!0),g.state!==void 0&&g.state!==l&&(l=ae(g.state),u=!0,m=!0),a&&m&&Ex(c,l,xx)&&(a=!1),p=g.stopPropagation,p===!0)break}catch(g){if(i&&g instanceof TypeError)throw g;a&&s&&jI(g)?console.error("AG-UI: Subscriber attempted to mutate frozen inputs in-place. Return mutations via AgentStateMutation instead of mutating directly.",g):console.error("Subscriber error:",g);continue}return{...d?{messages:Object.isFrozen(c)?ae(c):c}:{},...u?{state:Object.isFrozen(l)?ae(l):l}:{},...p===void 0?{}:{stopPropagation:p}}}function ZI(t,e={waiting:0}){return n=>new Se(r=>{let o=[],i=0,s=!1,a=!1,c,l=()=>{if(s||r.closed)return;if(i===o.length){o.length=0,i=0,a&&r.complete();return}let u=o[i];o[i]=void 0,i+=1,--e.waiting,s=!0;let p;try{p=t(u)}catch(f){r.error(f);return}p.then(f=>{r.closed||(c=f.subscribe({next:g=>r.next(g),error:g=>r.error(g),complete:()=>{c=void 0,s=!1,l()}}))},f=>r.error(f))},d=n.subscribe({next:u=>{o.push(u),e.waiting+=1,l()},error:u=>r.error(u),complete:()=>{a=!0,l()}});return()=>{d.unsubscribe(),c?.unsubscribe()}})}var Tx=Symbol("no key");function WI(t,e){let n=t?.toolCalls;if(!Array.isArray(n))return!1;for(let r of n)if(r?.id===e)return!0;return!1}var qI=class{constructor(){this.covered=0,this.firstById=new Map,this.firstByToolCallId=new Map,this.idAt=[],this.toolCallIdsAt=[]}indexOf(t,e){this.sync(t);let n=this.firstById.get(e);return n!==void 0&&t[n]?.id!==e&&(this.rebuild(t),n=this.firstById.get(e)),n??-1}find(t,e){let n=this.indexOf(t,e);return n===-1?void 0:t[n]}toolCallOwner(t,e){this.sync(t);let n=this.firstByToolCallId.get(e);return n!==void 0&&!WI(t[n],e)&&(this.rebuild(t),n=this.firstByToolCallId.get(e)),n===void 0?void 0:t[n]}addedToolCall(t,e,n){if(t!==this.list)return;this.sync(t);let r=this.firstByToolCallId.get(n);if(!(r!==void 0&&t[r]===e)){if(r===void 0){let o=this.firstById.get(e.id);if(o!==void 0&&t[o]===e){this.firstByToolCallId.set(n,o),(this.toolCallIdsAt[o]??=[]).push(n);return}}this.invalidate()}}insertedBefore(t,e){if(!(t!==this.list||e>=this.covered)){for(let n=this.covered-1;n>=e;n--){this.idAt[n]!==Tx&&this.firstById.delete(this.idAt[n]);for(let r of this.toolCallIdsAt[n]??[])this.firstByToolCallId.delete(r)}this.idAt.length=e,this.toolCallIdsAt.length=e,this.covered=e}}invalidate(){this.list=void 0}sync(t){if(t!==this.list||t.length<this.covered){this.rebuild(t);return}for(let e=this.covered;e<t.length;e++)this.add(t[e],e);this.covered=t.length}rebuild(t){this.list=t,this.covered=0,this.firstById.clear(),this.firstByToolCallId.clear(),this.idAt=[],this.toolCallIdsAt=[],this.sync(t)}add(t,e){if(this.idAt[e]=Tx,this.toolCallIdsAt[e]=void 0,typeof t!="object"||!t)return;let n=t.id;this.firstById.has(n)||(this.firstById.set(n,e),this.idAt[e]=n);let r=t.toolCalls;if(Array.isArray(r))for(let o of r){if(typeof o!="object"||!o)continue;let i=o.id;this.firstByToolCallId.has(i)||(this.firstByToolCallId.set(i,e),(this.toolCallIdsAt[e]??=[]).push(i))}}};function ol(t){if(!t)return{enabled:!1,events:!1,lifecycle:!1,verbose:!1};if(t===!0)return{enabled:!0,events:!0,lifecycle:!0,verbose:!0};let e=t.events??!0,n=t.lifecycle??!0,r=t.verbose??!1;return{enabled:e||n,events:e,lifecycle:n,verbose:r}}function ir(t){if(t instanceof cp)return t;if(t===!0)return new cp(ol(!0))}var cp=class{constructor(t){this.config=t}event(t,e,n,r){this.config.events&&(this.config.verbose?console.debug(`[${t}] ${e}`,typeof n=="string"?n:JSON.stringify(n)):console.debug(`[${t}] ${e}`,r??n))}lifecycle(t,e,n){this.config.lifecycle&&(n?console.debug(`[${t}] ${e}`,n):console.debug(`[${t}] ${e}`))}get eventsEnabled(){return this.config.events}get lifecycleEnabled(){return this.config.lifecycle}get enabled(){return this.config.enabled}};function Xh(t){return t.enabled?new cp(t):void 0}function YI(t,e,n,r){if(e){let i=r.find(t,e);if(i?.role==="assistant")return i;i&&console.warn(`TOOL_CALL_START: parentMessageId '${e}' matches a '${i.role}' message, not assistant \u2014 falling back to toolCallId`);let s={id:i?n:e,role:"assistant",toolCalls:[]};return t.push(s),s}let o={id:n,role:"assistant",toolCalls:[]};return t.push(o),o}function yt(t,e){return!t||e.metadata===void 0?!1:(t.metadata=gg(t.metadata,ae(e.metadata)),!0)}var rr=t=>typeof t=="object"&&t?t.role:void 0;function Hx(t){if(rr(t)!=="assistant")return[];let e=t.toolCalls;if(!Array.isArray(e))return[];let n=[];for(let r of e){if(typeof r!="object"||!r)continue;let o=r.id;typeof o=="string"&&n.push(o)}return n}function dp(t){let e=new Map,n=new Map,r=(g,m)=>{m.answered=!0,n.set(g,n.get(g)-1)},o=new Map,i=new Map,s=(g,m,v)=>{let T=g.get(m);T?T.push(v):g.set(m,[v])},a=-1;for(let g=0;g<t.length;g++){let m=t[g];if(typeof m!="object"||!m)continue;let v=rr(m);if(v==="tool"){let T=m.toolCallId;if(typeof T!="string")continue;let w=e.get(T);if(!w){s(i,T,g);continue}let P;for(let F=w.length-1;F>=0&&w[F].issuer===a;F--)w[F].answered||(P=w[F]);if(P){r(T,P);continue}n.get(T)>0&&s(o,T,g)}else if(v!=="activity"&&v!=="reasoning"){a=g;for(let T of Hx(m))s(e,T,{issuer:g,answered:!1}),n.set(T,(n.get(T)??0)+1)}}let c=new Map,l=[],d=(g,m,v)=>{r(g,v),s(c,v.issuer,m),l[m]=!0};for(let[g,m]of o){let v=e.get(g),T=v.length-1;for(let w=m.length-1;w>=0;w--){let P=m[w];for(;T>=0&&(v[T].answered||v[T].issuer>=P);)T--;if(T<0)break;d(g,P,v[T])}}for(let[g,m]of i){let v=e.get(g);v?.length!==1||v[0].answered||d(g,m[0],v[0])}if(c.size===0)return t;for(let g of c.values())g.sort((m,v)=>m-v);let u=[],p,f=()=>{if(p){let g=u.length;for(let v=u.length-1;v>=0;v--){let T=u[v],w=rr(T);if(typeof T=="object"&&T&&w!=="activity"&&w!=="reasoning")break;w==="reasoning"&&(g=v)}let m=u.splice(g);for(let v of p)u.push(t[v]);for(let v of m)u.push(v)}p=void 0};for(let g=0;g<t.length;g++){if(l[g])continue;let m=t[g],v=rr(m);typeof m=="object"&&m&&v!=="tool"&&v!=="activity"&&v!=="reasoning"&&f(),u.push(m),p=c.get(g)??p}return f(),u}function KI(t){let e={...t};t.role==="activity"&&(e.content=ae(t.content));let n=t.toolCalls;return Array.isArray(n)&&(e.toolCalls=n.map(r=>r?.function?{...r,function:{...r.function}}:{...r})),e}function XI(t,e,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!1;for(let o of r){let i=o==="content"?n:t[o],s=e[o];if(o==="toolCalls"&&Array.isArray(i)&&Array.isArray(s)){if(!JI(i,s))return!1}else if(i!==s)return!1}return!0}function JI(t,e){if(t.length!==e.length)return!1;for(let n=0;n<t.length;n+=1){let r=t[n],o=e[n],i=Object.keys(r);if(i.length!==Object.keys(o).length)return!1;for(let s of i)if(s==="function"&&r.function&&o.function){let a=r.function,c=o.function,l=Object.keys(a);if(l.length!==Object.keys(c).length)return!1;for(let d of l)if(a[d]!==c[d])return!1}else if(r[s]!==o[s])return!1}return!0}var Fx=(t,e,n,r,o,i)=>{let s=ir(o),a=i?.coalesce===!0,c={waiting:0},l=ae(n.messages),d=ae(t.state),u={},p=new qI,f=new Set,g=new Set,m=[],v=new Set,T=E=>{let k=E.outcome?.type==="success"?E.outcome.pendingToolCallIds:void 0;return k!==void 0&&k.length>0?[...k]:m.filter(b=>!v.has(b))},w=E=>{E.messages!==void 0&&(l=E.messages,u.messages=E.messages),E.state!==void 0&&(d=E.state,u.state=E.state)},P=new WeakMap,F=E=>E.map(k=>{let b=P.get(k);if(b!==void 0&&XI(b.copy,k,b.content))return b.copy;let _=KI(k);return P.set(k,{copy:_,content:k.content}),_}),y=()=>{if(a&&c.waiting>0)return gn;let E={};return u.messages!==void 0&&(E.messages=F(u.messages)),u.state!==void 0&&(E.state=ae(u.state)),u={},E.messages!==void 0||E.state!==void 0?we(E):gn};return e.pipe(ZI(async E=>{let k=await fe(r,l,d,(b,_,A)=>b.onEvent?.({event:E,agent:n,input:t,messages:_,state:A}));if(w(k),k.stopPropagation===!0?s?.event("APPLY","Event dropped:",E,{type:E.type,reason:"stopPropagation by subscriber"}):s?.event("APPLY","Event applied:",E,{type:E.type,subscribers:r.length}),k.stopPropagation===!0)return y();switch(E.type){case x.TEXT_MESSAGE_START:{let b=await fe(r,l,d,(_,A,N)=>_.onTextMessageStartEvent?.({event:E,messages:A,state:N,agent:n,input:t}));if(w(b),b.stopPropagation!==!0){let{messageId:_,role:A="assistant",name:N,subagentRunId:D}=E,U=p.find(l,_);if(U?.role==="activity")return console.warn(`TEXT_MESSAGE_START: Message '${_}' is an activity message \u2014 message ids must be unique across activity and text messages`),y();let V=U;if(!V){let Z={id:_,role:A,content:"",...N!==void 0&&{name:N},...D!=null&&{subagentRunId:D}};l.push(Z),V=Z}let ne=yt(V,E);(!U||ne)&&w({messages:l})}return y()}case x.TEXT_MESSAGE_CONTENT:{let{messageId:b,delta:_}=E,A=p.find(l,b);if(!A)return console.warn(`TEXT_MESSAGE_CONTENT: No message found with ID '${b}'`),y();if(A.role==="activity")return console.warn(`TEXT_MESSAGE_CONTENT: Message '${b}' is an activity message \u2014 message ids must be unique across activity and text messages`),y();let N=await fe(r,l,d,(D,U,V)=>D.onTextMessageContentEvent?.({event:E,messages:U,state:V,agent:n,input:t,textMessageBuffer:typeof A.content=="string"?A.content:""}));return w(N),N.stopPropagation!==!0&&(A.content=`${typeof A.content=="string"?A.content:""}${_}`,yt(A,E),w({messages:l})),y()}case x.TEXT_MESSAGE_END:{let{messageId:b}=E,_=p.find(l,b);if(!_)return console.warn(`TEXT_MESSAGE_END: No message found with ID '${b}'`),y();if(_.role==="activity")return console.warn(`TEXT_MESSAGE_END: Message '${b}' is an activity message \u2014 message ids must be unique across activity and text messages`),y();let A=await fe(r,l,d,(N,D,U)=>N.onTextMessageEndEvent?.({event:E,messages:D,state:U,agent:n,input:t,textMessageBuffer:typeof _.content=="string"?_.content:""}));return w(A),A.stopPropagation!==!0&&yt(_,E)&&w({messages:l}),await Promise.all(r.map(N=>N.onNewMessage?.({message:_,messages:l,state:d,agent:n,input:t}))),y()}case x.TOOL_CALL_START:{let b=await fe(r,l,d,(_,A,N)=>_.onToolCallStartEvent?.({event:E,messages:A,state:N,agent:n,input:t}));if(w(b),b.stopPropagation!==!0){let{toolCallId:_,toolCallName:A,parentMessageId:N,subagentRunId:D}=E;m.includes(_)||m.push(_);let U=p.toolCallOwner(l,_)?.toolCalls?.find(ve=>ve.id===_);if(f.has(_)||(f.add(_),U&&g.add(_)),U){let ve=U.function.name!==A;return ve&&(console.warn(`TOOL_CALL_START: tool call '${_}' already exists with name '${U.function.name}' \u2014 updating it to '${A}'`),U.function.name=A),(yt(U,E)||ve)&&w({messages:l}),y()}let V=l.length,ne=YI(l,N,_,p);l.length!==V&&p.indexOf(l,ne.id)===l.length-1&&D!=null&&ne.subagentRunId===void 0&&(ne.subagentRunId=D),ne.toolCalls??=[];let Z={id:_,type:"function",function:{name:A,arguments:""}};ne.toolCalls.push(Z),p.addedToolCall(l,ne,_),yt(Z,E),w({messages:l})}return y()}case x.TOOL_CALL_ARGS:{let{toolCallId:b,delta:_}=E,A=p.toolCallOwner(l,b);if(!A)return console.warn(`TOOL_CALL_ARGS: No message found containing tool call with ID '${b}'`),y();let N=A.toolCalls?.find(U=>U.id===b);if(!N)return console.warn(`TOOL_CALL_ARGS: No tool call found with ID '${b}'`),y();let D=await fe(r,l,d,(U,V,ne)=>{let Z=g.has(b)?"":N.function.arguments,ve=N.function.name,Fe={};try{Fe=Fs(Z)}catch{}return U.onToolCallArgsEvent?.({event:E,messages:V,state:ne,agent:n,input:t,toolCallBuffer:Z,toolCallName:ve,partialToolCallArgs:Fe})});return w(D),D.stopPropagation!==!0&&(g.delete(b)?N.function.arguments=_:N.function.arguments+=_,yt(N,E),w({messages:l})),y()}case x.TOOL_CALL_END:{let{toolCallId:b}=E,_=p.toolCallOwner(l,b);if(!_)return console.warn(`TOOL_CALL_END: No message found containing tool call with ID '${b}'`),y();let A=_.toolCalls?.find(D=>D.id===b);if(!A)return console.warn(`TOOL_CALL_END: No tool call found with ID '${b}'`),y();let N=await fe(r,l,d,(D,U,V)=>{let ne=A.function.arguments,Z=A.function.name,ve={};try{ve=JSON.parse(ne)}catch{}return D.onToolCallEndEvent?.({event:E,messages:U,state:V,agent:n,input:t,toolCallName:Z,toolCallArgs:ve})});return w(N),N.stopPropagation!==!0&&(f.delete(b),g.delete(b)),N.stopPropagation!==!0&&yt(A,E)&&w({messages:l}),await Promise.all(r.map(D=>D.onNewToolCall?.({toolCall:A,messages:l,state:d,agent:n,input:t}))),y()}case x.TOOL_CALL_RESULT:{let b=await fe(r,l,d,(_,A,N)=>_.onToolCallResultEvent?.({event:E,messages:A,state:N,agent:n,input:t}));if(w(b),b.stopPropagation!==!0){let{messageId:_,toolCallId:A,content:N,role:D,subagentRunId:U}=E;v.add(A);let V=Fe=>Fe.id===_&&Fe.role==="tool"&&Fe.toolCallId===A,ne=p.indexOf(l,_),Z=ne;ne!==-1&&!V(l[ne])&&(Z=l.findIndex((Fe,ft)=>ft>ne&&V(Fe)));let ve={...Z===-1?{}:l[Z],id:_,toolCallId:A,role:D||"tool",content:N,...U!=null&&{subagentRunId:U}};if(U??delete ve.subagentRunId,yt(ve,E),Z!==-1)l[Z]=ve;else{let Fe=-1,ft=-1,ue=!1;for(let se=l.length-1;se>=0;se--){let De=l[se];if(rr(De)==="tool"&&De.toolCallId===A)ue=!0;else if(Hx(De).includes(A)){if(ft===-1&&(ft=se),!ue){Fe=se;break}ue=!1}}if(Fe===-1&&(Fe=ft),Fe===-1)l.push(ve);else{let se=Fe+1;for(;se<l.length&&(typeof l[se]!="object"||rr(l[se])==="tool"||rr(l[se])==="activity");)se++;p.insertedBefore(l,se),l.splice(se,0,ve)}await Promise.all(r.map(se=>se.onNewMessage?.({message:ve,messages:l,state:d,agent:n,input:t})))}w({messages:l})}return y()}case x.STATE_SNAPSHOT:{let b=await fe(r,l,d,(_,A,N)=>_.onStateSnapshotEvent?.({event:E,messages:A,state:N,agent:n,input:t}));if(w(b),b.stopPropagation!==!0){let{snapshot:_}=E;d=ae(_),w({state:d})}return y()}case x.STATE_DELTA:{let b=await fe(r,l,d,(_,A,N)=>_.onStateDeltaEvent?.({event:E,messages:A,state:N,agent:n,input:t}));if(w(b),b.stopPropagation!==!0){let{delta:_}=E;try{d=gs.applyPatch(d,ae(_),!0,!1).newDocument,w({state:d})}catch(A){let N=A instanceof Error?A.message:String(A);console.warn(`Failed to apply state patch:
Current state: ${JSON.stringify(d,null,2)}
Patch operations: ${JSON.stringify(_,null,2)}
Error: ${N}`)}}return y()}case x.MESSAGES_SNAPSHOT:{let b=await fe(r,l,d,(_,A,N)=>_.onMessagesSnapshotEvent?.({event:E,messages:A,state:N,agent:n,input:t}));if(w(b),b.stopPropagation!==!0){let _=ae(E.messages).map(Z=>{if(Z.subagentRunId!==null)return Z;let ve={...Z};return delete ve.subagentRunId,ve}),A=new Map(_.map(Z=>[Z.id,Z])),N=VI(E),D=_.some(Z=>Z.role==="activity"),U=_.some(Z=>Z.role==="reasoning"),V=Z=>Z.role==="activity"&&(N?!N.includes(Z.activityType):N!==null&&!D)||Z.role==="reasoning"&&!U;l=l.filter(Z=>A.has(Z.id)||V(Z)).map(Z=>A.get(Z.id)??Z);let ne=new Set(l.map(Z=>Z.id));for(let Z of _)ne.has(Z.id)||l.push(Z);l=dp(l),w({messages:l})}return y()}case x.ACTIVITY_SNAPSHOT:{let b=E,_=p.indexOf(l,b.messageId),A=_>=0?l[_]:void 0,N=A?.role==="activity"?A:void 0,D=b.replace??!0,U=await fe(r,l,d,(V,ne,Z)=>V.onActivitySnapshotEvent?.({event:b,messages:ne,state:Z,agent:n,input:t,activityMessage:N,existingMessage:A}));if(w(U),U.stopPropagation!==!0){let V={id:b.messageId,role:"activity",activityType:b.activityType,content:ae(b.content),...b.subagentRunId!=null&&{subagentRunId:b.subagentRunId}},ne,Z;_===-1?(l.push(V),ne=V,Z=V):N?(D&&(l[_]={...N,activityType:b.activityType,content:ae(b.content),subagentRunId:b.subagentRunId},b.subagentRunId??delete l[_].subagentRunId),Z=l[_]):D&&(l[_]=V,ne=V,Z=V),yt(Z,b),w({messages:l}),ne&&await Promise.all(r.map(ve=>ve.onNewMessage?.({message:ne,messages:l,state:d,agent:n,input:t})))}return y()}case x.ACTIVITY_DELTA:{let b=E,_=p.indexOf(l,b.messageId);if(_===-1)return y();let A=l[_];if(A.role!=="activity")return console.warn(`ACTIVITY_DELTA: Message '${b.messageId}' is not an activity message`),y();let N=A,D=await fe(r,l,d,(U,V,ne)=>U.onActivityDeltaEvent?.({event:b,messages:V,state:ne,agent:n,input:t,activityMessage:N}));if(w(D),D.stopPropagation!==!0)try{yt(N,b)&&w({messages:l});let U=ae(N.content??{}),V=gs.applyPatch(U,b.patch??[],!0,!1).newDocument;l[_]={...N,content:ae(V),activityType:b.activityType},w({messages:l})}catch(U){let V=U instanceof Error?U.message:String(U);console.warn(`Failed to apply activity patch for '${b.messageId}': ${V}`)}return y()}case x.RAW:return w(await fe(r,l,d,(b,_,A)=>b.onRawEvent?.({event:E,messages:_,state:A,agent:n,input:t}))),y();case x.CUSTOM:return w(await fe(r,l,d,(b,_,A)=>b.onCustomEvent?.({event:E,messages:_,state:A,agent:n,input:t}))),y();case x.RUN_STARTED:{let b=await fe(r,l,d,(_,A,N)=>_.onRunStartedEvent?.({event:E,messages:A,state:N,agent:n,input:t}));if(w(b),m=[],v=new Set,b.stopPropagation!==!0){f.clear(),g.clear();let _=E;if(_.input?.messages){for(let A of _.input.messages){let N=A;if(A.subagentRunId===null){let D={...A};delete D.subagentRunId,N=D}p.find(l,N.id)||l.push(N)}w({messages:l})}}return y()}case x.RUN_FINISHED:{let b=E,_=b.outcome?.type==="interrupt"?{event:b,outcome:"interrupt",interrupts:b.outcome.interrupts}:b.outcome?.type==="cancelled"?{event:b,outcome:"cancelled"}:{event:b,outcome:"success",result:b.result,pendingToolCallIds:T(b)},A=await fe(r,l,d,(N,D,U)=>N.onRunFinishedEvent?.({..._,messages:D,state:U,agent:n,input:t}));return w(A),A.stopPropagation!==!0&&(n.pendingInterrupts=_.outcome==="interrupt"?_.interrupts.map(N=>{if(N.subagentRunId!==null)return N;let D={...N};return delete D.subagentRunId,D}):[]),y()}case x.RUN_ERROR:return w(await fe(r,l,d,(b,_,A)=>b.onRunErrorEvent?.({event:E,messages:_,state:A,agent:n,input:t}))),y();case x.STEP_STARTED:return w(await fe(r,l,d,(b,_,A)=>b.onStepStartedEvent?.({event:E,messages:_,state:A,agent:n,input:t}))),y();case x.STEP_FINISHED:return w(await fe(r,l,d,(b,_,A)=>b.onStepFinishedEvent?.({event:E,messages:_,state:A,agent:n,input:t}))),y();case x.TEXT_MESSAGE_CHUNK:throw Error("TEXT_MESSAGE_CHUNK must be transformed before being applied");case x.TOOL_CALL_CHUNK:throw Error("TOOL_CALL_CHUNK must be transformed before being applied");case x.REASONING_START:return w(await fe(r,l,d,(b,_,A)=>b.onReasoningStartEvent?.({event:E,messages:_,state:A,agent:n,input:t}))),y();case x.REASONING_MESSAGE_START:{let b=await fe(r,l,d,(_,A,N)=>_.onReasoningMessageStartEvent?.({event:E,messages:A,state:N,agent:n,input:t}));if(w(b),b.stopPropagation!==!0){let{messageId:_,subagentRunId:A}=E,N=p.find(l,_);if(N?.role==="activity")return console.warn(`REASONING_MESSAGE_START: Message '${_}' is an activity message \u2014 message ids must be unique across activity and reasoning messages`),y();let D=N;if(!D){let V={id:_,role:"reasoning",content:"",...A!=null&&{subagentRunId:A}};l.push(V),D=V}let U=yt(D,E);(!N||U)&&w({messages:l})}return y()}case x.REASONING_MESSAGE_CONTENT:{let{messageId:b,delta:_}=E,A=p.find(l,b);if(!A)return console.warn(`REASONING_MESSAGE_CONTENT: No message found with ID '${b}'`),y();if(A.role==="activity")return console.warn(`REASONING_MESSAGE_CONTENT: Message '${b}' is an activity message \u2014 message ids must be unique across activity and reasoning messages`),y();let N=await fe(r,l,d,(D,U,V)=>D.onReasoningMessageContentEvent?.({event:E,messages:U,state:V,agent:n,input:t,reasoningMessageBuffer:typeof A.content=="string"?A.content:""}));return w(N),N.stopPropagation!==!0&&(A.content=`${typeof A.content=="string"?A.content:""}${_}`,yt(A,E),w({messages:l})),y()}case x.REASONING_MESSAGE_END:{let{messageId:b}=E,_=p.find(l,b);if(!_)return console.warn(`REASONING_MESSAGE_END: No message found with ID '${b}'`),y();if(_.role==="activity")return console.warn(`REASONING_MESSAGE_END: Message '${b}' is an activity message \u2014 message ids must be unique across activity and reasoning messages`),y();let A=await fe(r,l,d,(N,D,U)=>N.onReasoningMessageEndEvent?.({event:E,messages:D,state:U,agent:n,input:t,reasoningMessageBuffer:typeof _.content=="string"?_.content:""}));return w(A),A.stopPropagation!==!0&&yt(_,E)&&w({messages:l}),await Promise.all(r.map(N=>N.onNewMessage?.({message:_,messages:l,state:d,agent:n,input:t}))),y()}case x.REASONING_MESSAGE_CHUNK:throw Error("REASONING_MESSAGE_CHUNK must be transformed before being applied");case x.REASONING_END:return w(await fe(r,l,d,(b,_,A)=>b.onReasoningEndEvent?.({event:E,messages:_,state:A,agent:n,input:t}))),y();case x.REASONING_ENCRYPTED_VALUE:{let{subtype:b,entityId:_,encryptedValue:A}=E,N=await fe(r,l,d,(D,U,V)=>D.onReasoningEncryptedValueEvent?.({event:E,messages:U,state:V,agent:n,input:t}));if(w(N),N.stopPropagation!==!0){let D=!1;if(b==="tool-call"){for(let U of l)if(U.role==="assistant"&&U.toolCalls){let V=U.toolCalls.find(ne=>ne.id===_);if(V){V.encryptedValue=A,D=!0;break}}}else{let U=p.find(l,_);U?.role!=="activity"&&U&&(U.encryptedValue=A,D=!0)}D&&(u.messages=l)}return y()}case x.SUBAGENT_STARTED:return w(await fe(r,l,d,(b,_,A)=>b.onSubagentStartedEvent?.({event:E,messages:_,state:A,agent:n,input:t}))),y();case x.SUBAGENT_FINISHED:return w(await fe(r,l,d,(b,_,A)=>b.onSubagentFinishedEvent?.({event:E,messages:_,state:A,agent:n,input:t}))),y();case x.SUBAGENT_ERROR:return w(await fe(r,l,d,(b,_,A)=>b.onSubagentErrorEvent?.({event:E,messages:_,state:A,agent:n,input:t}))),y()}return E.type,y()},c),r.length>0?Lu({}):E=>E)};function ll(t,e){typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(`[ag-ui][compat] Converting deprecated ${t} to ${e}. The old shape leaves the protocol after its shim window \u2014 see the repo-root DEPRECATIONS.md. Set SUPPRESS_TRANSFORMATION_WARNINGS=true to silence.`)}var Jh=t=>e=>{let n=ir(t),r=new Set,o=new Set,i=new Set,s=new Set,a={message:new Map,toolCall:new Map,activity:new Map,reasoning:new Map},c=!1,l=!1,d=!1,u=new Map,p=y=>{let E=u.get(y);return E||(E=new Map,u.set(y,E)),E},f=()=>{for(let y of u.values())if(y.size>0)return!0;return!1},g=new Map,m=new Set,v=!1,T=!1,w=()=>{T=!1,r.clear(),o.clear(),i.clear(),s.clear(),a.message.clear(),a.toolCall.clear(),a.activity.clear(),a.reasoning.clear(),u.clear(),g.clear(),m.clear(),c=!1,l=!1,v=!0},P=(y,E)=>{let k=y??[];if(Array.isArray(k))for(let b of k){if(!b||typeof b.id!="string")continue;if(b.subagentRunId===null)return new re(`Cannot send a message (id '${b.id}') with 'subagentRunId: null'. The field is optional \u2014 omit it entirely.`);let _=b.role==="reasoning"?a.reasoning:b.role==="activity"?a.activity:a.message;(E||!_.has(b.id))&&_.set(b.id,{subagentRunId:b.subagentRunId});for(let A of b.toolCalls??[])A&&typeof A.id=="string"&&(E||!a.toolCall.has(A.id))&&a.toolCall.set(A.id,{subagentRunId:b.subagentRunId??void 0})}},F=(y,E,k,b,_)=>{if(E!==void 0&&k&&k.subagentRunId!==E)return new re(`Cannot send '${y}': subagentRunId '${E}' does not match the ${b} '${_}' opener's subagent '${k.subagentRunId??"(the parent agent)"}'.`)};return e.pipe(ht(y=>{let E=y.type;if(n?.event("VERIFY","Event:",y,{type:y.type}),l&&E!==x.RUN_STARTED)return X(()=>new re(`Cannot send event type '${E}': The run has already errored with 'RUN_ERROR'. No further events can be sent.`));if(c&&E!==x.RUN_ERROR&&E!==x.RUN_STARTED)return X(()=>new re(`Cannot send event type '${E}': The run has already finished with 'RUN_FINISHED'. Start a new run with 'RUN_STARTED'.`));if(d){if(E===x.RUN_STARTED){if(v&&!c&&!l)return X(()=>new re("Cannot send 'RUN_STARTED' while a run is still active. The previous run must be finished with 'RUN_FINISHED' before starting a new run."));(c||l)&&w()}}else if(d=!0,E!==x.RUN_STARTED&&E!==x.RUN_ERROR)return X(()=>new re("First event must be 'RUN_STARTED'"));if(y.subagentRunId===null){T||(T=!0,ll("subagentRunId: null","an absent field"));let{subagentRunId:k,...b}=y;y=b}if(E===x.SUBAGENT_STARTED||E===x.SUBAGENT_FINISHED||E===x.SUBAGENT_ERROR){let k=E===x.SUBAGENT_STARTED?["description","parentSubagentRunId","parentToolCallId","parentMessageId"]:E===x.SUBAGENT_FINISHED?["outcome"]:["code"];for(let _ of k)if(y[_]===null)return X(()=>new re(`Cannot send '${E}' with '${_}: null'. The field is optional \u2014 omit it entirely.`));let b=y.outcome;if(b!=null&&b.type!=="success"&&b.type!=="suspended")return X(()=>new re(`Cannot send '${E}' with outcome type '${String(b.type)}'. The outcome is either { type: "success" } or { type: "suspended" }.`));if(b&&b.interruptIds===null)return X(()=>new re(`Cannot send '${E}' with 'outcome.interruptIds: null'. The field is optional \u2014 omit it entirely.`));if(b&&Array.isArray(b.interruptIds)&&b.interruptIds.some(_=>typeof _!="string"))return X(()=>new re(`Cannot send '${E}' with a non-string entry in 'outcome.interruptIds'. Interrupt ids are strings.`))}if(E===x.RUN_FINISHED){let k=y.outcome;if(k?.type==="interrupt"&&Array.isArray(k.interrupts)){for(let b of k.interrupts)if(b&&b.subagentRunId===null)return X(()=>new re(`Cannot send 'RUN_FINISHED' with an interrupt (id '${b.id}') carrying 'subagentRunId: null'. The field is optional \u2014 omit it entirely.`))}}switch(E){case x.TEXT_MESSAGE_START:{let k=y.messageId;if(r.has(k))return X(()=>new re(`Cannot send 'TEXT_MESSAGE_START' event: A text message with ID '${k}' is already in progress. Complete it with 'TEXT_MESSAGE_END' first.`));let b=a.message.get(k);if(b){let _=F(E,y.subagentRunId,b,"message",k);if(_)return X(()=>_)}return r.add(k),b||a.message.set(k,{subagentRunId:y.subagentRunId}),we(y)}case x.TEXT_MESSAGE_CONTENT:{let k=y.messageId;if(!r.has(k))return X(()=>new re(`Cannot send 'TEXT_MESSAGE_CONTENT' event: No active text message found with ID '${k}'. Start a text message with 'TEXT_MESSAGE_START' first.`));let b=F(E,y.subagentRunId,a.message.get(k),"message",k);return b?X(()=>b):we(y)}case x.TEXT_MESSAGE_END:{let k=y.messageId;if(!r.has(k))return X(()=>new re(`Cannot send 'TEXT_MESSAGE_END' event: No active text message found with ID '${k}'. A 'TEXT_MESSAGE_START' event must be sent first.`));let b=F(E,y.subagentRunId,a.message.get(k),"message",k);return b?X(()=>b):(r.delete(k),we(y))}case x.TOOL_CALL_START:{let k=y.toolCallId;if(o.has(k))return X(()=>new re(`Cannot send 'TOOL_CALL_START' event: A tool call with ID '${k}' is already in progress. Complete it with 'TOOL_CALL_END' first.`));let b=y.parentMessageId,_=y.subagentRunId,A;if(b!==void 0){let D=a.message.get(b);if(D){if(_!==void 0&&_!==D.subagentRunId)return X(()=>new re(`Cannot send 'TOOL_CALL_START': subagentRunId '${_}' does not match its parent message '${b}' owner '${D.subagentRunId??"(the parent agent)"}'. A tool call belongs to the message that carries it.`));A=D}}let N=a.toolCall.get(k);if(N){let D=F(E,_,N,"tool call",k);if(D)return X(()=>D);if(_===void 0&&A&&A.subagentRunId!==N.subagentRunId)return X(()=>new re(`Cannot send 'TOOL_CALL_START': tool call '${k}' is owned by '${N.subagentRunId??"(the parent agent)"}' but its parent message '${b}' is owned by '${A.subagentRunId??"(the parent agent)"}'. A tool call belongs to the message that carries it.`))}return o.add(k),N||a.toolCall.set(k,_===void 0?A??{subagentRunId:void 0}:{subagentRunId:_}),we(y)}case x.TOOL_CALL_ARGS:{let k=y.toolCallId;if(!o.has(k))return X(()=>new re(`Cannot send 'TOOL_CALL_ARGS' event: No active tool call found with ID '${k}'. Start a tool call with 'TOOL_CALL_START' first.`));let b=F(E,y.subagentRunId,a.toolCall.get(k),"tool call",k);return b?X(()=>b):we(y)}case x.TOOL_CALL_END:{let k=y.toolCallId;if(!o.has(k))return X(()=>new re(`Cannot send 'TOOL_CALL_END' event: No active tool call found with ID '${k}'. A 'TOOL_CALL_START' event must be sent first.`));let b=F(E,y.subagentRunId,a.toolCall.get(k),"tool call",k);return b?X(()=>b):(o.delete(k),we(y))}case x.STEP_STARTED:{let k=y.stepName,b=y.subagentRunId;return p(b).has(k)?X(()=>new re(`Step "${k}" is already active for 'STEP_STARTED'${b===void 0?"":` in subagent '${b}'`}`)):(p(b).set(k,!0),we(y))}case x.STEP_FINISHED:{let k=y.stepName,b=y.subagentRunId;if(!p(b).has(k)){let _,A=!1;for(let[N,D]of u)if(N!==b&&D.has(k)){_=N,A=!0;break}return X(A?()=>new re(`Cannot send 'STEP_FINISHED' for step "${k}" attributed to ${b===void 0?"the parent agent":`subagent '${b}'`}: that step is open under ${_===void 0?"the parent agent":`subagent '${_}'`}. A step must be finished by whoever started it.`):()=>new re(`Cannot send 'STEP_FINISHED' for step "${k}" that was not started`))}return p(b).delete(k),we(y)}case x.ACTIVITY_SNAPSHOT:{let k=y.messageId;return(!a.activity.has(k)||y.replace!==!1)&&a.activity.set(k,{subagentRunId:y.subagentRunId}),we(y)}case x.TOOL_CALL_RESULT:{let k=y.messageId;return typeof k=="string"&&a.message.set(k,{subagentRunId:y.subagentRunId}),we(y)}case x.REASONING_START:case x.REASONING_MESSAGE_START:{let k=y.messageId,b=E===x.REASONING_START,_=b?i:s;if(_.has(k))return X(()=>new re(b?`Cannot send 'REASONING_START' event: A reasoning span with ID '${k}' is already in progress. Complete it with 'REASONING_END' first.`:`Cannot send 'REASONING_MESSAGE_START' event: A reasoning message with ID '${k}' is already in progress. Complete it with 'REASONING_MESSAGE_END' first.`));let A=a.reasoning.get(k);if(A){let N=F(E,y.subagentRunId,A,"reasoning message",k);if(N)return X(()=>N)}return _.add(k),A||a.reasoning.set(k,{subagentRunId:y.subagentRunId}),we(y)}case x.REASONING_MESSAGE_CONTENT:case x.REASONING_MESSAGE_END:case x.REASONING_END:{let k=y.messageId,b=E===x.REASONING_END,_=b?i:s;if(!_.has(k))return X(()=>new re(b?`Cannot send 'REASONING_END' event: No active reasoning span found with ID '${k}'. A 'REASONING_START' event must be sent first.`:`Cannot send '${E}' event: No active reasoning message found with ID '${k}'. Start a reasoning message with 'REASONING_MESSAGE_START' first.`));let A=F(E,y.subagentRunId,a.reasoning.get(k),"reasoning message",k);return A?X(()=>A):((E===x.REASONING_END||E===x.REASONING_MESSAGE_END)&&_.delete(k),we(y))}case x.REASONING_ENCRYPTED_VALUE:{let k=y.entityId,b=y.subtype,_=b==="tool-call"?a.toolCall.get(k):b==="message"?a.message.get(k)??a.reasoning.get(k):a.reasoning.get(k),A=b==="tool-call"?"tool call":b==="message"?"message":"reasoning message",N=F(E,y.subagentRunId,_,A,k);return N?X(()=>N):we(y)}case x.ACTIVITY_DELTA:{let k=y.messageId,b=F(E,y.subagentRunId,a.activity.get(k),"activity",k);return b?X(()=>b):we(y)}case x.SUBAGENT_STARTED:{if(typeof y.subagentRunId!="string")return X(()=>new re("Cannot send 'SUBAGENT_STARTED' without a 'subagentRunId'."));if(typeof y.name!="string")return X(()=>new re("Cannot send 'SUBAGENT_STARTED' without a 'name'."));let k=y.subagentRunId,b=y.parentSubagentRunId;return g.has(k)?X(()=>new re(`Cannot send 'SUBAGENT_STARTED': subagent '${k}' is already active. Finish it with 'SUBAGENT_FINISHED' first.`)):m.has(k)?X(()=>new re(`Cannot send 'SUBAGENT_STARTED': subagent '${k}' has already finished in this run. Subagent IDs are per-invocation and cannot be reused.`)):b!==void 0&&!g.has(b)&&!m.has(b)?X(()=>new re(`Cannot send 'SUBAGENT_STARTED': parentSubagentRunId '${b}' has not been started in this run.`)):(g.set(k,!0),we(y))}case x.SUBAGENT_FINISHED:case x.SUBAGENT_ERROR:{if(typeof y.subagentRunId!="string")return X(()=>new re(`Cannot send '${E}' without a 'subagentRunId'.`));if(E===x.SUBAGENT_ERROR&&typeof y.message!="string")return X(()=>new re("Cannot send 'SUBAGENT_ERROR' without a 'message'."));let k=y.subagentRunId;return g.has(k)?(g.delete(k),m.add(k),we(y)):X(()=>new re(`Cannot send '${E}': no active subagent found with ID '${k}'. A 'SUBAGENT_STARTED' event must be sent first.`))}case x.MESSAGES_SNAPSHOT:{let k=P(y.messages,!0);if(k)return X(()=>k)}return we(y);case x.RUN_STARTED:v=!0;{let k=P((y.input??{}).messages,!1);if(k)return X(()=>k)}return we(y);case x.RUN_FINISHED:if(f()){let k=[];for(let[_,A]of u)for(let N of A.keys())k.push(_===void 0?N:`${N} (subagent '${_}')`);let b=k.join(", ");return X(()=>new re(`Cannot send 'RUN_FINISHED' while steps are still active: ${b}`))}if(r.size>0){let k=Array.from(r.keys()).join(", ");return X(()=>new re(`Cannot send 'RUN_FINISHED' while text messages are still active: ${k}`))}if(s.size>0){let k=Array.from(s.keys()).join(", ");return X(()=>new re(`Cannot send 'RUN_FINISHED' while reasoning messages are still active: ${k}`))}if(i.size>0){let k=Array.from(i.keys()).join(", ");return X(()=>new re(`Cannot send 'RUN_FINISHED' while reasoning spans are still active: ${k}`))}if(o.size>0){let k=Array.from(o.keys()).join(", ");return X(()=>new re(`Cannot send 'RUN_FINISHED' while tool calls are still active: ${k}`))}if(g.size>0){let k=Array.from(g.keys()).join(", ");return X(()=>new re(`Cannot send 'RUN_FINISHED' while subagents are still active: ${k}`))}return c=!0,we(y);case x.RUN_ERROR:return l=!0,we(y);case x.CUSTOM:return we(y);default:return we(y)}}))},or=(function(t){return t.HEADERS="headers",t.DATA="data",t})({}),pp=t=>Vn(()=>an(t())).pipe(zu(e=>{if(!e.ok){let o=e.headers.get("content-type")||"";return an(e.text()).pipe(ht(i=>{let s=i;if(o.includes("application/json"))try{s=JSON.parse(i)}catch{}let a=Error(`HTTP ${e.status}: ${typeof s=="string"?s:JSON.stringify(s)}`);return a.status=e.status,a.payload=s,X(()=>a)}))}let n={type:or.HEADERS,status:e.status,headers:e.headers},r=e.body?.getReader();return r?new Se(o=>{let i=!1;return o.next(n),(async()=>{try{for(;!o.closed;){let{done:s,value:a}=await r.read();if(s){i=!0;break}let c={type:or.DATA,data:a};o.next(c)}o.complete()}catch(s){i=!0,o.error(s)}})(),()=>{i||r.cancel().catch(s=>{s?.name!=="AbortError"&&console.warn("Failed to cancel HTTP response stream:",s)})}}):X(()=>Error("Failed to getReader() from response"))})),_x=10*1024*1024,QI=(t,e)=>{let n=ir(e),r=new Vt,o=new TextDecoder("utf-8",{fatal:!1}),i="";t.subscribe({next:a=>{if(a.type!==or.HEADERS&&a.type===or.DATA&&a.data){let c=o.decode(a.data,{stream:!0});i+=c;let l=i.split(/\n\n/);i=l.pop()||"";for(let d of l)s(d);if(i.length>_x){r.error(Error(`SSE buffer size exceeded maximum limit of ${_x/(1024*1024)} MB`));return}}},error:a=>r.error(a),complete:()=>{i&&(i+=o.decode(),s(i)),r.complete()}});function s(a){let c=a.split(`
`),l=[];for(let d of c)d.startsWith("data:")&&l.push(d.slice(5).replace(/^ /,""));if(l.length>0)try{let d=l.join(`
`),u=JSON.parse(d);n?.event("SSE","Event received:",u,{type:u?.type}),r.next(u)}catch(d){r.error(d)}}return r.asObservable()},Sx=10*1024*1024,eC=()=>typeof process<"u"&&process.env!==void 0&&!!process.env.SUPPRESS_TRANSFORMATION_WARNINGS,tC=(t,e)=>{let n=ir(e),r=new Vt,o=new Uint8Array,i=!1;t.subscribe({next:a=>{if(a.type!==or.HEADERS&&a.type===or.DATA&&a.data){let c=new Uint8Array(o.length+a.data.length);c.set(o,0),c.set(a.data,o.length),o=c,s()}},error:a=>r.error(a),complete:()=>{if(s(),!i){if(o.length>0){r.error(Error(`The binary stream ended mid-frame: ${o.length} trailing bytes could not be read as a complete message.`));return}r.complete()}}});function s(){if(!i)for(;o.length>=4;){let a=4+new DataView(o.buffer,o.byteOffset,4).getUint32(0,!1);if(a>Sx){r.error(Error(`Protobuf message size exceeded maximum limit of ${Sx/(1024*1024)} MB`));return}if(o.length<a)break;try{let c=o.slice(4,a),l=vx(c);n?.event("PROTO","Event received:",l,{type:l.type}),r.next(l)}catch(c){if(c instanceof jh)eC()||console.warn("[ag-ui][proto] Dropped an event this build does not know: the protocol has a variant this SDK predates.");else{let l=c instanceof Error?c.message:String(c);i=!0,r.error(Error(`Failed to decode protocol buffer message: ${l}`));return}}o=o.slice(a)}}return r.asObservable()},fp=(t,e)=>{let n=ir(e),r=new Vt,o=new _s(1),i=!1,s,a=!1,c=()=>{a=!0,s?.unsubscribe()},l=u=>{c(),r.error(u)},d=()=>{c(),r.complete()};return s=t.subscribe({next:u=>{if(o.next(u),u.type===or.HEADERS&&!i){i=!0;let p=u.headers.get("content-type");n?.lifecycle("HTTP","Stream format detected:",{contentType:p,parser:p===Zh?"protobuf":"sse"}),p===Zh?tC(o,n).subscribe({next:f=>r.next(f),error:f=>l(f),complete:()=>d()}):QI(o,n).subscribe({next:f=>{if(typeof f!="object"||!f||Array.isArray(f)){let m=Error("Invalid event: the frame is not a JSON object.");n?.event("HTTP","Event invalid:",{json:f,error:String(m)}),l(m);return}let g=f;if(typeof g.type!="string"||g.type.length===0){let m=Error("Invalid event: the frame carries no event type.");n?.event("HTTP","Event invalid:",{json:f,error:String(m)}),l(m);return}n?.event("HTTP","Event received:",f,{type:g.type}),r.next(f)},error:f=>{if(f?.name==="AbortError"){r.next({type:x.RUN_ERROR,message:f.message||"Request aborted",code:"abort",rawEvent:f}),d();return}return l(f)},complete:()=>d()})}else i||l(Error("No headers event received before data events"))},error:u=>{o.error(u),l(u)},complete:()=>{o.complete()}}),a&&s.unsubscribe(),r.asObservable()},ot={TextMessageStart:"TextMessageStart",TextMessageContent:"TextMessageContent",TextMessageEnd:"TextMessageEnd",ActionExecutionStart:"ActionExecutionStart",ActionExecutionArgs:"ActionExecutionArgs",ActionExecutionEnd:"ActionExecutionEnd",ActionExecutionResult:"ActionExecutionResult",AgentStateMessage:"AgentStateMessage",MetaEvent:"MetaEvent",RunStarted:"RunStarted",RunFinished:"RunFinished",RunError:"RunError",NodeStarted:"NodeStarted",NodeFinished:"NodeFinished"},nC=t=>{if(typeof t=="string")return t;if(!Array.isArray(t))return;let e=t.filter(n=>n.type==="text").map(n=>n.text).filter(n=>n.length>0);if(e.length!==0)return e.join(`
`)};function Gx(t,e){return vg(e)&&ii(`[ag-ui][legacy] The result of tool call '${t}' carries content parts the legacy protocol cannot represent; only its text parts are bridged and the rest is dropped.`),Mr(e)}var ii=t=>{typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(t)},rC=(t,e,n)=>r=>{let o={},i=!0,s=!0,a="",c=null,l=null,d=[],u={},p=!1,f=g=>{typeof g=="object"&&g&&("messages"in g&&delete g.messages,o=g)};return r.pipe(ht(g=>{switch(g.type){case x.TEXT_MESSAGE_START:{let m=g;return[{type:ot.TextMessageStart,messageId:m.messageId,role:m.role}]}case x.TEXT_MESSAGE_CONTENT:{let m=g;return[{type:ot.TextMessageContent,messageId:m.messageId,content:m.delta}]}case x.TEXT_MESSAGE_END:{let m=g;return[{type:ot.TextMessageEnd,messageId:m.messageId}]}case x.TOOL_CALL_START:{let m=g;return d.push({id:m.toolCallId,type:"function",function:{name:m.toolCallName,arguments:""}}),s=!0,u[m.toolCallId]=m.toolCallName,[{type:ot.ActionExecutionStart,actionExecutionId:m.toolCallId,actionName:m.toolCallName,parentMessageId:m.parentMessageId}]}case x.TOOL_CALL_ARGS:{let m=g,v=d.find(w=>w.id===m.toolCallId);if(!v)return ii(`[ag-ui][legacy] TOOL_CALL_ARGS: No tool call found with ID '${m.toolCallId}'`),[];v.function.arguments+=m.delta;let T=!1;if(l){let w=l.find(P=>P.tool==v.function.name);if(w)try{let P=JSON.parse(Fs(v.function.arguments));w.tool_argument&&w.tool_argument in P?(f({...o,[w.state_key]:P[w.tool_argument]}),T=!0):w.tool_argument||(f({...o,[w.state_key]:P}),T=!0)}catch{}}return[{type:ot.ActionExecutionArgs,actionExecutionId:m.toolCallId,args:m.delta},...T?[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify(o),active:s}]:[]]}case x.TOOL_CALL_END:{let m=g;return[{type:ot.ActionExecutionEnd,actionExecutionId:m.toolCallId}]}case x.TOOL_CALL_RESULT:{let m=g,v=u[m.toolCallId];return(v===void 0||v==="")&&ii(`[ag-ui][legacy] No usable tool name was seen for tool call '${m.toolCallId}' (${v===void 0?"no TOOL_CALL_START reached this bridge":"its TOOL_CALL_START carried an empty toolCallName"}), so its result is being bridged with the fabricated action name "unknown". Downstream consumers route on that name.`),[{type:ot.ActionExecutionResult,actionExecutionId:m.toolCallId,result:Gx(m.toolCallId,m.content),actionName:v||"unknown"}]}case x.RAW:return p||(p=!0,ii("[ag-ui][legacy] Dropping RAW events: the legacy runtime protocol has no equivalent, so the provider payloads they carry do not reach the legacy stream. Reported once per stream.")),[];case x.CUSTOM:{let m=g;switch(m.name){case"Exit":i=!1;break;case"PredictState":l=m.value;break}return[{type:ot.MetaEvent,name:m.name,value:m.value}]}case x.STATE_SNAPSHOT:return f(g.snapshot),[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify(o),active:s}];case x.STATE_DELTA:{let m=g,v;try{v=gs.applyPatch(o,m.delta,!0,!1).newDocument}catch(T){let w=T instanceof Error?T.message:String(T);return ii(`[ag-ui][legacy] Failed to apply state patch:
Current state: ${JSON.stringify(o,null,2)}
Patch operations: ${JSON.stringify(m.delta,null,2)}
Error: ${w}`),[]}return f(v),[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify(o),active:s}]}case x.MESSAGES_SNAPSHOT:return c=g.messages,[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify({...o,...c?{messages:c}:{}}),active:!0}];case x.RUN_STARTED:return[];case x.RUN_FINISHED:{if(c&&(o.messages=c),Object.keys(o).length===0)return[];let m=null;if(c)try{m=oC(c)}catch(v){return[{type:ot.RunError,message:v.message}]}return[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify({...o,...m?{messages:m}:{}}),active:!1}]}case x.RUN_ERROR:{let m=g;return[{type:ot.RunError,message:m.message,code:m.code}]}case x.STEP_STARTED:return a=g.stepName,d=[],l=null,[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify(o),active:!0}];case x.STEP_FINISHED:return d=[],l=null,[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify(o),active:!1}];default:return[]}}))};function oC(t){let e=[];for(let n of t)if(n.role==="assistant"||n.role==="user"||n.role==="system"){let r=nC(n.content);if(r){let o={id:n.id,role:n.role,content:r};e.push(o)}if(n.role==="assistant"&&n.toolCalls&&n.toolCalls.length>0)for(let o of n.toolCalls){let i;try{i=JSON.parse(o.function.arguments)}catch(a){throw Error(`Failed to parse arguments for tool call '${o.id}' (${o.function.name}): ${a.message}`)}let s={id:o.id,name:o.function.name,arguments:i,parentMessageId:n.id};e.push(s)}}else if(n.role==="tool"){let r="unknown";for(let i of t)if(i.role==="assistant"&&i.toolCalls?.length){for(let s of i.toolCalls)if(s.id===n.toolCallId){r=s.function.name;break}}let o={id:n.id,result:Gx(n.toolCallId,n.content),actionExecutionId:n.toolCallId,actionName:r};e.push(o)}return e}var iC=t=>t.kind==="tool"?t.fields.toolCallId:t.fields.messageId,sC=t=>t==="tool"?"toolCallId":"messageId",nl=(t,e,n,r,o)=>{if(r!==void 0&&r!==o)throw Error(`Cannot continue ${t} '${e}': chunk ${n} '${r}' does not match the open stream's ${n} ${o===void 0?"(absent)":`'${o}'`}.`)},il=(t,e)=>e.metadata===void 0?t:{...t,metadata:e.metadata},Qh=(t,e)=>{let n=il(t,e);return e.rawEvent===void 0?n:{...n,rawEvent:e.rawEvent}},mp=t=>new Set(Object.keys(t.shape)),aC=mp(kh),lC=mp(Ah),cC=mp(Ih),ep=(t,e)=>{let n;for(let r of Object.keys(t))e.has(r)||((n??={})[r]=t[r]);return n},dC=t=>{typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(`[ag-ui][transform] ${t} Set SUPPRESS_TRANSFORMATION_WARNINGS=true to silence.`)},tp=(t,e,n,r)=>{if(e===void 0||n||t.length===0)return;let o=t[t.length-1],i=Object.keys(e).filter(s=>Object.prototype.hasOwnProperty.call(o,s));i.length>0&&dC(`A ${r} carried ${i.map(s=>`'${s}'`).join(", ")}, which the synthesized ${String(o.type)} already describes. The synthesized value is kept and the chunk's is dropped \u2014 this stage does not judge a described field, so the producer's value cannot be substituted for its own.`),t[t.length-1]={...e,...o}},sl=t=>e=>{let n=ir(t),r=new Map,o=c=>{let l=r.get(c);if(!l)return[];switch(r.delete(c),l.kind){case"text":{let d={type:x.TEXT_MESSAGE_END,messageId:l.fields.messageId,...l.fields.subagentRunId!==void 0&&{subagentRunId:l.fields.subagentRunId}};return n?.event("TRANSFORM","TEXT_MESSAGE_END",d,{messageId:d.messageId}),[d]}case"tool":{let d={type:x.TOOL_CALL_END,toolCallId:l.fields.toolCallId,...l.fields.subagentRunId!==void 0&&{subagentRunId:l.fields.subagentRunId}};return n?.event("TRANSFORM","TOOL_CALL_END",d,{toolCallId:d.toolCallId}),[d]}case"reasoning":{let d={type:x.REASONING_MESSAGE_END,messageId:l.fields.messageId,...l.fields.subagentRunId!==void 0&&{subagentRunId:l.fields.subagentRunId}};return n?.event("TRANSFORM","REASONING_MESSAGE_END",d,{messageId:d.messageId}),[d]}}},i=()=>[...r.keys()].flatMap(c=>o(c)),s=(c,l)=>{for(let[d,u]of r)if(u.kind===c&&iC(u)===l)return{owner:d}},a=(c,l,d,u,p)=>{if(l!==void 0){let g=s(c,l);if(g){if(d!==void 0&&d!==g.owner)throw Error(`Cannot continue ${p} '${l}': chunk subagentRunId '${d}' does not match the open stream's subagent '${g.owner??"(the parent agent)"}'.`);return g.owner}return d}if(d!==void 0)return d;if(r.get(void 0)?.kind===c)return;let f=[...r.entries()].filter(([,g])=>g.kind===c);if(f.length===1)return f[0][0];if(f.length>1)throw Error(`Ambiguous ${u}: it carries neither a ${sC(c)} nor a subagentRunId, but ${f.length} lanes have an open ${p}. Attribute the chunk to the subagent it belongs to.`)};return e.pipe(ht(c=>{switch(c.type){case x.TEXT_MESSAGE_START:case x.TEXT_MESSAGE_CONTENT:case x.TEXT_MESSAGE_END:case x.TOOL_CALL_START:case x.TOOL_CALL_ARGS:case x.TOOL_CALL_END:case x.TOOL_CALL_RESULT:case x.STATE_SNAPSHOT:case x.STATE_DELTA:case x.CUSTOM:case x.STEP_STARTED:case x.STEP_FINISHED:case x.REASONING_START:case x.REASONING_MESSAGE_START:case x.REASONING_MESSAGE_CONTENT:case x.REASONING_MESSAGE_END:case x.REASONING_END:return[...o(c.subagentRunId??void 0),c];case x.RUN_STARTED:case x.RUN_FINISHED:case x.RUN_ERROR:case x.MESSAGES_SNAPSHOT:return[...i(),c];case x.RAW:case x.ACTIVITY_SNAPSHOT:case x.ACTIVITY_DELTA:case x.REASONING_ENCRYPTED_VALUE:case x.SUBAGENT_STARTED:return[c];case x.SUBAGENT_FINISHED:case x.SUBAGENT_ERROR:{let l=c.subagentRunId;return l==null?[c]:[...o(l),c]}case x.TEXT_MESSAGE_CHUNK:{let l=c,d=ep(c,aC),u=a("text",l.messageId,l.subagentRunId??void 0,"TEXT_MESSAGE_CHUNK","text message"),p=r.get(u),f=[],g=!1,m;if(p?.kind==="text"&&(l.messageId===void 0||l.messageId===p.fields.messageId))nl("text message",p.fields.messageId,"role",l.role,p.fields.role),nl("text message",p.fields.messageId,"name",l.name,p.fields.name),m=p.fields;else{if(f.push(...o(u)),l.messageId===void 0)throw Error("First TEXT_MESSAGE_CHUNK must have a messageId");m={messageId:l.messageId,role:l.role===void 0?"assistant":l.role,name:l.name,subagentRunId:l.subagentRunId},r.set(u,{kind:"text",fields:m});let v=il({type:x.TEXT_MESSAGE_START,messageId:l.messageId,role:m.role,...l.name!==void 0&&{name:l.name},...l.subagentRunId!==void 0&&{subagentRunId:l.subagentRunId}},l);f.push(v),n?.event("TRANSFORM","TEXT_MESSAGE_START",v,{messageId:l.messageId})}if(l.delta!==void 0||l.rawEvent!==void 0){let v=l.subagentRunId===void 0?m.subagentRunId:l.subagentRunId,T=Qh({...d,type:x.TEXT_MESSAGE_CONTENT,messageId:m.messageId,delta:l.delta===void 0?"":l.delta,...v!==void 0&&{subagentRunId:v}},l);f.push(T),g=!0,n?.event("TRANSFORM","TEXT_MESSAGE_CONTENT",T,{messageId:m.messageId})}if(f.length===0&&(l.metadata!==void 0||l.rawEvent!==void 0||l.subagentRunId===null||d!==void 0)){let v=l.subagentRunId===void 0?m.subagentRunId:l.subagentRunId;f.push({...d,type:x.TEXT_MESSAGE_CONTENT,messageId:m.messageId,delta:"",...l.metadata!==void 0&&{metadata:l.metadata},...l.rawEvent!==void 0&&{rawEvent:l.rawEvent},...v!==void 0&&{subagentRunId:v}}),g=!0}return tp(f,d,g,"TEXT_MESSAGE_CHUNK"),f}case x.TOOL_CALL_CHUNK:{let l=c,d=ep(c,lC),u=a("tool",l.toolCallId,l.subagentRunId??void 0,"TOOL_CALL_CHUNK","tool call"),p=r.get(u),f=[],g=!1,m;if(p?.kind==="tool"&&(l.toolCallId===void 0||l.toolCallId===p.fields.toolCallId))nl("tool call",p.fields.toolCallId,"toolCallName",l.toolCallName,p.fields.toolCallName),nl("tool call",p.fields.toolCallId,"parentMessageId",l.parentMessageId,p.fields.parentMessageId),m=p.fields;else{if(f.push(...o(u)),l.toolCallId===void 0)throw Error("First TOOL_CALL_CHUNK must have a toolCallId");if(l.toolCallName===void 0)throw Error("First TOOL_CALL_CHUNK must have a toolCallName");m={toolCallId:l.toolCallId,toolCallName:l.toolCallName,parentMessageId:l.parentMessageId,subagentRunId:l.subagentRunId},r.set(u,{kind:"tool",fields:m});let v=il({type:x.TOOL_CALL_START,toolCallId:l.toolCallId,toolCallName:l.toolCallName,...l.parentMessageId!==void 0&&{parentMessageId:l.parentMessageId},...l.subagentRunId!==void 0&&{subagentRunId:l.subagentRunId}},l);f.push(v),n?.event("TRANSFORM","TOOL_CALL_START",v,{toolCallId:l.toolCallId,toolCallName:l.toolCallName})}if(l.delta!==void 0||l.rawEvent!==void 0){let v=l.subagentRunId===void 0?m.subagentRunId:l.subagentRunId,T=Qh({...d,type:x.TOOL_CALL_ARGS,toolCallId:m.toolCallId,delta:l.delta===void 0?"":l.delta,...v!==void 0&&{subagentRunId:v}},l);f.push(T),g=!0,n?.event("TRANSFORM","TOOL_CALL_ARGS",T,{toolCallId:m.toolCallId})}if(f.length===0&&(l.metadata!==void 0||l.rawEvent!==void 0||l.subagentRunId===null||d!==void 0)){let v=l.subagentRunId===void 0?m.subagentRunId:l.subagentRunId;f.push({...d,type:x.TOOL_CALL_ARGS,toolCallId:m.toolCallId,delta:"",...l.metadata!==void 0&&{metadata:l.metadata},...l.rawEvent!==void 0&&{rawEvent:l.rawEvent},...v!==void 0&&{subagentRunId:v}}),g=!0}return tp(f,d,g,"TOOL_CALL_CHUNK"),f}case x.REASONING_MESSAGE_CHUNK:{let l=c,d=ep(c,cC),u=a("reasoning",l.messageId,l.subagentRunId??void 0,"REASONING_MESSAGE_CHUNK","reasoning message"),p=r.get(u),f=[],g=!1,m;if(p?.kind==="reasoning"&&(l.messageId===void 0||l.messageId===p.fields.messageId))m=p.fields;else{if(f.push(...o(u)),l.messageId===void 0)throw Error("First REASONING_MESSAGE_CHUNK must have a messageId");m={messageId:l.messageId,subagentRunId:l.subagentRunId},r.set(u,{kind:"reasoning",fields:m});let v=il({type:x.REASONING_MESSAGE_START,messageId:l.messageId,role:"reasoning",...l.subagentRunId!==void 0&&{subagentRunId:l.subagentRunId}},l);f.push(v),n?.event("TRANSFORM","REASONING_MESSAGE_START",v,{messageId:l.messageId})}if(l.delta!==void 0||l.rawEvent!==void 0){let v=l.subagentRunId===void 0?m.subagentRunId:l.subagentRunId,T=Qh({...d,type:x.REASONING_MESSAGE_CONTENT,messageId:m.messageId,delta:l.delta===void 0?"":l.delta,...v!==void 0&&{subagentRunId:v}},l);f.push(T),g=!0,n?.event("TRANSFORM","REASONING_MESSAGE_CONTENT",T,{messageId:m.messageId})}if(f.length===0&&(l.metadata!==void 0||l.rawEvent!==void 0||l.subagentRunId===null||d!==void 0)){let v=l.subagentRunId===void 0?m.subagentRunId:l.subagentRunId;f.push({...d,type:x.REASONING_MESSAGE_CONTENT,messageId:m.messageId,delta:"",...l.metadata!==void 0&&{metadata:l.metadata},...l.rawEvent!==void 0&&{rawEvent:l.rawEvent},...v!==void 0&&{subagentRunId:v}}),g=!0}return tp(f,d,g,"REASONING_MESSAGE_CHUNK"),f}}return c.type,[c]}),jn(()=>{i()}))},uC=1e6;function li(t){if(t===void 0)return uC;if(t===1/0||Number.isSafeInteger(t)&&t>0)return t;throw new re(`Invalid enforcement entry budget ${String(t)}: expected a positive integer, or Infinity to disable it.`)}var hC=class extends re{constructor(t,e){super(`Enforcement limit exceeded at '${e||"(root)"}': the payload has more than ${t} entries to validate. If it is legitimate, raise or disable the limit (maxEnforcedEntries on the agent, or maxEntries in the enforcement options).`),this.name="AGUIEnforcementLimitError",this.limit=t,this.path=e}},Xr=Symbol("agui.strip.drop");function np(t,e,n){if(t.used+=e,t.used>t.max)throw new hC(t.max,n)}function si(t){let e=t;for(;;){if(e instanceof ia||e instanceof xh||e instanceof Eh||e instanceof Sh||e instanceof Th){e=e.unwrap();continue}if(e instanceof _h){e=e.def.in;continue}if(e instanceof Gy){e=e.def.getter();continue}return e}}function pC(t){let e=t.def;return typeof e?.discriminator=="string"?e.discriminator:void 0}function Bx(t){let e=t,n=Array.isArray(e.def?.values)?e.def.values:e.values?Array.from(e.values):void 0;return n&&n.length===1?n[0]:e.value}function fC(t){let e=si(t);return e instanceof wh?Bx(e):void 0}function Jr(t,e,n,r,o){let i=si(e);if(i instanceof Wr){if(typeof t!="object"||!t||Array.isArray(t))return t;let s=i.shape,a=t,c={},l=i.meta()?.specOpen===!0,d=Object.keys(a);np(o,d.length,n);for(let u of d){let p=Object.prototype.hasOwnProperty.call(s,u)?s[u]:void 0;if(p===void 0){if(l){c[u]=a[u];continue}r.push(`${n}/${u}`);continue}let f=r.length,g=Jr(a[u],p,`${n}/${u}`,r,o);if(g===Xr){if(r.length=f,p.safeParse(void 0).success){r.push(`${n}/${u}`);continue}return Xr}c[u]=g}return c}if(i instanceof ra){if(!Array.isArray(t))return t;np(o,t.length,n);let s=i.element,a=[];return t.forEach((c,l)=>{let d=r.length,u=Jr(c,s,`${n}/${l}`,r,o);if(u===Xr){r.length=d,r.push(`${n}/${l}`);return}a.push(u)}),a}if(i instanceof Hy){if(typeof t!="object"||!t||Array.isArray(t))return t;let s=i.def.valueType,a=t,c={},l=Object.keys(a);np(o,l.length,n);for(let d of l){let u=r.length,p=Jr(a[d],s,`${n}/${d}`,r,o);if(p===Xr){r.length=u,r.push(`${n}/${d}`);continue}c[d]=p}return c}if(i instanceof oa){let s=i.options,a=pC(i);if(a!==void 0){if(typeof t!="object"||!t||Array.isArray(t))return t;let d=Object.prototype.hasOwnProperty.call(t,a)?t[a]:void 0;if(typeof d!="string")return{...t,[a]:d};for(let u of s){let p=si(u);if(!(p instanceof Wr))continue;let f=p.shape;if(fC(f[a])===d)return Jr(t,u,n,r,o)}return Xr}let c=s.filter(d=>si(d)instanceof Wr),l=typeof t=="object"&&!!t&&!Array.isArray(t);if(c.length>1&&l)return t;for(let d of s){let u=si(d);if(u instanceof ra&&Array.isArray(t)||u instanceof Wr&&l)return Jr(t,d,n,r,o)}return t}return t}function Vx(t,e,n){let r=[],o=Jr(t,e,"",r,{used:0,max:li(n?.maxEntries)});if(o===Xr)throw Error("Internal error: the stripper found the whole value unrecognisable, which the schemas are not supposed to allow \u2014 schema/stripper mismatch.");return{value:o,stripped:r}}var mC=new Set(Object.values(x));function gC(t){return mC.has(t.type)}var vC=new Map(Ch.options.map(t=>{let e=t.shape;return[String(Bx(e.type)),t]})),bC=()=>typeof process<"u"&&process.env!==void 0&&!!process.env.SUPPRESS_TRANSFORMATION_WARNINGS;function up(t){bC()||console.warn(`[ag-ui][enforce] ${t}`)}var rp=(t,e)=>{let n=li(e?.maxEntries);return r=>{let o=ir(t);return r.pipe(ht(i=>{if(!gC(i)){up(`Dropping unrecognised event '${String(i.type)}': no middleware translated it and the protocol does not describe it.`);let l={type:i.type};return o?.event("ENFORCE","Unrecognised event dropped:",l,l),gn}let s=vC.get(i.type);if(s===void 0)throw Error(`No validator for recognised event type '${String(i.type)}'`);let{value:a,stripped:c}=Vx(i,s,{maxEntries:n});for(let l of c)up(`Removed unrecognised material at '${l}' on ${String(i.type)}. Nothing handled it; see the repo-root DEPRECATIONS.md if it is a retired shape.`);return we(s.parse(a))}))}};function yC(t,e){let n=li(e?.maxEntries),{value:r,stripped:o}=Vx(bu(t,"RunAgentInput"),aa,{maxEntries:n});for(let i of o)up(`Removed unrecognised material at '${i}' from the outgoing input.`);return aa.parse(r)}var ci=class{runNext(t,e){return e.run(t).pipe(sl(!1))}runNextWithState(t,e){let n=ae(t.messages||[]),r=ae(t.state===void 0?{}:t.state),o=new _s;return Fx(t,o,e,[]).subscribe({next:i=>{i.messages!==void 0&&(n=i.messages),i.state!==void 0&&(r=i.state)},error:()=>{}}),this.runNext(t,e).pipe(Mu(async i=>(o.next(i),await new Promise(s=>setTimeout(s,0)),{event:i,messages:ae(n),state:ae(r)})))}},wC=class extends ci{constructor(t){super(),this.fn=t}run(t,e){return this.fn(t,e)}};function xC(t){return t.startsWith("image/")?"image":t.startsWith("audio/")?"audio":t.startsWith("video/")?"video":"document"}function EC(t){return typeof t=="object"&&!!t&&"type"in t&&t.type==="binary"&&"mimeType"in t&&typeof t.mimeType=="string"}function TC(t){let e=xC(t.mimeType);return t.data?{type:e,source:{type:"data",value:t.data,mimeType:t.mimeType},...t.filename?{metadata:{filename:t.filename}}:{}}:t.url?{type:e,source:{type:"url",value:t.url,mimeType:t.mimeType},...t.filename?{metadata:{filename:t.filename}}:{}}:((typeof process>"u"||process.env===void 0||!process.env.SUPPRESS_TRANSFORMATION_WARNINGS)&&console.warn(`[ag-ui][compat] A binary content part carries only an id ('${t.id??""}') and cannot be converted to a modern media part; a 1.0 peer will not accept it. Provide data or a url. See the repo-root DEPRECATIONS.md.`),t)}function _C(t,e,n){if(typeof t!="object"||!t||!("type"in t)||t.type!==e.type||!("source"in t))return!1;let r=t.source;return typeof r!="object"||!r||!("type"in r)||r.type!==e.source.type||!("value"in r)||r.value!==e.source.value||!("mimeType"in r)||r.mimeType!==e.source.mimeType?!1:!n||"metadata"in t&&typeof t.metadata=="object"&&t.metadata!==null&&"filename"in t.metadata&&t.metadata.filename===n}function kx(t){let e=t.content;if(!Array.isArray(e))return t;let n=e.flatMap(r=>{if(EC(r)){let o=TC(r);return o.type!=="binary"&&e.some(i=>_C(i,o,r.filename))?[]:[o]}return[r]});return{...t,content:n}}var op="THINKING_START",ip="THINKING_END",Ax="THINKING_TEXT_MESSAGE_START",sp="THINKING_TEXT_MESSAGE_CONTENT",ap="THINKING_TEXT_MESSAGE_END";function gp(t){return typeof t=="object"&&!!t&&!Array.isArray(t)}var Tn={event:["rawEvent","subagentRunId"],[x.RUN_STARTED]:["parentRunId","input"],[x.RUN_FINISHED]:["result","outcome"],[x.RUN_ERROR]:["usage"],[x.SUBAGENT_FINISHED]:["result"],[x.TOOL_CALL_START]:["parentMessageId"],[x.TOOL_CALL_CHUNK]:["parentMessageId"],[x.TOOL_CALL_RESULT]:["role"],"RUN_FINISHED.outcome":["pendingToolCallIds"],"RUN_FINISHED.usage[]":["provider","reasoningTokens","cachedInputTokens","cacheWriteInputTokens"],RunAgentInput:["forwardedProps"],Tool:["parameters"],ResumeEntry:["payload"],"input content":["metadata"]},SC=new Map(Object.entries(Tn).filter(([t])=>Object.values(x).includes(t))),kC=t=>ll(t,"an absent field");function En(t,e,n,r){if(!gp(t))return t;let o;for(let i of e)t[i]===null&&(r(n===void 0?`${i}: null`:`${n}.${i}: null`),o??={...t},delete o[i]);return o??t}function ai(t,e,n){if(!gp(t)||!Array.isArray(t[e]))return t;let r=t[e],o=r.map(n);return o.some((i,s)=>i!==r[s])?{...t,[e]:o}:t}function jx(t,e){return ai(t,"content",n=>{if(!gp(n))return n;switch(n.type){case"image":case"audio":case"video":case"document":return En(n,Tn["input content"],`${n.type} input content`,e);default:return n}})}function AC(t,e=kC){let n=En(t,Tn.RunAgentInput,"RunAgentInput",e);return n=ai(n,"tools",r=>En(r,Tn.Tool,"Tool",e)),n=ai(n,"resume",r=>En(r,Tn.ResumeEntry,"ResumeEntry",e)),ai(n,"messages",r=>jx(r,e))}var hp=class extends ci{constructor(...t){super(...t),this.currentReasoningId=null,this.currentMessageId=null,this.nullsNoticedThisRun=new Set,this.noticeNullOncePerRun=e=>{this.nullsNoticedThisRun.has(e)||(this.nullsNoticedThisRun.add(e),ll(e,"an absent field"))}}warn(t,e){ll(t,e)}mintedContinuationId(t,e){if(e!==null)return e;let n=ze();return this.warnAside(`Minting a messageId ('${n}') for ${t}: no THINKING opener preceded it, so there was no id to continue. The id is this client's invention, not the producer's, and verification will reject the translated event for naming something nothing opened.`),n}warnAside(t){typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(`[ag-ui][compat] ${t} Set SUPPRESS_TRANSFORMATION_WARNINGS=true to silence.`)}run(t,e){return this.currentReasoningId=null,this.currentMessageId=null,this.nullsNoticedThisRun.clear(),t.messages=t.messages.map(kx),e.run(t).pipe(jt(n=>this.transformEvent(n)))}transformEvent(t){let e=this.noticeNullOncePerRun;t.type===x.RUN_STARTED&&this.nullsNoticedThisRun.clear(),t=En(t,Tn.event,void 0,e);let n=SC.get(t.type);switch(n&&(t=En(t,n,t.type,e)),t.type){case op:{this.currentReasoningId=ze();let{title:r,...o}=t;return this.warn(op,x.REASONING_START),r!==void 0&&this.warnAside(`Dropping ${op}.title ${JSON.stringify(r)}: ${x.REASONING_START} has no title field, so the span's label cannot be carried and nothing downstream can recover it.`),{...o,type:x.REASONING_START,messageId:this.currentReasoningId}}case Ax:return this.currentMessageId=ze(),this.warn(Ax,x.REASONING_MESSAGE_START),{...t,type:x.REASONING_MESSAGE_START,messageId:this.currentMessageId,role:"reasoning"};case sp:{let{delta:r,...o}=t;return this.warn(sp,x.REASONING_MESSAGE_CONTENT),{...o,type:x.REASONING_MESSAGE_CONTENT,messageId:this.mintedContinuationId(sp,this.currentMessageId),delta:r}}case ap:{let r=this.mintedContinuationId(ap,this.currentMessageId);return this.currentMessageId=null,this.warn(ap,x.REASONING_MESSAGE_END),{...t,type:x.REASONING_MESSAGE_END,messageId:r}}case ip:{let r=this.mintedContinuationId(ip,this.currentReasoningId);return this.currentReasoningId=null,this.warn(ip,x.REASONING_END),{...t,type:x.REASONING_END,messageId:r}}case x.RUN_FINISHED:{let r=t,o=En(r.outcome,Tn["RUN_FINISHED.outcome"],"RUN_FINISHED.outcome",e);return ai(o===r.outcome?r:{...r,outcome:o},"usage",i=>En(i,Tn["RUN_FINISHED.usage[]"],"RUN_FINISHED.usage[]",e))}case x.MESSAGES_SNAPSHOT:{let r=t;return Array.isArray(r.messages)?{...r,messages:r.messages.map(o=>this.upgradeInboundMessage(o))}:t}case x.RUN_STARTED:{let r=AC(t.input,e),o=r===t.input?t:{...t,input:r},i=o;return!i.input||!Array.isArray(i.input.messages)?o:{...i,input:{...i.input,messages:i.input.messages.map(s=>this.upgradeInboundMessage(s))}}}default:return t}}upgradeInboundMessage(t){t=jx(t,this.noticeNullOncePerRun);let e=t.content;return!Array.isArray(e)||!e.some(n=>typeof n=="object"&&!!n&&n.type==="binary")?t:(this.warn("binary input content","the modern media content parts"),kx(t))}},RC=()=>t=>Vn(()=>{let e=new hp;return t.pipe(jt(n=>e.transformEvent(n)))});function IC(t,e=new Date){return t.expiresAt===void 0?!1:new Date(t.expiresAt)<=e}function vp(t,e){let n=new Set(t.map(s=>s.id)),r=new Set(Object.keys(e)),o=[...n].filter(s=>!r.has(s));if(o.length>0)throw Error(`buildResumeArray: missing responses for open interrupts: ${o.join(", ")}`);let i=[...r].filter(s=>!n.has(s));if(i.length>0)throw Error(`buildResumeArray: responses reference unknown interrupt ids: ${i.join(", ")}`);return t.map(s=>{let a=e[s.id],c={interruptId:s.id,status:a.status};return a.status==="resolved"&&a.payload!==void 0&&(c.payload=a.payload),a.metadata!==void 0&&(c.metadata=a.metadata),c})}function Zx(){return typeof process<"u"&&process.env!==void 0&&!!process.env.SUPPRESS_TRANSFORMATION_WARNINGS}function CC(t){Zx()||console.warn(`[ag-ui][compat] Flattening message content for a <=0.0.39 peer DROPS non-text parts (${t.join(", ")}). The peer cannot receive them; upgrade it to keep media content. See the repo-root DEPRECATIONS.md.`)}function NC(t){Zx()||console.warn(`[ag-ui][compat] Not flattening message content for a <=0.0.39 peer: ${t} content part(s) claim type "text" but carry a malformed 'text' value. That is a defect in the message, not media the peer cannot represent, and a downgrade must not repair it \u2014 the content is passed on unchanged so the outgoing enforcement boundary reports it. See the repo-root DEPRECATIONS.md.`)}function OC(t){let e=t.content;if(Array.isArray(e)){let n=a=>typeof a=="object"&&!!a&&"type"in a&&a.type==="text",r=a=>n(a)&&typeof a.text=="string",o=e.filter(a=>n(a)&&!r(a));if(o.length>0)return NC(o.length),t;let i=e.filter(a=>!r(a)).map(a=>typeof a=="object"&&a&&"type"in a?String(a.type):typeof a);i.length>0&&CC(i);let s=e.filter(r).map(a=>a.text).join("");return{...t,content:s}}return typeof e=="string"?t:e===void 0?{...t,content:""}:t}var MC=class extends ci{run(t,e){let{parentRunId:n,...r}=t,o={...r,messages:r.messages.map(OC)};return this.runNext(o,e)}},Rx="THINKING_START",Ix="THINKING_END",Cx="THINKING_TEXT_MESSAGE_START",Nx="THINKING_TEXT_MESSAGE_CONTENT",Ox="THINKING_TEXT_MESSAGE_END",PC=class extends ci{constructor(...t){super(...t),this.currentReasoningId=null,this.currentMessageId=null}warnAboutTransformation(t,e){typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(`AG-UI is converting ${t} to ${e}. To remove this warning, upgrade your AG-UI integration package (e.g. @ag-ui/langgraph). To surpress it, set SUPPRESS_TRANSFORMATION_WARNINGS=true in your .env file.`)}run(t,e){return this.currentReasoningId=null,this.currentMessageId=null,this.runNext(t,e).pipe(jt(n=>this.transformEvent(n)))}transformEvent(t){switch(t.type){case Rx:{this.currentReasoningId=ze();let{title:e,...n}=t;return this.warnAboutTransformation(Rx,x.REASONING_START),{...n,type:x.REASONING_START,messageId:this.currentReasoningId}}case Cx:return this.currentMessageId=ze(),this.warnAboutTransformation(Cx,x.REASONING_MESSAGE_START),{...t,type:x.REASONING_MESSAGE_START,messageId:this.currentMessageId,role:"reasoning"};case Nx:{let{delta:e,...n}=t;return this.warnAboutTransformation(Nx,x.REASONING_MESSAGE_CONTENT),{...n,type:x.REASONING_MESSAGE_CONTENT,messageId:this.currentMessageId??ze(),delta:e}}case Ox:{let e=this.currentMessageId??ze();return this.warnAboutTransformation(Ox,x.REASONING_MESSAGE_END),{...t,type:x.REASONING_MESSAGE_END,messageId:e}}case Ix:{let e=this.currentReasoningId??ze();return this.warnAboutTransformation(Ix,x.REASONING_END),{...t,type:x.REASONING_END,messageId:e}}default:return t}}},Mx="SUBAGENT_STARTED",Px="SUBAGENT_FINISHED",Lx="SUBAGENT_ERROR";function al(t){if(t&&typeof t=="object"&&"subagentRunId"in t){let{subagentRunId:e,...n}=t;return n}return t}function zx(t){return t.map(e=>al(e))}var LC=class extends ci{warnDroppedLifecycleEvent(t){typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(`AG-UI is dropping ${t} because the target agent predates subagent support. To remove this warning, upgrade your AG-UI integration package. To suppress it, set SUPPRESS_TRANSFORMATION_WARNINGS=true in your .env file.`)}run(t,e){let n={...t,messages:(t.messages??[]).map(r=>al(r))};return this.runNext(n,e).pipe(Hs(r=>{let o=r.type;(o===Mx||o===Px||o===Lx)&&this.warnDroppedLifecycleEvent(o)}),Ou(r=>{let o=r.type;return o!==Mx&&o!==Px&&o!==Lx}),jt(r=>{let o=al(r);if(o.type===x.MESSAGES_SNAPSHOT){let i=o;if(Array.isArray(i.messages))return{...i,messages:zx(i.messages)}}if(o.type===x.RUN_FINISHED){let i=o;if(i.outcome&&Array.isArray(i.outcome.interrupts))return{...i,outcome:{...i.outcome,interrupts:i.outcome.interrupts.map(s=>al(s))}}}if(o.type===x.RUN_STARTED){let i=o;if(i.input&&Array.isArray(i.input.messages))return{...i,input:{...i.input,messages:zx(i.input.messages)}}}return o}))}},rl="1.0.5",Dx=!1,Ux=new WeakSet,zC=(t,e)=>/^\d+\.\d+$/.test(t)?nr(t,e)>0?"newer":"not-newer":"uninterpretable",$x=t=>{let e=t.protocolVersion;if(!(e===void 0||e===Hn))switch(zC(e,Hn)){case"uninterpretable":console.warn(`[ag-ui] The producer declared protocol version '${e}', which this client cannot interpret.`);return;case"newer":console.warn(`[ag-ui] The producer speaks protocol ${e}; this client speaks ${Hn}. Unrecognised material will be stripped with warnings.`);return;case"not-newer":return}},bp=class Wx{resolvePeerCeiling(e){if(this.resolvingPeerCeiling)return rl;let n=Object.getOwnPropertyDescriptor(this,"maxVersion"),r=Object.getOwnPropertyDescriptor(this,"maxProtocolVersion"),o=Object.getPrototypeOf(this);for(;o&&o!==Wx.prototype;)n??=Object.getOwnPropertyDescriptor(o,"maxVersion"),r??=Object.getOwnPropertyDescriptor(o,"maxProtocolVersion"),o=Object.getPrototypeOf(o);if(e==="maxVersion"&&n)return rl;let i=e==="maxProtocolVersion"?n:r;if(!i)return rl;this.resolvingPeerCeiling=!0;try{return i.get?i.get.call(this):i.value}finally{this.resolvingPeerCeiling=!1}}get maxProtocolVersion(){return this.resolvePeerCeiling("maxProtocolVersion")}get maxVersion(){return!this.resolvingPeerCeiling&&!Dx&&(Dx=!0,console.warn("[ag-ui] AbstractAgent.maxVersion is deprecated \u2014 use maxProtocolVersion. Same value; the new name says whose version it is and that it is a ceiling.")),this.resolvePeerCeiling("maxVersion")}get debug(){return this._debug}set debug(e){this._debug=ol(e),this._debugLogger=Xh(this._debug)}get threadId(){return this._threadId??=mn()}set threadId(e){this._threadId=e}get maxEnforcedEntries(){return this._maxEnforcedEntries}set maxEnforcedEntries(e){this._maxEnforcedEntries=li(e)}get debugLogger(){return this._debugLogger}set debugLogger(e){typeof e=="boolean"?this._debugLogger=e?Xh(ol(!0)):void 0:this._debugLogger=e}resolvedCeilingDuringConstruction(){let e=this.maxProtocolVersion;if(typeof e!="string"||!Kh(e))throw new re(`maxProtocolVersion resolved to ${JSON.stringify(e)} during construction, which is not a version this client can compare. A ceiling read from an instance field is not available yet \u2014 return a literal from the getter.`);return e}constructor({agentId:e,description:n,threadId:r,initialMessages:o,initialState:i,debug:s,maxEnforcedEntries:a}={}){this.subscribers=[],this.isRunning=!1,this.pendingInterrupts=[],this.middlewares=[],this.resolvingPeerCeiling=!1,this.agentId=e,this.description=n??"",this._threadId=r,this.messages=ae(o??[]),this.state=ae(i??{}),this._debug=ol(s),this._debugLogger=Xh(this._debug),this._maxEnforcedEntries=li(a);let c=this.resolvedCeilingDuringConstruction();nr(c,"0.0.39")<=0&&this.middlewares.unshift(new MC),nr(c,"0.0.45")<=0&&this.middlewares.unshift(new PC),nr(c,"0.0.57")<=0&&this.middlewares.unshift(new LC)}subscribe(e){return this.subscribers.push(e),{unsubscribe:()=>{this.subscribers=this.subscribers.filter(n=>n!==e)}}}use(...e){let n=e.map(r=>typeof r=="function"?new wC(r):r);return this.middlewares.push(...n),this}async runAgent(e,n){try{this.isRunning=!0,this.agentId=this.agentId??mn();let r=this.prepareRunAgentInput(e);this.debugLogger?.lifecycle("LIFECYCLE","Run started:",{agentId:this.agentId,threadId:this.threadId});let o,i=new Set(this.messages.map(l=>l.id)),s=[{onRunStartedEvent:({event:l})=>$x(l),onRunFinishedEvent:l=>{l.outcome==="success"&&(o=l.result)}},...this.subscribers,n??{}];Ux.add(r),await this.onInitialize(r,s),this.activeRunDetach$=new Vt;let a;this.activeRunCompletionPromise=new Promise(l=>{a=l}),await Us(Ts(()=>[...this.middlewares,new hp].reduceRight((l,d)=>({run:u=>d.run(u,l),get messages(){return l.messages},get state(){return l.state}}),this).run(r),rp(this.debugLogger,{maxEntries:this.maxEnforcedEntries}),sl(this.debugLogger),Jh(this.debugLogger),l=>l.pipe($s(this.activeRunDetach$)),l=>this.applyBeforeSourceError(r,l,s),Fr(l=>(this.debugLogger?.lifecycle("LIFECYCLE","Run errored:",{agentId:this.agentId,error:l instanceof Error?l.message:String(l)}),this.isRunning=!1,this.onError(r,l,s))),jn(()=>{this.debugLogger?.lifecycle("LIFECYCLE","Run finished:",{agentId:this.agentId,threadId:this.threadId}),this.isRunning=!1,this.onFinalize(r,s),a?.(),a=void 0,this.activeRunCompletionPromise=void 0,this.activeRunDetach$=void 0}))(we(null)));let c=ae(this.messages).filter(l=>!i.has(l.id));return{result:o,newMessages:c}}finally{this.isRunning=!1}}connect(e){throw new yu}async connectAgent(e,n){try{this.isRunning=!0,this.agentId=this.agentId??mn();let r=this.prepareRunAgentInput(e),o,i=new Set(this.messages.map(l=>l.id)),s=[{onRunStartedEvent:({event:l})=>$x(l),onRunFinishedEvent:l=>{l.outcome==="success"&&(o=l.result)}},...this.subscribers,n??{}];await this.onInitialize(r,s),this.activeRunDetach$=new Vt;let a;this.activeRunCompletionPromise=new Promise(l=>{a=l}),await Us(Ts(()=>Vn(()=>this.connect(r)),l=>rp(this.debugLogger,{maxEntries:this.maxEnforcedEntries})(RC()(l)),sl(this.debugLogger),Jh(this.debugLogger),l=>l.pipe($s(this.activeRunDetach$)),l=>this.applyBeforeSourceError(r,l,s),Fr(l=>(this.isRunning=!1,l instanceof yu?gn:this.onError(r,l,s))),jn(()=>{this.isRunning=!1,this.onFinalize(r,s),a?.(),a=void 0,this.activeRunCompletionPromise=void 0,this.activeRunDetach$=void 0}))(we(null)),{defaultValue:void 0});let c=ae(this.messages).filter(l=>!i.has(l.id));return{result:o,newMessages:c}}finally{this.isRunning=!1}}abortRun(){}async detachActiveRun(){if(!this.activeRunDetach$)return;let e=this.activeRunCompletionPromise??Promise.resolve();this.activeRunDetach$.next(),this.activeRunDetach$?.complete(),await e}applyBeforeSourceError(e,n,r){return Vn(()=>{let o,i=n.pipe(Fr(s=>(o={error:s},gn)));return this.processApplyEvents(e,this.apply(e,i,r),r).pipe(Pu(Vn(()=>{let s=o;return s?X(()=>s.error):gn})))})}apply(e,n,r,o){return Fx(e,n,this,r,this.debugLogger,o)}processApplyEvents(e,n,r){return n.pipe(Hs(o=>{o.messages&&(this.messages=o.messages,r.forEach(i=>{i.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this,input:e})})),o.state!==void 0&&(this.state=o.state,r.forEach(i=>{i.onStateChanged?.({state:this.state,messages:this.messages,agent:this,input:e})}))}))}prepareRunAgentInput(e){let n=ae(this.messages);for(let o of n)o.subagentRunId===null&&delete o.subagentRunId;let r=dp(n.filter(o=>o.role!=="activity"));return{threadId:this.threadId,runId:e?.runId||mn(),...nr(this.maxProtocolVersion,rl)>=0&&{protocolVersion:Hn},tools:ae(e?.tools??[]),context:ae(e?.context??[]),forwardedProps:ae(e?.forwardedProps??{}),state:ae(this.state),messages:r,...e?.resume===void 0?{}:{resume:ae(e.resume)}}}async onInitialize(e,n){if(Ux.has(e)&&this.pendingInterrupts.length>0){let o=new Set((e.resume??[]).map(s=>s.interruptId)),i=this.pendingInterrupts.map(s=>s.id).filter(s=>!o.has(s));if(i.length>0)throw new re(`Thread has ${i.length} pending interrupt(s) not addressed by resume: ${i.join(", ")}`);for(let s of this.pendingInterrupts)if(IC(s)&&(e.resume??[]).find(a=>a.interruptId===s.id)?.status!=="cancelled")throw new re(`Interrupt ${s.id} expired at ${s.expiresAt} and can no longer be answered. Cancel it to continue the thread.`)}let r=await fe(n,this.messages,this.state,(o,i,s)=>o.onRunInitialized?.({messages:i,state:s,agent:this,input:e}));if(r.messages!==void 0||r.state!==void 0){if(r.messages){this.messages=r.messages;for(let o of r.messages)o.subagentRunId===null&&delete o.subagentRunId;e.messages=dp(r.messages.filter(o=>o.role!=="activity")),n.forEach(o=>{o.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this,input:e})})}r.state!==void 0&&(this.state=r.state,e.state=r.state,n.forEach(o=>{o.onStateChanged?.({state:this.state,messages:this.messages,agent:this,input:e})}))}}onError(e,n,r){return an(fe(r,this.messages,this.state,(o,i,s)=>o.onRunFailed?.({error:n,messages:i,state:s,agent:this,input:e}))).pipe(jt(o=>{let i=o;if((i.messages!==void 0||i.state!==void 0)&&(i.messages!==void 0&&(this.messages=i.messages,r.forEach(s=>{s.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this,input:e})})),i.state!==void 0&&(this.state=i.state,r.forEach(s=>{s.onStateChanged?.({state:this.state,messages:this.messages,agent:this,input:e})}))),i.stopPropagation!==!0){let s=String(n);if(!(n.name==="AbortError"||n.message==="Fetch is aborted"||n.message==="signal is aborted without reason"||n.message==="component unmounted"||s==="component unmounted"))throw console.error("Agent execution failed:",n),n}return{}}))}async onFinalize(e,n){let r=await fe(n,this.messages,this.state,(o,i,s)=>o.onRunFinalized?.({messages:i,state:s,agent:this,input:e}));(r.messages!==void 0||r.state!==void 0)&&(r.messages!==void 0&&(this.messages=r.messages,n.forEach(o=>{o.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this,input:e})})),r.state!==void 0&&(this.state=r.state,n.forEach(o=>{o.onStateChanged?.({state:this.state,messages:this.messages,agent:this,input:e})})))}clone(){let e=Object.create(Object.getPrototypeOf(this));return e.agentId=this.agentId,e.description=this.description,e.threadId=this.threadId,e.messages=ae(this.messages),e.state=ae(this.state),e._debug=this._debug,e._debugLogger=this._debugLogger,e._maxEnforcedEntries=this._maxEnforcedEntries,e.isRunning=this.isRunning,e.subscribers=[...this.subscribers],e.middlewares=[...this.middlewares],e.pendingInterrupts=ae(this.pendingInterrupts),e.resolvingPeerCeiling=!1,e}addMessage(e){this.messages.push(e),(async()=>{for(let n of this.subscribers)await n.onNewMessage?.({message:e,messages:this.messages,state:this.state,agent:this});if(e.role==="assistant"&&e.toolCalls)for(let n of e.toolCalls)for(let r of this.subscribers)await r.onNewToolCall?.({toolCall:n,messages:this.messages,state:this.state,agent:this});for(let n of this.subscribers)await n.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this})})()}addMessages(e){this.messages.push(...e),(async()=>{for(let n of e){for(let r of this.subscribers)await r.onNewMessage?.({message:n,messages:this.messages,state:this.state,agent:this});if(n.role==="assistant"&&n.toolCalls)for(let r of n.toolCalls)for(let o of this.subscribers)await o.onNewToolCall?.({toolCall:r,messages:this.messages,state:this.state,agent:this})}for(let n of this.subscribers)await n.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this})})()}setMessages(e){this.messages=ae(e),(async()=>{for(let n of this.subscribers)await n.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this})})()}setState(e){this.state=ae(e),(async()=>{for(let n of this.subscribers)await n.onStateChanged?.({messages:this.messages,state:this.state,agent:this})})()}legacy_to_be_removed_runAgentBridged(e){this.agentId=this.agentId??mn();let n=this.prepareRunAgentInput(e);return[...this.middlewares,new hp].reduceRight((r,o)=>({run:i=>o.run(i,r),get messages(){return r.messages},get state(){return r.state}}),this).run(n).pipe(rp(this.debugLogger,{maxEntries:this.maxEnforcedEntries}),sl(this.debugLogger),Jh(this.debugLogger),rC(this.threadId,n.runId,this.agentId),r=>r.pipe(jt(o=>(this.debugLogger?.event("LEGACY","Event:",o,{type:o.type}),o))))}};function DC(t){if(!Array.isArray(t.messages))return t;let e=!1,n=t.messages.map(r=>{if(r.subagentRunId===null){e=!0;let o={...r};return delete o.subagentRunId,o}return r});return e?{...t,messages:n}:t}var qx=class extends bp{requestInit(t){return{method:"POST",headers:{...this.headers,"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify(DC(t)),signal:this.abortController.signal}}runAgent(t,e){return this.abortController=t?.abortController??new AbortController,super.runAgent(t,e)}abortRun(){this.abortController.abort(),super.abortRun()}constructor(t){super(t),this.abortController=new AbortController,this.url=t.url,this.headers=ae(t.headers??{}),this.fetch=t.fetch??((e,n)=>fetch(e,n))}run(t){return fp(pp(()=>this.fetch(this.url,this.requestInit(yC(t,{maxEntries:this.maxEnforcedEntries})))),this.debugLogger)}clone(){let t=super.clone();t.url=this.url,t.headers=ae(this.headers??{}),t.fetch=this.fetch;let e=new AbortController,n=this.abortController.signal;return n.aborted&&e.abort(n.reason),t.abortController=e,t}};rt(Vr());function at(t,e){return UC(t)?Promise.resolve(t).then(e):e(t)}function UC(t){return typeof t=="object"&&t!==null&&typeof t.then=="function"}function Je(t,e){return e===void 0?t:{...t,credentials:e}}function lt(t,e,n,r){let o=at(t,n);return r?o.then(i=>i.status!==401?i:(i.body?.cancel().catch(Boolean),at(e(),n))):o}function Qr(t){let e=(t?.method??"GET").toUpperCase();return e==="GET"||e==="HEAD"}function cl(t){if(t.newThread!==void 0)return t.newThread();let e=ze();return t.setActiveThread(e),e}function dl(t,e,n,r){if(e.length===0)return;let o=new URL(String(t),location.href).origin;o===location.origin||n.includes(o)||r.has(o)||(r.add(o),console.warn(`<ag-ui-chat>: sending host credentials (${e.join(", ")}) to ${o}, which is not this page's origin (${location.origin}). Those headers are the page's own authentication, and whichever server answers the browser's preflight receives them \u2014 so a URL attribute built from a query parameter or from tenant-authored configuration is a channel for the token to leave on. If this destination is deliberate, name it in \`trustedOrigins\` to confirm it and silence this notice. Reported once per origin.`))}function eo(t){return t.split(",").map(e=>e.trim()).filter(e=>e!=="")}function ul(t,e,n=new Set){let r=new Set(n);for(let a of t)a.role==="tool"&&r.add(a.toolCallId);let o=[],i=[],s=!1;for(let a of t){if(a.subagentRunId!==void 0){o.push(a);continue}let c=a.role==="assistant"?$C(a.toolCalls):[];a.role==="tool"||c.length>0&&!s||(o.push(...i.map(e)),i=[]),o.push(a),s=a.role==="tool";for(let d of c)r.has(d)||(r.add(d),i.push(d))}return o.length+i.length===t.length?t:(o.push(...i.map(e)),o)}function $C(t){return Array.isArray(t)?t.map(e=>Object(e).id).filter(e=>typeof e=="string"):[]}function hl(t,e){return Object(t.metadata)[e]??t[e]}var Yx={connectors:"Connectors",connectorAdd:"Add a connector",connectorNone:"No connectors yet",connectorNoneBody:"Connect a remote MCP server, such as your issue tracker or a team wiki, and choose which of its tools the agent may use.",connectorsUnavailable:"Connectors could not be loaded.",connectorConnected:"Connected \xB7 {on} of {count} tools on",connectorNeedsAuth:"Needs authorization",connectorChanged:"Tools changed",connectorViewChanged:"View changed",connectorSignInAgain:"Sign in again",connectorRefused:"Refused by the URL policy",connectorUnreachable:"Not reachable",connectorOff:"Off",connectorConnect:"Connect",connectorReview:"Review",connectorTurnOn:"Turn on",connectorTurnOff:"Turn off",connectorRemove:"Remove",connectorTestAgain:"Test again",connectorTesting:"Asking the server for its tools\u2026",connectorStartFrom:"Start from",connectorCustom:"Custom server",connectorPresetHint:"Presets are the servers this app suggests.",connectorName:"Name",connectorNameHint:"What the agent and the approval cards call it.",connectorUrl:"Server URL",connectorUrlHint:"A remote MCP server, over https.",connectorUrlPlaceholder:"https://example.com/mcp",connectorUrlLocked:"Set by the preset.",connectorToken:"API token",connectorTokenHint:"Kept by the app's server, never shown again.",connectorAddNotice:"Its tools are off until you choose them, and each call asks you first.",connectorCancel:"Cancel",connectorSaveConnect:"Save and connect",connectorSaveTest:"Save and test",connectorRequired:"Required.",connectorSaveFailed:"Could not save. Try again.",connectorConnectTitle:"Connect {name}",connectorWaiting:"Waiting for {name}",connectorWaitingBody:"Sign in and allow access in the window that opened. This panel carries on by itself when you are done.",connectorOpenAgain:"Open again",connectorBlocked:"The sign-in window did not open. Allow pop-ups for this page, then Open again.",connectorNotConnected:"{name} was not connected. Open again to retry, or cancel.",connectorNeedsAuthBody:"Sign in to {name} to choose its tools.",connectorUnreachableBody:"The server did not list its tools. Test again later.",connectorSignInAgainBody:"Sign in to {name} again to choose its tools.",connectorToolsOn:"{on} of {count} on",connectorTurnAllOn:"Turn all on",connectorNoTools:"The server lists no tools.",connectorToolInRun:"{name} in the run",connectorAppTools:"Used by this connector's view",connectorAppToolsNotice:"Only its view calls these, never the model. The view asks you before every call.",connectorToolForView:"{name} for the view",connectorOnEachCall:"On each call",connectorAsk:"Ask",connectorAlwaysAllow:"Always allow",connectorAsksEveryTime:"Asks every time",connectorAskNotice:"Each call asks you first. Always allow skips the question for that tool only.",connectorAlwaysForbidden:"Every call to a connector tool asks you first: always allow is turned off here.",connectorChangedNotice:"The server's tools are not the ones you approved. The unchanged tools keep working; the rest stay out of the run until you approve them.",connectorToolNew:"New",connectorToolChanged:"Changed",connectorToolViewChanged:"View changed",connectorViewChangedNotice:"This server shows a new app view for some tools. They keep working; their views stay hidden until you approve them.",connectorToolRemoved:"Removed",connectorToolRemovedBody:"No longer offered by the server.",connectorSave:"Save",connectorApproveChanges:"Approve changes",connectorSaved:"Saved {name}",connectorSignedIn:"Signed in to {name}; choose its tools",connectorIsOff:"{name} is off; its sign-in and tools are kept",connectorRemoved:"Removed {name} and signed out of it",connectorOn:"On",connectorMemberConnected:"Connected",connectorSignOut:"Sign out",connectorTeamConnected:"Connected for the team",connectorTeamNotConnected:"Not connected: ask an editor",connectorReadOnlyNotice:"An editor chooses which of its tools the agent may use, and each call asks you first.",connectorReadOnlyNoTools:"No tools are turned on yet.",connectorReadOnlyTools:"Tools",connectorShared:"One credential for everyone",connectorSharedHint:"Everyone uses the sign-in you connect, rather than their own. Only an editor can connect it.",connectorSignedOut:"Signed out of {name}",connectorMemberSignedIn:"Signed in to {name}"};var xe={...Yx,connectorProvenance:"From {name} ({host}), your connector",connectorProvenanceShared:"From {name} ({host}), a shared connector",approvalSharedAsks:"Every call to a shared connector asks you first.",approvalAlwaysAllow:"Always allow {tool}",approvalAlwaysAllowFailed:"Always allow {tool} was not saved, so it will ask again next time.",connectorViewWithheld:"This connector's app view is not shown here.",connectorViewProvenance:"View from {name} ({host}), your connector",connectorViewProvenanceShared:"View from {name} ({host}), a shared connector",connectorViewRefusedDomains:"This view asked to connect to {domains}; not allowed here.",connectorViewSignIn:"Connect {name} to see this view.",connectorViewConfirmLink:"{name} ({host}) wants to open a page on {linkHost}:",connectorViewConfirmTool:"{name} ({host}) wants to run {tool} with:",title:"Assistant",chatHistory:"Chat history",closeHistory:"Close history",searchConversations:"Search conversations",queued:"Waiting to send",removeQueued:'Do not send "{text}"',noMatches:"No conversations match that.",threadsToday:"Today",threadsPreviousWeek:"Previous 7 days",threadsOlder:"Older",chatMoved:"Moved this panel out of the way",chatMinimised:"Minimised this panel",undo:"Undo",newChat:"New chat",collapse:"Collapse",expand:"Expand",maximize:"Maximize",restore:"Restore",expandUnread:"Expand \u2014 {count} unread",toggleTheme:"Toggle theme",copyCode:"Copy",copied:"Copied",copyFailed:"Copy failed",checkpoints:"Continue a run",noCheckpoints:"Nothing to continue yet.",resumeRun:"Resume",forkRun:"Fork",forkedRun:"branched",greeting:"Hello, {name}",greetingNoName:"Hello there",conversation:"Conversation",jumpToLatest:"Jump to latest",announceResponding:"Assistant is responding",announceAnswerReady:"Assistant answered",announceAwaitingDecision:"{count} action is waiting for your approval",announceStopped:"Response stopped",announceFailed:"The response failed",thinking:"Assistant is thinking\u2026",thoughts:"Thoughts",thoughtFor:"Thought for {seconds}s",stopped:"\u23F9 Stopped",connectionLost:"Connection lost",runErrorFailed:"The response failed. Try again in a moment.",runErrorTimedOut:"The response took too long and was stopped.",runErrorInterrupted:"The response was interrupted before it finished.",runErrorNewChat:"Start a new conversation",usageBoth:"{input} in \xB7 {output} out tokens",usageInput:"{input} in tokens",usageOutput:"{output} out tokens",callNotFinished:"Not finished: the run ended or moved on before this tool call returned a result.",declinedAction:"User declined the action.",confirmCheckFailed:"Not run: the check that decides whether this action needs the user's confirmation failed.",navigating:"Navigating\u2026",historyReplaced:"The server replaced this conversation's history. Reload to see the updated transcript.",chartUndrawable:"A chart could not be drawn from the data sent, so it was removed.",historyCompacted:"Earlier turns condensed to fit the context window ({count} removed)",usingSkill:"Using skill {name}",enqueuedMessages:"Added during the run",citations:"Sources ({count})",citationDocument:"Document",mcpAppUnsupported:"An app view can't be shown here: {uri}",mcpAppExitFullscreen:"Exit full screen",mcpAppConfirmMessage:"This app wants to send this message for you:",mcpAppConfirmTool:"This app wants to run \u201C{tool}\u201D",runInterrupted:"The previous response didn\u2019t finish \u2014 the page changed before it arrived.",pageMoved:"The page changed since you last looked at it. Call read_page to see the current page, then retry.",attachmentsStillUploading:"{n} file still uploading \u2014 it was not sent with this message and is still attached.",notConnected:"This chat isn\u2019t connected to an agent, so the message wasn\u2019t sent.",continueNeedsTurn:"Type the next turn in the composer first, then pick a run to continue.",continueWhileRunning:"Wait for the current answer or stop it, then pick a run to continue.",continueWhileLoading:"Wait for the conversation to finish loading, then pick a run to continue.",skillNeeds:"\u201C{title}\u201D needs {fields} \u2014 fill it in below, then send.",message:"Message",inputPlaceholder:"Ask anything\u2026",send:"Send",stop:"Stop",attachFiles:"Attach files",recordVoice:"Record voice",stopRecording:"Stop recording",transcribing:"Transcribing\u2026",transcriptionFailed:"Transcription failed",recordingLimit:"Stopped at the {n}-minute limit \u2014 transcribing what was recorded.",placeShared:"The agent is told you are on {label}",placeWithheld:"{label} is not sent with your next message",placeStopSharing:"Stop sharing this page",placeShareAgain:"Share this page again",toolRunning:"running\u2026",toolDeferred:"waiting for you",toolDone:"\u2713 done",toolError:"\u26A0 error",toolDeclined:"\u2298 declined",toolInterrupted:"\u25CC not finished",resizePanel:"Resize the chat panel",decisionApproved:"approved by you",decisionDeclined:"declined by you",answeredByReviewer:"Approved by a reviewer model",answeredByRoutine:"Approved by a routine",argumentsLabel:"Arguments",resultLabel:"Result",errorLabel:"Error",declinedLabel:"Declined",interruptedLabel:"Not finished",details:"Details",toolGroupSteps:"{count} steps",toolGroupWorking:"Working through {count} steps",toolGroupWorked:"Worked through {count} steps",toolGroupWaiting:"{count} waiting for you",toolGroupFailed:"{count} failed",toolGroupDeclined:"{count} declined",toolStepRepeat:"({n})",subAgentWorking:"Working\u2026",subAgentDelegatedTo:"Delegated to {agent}",subAgentFinished:"{agent} finished",subAgentCancelled:"{agent} was cancelled",subAgentUnfinished:"{agent} was still running when the run ended",subAgentFailed:"The sub-agent failed",subAgentSteps:"Steps the sub-agent took",subAgentControls:"Task controls",subAgentSteer:"Steer",subAgentAnswer:"Answer",subAgentCancelTask:"Cancel",subAgentForceCancel:"Stop now",subAgentSend:"Send",subAgentSteerPlaceholder:"Tell the task what to change",subAgentAnswerPlaceholder:"Your answer",subAgentControlFailed:"Couldn't reach the task. Try again.",subAgentControlFinished:"The task has already finished.",subAgentControlNotWaiting:"The task is no longer waiting on that question.",subAgentControlUnavailable:"This task can't be controlled from here.",childSessionOpen:"Open the {agent} task",childSessionNeedsYou:"The {agent} task needs you",parentThread:"From {title}",parentThreadUnlisted:"From the conversation that started this one",approvalEditArgs:"Edit the arguments before approving",approvalArgsInvalid:"That is not valid JSON, so nothing was sent.",approvalArgsNotAnObject:"Arguments have to be a JSON object.",approvalEditFields:"Edit",approvalEditJson:"Edit as JSON",approvalFieldInvalid:"{field} needs a valid value, so nothing was sent.",suggestions:"Suggested follow-ups",messageActions:"Message actions",quoteSelection:"Quote",copyMessage:"Copy message",retryMessage:"Try again",feedbackUp:"Good answer",feedbackDown:"Poor answer",confirmAction:"Confirm action",confirmAlways:"Always allow",confirmRun:"Run \u201C{tool}\u201D?",confirm:"Confirm",cancel:"Cancel",approveAction:"Approve action",approvalPrompt:"Approve this action?",approve:"Approve",deny:"Deny",askUserAction:"Question",otherOption:"Other\u2026",answerPlaceholder:"Type your answer\u2026",submit:"Submit",chats:"Chats",noConversations:"No conversations yet.",rename:"Rename",renameConversation:"Rename conversation",delete:"Delete",deleteConversation:"Delete conversation",deletePrompt:"Delete?",skills:"Skills",manageSkills:"Manage skills",backToConversation:"Back to the conversation",newSkill:"New skill",newSkillTitle:"New skill",editSkillTitle:"Edit skill",noSkills:"No skills yet",noSkillsBody:"A skill is a set of instructions you or the agent can call up by name, like {example}.",draftSkill:"Draft one with the agent",writeSkill:"Write it yourself",skillName:"Name",skillNameHint:"Lowercase words joined by hyphens. It is what you type after /.",skillDescription:"Description",skillDescriptionHint:"The agent reads only this until it loads the skill, so say when to use it.",skillBody:"Instructions",skillBodyHint:"Markdown. A skill grants no tools: approvals still apply.",skillReach:"Who can use it",skillInMenu:"In the / menu",skillInMenuHint:"You pick it from the palette.",skillAgentMayLoad:"Agent may load it on its own",skillAgentMayLoadHint:"When the description matches the request.",skillUnreachable:"With both off nobody can reach this skill. Turn it off instead if that is the intent.",skillOff:"Off",turnOn:"Turn on",turnOff:"Turn off",create:"Create",save:"Save",skillSaved:"Saved /{name}",skillTurnedOn:"/{name} is on again",skillTurnedOff:"/{name} is off",skillsUnavailable:"Skills could not be loaded.",skillSaveFailed:"The skill could not be saved.",routines:"Routines",newRoutine:"New routine",newRoutineTitle:"New routine",editRoutineTitle:"Edit routine",noRoutines:"No routines yet",noRoutinesBody:"A routine asks the agent the same thing on a schedule. Each run is a conversation of its own.",routinesUnavailable:"Routines could not be loaded.",routineSaveFailed:"The routine could not be saved.",makeRoutine:"Make this a routine",routineName:"Name",routinePrompt:"Prompt",routinePromptHint:"What the agent is asked each time the routine runs.",routineSchedule:"When it runs",routineWeekly:"On days of the week",routineInterval:"Every few hours",routineAt:"At",routineEvery:"Every (hours)",routineTimezone:"Timezone",routineTools:"Pre-approved tools",routineToolsHint:"A run uses these without asking. Every other tool still waits for you.",routineNoTools:"This agent has no tools to pre-approve.",routineDestructive:"Destructive",routineGrantDestructive:"{name} is destructive: every run may use it without asking you. Grant it anyway?",routineGrant:"Grant",routineDaily:"Every day at {time}",routineWeekdays:"Weekdays at {time}",routineOnDays:"{days} at {time}",routineHourly:"Every hour",routineEveryHours:"Every {n} hours",routineInZone:"{schedule} ({zone})",routineNext:"Next {time}",routinePaused:"Paused",routinePausedBecause:"Paused: {reason}",routineLastNever:"Not run yet",routineLastPending:"Running",routineLastLapsed:"Lapsed",routineLastFinished:"Finished",routineLastUnknown:"Ran",pause:"Pause",resume:"Resume",runNow:"Run now",routineSaved:"Saved {name}",routinePausedStatus:"{name} is paused",routineResumedStatus:"{name} is on again",routineStarted:"{name} is running",routineBadge:"Run by the routine {name}",tooLarge:"Too large (max {size})",fileTypeNotAllowed:"File type not allowed",uploadFailed:"upload failed",retry:"Retry",retryUpload:"Retry upload",remove:"Remove",removeAttachment:"Remove attachment",justNow:"just now",minutesAgo:"{n}m ago",hoursAgo:"{n}h ago",daysAgo:"{n}d ago",weeksAgo:"{n}w ago",moreControls:"More",routineHour:"Hour",routineMinute:"Minute",toolGroupPreApproved:"{count} pre-approved",answeredByModel:"Answered by {model}",childReport:"Report from {agent}",childQuestion:"Question from {agent}",toolPayloadViewRaw:"View raw",toolPayloadHideRaw:"Hide raw",toolPayloadYes:"Yes",toolPayloadNo:"No",toolPayloadEmpty:"None",toolPayloadItems:"Items ({count})",toolPayloadFields:"Fields ({count})","skillScope:personal":"Personal","skillScope:shared":"Company"};function yp(t){let e={...xe};for(let n of Object.keys(t)){let r=t[n];r!==void 0&&(e[n]=r)}return e}function HC(t){let e=document.createElement("input");return e.type="text",e.className="question-input",e.setAttribute("part","question-input"),e.placeholder=t,e}function wp(t,e,n={}){let r=n.strings??xe,o=e.options??[],i=o.length>0,s=!i||e.allowCustom===!0;return new Promise(a=>{let c=document.createElement("div");c.className="question",c.setAttribute("part","question"),c.setAttribute("role","group"),c.setAttribute("aria-label",r.askUserAction);let l=document.createElement("div");l.className="question-body",l.setAttribute("part","question-body"),l.textContent=e.question;let d=document.createElement("div");d.className="question-options",d.setAttribute("part","question-options");let u=`q-${o.length}-${e.question.length}`,p=[];for(let y of o){let E=document.createElement("label");E.className="question-choice",E.setAttribute("part","question-choice");let k=document.createElement("input");k.type="radio",k.name=u,k.value=y,k.setAttribute("part","question-radio");let b=document.createElement("span");b.setAttribute("part","question-choice-text"),b.textContent=y,E.append(k,b),d.appendChild(E),p.push(k)}let f=null,g=null;if(s){if(g=HC(r.answerPlaceholder),i){let y=document.createElement("label");y.className="question-choice",y.setAttribute("part","question-choice"),f=document.createElement("input"),f.type="radio",f.name=u,f.value="",f.setAttribute("part","question-radio");let E=document.createElement("span");E.setAttribute("part","question-choice-text"),E.textContent=r.otherOption,y.append(f,E),d.appendChild(y),g.disabled=!0}d.appendChild(g)}let m=document.createElement("div");m.className="question-actions",m.setAttribute("part","question-actions");let v=document.createElement("button");v.type="button",v.className="question-btn",v.setAttribute("part","question-button"),v.textContent=r.submit,m.appendChild(v);let T=!1,w=()=>{let y=p.find(E=>E.checked);if(y!==void 0)return y.value;if(g!==null&&(f===null||f.checked)){let E=g.value.trim();return E===""?null:E}return null},P=()=>{g!==null&&f!==null&&(g.disabled=!f.checked),v.disabled=w()===null},F=y=>{if(!T){T=!0,v.disabled=!0;for(let E of p)E.disabled=!0;f!==null&&(f.disabled=!0),g!==null&&(g.disabled=!0),c.setAttribute("data-resolved",y===""?"cancelled":"answered"),a(y)}};for(let y of[...p,...f!==null?[f]:[]])y.addEventListener("change",P);if(g?.addEventListener("input",P),g?.addEventListener("keydown",y=>{if(y.key==="Enter"){y.preventDefault();let E=w();E!==null&&F(E)}}),v.addEventListener("click",()=>{let y=w();y!==null&&F(y)}),n.signal?.addEventListener("abort",()=>F(""),{once:!0}),c.append(l,d,m),t.appendChild(c),n.signal?.aborted===!0){F("");return}P(),(i?p[0]:g)?.focus()})}var FC="x-hidden";function xp(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)}function GC(t){if(!Array.isArray(t))return[];let e=[];for(let n of t){if(!xp(n)||!Object.hasOwn(n,"const"))continue;let r=n.title;e.push(typeof r=="string"?{const:n.const,title:r}:{const:n.const})}return e}function BC(t){if(!xp(t))return null;let e=t.title,n=t.format,r=GC(t.oneOf),o={...typeof e=="string"?{title:e}:{},...typeof n=="string"?{format:n}:{},...r.length>0?{choices:r}:{},...t[FC]===!0?{hidden:!0}:{}};return Object.keys(o).length>0?o:null}function pl(t){if(!xp(t))return;let e=new Map;for(let[n,r]of Object.entries(t)){let o=BC(r);o!==null&&e.set(n,o)}return e.size>0?e:void 0}function Ep(t){let e={};if(!Array.isArray(t))return e;for(let n of t){if(n===null||typeof n!="object")continue;let r=n,o=r.name,i=r.summary,s=r.description,a=r.summary_template,c=pl(r.arguments);typeof o=="string"&&typeof i=="string"&&(e[o]={name:o,summary:i,...typeof a=="string"?{summaryTemplate:a}:{},...typeof s=="string"?{description:s}:{},...c===void 0?{}:{arguments:c}})}return e}var fl=class{#e;#t={};#n=new Set;#r=new Mo;constructor(e){this.#e=e}register(e){this.#r.register(e)}registerPageState(e){for(let n of hu(e))this.#r.register(n)}has(e){return this.#r.has(e)}defaultTools(){return[...this.#a().map(e=>({name:e.name,description:e.description,parameters:e.parameters})),...this.#r.tools()]}advertise(){let e=this.#e.getTools();return this.#n=new Set(e.map(n=>n.name)),e}wasAdvertised(e){return this.#n.has(e)}resolve(e){let n=this.#a().find(r=>r.name===e);return n!==void 0?n:this.#r.has(e)?this.#r.get(e):null}summary(e){return this.#t[e]?.summary}summaryTemplate(e){return this.#t[e]?.summaryTemplate}argumentDisplays(e){let n=this.resolve(e)?.parameters.properties;return pl(n)??this.#t[e]?.arguments}async fetchCatalog(){let e=this.#e.element.getAttribute("data-tools-url");if(e!==null)try{let n=await this.#e.request(e);this.#t=Ep(await n.json())}catch{}}#o(){return this.#e.routeMap().length===0?[]:fu(()=>this.#e.routeMap(),()=>this.#e.navigate())}#i(){let e=this.#e.getPageMap();return e===null||this.#e.pageWithheld()?[]:[{name:Ao,description:"Read the current page's structure (fields, buttons, route). Call after acting to observe the result within the same turn.",parameters:{type:"object",properties:{},required:[],[Ke]:"Read the page"},handler:()=>e()}]}#s(){let e=this.#e.element.getAttribute("data-page-actions");if(e===null)return[];let n=new Set(eo(e));return[...du(n,r=>this.#e.resolvePageTarget(r)),...n.has(Uo.CHAT)?Yd(this.#e.element):[]]}#a(){return[...this.#o(),...this.#i(),...this.#s(),...this.#l()]}#l(){return this.#e.askUser()?[{name:"ask_user",description:"Ask the user a question and wait for their answer. Provide `options` for a multiple-choice prompt; set `allow_custom` to also accept a free-text answer.",parameters:{type:"object",properties:{question:{type:"string",description:"The question to ask the user."},options:{type:"array",items:{type:"string"},description:"Preset choices offered as radio buttons."},allow_custom:{type:"boolean",description:"Allow a free-text answer in addition to any options."}},required:["question"]},handler:(e,n)=>this.#c(e,n)}]:[]}async#c(e,n){let o={question:typeof e.question=="string"?e.question:""},i=e.options;Array.isArray(i)&&(o.options=i.filter(d=>typeof d=="string")),e.allow_custom===!0&&(o.allowCustom=!0);let s=this.#e.decision.open();this.#e.hidePending();let a=()=>wp(this.#e.ensureGroup(),o,{signal:s,strings:this.#e.strings()}),c=this.#e.askUserRenderer(),l;this.#e.setAsking(n,!0);try{if(c===null)l=await a();else try{l=await c.call(this.#e.element,o,{signal:s})}catch(d){l=await this.#d(d,s,n,a)}}finally{this.#e.setAsking(n,!1)}return this.#e.decision.close(),this.#e.updateEmptyState(),this.#e.follow(),l}#d(e,n,r,o){return n.aborted?Promise.resolve(""):(console.warn(`ag-ui-chat: askUserRenderer failed for tool call ${r}, so the built-in question card asks instead`,e),o())}};function ml(t){if(t.name!==Od)return null;let e=t.args?.id;return typeof e=="string"&&e!==""?e:null}function gl(t,e){let n=t?.connector;if(typeof n!="object"||n===null)return null;let{id:r,name:o,host:i,editable:s}=n;if(typeof r!="string"||typeof o!="string"||typeof i!="string")return null;let a=document.createElement("div");a.className="connector-provenance",a.setAttribute("part","connector-provenance"),a.setAttribute("data-connector-id",r);let c=s===!0?e.connectorProvenance:e.connectorProvenanceShared;return a.textContent=G(c,{name:o,host:i}),a}function vl(t,e){return t?.choices?.find(n=>n.const===e)?.title}function cn(t){let e=t.replace(/[._-]+/g," ").trim();return e===""?t:e.charAt(0).toUpperCase()+e.slice(1)}function VC(t,e){if(t==null||t==="")return{text:e.toolPayloadEmpty,kind:"empty"};if(typeof t=="boolean")return{text:t?e.toolPayloadYes:e.toolPayloadNo,kind:"boolean"};if(Array.isArray(t))return{text:e.toolPayloadItems.replace("{count}",String(t.length)),kind:"count"};if(typeof t=="object"){let n=Object.keys(t).length;return{text:e.toolPayloadFields.replace("{count}",String(n)),kind:"count"}}return{text:String(t),kind:"text"}}var jC=new Map([["date",{dateStyle:"medium",timeZone:"UTC"}],["date-time",{dateStyle:"medium",timeStyle:"short"}]]);function ZC(t,e,n){let r=jC.get(e);if(r===void 0||typeof t!="string")return null;let o=new Date(t);if(Number.isNaN(o.getTime()))return null;try{return new Intl.DateTimeFormat(n,r).format(o)}catch{return null}}function WC(t,e,n){let r=vl(e,t);return r!==void 0?r:e.format===void 0?null:ZC(t,e.format,n)}function bl(t,e,n={}){if(t===null||typeof t!="object"||Array.isArray(t))return null;let r=Object.entries(t);if(r.length===0)return null;let o=document.createElement("dl");o.className="tool-call-fields",o.setAttribute("part","tool-card-fields");for(let[i,s]of r){let a=n.arguments?.get(i)??{};if(a.hidden===!0)continue;let c=document.createElement("div");c.className="tool-call-field",c.setAttribute("part","tool-card-field"),c.setAttribute("data-key",i);let l=document.createElement("dt");l.className="tool-call-field-label",l.setAttribute("part","tool-card-field-label"),l.textContent=a.title??cn(i);let d=WC(s,a,n.locale),{text:u,kind:p}=d===null?VC(s,e):{text:d,kind:"text"},f=document.createElement("dd");f.className="tool-call-field-value",f.setAttribute("part","tool-card-field-value"),f.setAttribute("data-kind",p),f.textContent=u,c.append(l,f),o.append(c)}return o}var qC=/^\d{4}-\d{2}-\d{2}$/;function YC(t){if(!qC.test(t))return!1;let e=new Date(`${t}T00:00:00Z`);return!Number.isNaN(e.getTime())&&e.toISOString().startsWith(t)}function yl(t){let e=document.createElement("input");return e.type=t,e}function KC(t){let n=t?.includes(`
`)===!0?document.createElement("textarea"):yl("text");return n.value=t??"",{kind:"text",control:n,read:()=>({value:n.value})}}function Kx(t){return t instanceof HTMLInputElement&&t.type==="checkbox"?String(t.checked):t.value}function XC(t){let e=yl("number");return e.step="any",e.value=String(t),{kind:"number",control:e,read:()=>{let n=e.value.trim(),r=Number(n);return n===""||!Number.isFinite(r)?null:{value:r}}}}function JC(t){let e=yl("checkbox");return e.checked=t,{kind:"checkbox",control:e,read:()=>({value:e.checked})}}function QC(t){let e=yl("date");return e.value=t,{kind:"date",control:e,read:()=>e.value===""?null:{value:e.value}}}function eN(t,e,n){let r=document.createElement("select"),o=[],i=(s,a)=>{let c=document.createElement("option");c.value=String(o.length),c.textContent=s,o.push(a),r.append(c)};t.some(s=>s.const===e)||i(n.toolPayloadEmpty,null);for(let s of t)i(s.title??String(s.const),s.const);return r.selectedIndex=o.indexOf(e),{kind:"select",control:r,read:()=>({value:o[r.selectedIndex]})}}function tN(t,e,n){if(t!==null&&typeof t=="object")return null;let{choices:r}=e;return r!==void 0&&(t===null||r.some(o=>o.const===t))?eN(r,t,n):typeof t=="boolean"?JC(t):typeof t=="number"?XC(t):typeof t=="string"&&e.format==="date"&&YC(t)?QC(t):KC(typeof t=="string"?t:null)}function Xx(t,e,n){if(e===void 0)return null;let r=document.createElement("div");r.className="approval-fields",r.setAttribute("part","approval-fields");let o=new Map;for(let[s,a]of Object.entries(t)){let c=e.get(s)??{};if(c.hidden===!0)continue;let l=tN(a,c,n);if(l===null)return null;let d=c.title??cn(s),u=document.createElement("label");u.className="approval-field",u.setAttribute("part","approval-field"),u.setAttribute("data-key",s),u.setAttribute("data-kind",l.kind);let p=document.createElement("span");p.className="approval-field-label",p.setAttribute("part","approval-field-label"),p.textContent=d,l.control.classList.add("approval-field-input"),l.control.setAttribute("part","approval-field-input"),u.append(p,l.control),r.append(u),o.set(s,{field:l,label:d,shown:Kx(l.control)})}let[i]=o.values();return i===void 0?null:{root:r,focus:()=>i.field.control.focus(),read:()=>{for(let{field:a}of o.values())a.control.removeAttribute("aria-invalid");let s=[];for(let[a,c]of Object.entries(t)){let l=o.get(a);if(l===void 0||Kx(l.field.control)===l.shown){s.push([a,c]);continue}let d=l.field.read();if(d===null)return l.field.control.setAttribute("aria-invalid","true"),{invalid:l.label,control:l.field.control};s.push([a,d.value])}return{args:Object.fromEntries(s)}}}}function Jx(t,e){let n=document.createElement("button");return n.type="button",n.className=`approval-btn approval-btn--${t}`,n.setAttribute("part",`approval-button approval-${t}`),n.textContent=e,n}function _p(t,e,n={}){let r=n.strings??xe;return new Promise(o=>{let i=document.createElement("div");i.className="approval",i.setAttribute("part","approval"),e.toolName!==void 0&&i.setAttribute("data-tool-name",e.toolName),i.setAttribute("role","group"),i.setAttribute("aria-label",r.approveAction);let s=document.createElement("div");s.className="approval-body",s.setAttribute("part","approval-body"),s.textContent=e.message??r.approvalPrompt;let a=gl(n.metadata,r),c=nN(a,n,r),l=eE(a,n)?rN(r):null,d=oN(e,n,r),u=document.createElement("div");u.className="approval-actions",u.setAttribute("part","approval-actions");let p=Jx("deny",r.deny),f=Jx("approve",r.approve),g=!1,m=v=>{g||(g=!0,p.disabled=!0,f.disabled=!0,i.setAttribute("data-resolved",v?"approved":"denied"),o(v),c?.settle(v))};if(p.addEventListener("click",()=>m(!1)),f.addEventListener("click",()=>{d!==null&&!d.commit()||m(!0)}),n.signal?.addEventListener("abort",()=>m(!1),{once:!0}),u.append(p,f),i.append(s,...[a,d?.root,c?.root,l].filter(v=>v!=null),u),t.appendChild(i),n.signal?.aborted===!0){m(!1);return}f.focus()})}function nN(t,e,n){let{alwaysAllow:r}=e;if(t===null||r===void 0||eE(t,e))return null;let o=t.dataset.connectorId,i=document.createElement("label");i.className="approval-always",i.setAttribute("part","approval-always");let s=document.createElement("input");s.type="checkbox";let a=document.createElement("span");a.textContent=G(n.approvalAlwaysAllow,{tool:r.tool}),i.append(s,a);let c=G(n.approvalAlwaysAllowFailed,{tool:r.tool}),l=u=>{if(u.kind==="saved")return;let p=document.createElement("div");p.className="approval-always-note",p.setAttribute("part","approval-always-note"),p.setAttribute("role","status"),p.textContent=u.kind==="forbidden"?u.rule??n.connectorAlwaysForbidden:c,i.replaceWith(p)};return{root:i,settle:u=>{s.disabled=!0,u&&s.checked&&new Promise(p=>p(r.save(o))).then(l,()=>l({kind:"failed"}))}}}function eE(t,e){let n=e.metadata?.connector;return t!==null&&n?.editable===!1}function rN(t){let e=document.createElement("div");return e.className="approval-always-asks",e.setAttribute("part","approval-always-asks"),e.textContent=t.approvalSharedAsks,e}function Qx(t,e){let n=document.createElement("button");return n.type="button",n.className=`approval-mode approval-mode--${t}`,n.textContent=e,n}function Tp(t,e,n){return t.textContent=e,t.hidden=!1,n.focus(),!1}function oN(t,e,n){let{onEdit:r,display:o}=e,i=t.args;if(r===void 0||i===void 0)return null;let s=JSON.stringify(i,null,2),a=document.createElement("div");a.className="approval-edit",a.setAttribute("part","approval-edit");let c=document.createElement("textarea");c.className="approval-args",c.setAttribute("part","approval-args"),c.setAttribute("aria-label",n.approvalEditArgs),c.rows=Math.min(10,s.split(`
`).length),c.value=s;let l=document.createElement("div");l.className="approval-error",l.setAttribute("part","approval-error"),l.setAttribute("role","alert"),l.hidden=!0;let d=()=>{if(c.value===s)return!0;let w;try{w=JSON.parse(c.value)}catch{return Tp(l,n.approvalArgsInvalid,c)}return typeof w!="object"||w===null||Array.isArray(w)?Tp(l,n.approvalArgsNotAnObject,c):(l.hidden=!0,r(w),!0)},u=bl(i,n,o),p=Xx(i,o?.arguments,n);if(u===null||p===null)return a.append(c,l),{root:a,commit:d};let f=document.createElement("div");f.className="approval-modes",f.setAttribute("part","approval-modes");let g=Qx("fields",n.approvalEditFields),m=Qx("json",n.approvalEditJson);g.setAttribute("part","approval-mode approval-mode-fields"),m.setAttribute("part","approval-mode approval-mode-json"),f.append(g,m),p.root.hidden=!0,c.hidden=!0;let v=()=>!0,T=(w,P,F)=>{u.hidden=!0,f.hidden=!0,w.hidden=!1,v=F,P()};return g.addEventListener("click",()=>T(p.root,p.focus,()=>{let w=p.read();return"invalid"in w?Tp(l,G(n.approvalFieldInvalid,{field:w.invalid}),w.control):(l.hidden=!0,JSON.stringify(w.args)!==JSON.stringify(i)&&r(w.args),!0)})),m.addEventListener("click",()=>T(c,()=>c.focus(),d)),a.append(u,f,p.root,c,l),{root:a,commit:()=>v()}}function Sp(t,e){let n=document.createElement("button");return n.type="button",n.className=`confirm-btn confirm-btn--${t}`,n.setAttribute("part",`confirm-button confirm-${t}`),n.textContent=e,n}function kp(t,e,n={}){let r=n.strings??xe;return new Promise(o=>{let i=document.createElement("div");i.className="confirm",i.setAttribute("part","confirm"),i.setAttribute("data-tool-name",e.toolName),i.setAttribute("role","group"),i.setAttribute("aria-label",r.confirmAction);let s=document.createElement("div");s.className="confirm-body",s.setAttribute("part","confirm-body"),s.textContent=e.message??G(r.confirmRun,{tool:e.toolName});let a=document.createElement("pre");a.className="confirm-args",a.setAttribute("part","confirm-args"),a.textContent=JSON.stringify(e.args,null,2),a.hidden=Object.keys(e.args).length===0;let c=document.createElement("div");c.className="confirm-actions",c.setAttribute("part","confirm-actions");let l=Sp("cancel",r.cancel),d=n.onAlwaysAllow===void 0?null:Sp("always",G(r.confirmAlways,{tool:e.toolName})),u=Sp("confirm",r.confirm),p=!1,f=g=>{p||(p=!0,i.remove(),o(g))};if(l.addEventListener("click",()=>f(!1)),u.addEventListener("click",()=>f(!0)),d?.addEventListener("click",()=>{n.onAlwaysAllow?.(),f(!0)}),n.signal?.addEventListener("abort",()=>f(!1),{once:!0}),c.append(l,...d===null?[]:[d],u),i.append(s,a,c),t.appendChild(i),n.signal?.aborted===!0){f(!1);return}u.focus()})}function tE(t){let e=t.metadata?.[So];return typeof e=="string"&&e.trim()!==""?e:void 0}function Ap(t){return t[_o]===!0}function wl(t){return t[ko]===!0}var xl=class{#e;#t=new Set;#n=null;constructor(e){this.#e=e}forgetWaivers(){this.#t.clear()}buildContext(){return this.#n=window.location.href,this.#e.getContext()}async execute(e){if(ml(e)!==null)return null;let n=this.#e.tenure(),r=this.#e.conversation(),o=this.#e.threadId(),i=this.#e.transcript.cardFor(e);this.#e.transcript.forgetCard(e.id),this.#e.transcript.setCardElement(e.id,i.element),this.#e.transcript.holdRunning(e.id,i);let s=this.#e.tools.wasAdvertised(e.name)?this.#e.tools.resolve(e.name):null;if(s===null)return this.#e.transcript.isServerSettled(e.id)||i.settle(ie.INTERRUPTED,this.#e.strings().callNotFinished),null;if(this.#e.tools.wasAdvertised(Ao)&&e.name!==Ao&&!wl(s.parameters)&&this.#a()){let d=this.#e.strings().pageMoved;return i.settle(ie.ERROR,d),this.#e.transcript.showPending(),{content:`Error: ${d}`,error:d,outcome:ut.FAILED}}let a=this.#e.decision.open(),c=await this.#i(e,s);if(this.#e.decision.close(),a.aborted)return this.#s(i);if(c==="unanswered"){let d=this.#e.strings().confirmCheckFailed;return i.settle(ie.DECLINED,d),this.#e.transcript.showPending(),{content:d,outcome:ut.DENIED}}if(c!==null){let d={toolName:e.name,args:e.args},u=s.parameters[So];typeof u=="string"&&(d.message=u);let p=this.#e.decision.open();i.setAsking(!0);let f;try{let g=kp(this.#e.transcript.ensureGroup(),d,{signal:p,strings:this.#e.strings(),...c==="destructive"?{onAlwaysAllow:()=>this.#t.add(e.name)}:{}});this.#e.transcript.updateEmptyState(),this.#e.transcript.follow(),f=await g}finally{i.setAsking(!1)}if(this.#e.decision.close(),this.#e.tenure()!==n)return null;if(i.recordDecision(f?"approved":"declined"),!f){let g=this.#e.strings().declinedAction;return i.settle(ie.DECLINED,g),this.#e.conversation()===r&&this.#e.transcript.showPending(),{content:g,outcome:ut.DENIED}}if(p.aborted)return this.#s(i)}let l=wl(s.parameters)&&this.#e.navigate()===null;l&&this.#e.conversationStore().saveCheckpoint(o,{toolCallId:e.id});try{let d=await s.handler(e.args,e.id);if(this.#e.tenure()!==n)return null;if(s.render!==void 0&&this.#e.transcript.renderToolOutput(s.render,e),l)return i.settle(ie.DONE,this.#e.strings().navigating),{content:"",halt:!0};let u=JSON.stringify(d??null);return i.settle(ie.DONE,u),this.#e.conversation()===r&&this.#e.transcript.showPending(),{content:u}}catch(d){if(this.#e.tenure()!==n)return null;l&&this.#e.conversationStore().saveCheckpoint(o,null);let u=d instanceof Error?d.message:String(d);return i.settle(ie.ERROR,u),this.#e.conversation()===r&&this.#e.transcript.showPending(),{content:`Error: ${u}`,error:u,outcome:ut.FAILED}}}async resolveInterrupts(e){let n=this.#e.decision.open();this.#e.announce(G(this.#e.strings().announceAwaitingDecision,{count:e.length})),this.#e.transcript.hidePending();let r=await Promise.all(e.map(async i=>{let s=i.toolCallId!==void 0?this.#e.transcript.card(i.toolCallId):void 0,a={},c=tE(i)??i.message;c!==void 0&&(a.message=c);let l=s?.element.getAttribute("data-tool-name");l!=null&&(a.toolName=l);let d,u=this.#e.approveWithEdits()&&s!==void 0;u&&(a.args=s.args);let p=u&&a.toolName!==void 0?this.#e.tools.argumentDisplays(a.toolName):void 0;s?.mark(ie.DEFERRED),s!==void 0&&this.#e.transcript.revealStep(s);let f=this.#r(a.toolName),g=()=>_p(s?.approvalSlot??this.#e.transcript.ensureGroup(),a,{signal:n,strings:this.#e.strings(),metadata:i.metadata,...f===null?{}:{alwaysAllow:f},...u?{onEdit:T=>{d=T},...p===void 0?{}:{display:{arguments:p}}}:{}}),m=this.#e.approvalRenderer(),v;if(m===null)v=await g();else try{v=await m.call(this.#e.element,a,{signal:n})}catch(T){v=await this.#o(T,n,i.id,g)}return s?.recordDecision(v?"approved":"declined"),v?s?.mark(ie.PENDING):s?.settle(ie.DECLINED,this.#e.strings().declinedAction),{id:i.id,approved:v,editedArgs:d}}));this.#e.transcript.updateEmptyState(),this.#e.transcript.follow(),this.#e.decision.close();let o={};for(let{id:i,approved:s,editedArgs:a}of r)o[i]=s?{status:"resolved",payload:a===void 0?{approved:!0}:{approved:!0,editedArgs:a}}:{status:"cancelled"};return o}#r(e){let n=this.#e.alwaysAllow();if(n===null||e===void 0)return null;let r=e.indexOf("__"),o=r<0?e:e.slice(r+2);return{tool:o,save:i=>n(i,o)}}#o(e,n,r,o){return n.aborted?Promise.resolve(!1):(console.warn(`ag-ui-chat: approvalRenderer failed for interrupt ${r}, so the built-in approval card asks instead`,e),o())}async#i(e,n){if(this.#e.autoConfirm())return null;let r=this.#e.confirmPredicate();if(r!==null)try{return await r.call(this.#e.element,e.name,e.args)===!0?"predicate":null}catch(o){return console.warn(`ag-ui-chat: confirmPredicate failed for tool ${e.name}, so the call was refused`,o),"unanswered"}return this.#t.has(e.name)?null:Ap(n.parameters)?"destructive":null}#s(e){return e.settle(ie.INTERRUPTED,this.#e.strings().callNotFinished),null}#a(){return this.#n!==null&&this.#n!==window.location.href}};var iN="http://www.w3.org/2000/svg",wt={top:20,right:12,bottom:30,left:44},sN=480,aN=220,lN=220/480,cN=160,dN=320,nE=8,uN=5.6,rE=["var(--_chart-1)","var(--_chart-2)","var(--_chart-3)","var(--_chart-4)","var(--_chart-5)","var(--_chart-6)"];function sr(t){return rE[t%rE.length]}function oE(t){let e=Math.max(aN,t),n=Math.min(dN,Math.max(cN,Math.round(e*lN)));return{width:e,height:n,plotW:e-wt.left-wt.right,plotH:n-wt.top-wt.bottom}}function Wt(t,e){let n=document.createElementNS(iN,t);for(let[r,o]of Object.entries(e))n.setAttribute(r,String(o));return n}function iE(t,e){let n=Wt("text",{"font-size":10,fill:"currentColor","fill-opacity":.65,...e});return n.textContent=t,n}function hN(t){let e=[];return t.labels.forEach((n,r)=>{let o=0;for(let i of t.series)o+=i.points[r]??0,e.push(o)}),e}function pN(t){let e=t.kind==="stacked"?hN(t):t.series.flatMap(o=>[...o.points]),n=Math.max(0,...e),r=Math.min(0,...e);return n===r?{min:r,max:n+1}:{min:r,max:n}}function ar(t,e,n,r){return wt.top+r.plotH-(t-e)/(n-e)*r.plotH}function Rp(t,e,n){let r=n.plotW/e;return wt.left+r*t+r/2}function fN(t,e){let n=e.plotW/t.length,r=Math.max(...t.map(o=>o.length))*uN;return Math.max(1,Math.ceil(r/n))}function mN(t,e,n,r,o){for(let s of[r,o]){let a=ar(s,r,o,n);t.appendChild(Wt("line",{x1:wt.left,y1:a,x2:n.width-wt.right,y2:a,stroke:"currentColor","stroke-opacity":s===r?.35:.12})),t.appendChild(iE(String(Math.round(s)),{x:wt.left-6,y:a+4,"text-anchor":"end"}))}let i=fN(e.labels,n);e.labels.forEach((s,a)=>{a%i===0&&t.appendChild(iE(s,{x:Rp(a,e.labels.length,n),y:n.height-wt.bottom+16,"text-anchor":"middle"}))})}function gN(t,e,n,r,o){let i=n.plotW/e.labels.length,s=i*.7/e.series.length,a=ar(r,r,o,n);e.series.forEach((c,l)=>{c.points.forEach((d,u)=>{let p=ar(d,r,o,n);t.appendChild(Wt("rect",{x:wt.left+i*u+i*.15+s*l,y:p,width:s,height:Math.max(1,a-p),fill:sr(l),rx:2}))})})}function vN(t,e,n,r,o){let i=n.plotW/e.labels.length,s=i*.7,a=e.labels.map(()=>0);e.series.forEach((c,l)=>{c.points.forEach((d,u)=>{let p=a[u]??0,f=p+d;a[u]=f;let g=ar(f,r,o,n);t.appendChild(Wt("rect",{x:wt.left+i*u+i*.15,y:g,width:s,height:Math.max(1,ar(p,r,o,n)-g),fill:sr(l)}))})})}function bN(t,e,n,r,o){e.series.forEach((i,s)=>{let a=i.points.map((c,l)=>`${Rp(l,e.labels.length,n)},${ar(c,r,o,n)}`).join(" ");t.appendChild(Wt("polyline",{points:a,fill:"none",stroke:sr(s),"stroke-width":2,"stroke-linejoin":"round"}))})}function yN(t,e,n,r,o){e.series.forEach((i,s)=>{i.points.forEach((a,c)=>{t.appendChild(Wt("circle",{cx:Rp(c,e.labels.length,n),cy:ar(a,r,o,n),r:4,fill:sr(s),"fill-opacity":.85}))})})}function wN(t,e,n){let r=e.reduce((c,l)=>c+l,0),o=n.width/2,i=wt.top+n.plotH/2,s=Math.min(n.plotW,n.plotH)/2;if(r===0){t.appendChild(Wt("circle",{cx:o,cy:i,r:s,fill:"none",stroke:"currentColor","stroke-opacity":.3}));return}let a=-Math.PI/2;e.forEach((c,l)=>{let d=c/r*Math.PI*2,u=a+d;if(d>=Math.PI*2)t.appendChild(Wt("circle",{cx:o,cy:i,r:s,fill:sr(l)}));else{let p=o+s*Math.cos(a),f=i+s*Math.sin(a),g=o+s*Math.cos(u),m=i+s*Math.sin(u),v=d>Math.PI?1:0;t.appendChild(Wt("path",{d:`M ${o} ${i} L ${p} ${f} A ${s} ${s} 0 ${v} 1 ${g} ${m} Z`,fill:sr(l)}))}a=u})}function sE(t,e){let n=Wt("svg",{viewBox:`0 0 ${e.width} ${e.height}`,width:"100%",role:"img"});if(n.setAttribute("aria-label",t.title??`${t.kind} chart`),t.kind==="pie"){let i=t.series[0];return wN(n,i.points.map(s=>Math.max(0,s)),e),n}let{min:r,max:o}=pN(t);return mN(n,t,e,r,o),t.kind==="bar"?gN(n,t,e,r,o):t.kind==="stacked"?vN(n,t,e,r,o):t.kind==="line"?bN(n,t,e,r,o):yN(n,t,e,r,o),n}function xN(t){if(t.length<2)return null;let e=document.createElement("div");return e.className="chart-legend",e.setAttribute("part","chart-legend"),t.forEach((n,r)=>{let o=document.createElement("span");o.className="chart-legend-item";let i=document.createElement("span");i.className="chart-legend-swatch",i.style.background=sr(r),o.append(i,document.createTextNode(n)),e.appendChild(o)}),e}function EN(t,e){new ResizeObserver(()=>{e(Math.round(t.clientWidth/nE)*nE)}).observe(t)}function di(t){if(t.labels.length===0||t.series.length===0)return null;let e=document.createElement("div");if(e.className="chart-block",e.setAttribute("part","chart-block"),t.title!==void 0&&t.title!==""){let i=document.createElement("div");i.className="chart-title",i.setAttribute("part","chart-title"),i.textContent=t.title,e.appendChild(i)}let n=sN,r=sE(t,oE(n));e.appendChild(r);let o=xN(t.kind==="pie"?t.labels:t.series.map(i=>i.label));return o!==null&&e.appendChild(o),EN(e,i=>{if(i===n)return;n=i;let s=sE(t,oE(n));r.replaceWith(s),r=s}),e}var TN=["bar","line","pie","scatter","stacked"];function _N(t){return TN.includes(t)?t:"bar"}function SN(t){if(!Array.isArray(t))return null;let e=[];for(let n of t){if(typeof n!="number"||!Number.isFinite(n)||Math.abs(n)>1e15)return null;e.push(n)}return e}function kN(t){if(!Array.isArray(t))return null;for(let e=0;e<t.length;e+=1)if(typeof t[e]!="string")return null;return t}function to(t){if(typeof t!="object"||t===null)return null;let e=t,n=kN(e.labels);if(n===null||!Array.isArray(e.series))return null;let r=[];for(let s of e.series){if(typeof s!="object"||s===null)return null;let a=s,c=SN(a.points);if(c===null||c.length!==n.length)return null;r.push({label:typeof a.label=="string"?a.label:"",points:c})}if(r.length===0||r.length*n.length>2e4||n.length>2e3)return null;let o=_N(e.kind),i=e.title;return typeof i=="string"?{kind:o,title:i,labels:n,series:r}:{kind:o,labels:n,series:r}}var El="render_chart";function AN(t){let e=to(t);return e===null?null:di(e)}function RN(t){let e=to(t);return e!==null&&e.labels.length>0&&e.series.length>0}var IN="chart not rendered: expected labels (strings) and series, each with one finite number per label";function aE(){return{name:El,description:"Show a chart in the conversation. Supply the data and the page draws it. Every series must have exactly one point per label.",parameters:{type:"object",properties:{kind:{type:"string",enum:["bar","line","pie","scatter","stacked"]},title:{type:"string"},labels:{type:"array",items:{type:"string"}},series:{type:"array",items:{type:"object",properties:{label:{type:"string"},points:{type:"array",items:{type:"number"}}},required:["points"]}}},required:["labels","series"],"x-summary":"Draw a chart"},handler:t=>RN(t)?"chart rendered":IN,render:AN}}function _n(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}function Tl(t,e,n){let r=document.createElement("slot");return r.name=t,r.className=e,r.innerHTML=n,r}function lE(t){let{input:e,send:n,attachButton:r,fileInput:o,strings:i,signal:s}=t,a=t.queuedRow;a.className="queued",a.setAttribute("part","queued"),a.setAttribute("role","group"),a.setAttribute("aria-label",i.queued),a.hidden=!0;let c=document.createElement("div");c.className="input-row",c.setAttribute("part","composer");let l=document.createElement("div");l.className="composer",l.setAttribute("part","composer-surface");let d=document.createElement("div");d.className="composer-tools",d.setAttribute("part","composer-tools"),e.className="input",e.setAttribute("part","input"),e.setAttribute("aria-label",i.message),e.rows=1,e.placeholder=i.inputPlaceholder,e.addEventListener("keydown",t.onKeydown,{signal:s}),e.addEventListener("input",t.onInput,{signal:s}),n.className="send",n.type="button",n.setAttribute("part","send"),n.replaceChildren(Tl("icon-send","send-send",gm),Tl("icon-stop","send-stop",vm)),n.title=i.send,n.setAttribute("aria-label",i.send),n.dataset.state="idle",n.addEventListener("click",t.onSend,{signal:s});let u=t.hint;return u.className="skill-hint",u.setAttribute("part","skill-hint"),u.hidden=!0,r.className="attach-btn",r.type="button",r.setAttribute("part","attach-button"),r.replaceChildren(Tl("icon-attach","attach-glyph",bm)),r.title=i.attachFiles,r.setAttribute("aria-label",i.attachFiles),r.hidden=!0,r.addEventListener("click",()=>o.click(),{signal:s}),o.className="attach-input",o.type="file",o.multiple=!0,o.hidden=!0,o.addEventListener("change",t.onFilesPicked,{signal:s}),t.attachSlot.className="attachment-slot",t.voiceSlot.className="voice-slot",d.append(r,t.voiceSlot,t.place,n),l.append(e,d),c.append(l,o),c}function Ip(t,e){return new Promise((n,r)=>{if(e.signal?.aborted===!0){r(new Error("upload cancelled"));return}let o=new FormData;o.append("file",t);let i=new XMLHttpRequest;i.open("POST",e.url),i.withCredentials=e.credentials==="include";for(let[c,l]of Object.entries(e.headers??{}))i.setRequestHeader(c,l);let s=e.onProgress;s!==void 0&&i.upload.addEventListener("progress",c=>{c.lengthComputable&&s(c.total===0?0:c.loaded/c.total)}),i.addEventListener("load",()=>{if(i.status>=200&&i.status<300)try{n(CN(JSON.parse(i.responseText)))}catch{r(new Error("upload returned an unreadable response"))}else r(new Error(NN(i)))}),i.addEventListener("error",()=>r(new Error("upload failed"))),i.addEventListener("abort",()=>r(new Error("upload cancelled")));let a=e.signal;a!==void 0&&a.addEventListener("abort",()=>i.abort()),i.send(o)})}function CN(t){if(typeof t!="object"||t===null)throw new Error("not an object");let e=t,n=e.id,r=e.name,o=e.mime,i=e.size,s=e.url;if(typeof n!="string"||typeof r!="string"||typeof o!="string"||typeof i!="number")throw new Error("missing fields");return typeof s=="string"?{id:n,name:r,mime:o,size:i,url:s}:{id:n,name:r,mime:o,size:i}}function NN(t){try{let e=JSON.parse(t.responseText);if(typeof e.error=="string")return e.error}catch{}return`upload failed (${t.status})`}function _l(t){let e=document.createElement("div");e.className="attachment-chips",e.setAttribute("part","attachment-chips");for(let n of t)e.appendChild(ON(n));return e}function ON(t){let e=document.createElement("div");e.className="attachment-chip attachment-chip--ready",e.setAttribute("part","attachment-chip");let n=document.createElement("span");n.className="attachment-chip-icon",n.setAttribute("part","attachment-chip-icon"),n.innerHTML=Cp(t.mime),n.setAttribute("aria-hidden","true");let r=document.createElement("span");r.className="attachment-chip-name",r.setAttribute("part","attachment-chip-name"),r.textContent=t.name,r.title=t.name;let o=document.createElement("span");return o.className="attachment-chip-size",o.setAttribute("part","attachment-chip-size"),o.textContent=Sl(t.size),e.append(n,r,o),e}function Cp(t){return t.startsWith("image/")?Bm:t==="application/pdf"?Vm:t.startsWith("text/")?jm:Gm}function Sl(t){if(t<1024)return`${t} B`;let e=["KB","MB","GB"],n=t/1024,r=0;for(;n>=1024&&r<e.length-1;)n/=1024,r+=1;return`${n<10?Math.round(n*10)/10:Math.round(n)} ${e[r]}`}var kl=class{element;#e;#t;#n=[];constructor(e){this.#e=e,this.#t=e.strings??xe,this.element=document.createElement("div"),this.element.className="attachment-tray",this.element.setAttribute("part","attachment-tray"),this.element.hidden=!0}add(e){let n={localId:ze(),file:e,status:gt.UPLOADING,progress:0,ref:null,error:"",controller:null};this.#n.push(n);let r=this.#r(e);if(r!==null){n.status=gt.ERROR,n.error=r,this.#s(),this.#e.onChange?.();return}this.#s(),this.#e.onChange?.(),this.#o(n)}readyRefs(){let e=[];for(let n of this.#n)n.ref!==null&&e.push(n.ref);return e}hasPending(){return this.#n.some(e=>e.status===gt.UPLOADING)}pendingCount(){return this.#n.filter(e=>e.status===gt.UPLOADING).length}isEmpty(){return this.#n.length===0}clearReady(){this.#n=this.#n.filter(e=>e.status===gt.UPLOADING),this.#s()}clear(){for(let e of this.#n)e.controller?.abort();this.#n=[],this.#s()}dispose(){for(let e of this.#n)e.controller?.abort()}#r(e){return this.#e.maxBytes>0&&e.size>this.#e.maxBytes?G(this.#t.tooLarge,{size:Sl(this.#e.maxBytes)}):MN(this.#e.accept,e)?null:this.#t.fileTypeNotAllowed}#o(e){let n=this.#r(e.file);if(n!==null){e.status=gt.ERROR,e.error=n,this.#s(),this.#e.onChange?.();return}e.status=gt.UPLOADING,e.progress=0,e.error="";let r=new AbortController;e.controller=r,this.#s(),this.#e.upload(e.file,o=>{e.progress=o,this.#s()},r.signal).then(o=>{e.status=gt.READY,e.ref=o}).catch(o=>{e.status=gt.ERROR,e.error=o instanceof Error?o.message:this.#t.uploadFailed}).finally(()=>{e.controller=null,this.#s(),this.#e.onChange?.()})}#i(e){e.controller?.abort(),this.#n=this.#n.filter(n=>n!==e),this.#s(),this.#e.onChange?.()}#s(){this.element.replaceChildren(),this.element.hidden=this.#n.length===0;for(let e of this.#n)this.element.appendChild(this.#a(e))}#a(e){let n=document.createElement("div");n.className=`attachment-chip attachment-chip--${e.status}`,n.setAttribute("part","attachment-chip");let r=document.createElement("span");r.className="attachment-chip-icon",r.setAttribute("part","attachment-chip-icon"),r.innerHTML=Cp(e.file.type),r.setAttribute("aria-hidden","true");let o=document.createElement("span");o.className="attachment-chip-name",o.setAttribute("part","attachment-chip-name"),o.textContent=e.file.name,o.title=e.file.name;let i=document.createElement("span");if(i.className="attachment-chip-size",i.setAttribute("part","attachment-chip-size"),i.textContent=e.status===gt.ERROR?e.error:Sl(e.file.size),n.append(r,o,i),e.status===gt.UPLOADING){let a=document.createElement("div");a.className="attachment-chip-bar",a.setAttribute("part","attachment-chip-bar");let c=document.createElement("div");c.className="attachment-chip-bar-fill",c.setAttribute("part","attachment-chip-bar-fill"),c.style.width=`${Math.round(e.progress*100)}%`,a.appendChild(c),n.appendChild(a)}if(e.status===gt.ERROR){let a=document.createElement("button");a.type="button",a.className="attachment-chip-retry",a.setAttribute("part","attachment-chip-retry"),a.title=this.#t.retry,a.setAttribute("aria-label",this.#t.retryUpload),a.textContent="\u21BB",a.addEventListener("click",()=>this.#o(e)),n.appendChild(a)}let s=document.createElement("button");return s.type="button",s.className="attachment-chip-remove",s.setAttribute("part","attachment-chip-remove"),s.title=this.#t.remove,s.setAttribute("aria-label",this.#t.removeAttachment),s.textContent="\u2715",s.addEventListener("click",()=>this.#i(e)),n.appendChild(s),n}};function MN(t,e){let n=eo(t).map(i=>i.toLowerCase());if(n.length===0)return!0;let r=e.type.toLowerCase(),o=e.name.toLowerCase();return n.some(i=>i.startsWith(".")?o.endsWith(i):i.endsWith("/*")?r.startsWith(i.slice(0,-1)):r===i)}var Al=class{#e;#t=null;constructor(e){this.#e=e}get tray(){return this.#t}wire(e){this.#t?.element.remove(),this.#t=null;let n=this.#e.element.getAttribute("data-attachments-url"),r=this.#e.uploadHandler()??this.#n(n);if(r===null)return;let o=this.#e.element.getAttribute("data-attachment-accept")??"",i=new kl({upload:r,maxBytes:this.#r(),accept:o,strings:this.#e.strings(),onChange:()=>this.#l(i)});this.#t=i,this.#e.slot.appendChild(this.#t.element),this.#e.fileInput.accept=o,this.#e.button.hidden=!1,this.#o(e),this.#a(i,e)}attach(e){return this.#t===null?!1:(this.#t.add(e),!0)}onFilesPicked(){let e=this.#e.fileInput,n=e.files;if(n!==null)for(let r of Array.from(n))this.#t?.add(r);e.value=""}#n(e){return e===null?null:(n,r,o)=>at(this.#e.headersFor(e),i=>Ip(n,{url:e,headers:i,...this.#e.credentialsOption(),onProgress:r,signal:o}))}#r(){let e=this.#e.element.getAttribute("data-attachment-max-bytes");if(e===null)return Cd;let n=Number.parseInt(e,10);return Number.isFinite(n)&&n>=0?n:Cd}#o(e){let n=this.#e.chat;n.addEventListener("dragover",r=>{r.preventDefault(),n.classList.add("chat--dragover")},{signal:e}),n.addEventListener("dragleave",()=>{n.classList.remove("chat--dragover")},{signal:e}),n.addEventListener("drop",r=>{r.preventDefault(),n.classList.remove("chat--dragover");let o=r.dataTransfer?.files;if(o!==void 0)for(let i of Array.from(o))this.#t?.add(i)},{signal:e})}#i(e,n,r){let o=this.#s(),i=n.getData("text/plain");o===null||i.length<o||(e.preventDefault(),r.add(new File([i],`pasted-${cE()}.txt`,{type:"text/plain"})))}#s(){let e=this.#e.element.getAttribute("data-paste-attach");if(e===null)return Qi;if(e==="off")return null;let n=Number.parseInt(e,10);return Number.isNaN(n)||n<=0?(console.warn(`<ag-ui-chat>: data-paste-attach="${e}" is neither "off" nor a positive number of characters, so the default of ${Qi} is used.`),Qi):n}#a(e,n){this.#e.chat.addEventListener("paste",r=>{let o=r.clipboardData??null;if(o===null)return;let i=Array.from(o.files);if(i.length===0){this.#i(r,o,e);return}o.getData("text/plain")===""&&r.preventDefault();for(let s of i)this.#t?.add(PN(s))},{signal:n})}#l(e){this.#e.element.dispatchEvent(new CustomEvent(yd,{detail:{attachments:e.readyRefs(),pending:e.pendingCount()},bubbles:!0,composed:!0}))}};function cE(){return new Date().toISOString().replace(/[:.]/g,"-")}function PN(t){if(t.name!=="")return t;let e=t.type.split("/")[1]??t.type,n=cE();return new File([t],e===""?`pasted-${n}`:`pasted-${n}.${e}`,{type:t.type})}async function Np(t,e){let n=new FormData;n.append("audio",t,"recording.webm");let r=await fetch(e.url,Je({method:"POST",headers:{...e.headers??{}},body:n},e.credentials));if(!r.ok)throw new Error(await LN(r));let o=await r.json();if(typeof o=="object"&&o!==null&&typeof o.text=="string")return o.text;throw new Error("transcription returned an unreadable response")}async function LN(t){try{let e=await t.json();if(typeof e.error=="string")return e.error}catch{}return`transcription failed (${t.status})`}var dE=12e4,Rl=class{element;#e;#t;#n;#r="idle";#o=null;#i=null;#s=[];#a=null;#l=!1;#c=!1;#d={};constructor(e){this.#e=e.transcribe,this.#t=e.onText,this.#n=e.strings??xe,this.element=document.createElement("button"),this.element.type="button",this.element.className="voice-btn",this.element.setAttribute("part","voice-button");let n=document.createElement("slot");n.name="icon-voice",n.innerHTML=ym,this.element.append(n),this.#b("idle"),this.element.addEventListener("click",()=>{this.toggle()})}async toggle(){if(this.#r==="recording"){this.#h();return}this.#r!=="transcribing"&&await this.#p()}async#p(){let e={};this.#d=e;let n;try{n=await navigator.mediaDevices.getUserMedia({audio:!0})}catch{n=null}if(e!==this.#d||this.#c){for(let o of n?.getTracks()??[])o.stop();return}if(n===null){this.#v(this.#n.transcriptionFailed);return}this.#i=n,this.#s=[],this.#l=!1;let r;try{r=new MediaRecorder(n),r.addEventListener("dataavailable",o=>{this.#s.push(o.data)}),r.addEventListener("stop",()=>{this.#u(r.mimeType)}),this.#o=r,r.start()}catch{this.#v(this.#n.transcriptionFailed);return}this.#a=setTimeout(()=>{this.#l=!0,this.#h()},dE),this.#b("recording")}#h(){this.#g(),this.#o?.stop()}#g(){this.#a!==null&&(clearTimeout(this.#a),this.#a=null)}dispose(){this.#c=!0,this.#g(),this.#o!==null&&this.#o.state!=="inactive"&&this.#o.stop(),this.#o=null,this.#m()}async#u(e){if(this.#c)return;this.#m(),this.#b("transcribing");let n=new Blob(this.#s,{type:e||"audio/webm"});try{let r=await this.#e(n);if(this.#c)return;this.#b("idle"),this.#l&&(this.element.title=G(this.#n.recordingLimit,{n:dE/6e4})),r!==""&&this.#t(r)}catch(r){this.#v(r instanceof Error?r.message:this.#n.transcriptionFailed)}finally{this.#o=null}}#m(){for(let e of this.#i?.getTracks()??[])e.stop();this.#i=null}#v(e){this.#c||(this.#m(),this.#o=null,this.#b("idle"),this.element.title=e)}#b(e){this.#r=e,this.element.dataset.state=e;let n=this.#E(e);this.element.title=n,this.element.setAttribute("aria-label",n),this.element.setAttribute("aria-pressed",String(e==="recording")),this.element.disabled=e==="transcribing"}#E(e){return e==="recording"?this.#n.stopRecording:e==="transcribing"?this.#n.transcribing:this.#n.recordVoice}};var Il=class{#e;#t=null;constructor(e){this.#e=e}wire(){this.#t?.element.remove(),this.#t=null;let e=this.#e.element.getAttribute("data-transcribe-url"),n=this.#e.transcribeHandler()??this.#n(e);n!==null&&(this.#t=new Rl({transcribe:n,onText:r=>this.#r(r),strings:this.#e.strings()}),this.#e.slot.appendChild(this.#t.element))}dispose(){this.#t?.dispose()}#n(e){return e===null?null:n=>at(this.#e.headersFor(e),r=>Np(n,{url:e,headers:r,...this.#e.credentialsOption()}))}#r(e){let n=this.#e.input,r=n.value.trim();n.value=r===""?e:`${r} ${e}`,this.#e.onInput(),n.focus()}};var Cl=class{chips;palette;#e;#t=[];#n=!1;#r=!1;#o=[];#i=0;#s=null;constructor(e){this.#e=e,this.chips=document.createElement("div"),this.chips.className="skill-chips",this.chips.setAttribute("part","skill-chips"),this.chips.hidden=!0,this.palette=document.createElement("div"),this.palette.className="skill-palette",this.palette.setAttribute("part","skill-palette"),this.palette.setAttribute("role","listbox"),this.palette.hidden=!0}setSkills(e){this.#t=e,this.#p()}enableChips(e){this.#n=e,this.#p()}enableSlash(e){this.#r=e}setManage(e,n){this.#s=e===null?null:{label:e,onManage:n}}isOpen(){return!this.palette.hidden}onInput(e){this.#r&&e.startsWith("/")?this.#a(e.slice(1)):this.close()}onKeydown(e){return this.isOpen()?e.key==="ArrowDown"?(this.#l(1),!0):e.key==="ArrowUp"?(this.#l(-1),!0):e.key==="Escape"?(this.close(),!0):e.key==="Enter"?this.#i===this.#o.length?(this.#d(),!0):(this.#o.slice(this.#i,this.#i+1).forEach(n=>{this.#c(n)}),!0):!1:!1}close(){this.palette.hidden=!0,this.palette.replaceChildren()}#a(e){let n=e.trim().toLowerCase(),r=this.#t.filter(o=>o.name.toLowerCase().includes(n)||o.title.toLowerCase().includes(n));if(r.length===0&&(this.#s===null||n!=="")){this.close();return}this.#o=r,this.#i=0,this.#h(),this.palette.hidden=!1}#l(e){let n=this.#o.length+(this.#s===null?0:1);this.#i=(this.#i+e+n)%n,this.#h()}#c(e){this.close(),this.#e(e)}#d(){let e=this.#s;this.close(),e.onManage()}#p(){this.chips.replaceChildren();let e=this.#n?this.#t.filter(n=>n.chip===!0):[];this.chips.hidden=e.length===0;for(let n of e){let r=document.createElement("button");r.type="button",r.className="skill-chip",r.setAttribute("part","skill-chip"),r.textContent=n.title,r.title=`/${n.name}`,r.addEventListener("click",()=>this.#c(n)),this.chips.appendChild(r)}}#h(){if(this.palette.replaceChildren(),this.#o.forEach((e,n)=>{let r=document.createElement("button");r.type="button",r.className="skill-item",r.setAttribute("part","skill-item"),r.setAttribute("role","option"),r.setAttribute("aria-selected",n===this.#i?"true":"false");let o=document.createElement("span");o.className="skill-item-title",o.setAttribute("part","skill-item-title");let i=document.createElement("code");if(i.className="skill-item-token",i.setAttribute("part","skill-item-token"),i.textContent=`/${e.name}`,o.append(i,document.createTextNode(` ${e.title}`)),r.appendChild(o),e.description!==void 0){let s=document.createElement("span");s.className="skill-item-desc",s.setAttribute("part","skill-item-desc"),s.textContent=e.description,r.appendChild(s)}r.addEventListener("click",()=>this.#c(e)),this.palette.appendChild(r)}),this.#s!==null){let e=document.createElement("button");e.type="button",e.className="skill-item skill-item--manage",e.setAttribute("part","skill-item skill-manage"),e.setAttribute("role","option");let n=this.#i===this.#o.length;e.setAttribute("aria-selected",n?"true":"false"),e.textContent=this.#s.label,e.addEventListener("click",()=>this.#d()),this.palette.appendChild(e)}}};function Nl(t,e,n){t.hidden=!1;let r=e.top-n.top,o=r<6+t.offsetHeight;t.dataset.below=String(o),t.style.top=`${o?e.bottom-n.top+6:r-6}px`;let i=t.offsetWidth/2,s=e.left+e.width/2-n.left;t.style.left=`${Math.min(Math.max(s,i),n.width-i)}px`}var zN=500;function ui(t,e=[],n){for(let r of WN(e)){if(!t.contains(r.startContainer)||!t.contains(r.endContainer))continue;let o=document.createRange();o.setStart(r.startContainer,r.startOffset),o.setEnd(r.endContainer,r.endOffset);let i=HN(o).trim();if(i!=="")return{text:i,rect:ZN(o,n)}}return null}function Op(t){let e=DN(t);return e.length===0?"":`${$N(e.join(`
`)).split(`
`).map(o=>`> ${o}`.trimEnd()).join(`
`)}

`}function DN(t){let e=t.split(/\r\n?|\n/).map(i=>i.trimEnd()),n=e.filter(i=>i!=="").map(UN),r=n.length===0?0:Math.min(...n),o=[];for(let i of e){let s=i.slice(r);s===""&&(o.length===0||o[o.length-1]==="")||o.push(s)}for(;o[o.length-1]==="";)o.pop();return o}function UN(t){return t.length-t.trimStart().length}function $N(t){return t.length>500?`${t.slice(0,500).trimEnd()}...`:t}function HN(t){let e="";for(let n of VN(t)){let r=n.parentElement;if(!jN(r))continue;let o=n===t.startContainer?t.startOffset:0,i=n===t.endContainer?t.endOffset:n.data.length;e+=FN(n.data.slice(o,i),r)}return e}function FN(t,e){return GN.has(BN(e))?t:t.replace(/[^\S\n]*\n[^\S\n]*/g,`
`).replace(/[^\S\n]+/g," ")}var GN=new Set(["pre","pre-wrap","break-spaces"]);function BN(t){return window.getComputedStyle(t).whiteSpace}function VN(t){let e=t.commonAncestorContainer;if(e.nodeType===Node.TEXT_NODE)return[e];let n=[],r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=r.nextNode();o!==null;o=r.nextNode())t.intersectsNode(o)&&n.push(o);return n}function jN(t){return typeof t.checkVisibility!="function"?!0:t.checkVisibility({contentVisibilityAuto:!0,opacityProperty:!0,visibilityProperty:!0})}function ZN(t,e){let n=[...t.getClientRects()];if(n.length===0)return t.getBoundingClientRect();if(e===void 0)return n[0];let r=n[0],o=uE(r,e);for(let i of n.slice(1)){let s=uE(i,e);s<o&&(o=s,r=i)}return r}function uE(t,e){let n=Math.max(t.left-e.x,0,e.x-t.right),r=Math.max(t.top-e.y,0,e.y-t.bottom);return Math.hypot(n,r)}function WN(t){let e=window.getSelection();if(e===null)return[];let n=[...qN(e,t)];return e.rangeCount>0&&n.push(e.getRangeAt(0)),n}function qN(t,e){let n=t.getComposedRanges;if(n===void 0)return[];try{return n.call(t,{shadowRoots:e})}catch{return n.call(t,...e)}}var YN=`
.ag-ui-quote-offer {
  position: fixed;
  z-index: 2147483000;
  transform: translate(-50%, -100%);
  margin: 0;
  padding: 0.25em 0.7em;
  border: 1px solid rgb(0 0 0 / 0.15);
  border-radius: 999px;
  background: Canvas;
  color: CanvasText;
  font: inherit;
  font-size: 0.8rem;
  line-height: 1.6;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.18);
}

.ag-ui-quote-offer[data-below="true"] {
  transform: translate(-50%, 0);
}
`;function Mp(t){let{within:e,exclude:n,onQuote:r}=t,o=new CSSStyleSheet;o.replaceSync(YN),document.adoptedStyleSheets=[...document.adoptedStyleSheets,o];let i=document.createElement("button");i.type="button",i.className="ag-ui-quote-offer",i.textContent=t.label,i.hidden=!0,document.body.append(i);let s="",a=()=>{i.hidden=!0,s=""},c=d=>{if(d.composedPath().includes(n)){a();return}if(KN()){a();return}let u=d instanceof MouseEvent?{x:d.clientX,y:d.clientY}:void 0,p=ui(e,[],u);if(p===null){a();return}s=p.text,Nl(i,p.rect,{top:0,left:0,width:document.documentElement.clientWidth})},l=d=>{i.contains(d.target)||a()};return e.addEventListener("mouseup",c),e.addEventListener("keyup",c),e.addEventListener("mousedown",l),document.addEventListener("scroll",a,!0),window.addEventListener("resize",a),i.addEventListener("mousedown",d=>{d.preventDefault()}),i.addEventListener("click",()=>{let d=s;window.getSelection()?.removeAllRanges(),a(),r(d)}),{element:i,detach(){e.removeEventListener("mouseup",c),e.removeEventListener("keyup",c),e.removeEventListener("mousedown",l),document.removeEventListener("scroll",a,!0),window.removeEventListener("resize",a),i.remove(),document.adoptedStyleSheets=document.adoptedStyleSheets.filter(d=>d!==o)}}}function KN(){let t=document.activeElement;return t===null?!1:t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable===!0}var Ol=class{button=document.createElement("button");#e;#t="";#n=null;constructor(e){this.#e=e}insert(e){let n=Op(e);if(n==="")return;let r=this.#e.input,o=r.value.replace(/\s+$/,"");r.value=o===""?n:`${o}

${n}`,this.#e.autoGrow(),r.focus();let i=r.value.length;r.setSelectionRange(i,i)}offerInPage(e){this.#n?.detach();let n=Mp({within:e,label:this.#e.strings().quoteSelection,exclude:this.#e.element,onQuote:r=>this.#e.quote(r)});return this.#n=n,()=>{n.detach(),this.#n===n&&(this.#n=null)}}detachPageOffer(){this.#n?.detach(),this.#n=null}mount(e){let n=this.button;n.className="quote-selection",n.type="button",n.setAttribute("part","quote-selection"),n.textContent=this.#e.strings().quoteSelection,n.hidden=!0,n.addEventListener("mousedown",o=>{o.preventDefault()},{signal:e}),n.addEventListener("click",()=>{this.#e.quote(this.#t),window.getSelection()?.removeAllRanges(),this.#i()},{signal:e});let r=this.#e.messages;r.addEventListener("mouseup",o=>this.#o(o),{signal:e}),r.addEventListener("keyup",()=>this.#o(),{signal:e}),r.addEventListener("mousedown",()=>this.#i(),{signal:e})}#r(){return this.#e.element.getAttribute("data-quote-selection")!=="false"}#o(e){if(!this.#r())return;let n=e===void 0?void 0:{x:e.clientX,y:e.clientY},r=ui(this.#e.messages,[this.#e.root],n);if(r===null){this.#i();return}this.#t=r.text,Nl(this.button,r.rect,this.#e.messagesWrap.getBoundingClientRect())}#i(){this.button.hidden=!0,this.#t=""}};function hi(t,e=Date.now(),n=xe){if(!Number.isFinite(t))return n.justNow;let r=Math.round((e-t)/1e3);if(r<60)return n.justNow;let o=Math.round(r/60);if(o<60)return G(n.minutesAgo,{n:o});let i=Math.round(o/60);if(i<24)return G(n.hoursAgo,{n:i});let s=Math.round(i/24);return s<7?G(n.daysAgo,{n:s}):G(n.weeksAgo,{n:Math.round(s/7)})}function Ml(t){let e=t.activeElement;if(e!==null)return e;let n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;return n===document.body?null:n}function hE(t){return t.preview!==void 0&&t.preview!==null&&t.preview!==""?t.preview:null}function pE(t){return t.replace(/\s+/g," ").trim()}var pi=class{element;#e;#t;#n;#r=null;#o=null;#i;#s=[];constructor(e,n=xe){this.#e=e,this.#i=n,this.element=document.createElement("div"),this.element.className="checkpoints",this.element.setAttribute("part","checkpoints"),this.element.setAttribute("role","dialog"),this.element.setAttribute("aria-label",n.checkpoints),this.element.tabIndex=-1,this.element.hidden=!0;let r=document.createElement("div");r.className="checkpoints-header",r.setAttribute("part","checkpoints-header"),this.#n=document.createElement("span"),this.#n.className="checkpoints-title",this.#n.setAttribute("part","checkpoints-title"),this.#n.textContent=n.checkpoints,r.append(this.#n),this.#t=document.createElement("div"),this.#t.className="checkpoints-list",this.#t.setAttribute("part","checkpoints-list"),this.element.append(r,this.#t),this.element.addEventListener("keydown",o=>this.#d(o))}setRuns(e){this.#s=e,this.#p()}setRelativeTimeFormatter(e){this.#o=e}#a(e){return this.#o!==null?this.#o(e):hi(e,Date.now(),this.#i)}setStrings(e){this.#i=e,this.element.setAttribute("aria-label",e.checkpoints),this.#n.textContent=e.checkpoints,this.#p()}open(){this.open_||(this.#r=Ml(this.element.getRootNode()),this.element.hidden=!1,(this.#c()[0]??this.element).focus())}close(){this.open_&&(this.element.hidden=!0,this.#r?.focus(),this.#r=null)}#l(){return this.element.getRootNode().activeElement}#c(){return Array.from(this.element.querySelectorAll("button, [tabindex]")).filter(e=>!e.hidden)}#d(e){if(e.key==="Escape"){e.stopPropagation(),this.close();return}if(e.key!=="Tab")return;let n=this.#c(),r=n[0],o=n[n.length-1],i=this.#l();e.shiftKey&&i===r?(e.preventDefault(),o?.focus()):!e.shiftKey&&i===o&&(e.preventDefault(),r?.focus())}get open_(){return!this.element.hidden}#p(){if(this.#t.replaceChildren(),this.#s.length===0){let n=document.createElement("div");n.className="checkpoints-empty",n.setAttribute("part","checkpoints-empty"),n.textContent=this.#i.noCheckpoints,this.#t.append(n);return}let e=this.#h();for(let n of this.#s)this.#t.append(this.#g(n,e))}#h(){let e=new Set,n=new Set;for(let r of this.#s){let o=hE(r);if(o===null)continue;let i=pE(o);e.has(i)&&n.add(i),e.add(i)}return n}#g(e,n){let r=document.createElement("div");r.className="checkpoint-row",r.setAttribute("part","checkpoint-row");let o=hE(e),i=e.started_at===null?null:this.#a(Date.parse(e.started_at)),s=document.createElement("span");if(s.className="checkpoint-label",s.setAttribute("part","checkpoint-label"),s.textContent=o??i??e.run_id,r.append(s),o!==null&&i!==null){let l=document.createElement("span");l.className="checkpoint-time",l.setAttribute("part","checkpoint-time"),l.textContent=i,r.append(l)}if((o===null?i!==null:n.has(pE(o)))&&e.run_id!==""){let l=document.createElement("span");l.className="checkpoint-id",l.setAttribute("part","checkpoint-id"),l.textContent=e.run_id.slice(0,8),l.title=e.run_id,r.append(l)}if(e.parent_run_id!==null){let l=document.createElement("span");l.className="checkpoint-branch",l.setAttribute("part","checkpoint-branch"),l.textContent=this.#i.forkedRun,l.title=e.parent_run_id,r.append(l)}let c=document.createElement("span");return c.className="checkpoint-actions",c.setAttribute("part","checkpoint-actions"),c.append(this.#u(e.run_id,"resume",this.#i.resumeRun),this.#u(e.run_id,"fork",this.#i.forkRun)),r.append(c),r}#u(e,n,r){let o=document.createElement("button");return o.type="button",o.className=`checkpoint-action checkpoint-${n}`,o.setAttribute("part",`checkpoint-action checkpoint-${n}`),o.textContent=r,o.addEventListener("click",()=>{this.close(),this.#e(e,n)}),o}};function Pp(t){let e=hl(t,"attachments");return Array.isArray(e)?e.filter(XN):[]}function XN(t){if(typeof t!="object"||t===null)return!1;let e=t;return typeof e.id=="string"&&typeof e.name=="string"&&typeof e.mime=="string"&&typeof e.size=="number"&&(e.url===void 0||typeof e.url=="string")}var fi=class{#e;#t;#n;#r;constructor(e,n=()=>({}),r=()=>{},o=()=>!1){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n,this.#n=r,this.#r=o}async list(){try{let e=await lt(this.#t(),this.#t,r=>fetch(this.#e,Je({method:"GET",headers:{Accept:"application/json",...r}},this.#n())),this.#r());return e.ok?(await e.json()).runs??[]:[]}catch{return[]}}async continuable(){return(await this.list()).filter(e=>e.continuable)}resumeUrl(e){return this.#o("resume",e)}forkUrl(e){return this.#o("fork",e)}#o(e,n){return`${this.#e.slice(0,-5)}${e}/${encodeURIComponent(n)}/`}};function mi(t){return t===ut.FAILED?ie.ERROR:t===ut.DENIED?ie.DECLINED:t===ut.INTERRUPTED?ie.INTERRUPTED:ie.DONE}var fE="wake";function Lp(t){let e=Object(t).origin;return typeof e=="string"?e:null}function Pl(t){let e=Lp(t);if(e!=="task_output"&&e!=="task_question")return null;let n=Object(Object(t).task);return typeof n.body!="string"?null:{origin:e,agentName:typeof n.agentName=="string"?n.agentName:"",threadId:typeof n.threadId=="string"?n.threadId:"",body:n.body,outcome:typeof n.outcome=="string"?n.outcome:null}}function Ll(t,e){let n=document.createElement("div");n.className="child-report",n.setAttribute("part","child-report"),n.setAttribute("data-origin",t.origin),t.outcome!==null&&n.setAttribute("data-outcome",t.outcome);let r={agent:t.agentName},o=document.createElement("div");o.className="child-report-title",o.textContent=G(t.origin==="task_output"?e.childReport:e.childQuestion,r);let i=document.createElement("div");if(i.className="child-report-body",i.textContent=t.body,n.append(o,i),t.threadId!==""){let s=document.createElement("button");s.type="button",s.className="child-report-link",s.setAttribute("part","child-report-link"),s.setAttribute("data-thread-id",t.threadId),s.setAttribute("data-agent-id",t.agentName),s.textContent=G(e.childSessionOpen,r),n.append(s)}return n}function zl(t,e){let n=Object(t);if(n.model_fallback!==!0||typeof n.model_id!="string"||n.model_id==="")return null;let r=document.createElement("p");return r.className="answered-by-model",r.setAttribute("part","answered-by-model"),r.textContent=G(e.answeredByModel,{model:n.model_id}),r}function Dl(t,e,n){let r=eO(t,e);if(r.length===0)return null;let o=document.createElement("details");o.className="citations",o.setAttribute("part","citations");let i=document.createElement("summary");i.className="citations-summary",i.textContent=n.citations.replace("{count}",String(r.length));let s=document.createElement("ol");s.className="citation-list";for(let a of r)s.append(JN(a,n));return o.append(i,s),o}function JN(t,e){let n=document.createElement("li");if(n.className="citation",t.quote!==null){let r=document.createElement(t.quote.kind==="marker"?"code":"q");r.className=`citation-anchor citation-anchor--${t.quote.kind}`,r.textContent=t.quote.text,n.append(r)}for(let r of t.sources)n.append(QN(r,e));return n}function QN(t,e){let n=document.createElement("div");if(n.className="citation-source",t.href===null){let r=document.createElement("span");r.className="citation-title",r.textContent=t.label===""?e.citationDocument:t.label,n.append(r)}else{let r=document.createElement("a");r.className="citation-title",r.href=t.href,r.target="_blank",r.rel="noopener noreferrer",r.textContent=t.label,n.append(r)}for(let r of t.excerpts){let o=document.createElement("blockquote");o.className="citation-excerpt",o.textContent=r,n.append(o)}return n}function eO(t,e){if(!Array.isArray(t))return[];let n=[];for(let r of t){let o=Dp(r),i=Array.isArray(o?.sources)?o.sources.flatMap(s=>tO(s)??[]):[];i.length>0&&n.push({sources:i,quote:nO(o?.anchor,e)})}return n}function tO(t){let e=Dp(t),n=zp(e?.title),r=Array.isArray(e?.excerpts)?e.excerpts.filter(o=>typeof o=="string"&&o.trim()!==""):[];if(e?.kind==="web"){let o=zp(e.url),i=rO(o);return o===""?null:{label:n===""?o:n,href:i,excerpts:r}}return e?.kind==="document"?{label:n===""?zp(e.document_id):n,href:null,excerpts:r}:null}function nO(t,e){let n=Dp(t),r=n?.kind,o=n?.start,i=n?.end;if(r!=="content"&&r!=="marker"||!Number.isInteger(o)||!Number.isInteger(i)||o<0||o>=i||i>e.length)return null;let s=e.slice(o,i).trim();return s===""?null:{kind:r,text:s}}function rO(t){try{let e=new URL(t);return e.protocol==="http:"||e.protocol==="https:"?e.href:null}catch{return null}}function zp(t){return typeof t=="string"?t.trim():""}function Dp(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)?t:null}var Ul=class{#e;#t="";#n=[];#r=0;#o=0;#i=null;#s=null;#a=null;#l=null;#c=null;constructor(e){this.#e=e}get threadId(){return this.#t}get restored(){return this.#n}get continuation(){return this.#a}adoptActiveThread(){this.#t=this.#e.conversationStore().threadId()}startThread(){this.#t=cl(this.#e.conversationStore())}stopContinuation(){this.#a?.cancel(),this.#a=null}forgetRestored(){this.#n=[],this.#r+=1,this.#o+=1,this.#d()}#d(){let e=this.#l;this.#l=null,e?.()}reapUnsent(){this.#e.conversationStore().isUnsent?.(this.#t)===!0&&this.#e.conversationStore().clear(this.#t)}runs(){let e=this.#e.element.getAttribute("data-runs-url");return e===null||e===""?null:(this.#s===null&&(this.#s=new fi(e,()=>this.#e.headersFor(e),()=>this.#e.requestCredentials(),()=>this.#e.retryUnauthorized())),this.#s)}openThreads(){this.#e.checkpoints.close(),this.refreshDrawer(),this.#e.drawer.open()}openCheckpoints(){this.#e.drawer.close(),this.#h(),this.#e.checkpoints.open()}switchThread(e){if(e===this.#t)return this.#c?.threadId===e?this.#c.done:Promise.resolve();let n=this.#t,r=this.#p(e,n).finally(()=>{this.#c===o&&(this.#c=null)}),o={threadId:e,done:r};return this.#c=o,r}async#p(e,n){this.#e.cancelRun(),this.#e.resetState(),this.#e.conversationStore().setActiveThread(e),this.#t=e,this.#e.setRunning(!1);try{await this.rehydrate("switch")}catch(r){throw this.#t===e&&(this.#t=n,this.#e.conversationStore().setActiveThread(n),await this.rehydrate(null).catch(()=>{})),r}}renameThread(e,n){this.#e.conversationStore().renameThread(e,n),this.refreshDrawer()}deleteThread(e){let n=e===this.#t;n&&this.#e.stopRun(),this.#e.conversationStore().clear(e),this.#e.threadDeleted(e),n&&(this.#e.resetState(),this.adoptActiveThread(),this.#e.setRunning(!1),this.#e.threadChanged(this.#t,"delete")),this.refreshDrawer()}async refreshDrawer(){this.#e.drawer.setRelativeTimeFormatter(this.#e.formatRelativeTime());let e=await this.#e.conversationStore().listThreads();this.#e.drawer.setThreads(e,this.#t),this.#e.threadsListed(e)}async#h(){let e=this.runs();this.#e.checkpoints.setRelativeTimeFormatter(this.#e.formatRelativeTime()),this.#e.checkpoints.setRuns(e===null?[]:await e.continuable())}async continueRun(e,n){let r=this.runs();if(r===null)return;if(this.#e.running()||this.#a!==null){let a=this.#e.strings();this.#g(this.#l===null?a.continueWhileRunning:a.continueWhileLoading);return}let o=this.#e.input.value.trim();if(o===""){this.#g(this.#e.strings().continueNeedsTurn);return}this.#e.recordTurn(o),this.#e.input.value="",this.#e.autoGrow();let i=this.#r,s=this.#e.buildClient({endpoint:n==="resume"?r.resumeUrl(e):r.forkUrl(e),initialMessages:[],follows:this.#e.client()?.messages??this.#n,onSaved:a=>{i===this.#r&&(this.#n=a,this.#e.releaseClient())}});this.#a=s;try{if(this.#e.announceTurn(o),this.#a!==s)return;await s.send(o)}finally{this.#a===s&&(this.#a=null,this.#e.continuationEnded())}}#g(e){this.#e.hint.textContent=e,this.#e.hint.hidden=!1,this.#e.input.focus()}async rehydrate(e){this.#o+=1;let n=this.#o,r=this.#t,o=this.#e.conversationStore();this.#i={generation:n,store:o,threadId:r};let i=o.loadCheckpoint(r),s=i===null&&o.isUnsent?.(r)!==!0,a=s?this.#e.runningOnServer(r):null,c=s?o.waitingInterrupts?.(r).then(sO,()=>Up)??null:null,l=i===null?new Promise(p=>{this.#l=p}):null,d=this.#l,u=this.#e.holdRun(l);try{this.#e.element.setAttribute("data-restoring","");let p;try{p=await o.loadMessages(r)}finally{n===this.#o&&this.#e.element.removeAttribute("data-restoring")}let f=Up;if(c!==null&&(f=await c),!this.#u(n)){this.#m(o,r,i);return}if(p!==null){let m=this.#e.strings().callNotFinished,v=ul(p,T=>({id:ze(),role:"tool",content:m,toolCallId:T,metadata:{outcome:ut.INTERRUPTED}}),new Set(i===null?f.map(({toolCallId:T})=>T):[i.toolCallId]));this.#n=v;for(let T of v)if(this.replay(T),!this.#u(n)){this.#m(o,r,i);return}}let g=a!==null&&await a;if(!this.#u(n)){this.#m(o,r,i);return}if(i===null&&!g&&this.#b(r,p),e!==null&&this.#e.threadChanged(r,e),i!==null){if(!this.#u(n)){this.#m(o,r,i);return}await this.#y(i,n)}else g&&this.#u(n)?this.#e.reattach():f.length>0&&this.#u(n)&&this.#e.answerParked(f)}finally{u.release(),this.#l===d&&this.#d()}}#u(e){return e===this.#o&&this.#e.element.isConnected}#m(e,n,r){r!==null&&!this.#v(e,n)&&e.saveCheckpoint(n,null)}#v(e,n){let r=this.#i;return r?.generation===this.#o&&r.store===e&&r.threadId===n}#b(e,n){let r=n?.at(-1);if(r===void 0||r.role!==dt.USER)return;let o=this.#e.listedStatus(e);o==="running"||o==="waiting"||this.#e.transcript.appendNotice("\u26A0",this.#e.strings().runInterrupted,"interrupted")}replay(e){if(e.subagentRunId!==void 0)return;let n=typeof e.content=="string"?e.content:"";if(e.role===dt.USER){let r=e.metadata,o=Pl(r);if(o!==null){this.#e.transcript.ensureGroup().append(Ll(o,this.#e.strings())),this.#e.transcript.afterGrew();return}if(Lp(r)===fE)return;let i=Pp(e);if(n!==""||i.length>0){let s=this.#e.appendMessage(dt.USER,n);i.length>0&&s.appendChild(_l(i))}return}if(e.role===dt.ASSISTANT){if(n!==""){let r=this.#e.appendMessage(dt.ASSISTANT,n);r.classList.add("message--restored");let o=zl(e.metadata,this.#e.strings());o!==null&&r.append(o);let i=Dl(e.metadata?.citations,n,this.#e.strings());i!==null&&r.append(i);let s=e.id;this.#e.actions.attach(r,typeof s=="string"&&s!==""?{messageId:s}:{rateable:!1})}for(let r of oO(e.toolCalls)){let o={id:r.id,name:r.function.name,args:this.#E(r.function.arguments),metadata:r.metadata};if(this.#e.transcript.noticeIfSkillLoad(o))continue;this.#e.transcript.setCardElement(o.id,this.#e.transcript.cardFor(o).element);let i=this.#e.tools.resolve(o.name)?.render;i!==void 0&&this.#e.transcript.renderToolOutput(i,o)}return}if(e.role==="activity"){let r=e;typeof r.activityType=="string"&&this.#e.activities.draw(e.id,r.activityType,r.content,!1);return}if(e.role==="tool"){let r=this.#e.transcript.card(e.toolCallId);if(r!==void 0){let o=Mr(e.content);r.settle(mi(hl(e,"outcome")),o,Object(e.metadata).answered_by),this.#e.childSessions.attach(r,o)}}}#E(e){if(typeof e!="string")return{};try{let n=JSON.parse(e);if(typeof n=="object"&&n!==null)return n}catch{}return{}}async#y(e,n){this.#e.conversationStore().saveCheckpoint(this.#t,null);let r=this.#e.ensureClient(),o=JSON.stringify(this.#e.navigationResult().call(this.#e.element,e));this.#u(n)&&(r.addToolResult(e.toolCallId,o),this.#e.transcript.card(e.toolCallId)?.settle(ie.DONE,o),await r.resume())}};function oO(t){return Array.isArray(t)?t.filter(iO):[]}function iO(t){if(typeof t!="object"||t===null)return!1;let e=t;return typeof e.id=="string"&&typeof e.function?.name=="string"}var Up=[];function sO(t){return t.every(n=>n.toolCallId!==void 0&&n.metadata?.kind==="approval")?t:Up}var aO=8,lO=1440*60*1e3,$l=class{element;#e;#t;#n;#r;#o;#i=null;#s;#a=[];#l="";#c;#d;#p="";#h="auto";#g=null;constructor(e,n=xe){this.#e=e,this.#s=n,this.element=document.createElement("div"),this.element.className="drawer",this.element.setAttribute("part","drawer"),this.element.hidden=!0;let r=document.createElement("div");r.className="drawer-backdrop",r.setAttribute("part","drawer-backdrop"),r.addEventListener("click",()=>this.close()),this.#t=document.createElement("div"),this.#t.className="drawer-panel",this.#t.setAttribute("part","drawer-panel"),this.#t.setAttribute("role","dialog"),this.#t.setAttribute("aria-modal","true"),this.#t.setAttribute("aria-label",n.chatHistory),this.#t.addEventListener("keydown",i=>this.#v(i));let o=document.createElement("div");o.className="drawer-header",o.setAttribute("part","drawer-header"),this.#n=document.createElement("span"),this.#n.className="drawer-title",this.#n.setAttribute("part","drawer-title"),this.#n.textContent=n.chats,this.#r=document.createElement("button"),this.#r.type="button",this.#r.className="drawer-new",this.#r.setAttribute("part","drawer-new"),this.#r.textContent=n.newChat,this.#r.addEventListener("click",()=>{this.close(),this.#e.onNew()}),this.#c=document.createElement("button"),this.#c.type="button",this.#c.className="drawer-close",this.#c.setAttribute("part","drawer-close"),this.#c.title=n.closeHistory,this.#c.setAttribute("aria-label",n.closeHistory),this.#c.append(document.createTextNode("\xD7")),this.#c.addEventListener("click",()=>this.close()),o.append(this.#n,this.#r,this.#c),this.#d=document.createElement("input"),this.#d.type="search",this.#d.className="drawer-filter",this.#d.setAttribute("part","drawer-filter"),this.#d.placeholder=n.searchConversations,this.#d.setAttribute("aria-label",n.searchConversations),this.#d.addEventListener("input",()=>{this.#p=this.#d.value.trim().toLowerCase(),this.#b()}),this.#o=document.createElement("div"),this.#o.className="drawer-list",this.#o.setAttribute("part","drawer-list"),this.#t.append(o,this.#d,this.#o),this.element.append(r,this.#t)}setRelativeTimeFormatter(e){this.#i=e}#u(e){return this.#i!==null?this.#i(e):hi(e,void 0,this.#s)}setStrings(e){this.#s=e,this.#t.setAttribute("aria-label",e.chatHistory),this.#n.textContent=e.chats,this.#r.textContent=e.newChat,this.#c.title=e.closeHistory,this.#c.setAttribute("aria-label",e.closeHistory),this.#d.placeholder=e.searchConversations,this.#d.setAttribute("aria-label",e.searchConversations),this.#b()}isOpen(){return!this.element.hidden}open(){this.isOpen()||(this.#g=Ml(this.element.getRootNode()),this.element.hidden=!1,this.#r.focus())}close(){this.isOpen()&&(this.element.hidden=!0,this.#g?.focus(),this.#g=null)}toggle(){this.isOpen()?this.close():this.open()}#m(){return this.element.getRootNode().activeElement}#v(e){if(e.key==="Escape"){e.preventDefault(),this.close();return}if(e.key!=="Tab")return;let n=Array.from(this.#t.querySelectorAll("button, input, [tabindex]")).filter(s=>!s.hidden),r=n[0],o=n[n.length-1],i=this.#m();e.shiftKey&&i===r?(e.preventDefault(),o?.focus()):!e.shiftKey&&i===o&&(e.preventDefault(),r?.focus())}setSearchMode(e){this.#h=e,this.#b()}setThreads(e,n){this.#a=e,this.#l=n,this.#b()}#b(){this.#o.replaceChildren();let e=this.#h==="auto"?this.#a.length<aO:this.#h==="never";this.#d.hidden=e,e&&this.#p!==""&&(this.#d.value="",this.#p="");let n=this.#k();if(n.length===0){let a=document.createElement("div");a.className="drawer-empty",a.setAttribute("part","drawer-empty"),a.textContent=this.#a.length===0?this.#s.noConversations:this.#s.noMatches,this.#o.appendChild(a);return}let{roots:r,children:o}=this.#y(n),i=this.#x(r),s=new Set;for(let[a,c]of i){if(i.length>1){let l=document.createElement("div");l.className="drawer-group-label",l.setAttribute("part","drawer-group-label"),l.setAttribute("role","heading"),l.setAttribute("aria-level","3"),l.textContent=a,this.#o.appendChild(l)}for(let l of c)this.#E(l,o,s,this.#o,!1)}}#E(e,n,r,o,i){r.add(e.threadId),o.appendChild(this.#f(e,i));let s=(n.get(e.threadId)??[]).filter(c=>!r.has(c.threadId));if(s.length===0)return;let a=document.createElement("div");a.className="drawer-children",a.setAttribute("part","drawer-children"),o.appendChild(a);for(let c of s)this.#E(c,n,r,a,!0)}#y(e){let n=new Set(e.map(a=>a.threadId)),r=[],o=new Map;for(let a of e){let c=a.parent?.threadId;if(c===void 0||!n.has(c)){r.push(a);continue}let l=o.get(c);l===void 0?o.set(c,[a]):l.push(a)}let i=new Set,s=a=>{if(!i.has(a.threadId)){i.add(a.threadId);for(let c of o.get(a.threadId)??[])s(c)}};for(let a of r)s(a);for(let a of e)i.has(a.threadId)||(r.push(a),s(a));return{roots:r,children:o}}#x(e){let n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime(),o=[],i=[],s=[];for(let c of e){let l=c.updatedAt;(l>=r?o:l>=r-7*lO?i:s).push(c)}return[[this.#s.threadsToday,o],[this.#s.threadsPreviousWeek,i],[this.#s.threadsOlder,s]].filter(([,c])=>c.length>0)}#k(){return this.#p===""?this.#a:this.#a.filter(e=>e.title.toLowerCase().includes(this.#p)||e.preview.toLowerCase().includes(this.#p))}#f(e,n){let r=document.createElement("div");r.className="drawer-row",r.setAttribute("part","drawer-row"),n&&(r.classList.add("drawer-row--child"),r.setAttribute("part","drawer-row drawer-row-child")),e.threadId===this.#l&&r.classList.add("drawer-row--active");let o=document.createElement("button");o.type="button",o.className="drawer-row-select",o.setAttribute("part","drawer-row-select");let i=document.createElement("span");i.className="drawer-row-title",i.setAttribute("part","drawer-row-title"),i.textContent=e.title;let s=document.createElement("span");s.className="drawer-row-time",s.setAttribute("part","drawer-row-time"),s.textContent=this.#u(e.updatedAt);let a=document.createElement("span");if(a.className="drawer-row-preview",a.setAttribute("part","drawer-row-preview"),a.textContent=e.preview,o.append(i),e.routine!==void 0){let u=document.createElement("span");u.className="drawer-row-routine",u.setAttribute("part","drawer-row-routine"),u.title=G(this.#s.routineBadge,{name:e.routine.name}),u.textContent=e.routine.name,o.append(u)}o.append(s,a),o.addEventListener("click",()=>{this.close(),this.#e.onSelect(e.threadId)});let c=document.createElement("button");c.type="button",c.className="drawer-row-rename",c.setAttribute("part","drawer-row-rename"),c.title=this.#s.rename,c.setAttribute("aria-label",this.#s.renameConversation),c.textContent="\u270E",c.addEventListener("click",()=>this.#_(r,e));let l=document.createElement("button");l.type="button",l.className="drawer-row-delete",l.setAttribute("part","drawer-row-delete"),l.title=this.#s.delete,l.setAttribute("aria-label",this.#s.deleteConversation),l.textContent="\u{1F5D1}",l.addEventListener("click",()=>this.#R(r,e));let d=document.createElement("div");return d.className="drawer-row-actions",d.setAttribute("part","drawer-row-actions"),d.append(c,l),r.append(o,d),r}#_(e,n){let r=document.createElement("input");r.type="text",r.className="drawer-rename-input",r.setAttribute("part","drawer-rename-input"),r.value=n.title;let o=!1,i=()=>{if(o)return;o=!0;let a=r.value.trim();a===""||a===n.title?this.#b():this.#e.onRename(n.threadId,a)},s=()=>{o||(o=!0,this.#b())};r.addEventListener("keydown",a=>{a.key==="Enter"?(a.preventDefault(),i()):a.key==="Escape"&&(a.preventDefault(),a.stopPropagation(),s())}),r.addEventListener("blur",()=>i()),e.replaceChildren(r),r.focus(),r.select()}#R(e,n){let r=document.createElement("div");r.className="drawer-confirm",r.setAttribute("part","drawer-confirm");let o=document.createElement("span");o.className="drawer-confirm-label",o.setAttribute("part","drawer-confirm-label"),o.textContent=this.#s.deletePrompt;let i=document.createElement("button");i.type="button",i.className="drawer-confirm-yes",i.setAttribute("part","drawer-confirm-yes"),i.textContent=this.#s.delete,i.addEventListener("click",()=>this.#e.onDelete(n.threadId));let s=document.createElement("button");s.type="button",s.className="drawer-confirm-no",s.setAttribute("part","drawer-confirm-no"),s.textContent=this.#s.cancel,s.addEventListener("click",()=>this.#b()),r.append(o,i,s),e.replaceChildren(r)}};var Hl=class{#e=null;open(){return this.#e=new AbortController,this.#e.signal}close(){this.#e=null}abort(){this.#e?.abort()}};function mE(t){return t.href??`${t.label}\0${t.detail??""}`}function Fl(t,e){t.textContent=e??"",t.hidden=e===void 0}var Gl=class{element=document.createElement("div");barElement=document.createElement("span");#e=document.createElement("span");#t=document.createElement("span");#n=document.createElement("span");#r=document.createElement("span");#o=document.createElement("span");#i=document.createElement("button");#s=null;#a=null;#l=xe;constructor(){this.element.className="place",this.element.setAttribute("part","place"),this.element.hidden=!0,this.#n.className="place-icon",this.#n.setAttribute("part","place-icon"),this.#r.className="place-label",this.#r.setAttribute("part","place-label"),this.#o.className="place-detail",this.#o.setAttribute("part","place-detail"),this.#i.type="button",this.#i.className="place-toggle",this.#i.setAttribute("part","place-toggle");let e=document.createElement("span");e.className="place-text",e.append(this.#r,this.#o),this.element.append(this.#n,e,this.#i),this.barElement.className="bar-place",this.barElement.setAttribute("part","bar-place"),this.barElement.hidden=!0,this.#e.className="place-label",this.#e.setAttribute("part","place-label"),this.#t.className="place-detail",this.#t.setAttribute("part","place-detail"),this.barElement.append(this.#e,this.#t)}mount(e,n){this.#l=n,this.#i.addEventListener("click",()=>this.#c(),{signal:e}),this.#d()}update(e){e!==null&&this.#a!==null&&this.#a!==mE(e)&&(this.#a=null),this.#s=e,this.#d()}get withheld(){return this.#s!==null&&this.#a!==null}context(){let e=this.#s;if(e===null||this.#a!==null)return[];let n={label:e.label,...e.detail===void 0?{}:{detail:e.detail},...e.href===void 0?{}:{href:e.href}};return[{description:mm,value:JSON.stringify(n)}]}#c(){let e=this.#s;e!==null&&(this.#a=this.#a===null?mE(e):null,this.#d())}#d(){let e=this.#s;if(this.element.hidden=e===null,this.barElement.hidden=e===null,e===null)return;let n=this.#a===null;if(this.element.toggleAttribute("data-excluded",!n),this.barElement.toggleAttribute("data-excluded",!n),e.icon===void 0)this.#n.innerHTML=wm;else{let o=document.createElement("img");o.src=e.icon,o.alt="",this.#n.replaceChildren(o)}Fl(this.#r,e.label),Fl(this.#o,e.detail),Fl(this.#e,e.label),Fl(this.#t,e.detail),this.element.title=G(n?this.#l.placeShared:this.#l.placeWithheld,{label:e.label});let r=n?this.#l.placeStopSharing:this.#l.placeShareAgain;this.#i.innerHTML=n?xm:Em,this.#i.title=r,this.#i.setAttribute("aria-label",r)}};function cO(t){let e=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/:[A-Za-z_][A-Za-z0-9_]*/g,"[^/]+");return new RegExp(`^${e}$`)}function gE(t,e){let n=t.find(r=>cO(r.path).test(e));return n===void 0?null:{label:n.title??n.id,...n.group===void 0?{}:{detail:n.group},href:e}}function dn(t,e,n=vt){let r=Math.min(n,Math.max(0,(e.width-t.width)/2)),o=Math.min(n,Math.max(0,(e.height-t.height)/2));return{left:Math.max(e.left+r,Math.min(t.left,e.left+e.width-t.width-r)),top:Math.max(e.top+o,Math.min(t.top,e.top+e.height-t.height-o))}}function lr(t,e,n=rn){let r=t.right-t.left,o=t.bottom-t.top,i=Math.max(e.left+n,Math.min(t.left,e.left+e.width-n-r)),s=Math.max(e.top+n,Math.min(t.top,e.top+e.height-n-o));return{left:i,top:s,right:i+r,bottom:s+o}}var dO=4,uO=16,hO=64;function vE(t,e){let n=!1,{signal:r}=e;t.addEventListener("click",s=>{!n||s.detail===0||(n=!1,s.stopPropagation(),s.preventDefault())},{capture:!0,signal:r}),t.addEventListener("pointerdown",s=>{if(n=!1,!e.enabled())return;let a=e.rect(),c=s.clientX,l=s.clientY,d=!1,u=f=>{let g=f.clientX-c,m=f.clientY-l;if(!d&&Math.hypot(g,m)<dO)return;d=!0,t.setAttribute("data-dragging","true");let v=dn({...a,left:a.left+g,top:a.top+m},e.viewport());e.apply(v.left,v.top)},p=f=>{if(window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",p),!d)return;t.removeAttribute("data-dragging"),n=!0;let g=dn({...a,left:a.left+(f.clientX-c),top:a.top+(f.clientY-l)},e.viewport());e.commit(g.left,g.top)};window.addEventListener("pointermove",u),window.addEventListener("pointerup",p),window.addEventListener("pointercancel",p)},{signal:r});let o=null,i=()=>{if(o===null)return;let{left:s,top:a}=o;o=null,e.commit(s,a)};t.addEventListener("keydown",s=>{if(!e.enabled())return;let a=s.shiftKey?hO:uO,c=e.rect(),l=null;if(s.key==="ArrowLeft"?l={left:c.left-a,top:c.top}:s.key==="ArrowRight"?l={left:c.left+a,top:c.top}:s.key==="ArrowUp"?l={left:c.left,top:c.top-a}:s.key==="ArrowDown"&&(l={left:c.left,top:c.top+a}),l===null)return;s.preventDefault();let d=dn({...c,...l},e.viewport());e.apply(d.left,d.top),o=d},{signal:r}),t.addEventListener("keyup",i,{signal:r}),t.addEventListener("blur",i,{signal:r})}function gi(t,e,n,r){return{hostInset:bE({top:n.y==="top"?t.top:null,right:n.x==="right"?r.width-t.right:null,bottom:n.y==="bottom"?r.height-t.bottom:null,left:n.x==="left"?t.left:null}),launcherInset:bE({top:n.y==="top"?e.top-t.top:null,right:n.x==="right"?t.right-(e.left+e.width):null,bottom:n.y==="bottom"?t.bottom-(e.top+e.height):null,left:n.x==="left"?e.left-t.left:null})}}function bE(t){let e=n=>n===null?"auto":`${Math.round(n)}px`;return`${e(t.top)} ${e(t.right)} ${e(t.bottom)} ${e(t.left)}`}function $p(t,e,n,r,o=vt){let i=n.left+n.width-t.left,s=t.left+t.width-n.left,a=n.top+n.height-t.top,c=t.top+t.height-n.top,l={x:i>=s?"left":"right",y:a>=c?"top":"bottom"},d=l.x==="left"?t.left:t.left+t.width-e.width,u=l.y==="top"?t.top:t.top+t.height-e.height,p=lr({left:d,top:u,right:d+e.width,bottom:u+e.height},n,o);return{corner:l,...gi(p,t,l,r)}}var pO="button, a[href], input, select, textarea, [contenteditable]";function yE(t,e){t.addEventListener("pointerdown",n=>{if(n.button!==0||!e.enabled()||fO(n,t))return;let r=e.rect(),o=n.clientX,i=n.clientY,s=!1,a=(d,u)=>{let p=d-o,f=u-i;return{left:r.left+p,top:r.top+f,right:r.right+p,bottom:r.bottom+f}},c=d=>{!s&&Math.hypot(d.clientX-o,d.clientY-i)<4||(s=!0,t.setAttribute("data-dragging","true"),e.apply(a(d.clientX,d.clientY),r))},l=d=>{window.removeEventListener("pointermove",c),window.removeEventListener("pointerup",l),window.removeEventListener("pointercancel",l),s&&(t.removeAttribute("data-dragging"),e.commit(a(d.clientX,d.clientY),r))};n.preventDefault(),window.addEventListener("pointermove",c),window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l)})}function fO(t,e){let n=t.composedPath();return n.slice(0,n.indexOf(e)).some(r=>r instanceof Element&&r.matches(pO))}function xE(t,e){let n=document.createElement("div");n.className=`resize-handle resize-handle--${Bl(t)}`,n.setAttribute("part",`resize-handle resize-handle-${Bl(t)}`),n.setAttribute("role","separator"),t.x===void 0?n.setAttribute("aria-orientation","horizontal"):t.y===void 0&&n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-label",e.label),n.tabIndex=0,n.addEventListener("pointerdown",i=>{let s=e.axis();if(s==="none"||!wE(t,s))return;let a=e.rect(),c=d=>{e.apply(Hp(t,s,a,d.clientX,d.clientY))},l=d=>{window.removeEventListener("pointermove",c),window.removeEventListener("pointerup",l),n.removeAttribute("data-dragging"),e.commit(Hp(t,s,a,d.clientX,d.clientY))};n.setAttribute("data-dragging","true"),window.addEventListener("pointermove",c),window.addEventListener("pointerup",l),i.preventDefault()});let r=null,o=()=>{if(r===null)return;let i=r;r=null,e.commit(i)};return n.addEventListener("keydown",i=>{let s=e.axis();if(s==="none"||!wE(t,s))return;let a=i.shiftKey?64:16,c=e.rect(),l=mO[i.key];if(l===void 0||l.x!==0&&t.x===void 0||l.y!==0&&t.y===void 0)return;i.preventDefault();let d=(t.x==="left"?c.left:c.right)+l.x*a,u=(t.y==="top"?c.top:c.bottom)+l.y*a,p=Hp(t,s,c,d,u);e.apply(p),r=p}),n.addEventListener("keyup",o),n.addEventListener("blur",o),n}var mO={ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1}};function Bl(t){return[t.y,t.x].filter(e=>e!==void 0).join("-")}function wE(t,e){return e==="both"||t.x!==void 0}function Hp(t,e,n,r,o){let i=t.x==="left"?Math.min(r,n.right-280):n.left,s=t.x==="right"?Math.max(r,n.left+280):n.right,a=e==="both",c=a&&t.y==="top"?Math.min(o,n.bottom-240):n.top,l=a&&t.y==="bottom"?Math.max(o,n.top+240):n.bottom;return{left:i,top:c,right:s,bottom:l}}var Vl={collapseTo:"launcher",launcherDraggable:!0,panelMovable:!0,resizeAxis:"both",startsCollapsed:!0,maximizes:"both"},EE={collapseTo:"launcher",launcherDraggable:!1,panelMovable:!1,resizeAxis:"width",startsCollapsed:!1,maximizes:"width"},gO=new Map([[null,Vl],["",Vl],["floating",Vl],["bottom-left",Vl],["side",EE],["sidebar",{...EE,collapseTo:"rail"}],["full",{collapseTo:"launcher",launcherDraggable:!1,panelMovable:!1,resizeAxis:"none",startsCollapsed:!1,maximizes:null}],["page",{collapseTo:null,launcherDraggable:!1,panelMovable:!1,resizeAxis:"none",startsCollapsed:!1,maximizes:null}],["embedded",{collapseTo:"header",launcherDraggable:!1,panelMovable:!1,resizeAxis:"both",startsCollapsed:!1,maximizes:null}]]),vO={collapseTo:"launcher",launcherDraggable:!1,panelMovable:!1,resizeAxis:"both",startsCollapsed:!1,maximizes:null};function vi(t,e=null){let n=gO.get(t)??vO;return e==="bar"&&n.collapseTo==="launcher"?{...n,collapseTo:"bar",launcherDraggable:!1}:e==="none"&&n.collapseTo!==null?{...n,collapseTo:"none",launcherDraggable:!1}:n}var Fp=`${_t}:size`,cr="--_drag-width",dr="--_drag-height",Gp="--_dock-bottom",TE="--_dock-right",_E="--_dock-top",Bp=`${_t}:launcher`,Vp=`${_t}:dock`;function SE(t){if(typeof t!="object"||t===null)return null;let{left:e,top:n}=t;return typeof e=="number"&&typeof n=="number"?{left:e,top:n}:null}function no(t,e){return t.width>=e.width-1&&t.height>=e.height-1}function bi(t,e){let n=Number.parseFloat(t.getPropertyValue(e));return Number.isFinite(n)?n:0}function jl(t,e,n){return t.left<e.left-.5||t.top<e.top-.5||t.right>n.width+.5||t.bottom>n.height+.5}function kE(t,e){return{left:t.left,top:t.top,right:t.left+(e.right-e.left),bottom:t.top+(e.bottom-e.top)}}function Zl(t,e,n){let r=o=>`${Math.round(o)}px`;return[t.y==="top"?r(e.top):"auto",t.x==="right"?r(n.width-e.right):"auto",t.y==="bottom"?r(n.height-e.bottom):"auto",t.x==="left"?r(e.left):"auto"].join(" ")}var bO=[{y:"top"},{y:"bottom"},{x:"left"},{x:"right"},{x:"left",y:"top"},{x:"right",y:"top"},{x:"left",y:"bottom"},{x:"right",y:"bottom"}],Wl=class{#e;constructor(e){this.#e=e}enablePanelDrag(e){this.#v=e,yE(e,{enabled:()=>!this.#e.collapsed()&&this.#pe(),rect:()=>this.#e.element.getBoundingClientRect(),apply:(n,r)=>this.#He(n,r),commit:(n,r)=>this.#Fe(n,r)})}enableLauncherDrag(e){vE(this.#e.launcher,{signal:e,enabled:()=>this.#e.collapsed()&&this.#w(),rect:()=>this.#re(),viewport:()=>this.#S(),apply:(n,r)=>this.#T(n,r),commit:(n,r)=>this.#Q(n,r)})}mountResizeGrips(e){this.#b=!1;for(let n of bO){let r=xE(n,{axis:()=>this.#f(),rect:()=>this.#e.element.getBoundingClientRect(),apply:o=>{this.#b=!0,this.#Ee(n,o)},commit:o=>{this.#b=!1,this.#Ye(n,o)},label:this.#e.strings().resizePanel});r.tabIndex=-1,r.setAttribute("aria-hidden","true"),this.#E.set(Bl(n),r),e.appendChild(r)}this.#Ie()}restoreSize(){this.#e.element.style.removeProperty(cr),this.#e.element.style.removeProperty(dr),this.#O(this.#Te())}switchPlacement(e){let n=this.#e.element,r=n.getBoundingClientRect();n.style.removeProperty(cr),n.style.removeProperty(dr),this.#e.connected()&&(this.#O(this.#Te()),vi(e,n.getAttribute("collapse-to")).launcherDraggable&&this.#n(r))}resetSize(){let e=this.#e.element.getBoundingClientRect();this.#e.element.style.removeProperty(cr),this.#e.element.style.removeProperty(dr),this.#Ce(this.#ce(),null),this.#I()?(this.#l!==null&&this.#e.element.style.removeProperty("--ag-ui-inset"),this.#l=null,this.#J(null),this.#V()):this.#n(e),this.syncResizeAnchor()}enterMaximized(){this.#t()}leaveMaximized(){this.restoreSize(),this.#t()}#t(){this.#I()?this.#V():this.restoreLauncherPosition(),this.syncResizeAnchor()}#n(e){let n=this.#e.element,r=n.getBoundingClientRect(),o=this.#i??this.#Re(),i=getComputedStyle(n);o?.panel===void 0||!this.#w()||i.getPropertyValue("--ag-ui-width")!==""||i.getPropertyValue("--ag-ui-height")!==""||this.#ee({...o,panel:{left:o.panel.left+r.left-e.left,top:o.panel.top+r.top-e.top}})}probe=document.createElement("div");#r=null;#o=null;#i=null;#s=null;#a=null;#l=null;#c=Number.POSITIVE_INFINITY;#d=Number.NEGATIVE_INFINITY;#p="above";#h=0;#g=null;#u=null;#m={x:"right",y:"bottom"};#v=null;#b=!1;#E=new Map;#y(e){let n=this.#I()&&this.#$()?this.#M():this.#S(),r=n.left+vt,o=n.top+vt,i=n.left+n.width-vt,s=n.top+n.height-vt;return{left:Math.min(Math.max(e.left,r),e.right),top:Math.min(Math.max(e.top,o),e.bottom),right:Math.max(Math.min(e.right,i),e.left),bottom:Math.max(Math.min(e.bottom,s),e.top)}}dragging(){return this.#b||this.#e.launcher.hasAttribute("data-dragging")||this.#e.root.querySelector(".header[data-dragging], .resize-handle[data-dragging]")!==null}describeSurface(){let e=this.#e.element.getBoundingClientRect(),n=this.#S(),r=no(e,this.#fe());return{placement:this.#e.element.getAttribute("placement"),collapseTo:this.#A().collapseTo,collapsed:this.#e.collapsed(),collapsible:this.#e.collapsible(),maximized:this.#e.element.hasAttribute("maximized"),movable:this.#$()&&!r,draggable:this.#e.element.getAttribute("data-launcher-drag")!=="false",fullBleed:r,box:{left:Math.round(e.left),top:Math.round(e.top),width:Math.round(e.width),height:Math.round(e.height)},viewport:{left:Math.round(n.left),top:Math.round(n.top),width:Math.round(n.width),height:Math.round(n.height)}}}moveTo(e,n={}){if(!this.#$())return!1;let r=n.announce===!0?this.#x():null,o=this.#S(),i=this.#e.element.getBoundingClientRect();if(no(i,this.#fe()))return!1;let[s,a]=e.split("-"),c=this.#I(),l=c?this.#M():o,d=l.left+rn,u=l.top+rn,p=a==="left"?d:Math.max(d,l.left+l.width-rn-i.width),f=s==="top"?u:Math.max(u,l.top+l.height-rn-i.height),g={left:p,top:f,right:p+i.width,bottom:f+i.height};if(c)return this.#l={left:p,top:f},this.#X(g),this.#J(this.#l),r!==null&&this.#e.announceSurfaceChange(this.#e.strings().chatMoved,r),!0;let m=this.#e.launcher.offsetWidth,v=this.#e.launcher.offsetHeight;return this.#me(g,{left:a==="left"?g.left:g.right-m,top:s==="top"?g.top:g.bottom-v,width:m,height:v}),this.#ae(),r!==null&&this.#e.announceSurfaceChange(this.#e.strings().chatMoved,r),!0}#x(){let e=this.#e.element.style.getPropertyValue("--ag-ui-inset"),n=this.#e.element.style.getPropertyValue("--ag-ui-launcher-inset"),r=this.#e.element.getAttribute("data-expand-corner"),o=this.#r,i=this.#o,s=this.#l??this.#L(),a=this.#u,c=this.#s,l=this.#a,d=this.#i??this.#Re(),u=this.#k();return()=>{this.#l=s,this.#J(s),d===null?(this.#i=null,this.#e.clearPreference(Bp)):this.#ee(d),u===this.#k()?(this.#U("--ag-ui-inset",e),this.#U("--ag-ui-launcher-inset",n),r===null?this.#e.element.removeAttribute("data-expand-corner"):this.#e.element.setAttribute("data-expand-corner",r),this.#r=o,this.#o=i,this.#u=a,this.#s=c,this.#a=l):this.#Be(),this.restoreLauncherPosition(),this.syncResizeAnchor()}}#k(){return this.#I()?"dock":this.#A().launcherDraggable?"corner":"placement"}#f(){return this.#e.element.hasAttribute("maximized")?"none":this.#A().resizeAxis}#_(){let e=this.#e.element.getBoundingClientRect(),n=this.#e.element.style.getPropertyValue(cr),r=this.#e.element.style.getPropertyValue(dr),o=this.#R(e,-1),i=o.x===null||o.y===null?this.#R(e,1):o;return this.#U(cr,n),this.#U(dr,r),{x:o.x??i.x??"right",y:o.y??i.y??"bottom"}}#R(e,n){this.#O({width:e.width+n,height:e.height+n});let r=this.#e.element.getBoundingClientRect(),o=(i,s)=>Math.abs(i-s)>=.5;return{x:o(r.width,e.width)?o(r.left,e.left)?"right":"left":null,y:o(r.height,e.height)?o(r.top,e.top)?"bottom":"top":null}}syncResizeAnchor(){if(!this.#e.connected())return;let e=this.#u??this.#_();this.#m=e,this.#e.element.setAttribute("data-resize-anchor",`${e.y}-${e.x}`),this.#Ie(),this.#D()}#D(){this.#v?.toggleAttribute("data-fills-screen",this.#H());let e=this.#e.element;this.#G()!==e.hasAttribute("data-fills-window")&&requestAnimationFrame(()=>{let n=this.#G();n!==e.hasAttribute("data-fills-window")&&(this.#g=n?{room:this.#S().height,window:this.#C().height,bar:this.#h}:null,e.toggleAttribute("data-fills-window",n))})}#G(){return this.#H()&&this.#A().panelMovable}#U(e,n){if(n===""){this.#e.element.style.removeProperty(e);return}this.#e.element.style.setProperty(e,n)}#O(e){let n=this.#f();n!=="none"&&(e.width!==void 0&&this.#e.element.style.setProperty(cr,`${e.width}px`),e.height!==void 0&&n==="both"&&this.#e.element.style.setProperty(dr,`${e.height}px`))}releaseOwnedAxes(){let e=this.#f();e!=="both"&&this.#e.element.style.removeProperty(dr),e==="none"&&this.#e.element.style.removeProperty(cr)}#A(){let e=this.#e.element;return vi(e.getAttribute("placement"),e.getAttribute("collapse-to"))}#I(){let e=this.#A().collapseTo;return e==="bar"||e==="none"}syncDock(e,n){let r=this.#e.element,o=this.#A().collapseTo,i=o==="bar"?e.offsetHeight:0,s=o==="none"&&n!==null?n.getBoundingClientRect():null,a=s===null?null:this.#Ae(s);return o==="bar"?r.style.setProperty(Gp,`${i}px`):s!==null&&a==="above"?r.style.setProperty(Gp,`${Math.max(0,this.#C().height-s.top)}px`):r.style.removeProperty(Gp),s!==null&&a==="below"?r.style.setProperty(_E,`${Math.max(0,s.bottom)}px`):r.style.removeProperty(_E),s!==null?r.style.setProperty(TE,`${this.#K(s)}px`):r.style.removeProperty(TE),a===null?r.removeAttribute("data-dock-anchored"):r.setAttribute("data-dock-anchored",a),this.#h=i,o!=="bar"&&(this.#g=null),this.#c=o==="bar"&&i>0?e.getBoundingClientRect().top:s!==null&&a==="above"?s.top:Number.POSITIVE_INFINITY,this.#d=s!==null&&a==="below"?s.bottom:Number.NEGATIVE_INFINITY,this.#V(),i}#M(){let e=this.#S(),n=Math.max(e.top,this.#d),r=Math.min(e.top+e.height,this.#c);return{...e,top:n,height:Math.max(0,r-n)}}#Ae(e){let n=this.#e.element.getAttribute("anchor-side");if(n==="above"||n==="below")this.#p=n;else if(!this.dragging()){let r=this.#S(),o=r.top+r.height-e.bottom;this.#p=o>e.top-r.top?"below":"above"}return this.#p}#K(e){let n=this.#C(),r=n.width-this.#S().left-rn-this.#e.element.offsetWidth,o=rn+bi(getComputedStyle(this.probe),"padding-right");return Math.max(o,Math.min(n.width-e.right,r))}#V(){if(!this.#I()||!this.#A().panelMovable||this.dragging())return;let e=this.#e.element,n=this.#$()?this.#l??this.#L():null;if(n===null){if(this.#l!==null){if(!(e.style.getPropertyValue("--ag-ui-inset")===this.#a)&&!this.#xe())return;this.#l=null,e.style.removeProperty("--ag-ui-inset")}this.#Ge();return}this.#l=n,e.style.removeProperty("--ag-ui-inset");let r=e.getBoundingClientRect(),o=this.#S();if(no(r,this.#fe())){jl(r,o,this.#C())&&this.#le(r);return}this.syncResizeAnchor(),this.#X(lr({left:n.left,top:n.top,right:n.left+r.width,bottom:n.top+r.height},this.#M(),vt))}#X(e){this.#e.element.style.setProperty("--ag-ui-inset",Zl(this.#m,e,this.#C()))}#J(e){if(e===null){this.#e.clearPreference(Vp);return}this.#e.writePreference(Vp,JSON.stringify({left:e.left,top:e.top}))}#L(){let e=this.#e.readPreference(Vp);if(e===null)return null;try{return SE(JSON.parse(e))}catch{return null}}#$(){return this.#e.element.getAttribute("data-launcher-drag")!=="false"&&this.#A().panelMovable}#pe(){return this.#$()&&!this.#H()}#H(){return no(this.#e.element.getBoundingClientRect(),this.#fe())}#fe(){let e=this.#S(),n=this.#g;return n!==null&&n.window===this.#C().height&&Math.abs(e.height-n.room-n.bar)<=1?{...e,height:n.room}:e}#xe(){let e=this.#C();return jl(this.#e.element.getBoundingClientRect(),{left:0,top:0,...e},e)}#w(){return this.#e.element.getAttribute("data-launcher-drag")!=="false"&&this.#A().launcherDraggable}#S(){let e=window.visualViewport,n=e?.width??window.innerWidth,r=e?.height??window.innerHeight,o=getComputedStyle(this.probe),i=bi(o,"padding-left"),s=bi(o,"padding-top");return{left:i,top:s,width:Math.max(0,n-i-bi(o,"padding-right")),height:Math.max(0,r-s-bi(o,"padding-bottom"))}}#C(){let e=document.documentElement;return{width:e.clientWidth||window.innerWidth,height:e.clientHeight||window.innerHeight}}publishVisualViewport(){let e=window.visualViewport;if(e==null)return;let n=this.#C().height;if(Math.abs(e.height-n)<1){this.#e.element.style.removeProperty("--ag-ui-visual-viewport-height"),this.#e.element.style.removeProperty("--ag-ui-visual-viewport-inset-bottom"),this.#e.element.style.removeProperty("--ag-ui-visual-viewport-inset-top");return}this.#e.element.style.setProperty("--ag-ui-visual-viewport-height",`${Math.round(e.height)}px`);let r=n-e.height-e.offsetTop;this.#e.element.style.setProperty("--ag-ui-visual-viewport-inset-bottom",`${Math.max(0,Math.round(r))}px`),this.#e.element.style.setProperty("--ag-ui-visual-viewport-inset-top",`${Math.max(0,Math.round(e.offsetTop))}px`)}#re(){let e=this.#e.launcher.offsetWidth,n=this.#e.launcher.offsetHeight,r=this.#r;if(r!==null)return{left:r.left,top:r.top,width:e,height:n};let o=this.#e.launcher.getBoundingClientRect();return{left:o.left+o.width/2-e/2,top:o.top+o.height/2-n/2,width:e,height:n}}#j(e){this.#r=e,this.#o=null;let n=this.#e.element.getBoundingClientRect(),r=$p(this.#re(),{width:n.width,height:n.height},this.#S(),this.#C());this.#e.element.style.setProperty("--ag-ui-inset",r.hostInset),this.#e.element.style.setProperty("--ag-ui-launcher-inset",r.launcherInset),this.#u=r.corner,this.#e.element.setAttribute("data-expand-corner",`${r.corner.y}-${r.corner.x}`),this.syncResizeAnchor()}#T(e,n){this.#i={left:e,top:n},this.#j({left:e,top:n})}#Q(e,n){this.#T(e,n),this.#ae()}#He(e,n){if(this.#I()){let c=lr(e,this.#M(),vt);return this.#l={left:c.left,top:c.top},this.#X(c),{held:c,launcher:null}}if(!this.#w())return{held:e,launcher:null};if(this.#r===null){let c=this.#re();this.#r={left:c.left,top:c.top}}let r=this.#r,o=lr(e,this.#S(),vt),i=this.#u??this.#m;this.#e.element.style.setProperty("--ag-ui-inset",Zl(i,o,this.#C())),this.#o={left:o.left,top:o.top};let s={...this.#re(),left:r.left+(o.left-n.left),top:r.top+(o.top-n.top)},a={...s,...dn(s,this.#S())};return this.#e.element.style.setProperty("--ag-ui-launcher-inset",gi(o,a,i,this.#C()).launcherInset),{held:o,launcher:a}}#Fe(e,n){let{held:r,launcher:o}=this.#He(e,n);if(this.#I()){this.#J({left:r.left,top:r.top});return}o!==null&&(this.#me(r,o),this.#ae())}#me(e,n){let r=this.#S(),o=this.#C(),i={width:e.right-e.left,height:e.bottom-e.top},{corner:s}=$p(n,i,r,o),a=gi(e,n,s,o);this.#e.element.style.setProperty("--ag-ui-inset",a.hostInset),this.#e.element.style.setProperty("--ag-ui-launcher-inset",a.launcherInset),this.#r={left:n.left,top:n.top},this.#o={left:e.left,top:e.top},this.#u=s,this.#e.element.setAttribute("data-expand-corner",`${s.y}-${s.x}`),this.syncResizeAnchor()}#qe(e){let n=this.#e.element.getBoundingClientRect(),r=lr({left:e.left,top:e.top,right:e.left+n.width,bottom:e.top+n.height},this.#S(),vt),o=this.#re(),i={...o,left:o.left+(r.left-e.left),top:o.top+(r.top-e.top)};this.#me(r,{...i,...dn(i,this.#S())})}#ae(){let e=this.#r;if(e===null)return;let n=this.#o;this.#ee(n===null?e:{...e,panel:n})}#ee(e){this.#i=e,this.#e.writePreference(Bp,JSON.stringify(e))}restoreLauncherPosition(){this.#ge(!0),this.#D()}settleLauncherPosition(){this.#ge(!1),this.#D()}#ge(e){if(this.#I()){this.#V();return}if(!this.#A().launcherDraggable)return;let n=this.#w();if(!n&&this.#r!==null){if(!e&&!this.#xe())return;this.releaseLauncherPosition()}let r=n?this.#i??this.#Re():null;if(r===null){this.#Ge();return}if(this.#oe(r))return;if(r.panel!==void 0){this.#r={left:r.left,top:r.top},this.#qe(r.panel);return}let o=this.#re();this.#j(dn({...o,left:r.left,top:r.top},this.#S()))}#oe(e){let n=this.#e.element,r=this.#S();if(!no(n.getBoundingClientRect(),r))return!1;n.style.removeProperty("--ag-ui-inset");let o=n.getBoundingClientRect(),i=jl(o,r,this.#C()),s=i?kE(r,o):o,a={...this.#re(),left:e.left,top:e.top};return this.#me(s,{...a,...dn(a,r)}),i||n.style.removeProperty("--ag-ui-inset"),!0}#Ge(){let e=this.#e.element,n=e.style.getPropertyValue("--ag-ui-inset"),r=this.#S();if(!no(e.getBoundingClientRect(),this.#fe())){(n===""||n===this.#a)&&(this.#U("--ag-ui-inset",this.#s??""),this.syncResizeAnchor()),this.#a=null;return}(n===this.#s||n===this.#a)&&e.style.removeProperty("--ag-ui-inset");let o=e.getBoundingClientRect(),i=this.#C();e.style.getPropertyValue("--ag-ui-inset")===""&&jl(o,r,i)&&this.#le(o)}#le(e){this.#a=Zl({x:"left",y:"top"},kE(this.#S(),e),this.#C()),this.#e.element.style.setProperty("--ag-ui-inset",this.#a),this.syncResizeAnchor()}#Re(){let e=this.#e.readPreference(Bp);if(e===null)return null;try{let n=JSON.parse(e);if(typeof n!="object"||n===null)return null;let{left:r,top:o,panel:i}=n;if(typeof r!="number"||typeof o!="number")return null;let s=SE(i);return s===null?{left:r,top:o}:{left:r,top:o,panel:s}}catch{return null}}releaseLauncherPosition(){this.#l!==null&&!(this.#I()&&this.#$())&&(this.#l=null,this.#e.element.style.removeProperty("--ag-ui-inset")),!this.#w()&&this.#Be()}#Be(){this.#r=null,this.#o=null,this.#u=null,this.#s=null,this.#a=null,this.#e.element.style.removeProperty("--ag-ui-inset"),this.#e.element.style.removeProperty("--ag-ui-launcher-inset"),this.#e.element.removeAttribute("data-expand-corner")}#Ee(e,n){if(n=this.#y(n),this.#I()&&this.#l===null){let r=this.#e.element.getBoundingClientRect();return n={left:e.x===this.#m.x?r.left:n.left,right:e.x===this.#m.x?r.right:n.right,top:e.y===this.#m.y?r.top:n.top,bottom:e.y===this.#m.y?r.bottom:n.bottom},this.#O({width:n.right-n.left,height:n.bottom-n.top}),n}if(this.#O({width:n.right-n.left,height:n.bottom-n.top}),this.#I()&&(this.#l={left:n.left,top:n.top}),e.x===this.#m.x||e.y===this.#m.y){let r=this.#m,o=Zl(r,n,this.#C());if(this.#e.element.style.setProperty("--ag-ui-inset",o),this.#s=this.#r===null&&!this.#I()?o:null,this.#r!==null){let i=this.#e.launcher.offsetWidth;this.#r={left:r.x==="left"?n.left:n.right-i,top:r.y==="top"?n.top:n.bottom-i}}}if(this.#o!==null&&!this.#I()){let r=this.#e.element.getBoundingClientRect();this.#o={left:r.left,top:r.top}}return n}#Ye(e,n){let r=this.#Ee(e,n);this.#e.element.style.getPropertyValue("--ag-ui-inset")===this.#a&&(this.#s=this.#a,this.#a=null),this.#P({width:r.right-r.left,height:r.bottom-r.top}),this.#ae(),this.#l!==null&&this.#J(this.#l),this.syncResizeAnchor()}#Ie(){let e=`${this.#m.y==="top"?"bottom":"top"}-${this.#m.x==="left"?"right":"left"}`;for(let[n,r]of this.#E){let o=n===e;r.tabIndex=o?0:-1,o?r.removeAttribute("aria-hidden"):r.setAttribute("aria-hidden","true")}}#ce(){let e=this.#e.element.getAttribute("placement");return e===null||e===""?"floating":e}#P(e){this.#Ce(this.#ce(),{...this.#Te(),...e})}#Ce(e,n){let r={...this.#ve()};if(n===null?delete r[e]:r[e]=n,Object.keys(r).length===0){this.#e.clearPreference(Fp);return}let o={v:2,placements:r};this.#e.writePreference(Fp,JSON.stringify(o))}#Te(){return this.#ve()[this.#ce()]??{}}#ve(){let e=this.#e.readPreference(Fp);if(e===null)return{};try{let n=JSON.parse(e);if(typeof n!="object"||n===null)return{};let r=n;return r.v===2&&typeof r.placements=="object"&&r.placements!==null?r.placements:{floating:n}}catch{return{}}}};var ql=class{element;#e;#t=null;constructor(e){this.element=document.createElement("div"),this.element.className="parent-breadcrumb",this.element.setAttribute("part","parent-breadcrumb"),this.element.hidden=!0,this.#e=document.createElement("button"),this.#e.type="button",this.#e.className="parent-breadcrumb-link",this.#e.setAttribute("part","parent-breadcrumb-link"),this.#e.addEventListener("click",()=>{this.#t!==null&&e(this.#t)}),this.element.append(this.#e)}show(e,n,r){let o=e.find(s=>s.threadId===n)?.parent??null;if(this.#t=o,this.element.hidden=o===null,o===null){this.#e.textContent="";return}let i=e.find(s=>s.threadId===o.threadId)?.title;this.#e.textContent=i===void 0?r.parentThreadUnlisted:G(r.parentThread,{title:i})}};var Yl=class{element;receipt;constructor(e,n){this.receipt=e,this.element=document.createElement("button"),this.element.type="button",this.element.className="child-session-link",this.element.setAttribute("part","child-session-link"),this.element.setAttribute("data-thread-id",e.threadId),this.element.setAttribute("data-agent-id",e.agentId),this.element.addEventListener("click",()=>n(this.receipt))}update(e,n){let r=n==="waiting";n===null?this.element.removeAttribute("data-status"):this.element.setAttribute("data-status",n),this.element.textContent=G(r?e.childSessionNeedsYou:e.childSessionOpen,{agent:this.receipt.agentId})}};var yO="start_session";function AE(t,e){if(t!==yO)return null;let n;try{n=JSON.parse(e)}catch{return null}if(typeof n!="object"||n===null)return null;let{agent_id:r,thread_id:o}=n;return typeof r!="string"||typeof o!="string"||o===""?null:{agentId:r,threadId:o}}var Kl=class{#e;#t;#n=new Set;#r=[];#o=new Set;constructor(e){this.#e=e,this.#t=new ql(n=>this.#a(n.scope,n.threadId)),e.element.addEventListener("click",n=>this.#s(n))}get breadcrumb(){return this.#t.element}attach(e,n){let r=AE(e.element.getAttribute("data-tool-name"),n);if(r===null)return;let o=new Yl(r,i=>this.#a(i.agentId,i.threadId));this.#i(o),e.subagentSlot.appendChild(o.element),this.#n.add(o)}listed(e){this.#r=e.map(n=>n.parent!==void 0&&this.#o.has(n.parent.threadId)?wO(n):n),this.relocalize()}status(e){return this.#r.find(n=>n.threadId===e)?.status??null}deleted(e){this.#o.add(e),this.listed(this.#r)}shown(){this.#t.show(this.#r,this.#e.activeThread(),this.#e.strings())}relocalize(){let e=this.#e.transcript();for(let n of this.#n)e.contains(n.element)?this.#i(n):this.#n.delete(n);this.shown()}#i(e){let n=this.#r.find(r=>r.threadId===e.receipt.threadId);e.update(this.#e.strings(),n?.status??null)}#s(e){let n=e.composedPath()[0],r=n instanceof Element?n.closest(".child-report-link"):null;r!==null&&this.#a(r.getAttribute("data-agent-id")||null,String(r.getAttribute("data-thread-id")))}#a(e,n){let r=new CustomEvent(Ir,{detail:{agentId:e,threadId:n},bubbles:!0,composed:!0,cancelable:!0});this.#e.element.dispatchEvent(r)&&this.#e.open(n)}};function wO(t){let{parent:e,...n}=t;return n}var Xl=class{region=document.createElement("div");#e=null;mount(){this.region.className="sr-only",this.region.setAttribute("role","status"),this.region.setAttribute("aria-live","polite"),this.region.setAttribute("aria-atomic","true")}announce(e){this.#e!==null&&clearTimeout(this.#e),this.region.textContent=e,this.#e=setTimeout(()=>{this.#e=null,this.region.textContent=""},Zm)}dispose(){this.#e!==null&&(clearTimeout(this.#e),this.#e=null)}};function ro(t,e,n,r){let o=document.createElement("div");o.className=`run-notice run-notice--${n}`,o.setAttribute("part",`run-notice run-notice-${n}`),o.setAttribute("role","status");let i=document.createElement("span");i.className="run-notice-icon",i.setAttribute("part","run-notice-icon"),i.textContent=t,i.setAttribute("aria-hidden","true");let s=document.createElement("span");if(s.className="run-notice-text",s.setAttribute("part","run-notice-text"),s.textContent=e,o.append(i,s),r!==void 0){let a=document.createElement("button");a.type="button",a.className="run-notice-undo",a.setAttribute("part","run-notice-undo"),a.textContent=r.label,a.addEventListener("click",()=>{a.disabled=!0,r.onActivate()}),o.append(a)}return o}var xO=8e3,EO=new Set(["not_running","no_task","no_run"]),TO=new Set(["not_live_here","remote"]),_O=new Set([Oe.FINISHED,Oe.FAILED,Oe.CANCELLED,Oe.UNFINISHED]),Ql=class{element;get agent(){return this.#o}#e;#t;#n;#r=new Map;#o=null;#i;#s;#a;#l;#c;#d;#p;#h;#g;#u;#m;#v=null;#b=null;#E=!1;#y=null;#x=null;constructor(e=xe,n=null){this.#i=e,this.#s=n,this.element=document.createElement("div"),this.element.className="subagent",this.element.setAttribute("part","subagent"),this.#e=document.createElement("button"),this.#e.type="button",this.#e.className="subagent-row",this.#e.setAttribute("part","subagent-row"),this.#e.setAttribute("aria-expanded","false"),this.#e.disabled=!0;let r=document.createElement("span");r.className="subagent-icon",r.setAttribute("part","subagent-icon"),r.setAttribute("aria-hidden","true"),this.#t=document.createElement("span"),this.#t.className="subagent-status",this.#t.setAttribute("part","subagent-status"),this.#t.textContent=e.subAgentWorking,this.#e.append(r,this.#t),this.#n=document.createElement("div"),this.#n.className="subagent-steps",this.#n.setAttribute("part","subagent-steps"),this.#n.setAttribute("role","list"),this.#n.setAttribute("aria-label",e.subAgentSteps),this.#n.hidden=!0,this.#e.addEventListener("click",()=>{this.#I(this.#e.getAttribute("aria-expanded")!=="true")}),this.#a=document.createElement("div"),this.#a.className="subagent-controls",this.#a.setAttribute("part","subagent-controls"),this.#a.setAttribute("role","group"),this.#a.setAttribute("aria-label",e.subAgentControls),this.#a.hidden=!0,this.#l=document.createElement("p"),this.#l.className="subagent-question",this.#l.setAttribute("part","subagent-question"),this.#l.hidden=!0;let o=document.createElement("div");o.className="subagent-actions",o.setAttribute("part","subagent-actions"),this.#c=Jl("subagent-steer",e.subAgentSteer),this.#d=Jl("subagent-answer",e.subAgentAnswer),this.#p=Jl("subagent-cancel",e.subAgentCancelTask),this.#c.setAttribute("part","subagent-steer"),this.#d.setAttribute("part","subagent-answer"),this.#p.setAttribute("part","subagent-cancel"),this.#c.setAttribute("aria-expanded","false"),this.#d.setAttribute("aria-expanded","false"),o.append(this.#c,this.#d,this.#p),this.#h=document.createElement("form"),this.#h.className="subagent-reply",this.#h.setAttribute("part","subagent-reply"),this.#h.hidden=!0,this.#g=document.createElement("input"),this.#g.type="text",this.#g.className="subagent-reply-input",this.#g.setAttribute("part","subagent-reply-input"),this.#g.maxLength=xO,this.#u=Jl("subagent-reply-send",e.subAgentSend),this.#u.setAttribute("part","subagent-reply-send"),this.#u.type="submit",this.#h.append(this.#g,this.#u),this.#m=document.createElement("p"),this.#m.className="subagent-control-error",this.#m.setAttribute("part","subagent-control-error"),this.#m.setAttribute("role","alert"),this.#m.hidden=!0,this.#a.append(this.#l,o,this.#h,this.#m),this.#c.addEventListener("click",()=>this.#D({kind:"steer"})),this.#d.addEventListener("click",()=>{let i=this.#b;i!==null&&this.#D({kind:"answer",questionId:i.id})}),this.#p.addEventListener("click",()=>{let i=this.#y==="requested";this.#O(this.#p,{kind:"cancel",force:i})}),this.#h.addEventListener("submit",i=>{i.preventDefault(),this.#U()}),this.element.append(this.#e,this.#a,this.#n)}report(e){this.element.setAttribute("data-phase",e.phase),e.agent!==null&&(this.#o=e.agent,this.element.setAttribute("data-agent",e.agent)),e.status!==null&&(this.#t.textContent=e.status),e.tool!==null&&this.#f(e.tool),e.task!==null&&this.#k(e.phase,e.task),_O.has(e.phase)&&(this.element.removeAttribute("data-awaiting-answer"),this.#E=!0,this.#b=null),this.#R()}#k(e,n){this.element.setAttribute("data-task-id",n.taskId),this.#v=n.taskId,n.source!==null&&this.element.setAttribute("data-source",n.source),e===Oe.BACKGROUNDED?this.element.setAttribute("data-background",n.reason??""):e===Oe.QUESTION?(this.element.setAttribute("data-awaiting-answer",""),this.#b=n.questionId===null?null:{id:n.questionId,text:n.question}):e===Oe.ANSWERED?(this.element.removeAttribute("data-awaiting-answer"),this.#b=null):e===Oe.CANCEL_REQUESTED?(this.#y=n.forced===!0?"forced":"requested",this.element.setAttribute("data-cancel",this.#y)):e===Oe.RETRIED&&n.attempt!==null&&this.element.setAttribute("data-attempt",String(n.attempt))}#f(e){let n=this.#r.get(e.toolCallId)??this.#_(e);if(e.ok===null){n.removeAttribute("data-ok");return}n.setAttribute("data-ok",String(e.ok))}#_(e){let n=document.createElement("div");n.className="subagent-step",n.setAttribute("part","subagent-step"),n.setAttribute("role","listitem"),n.setAttribute("data-tool-call-id",e.toolCallId);let r=document.createElement("span");r.className="subagent-step-icon",r.setAttribute("part","subagent-step-icon"),r.setAttribute("aria-hidden","true");let o=document.createElement("span");return o.className="subagent-step-name",o.setAttribute("part","subagent-step-name"),o.textContent=e.name,n.append(r,o),this.#n.appendChild(n),this.#r.set(e.toolCallId,n),this.#e.disabled=!1,n}#R(){let e=this.#s?.available()&&this.#v!==null&&!this.#E;this.#a.hidden=!e;let n=this.#b;this.#d.hidden=n===null,e&&n!==null?this.element.setAttribute("data-answerable",n.id):this.element.removeAttribute("data-answerable"),this.#l.hidden=n?.text==null,this.#l.textContent=n?.text??"";let r=this.#y;this.#p.hidden=r==="forced",this.#p.textContent=r==="requested"?this.#i.subAgentForceCancel:this.#i.subAgentCancelTask,(!e||this.#x?.kind==="answer"&&this.#x.questionId!==n?.id)&&this.#G()}#D(e){if(this.#x?.kind===e.kind){this.#G();return}this.#x=e,this.#h.hidden=!1,this.#h.setAttribute("data-mode",e.kind);let n=e.kind==="steer"?this.#i.subAgentSteerPlaceholder:this.#i.subAgentAnswerPlaceholder;this.#g.placeholder=n,this.#g.setAttribute("aria-label",n),this.#c.setAttribute("aria-expanded",String(e.kind==="steer")),this.#d.setAttribute("aria-expanded",String(e.kind==="answer")),this.#g.focus()}#G(){this.#x=null,this.#h.hidden=!0,this.#h.removeAttribute("data-mode"),this.#c.setAttribute("aria-expanded","false"),this.#d.setAttribute("aria-expanded","false")}async#U(){let e=this.#g.value,n=this.#x;if(n===null||e.trim()==="")return;let r=n.kind==="steer"?{kind:"steer",message:e}:{kind:"answer",questionId:n.questionId,answer:e};await this.#O(this.#u,r)&&(this.#g.value="",this.#G())}async#O(e,n){let r=this.#v;if(this.#s===null||r===null)return!1;e.disabled=!0,this.#m.hidden=!0;let o=await this.#s.send(r,n);return e.disabled=!1,o.ok?!0:(this.#m.textContent=this.#A(o.status,o.reason),this.#m.hidden=!1,!1)}#A(e,n){return n!==null&&EO.has(n)?this.#i.subAgentControlFinished:n==="not_waiting"?this.#i.subAgentControlNotWaiting:n!==null&&TO.has(n)||n===null&&(e===404||e===405)?this.#i.subAgentControlUnavailable:this.#i.subAgentControlFailed}#I(e){this.#n.hidden=!e,this.#e.setAttribute("aria-expanded",String(e))}};function Jl(t,e){let n=document.createElement("button");return n.type="button",n.className=t,n.textContent=e,n}var SO=Object.values(Oe);function jp(t){return typeof t!="object"||t===null||Array.isArray(t)?null:t}function It(t){return typeof t=="string"&&t!==""?t:null}function kO(t){let e=jp(t);if(e===null)return null;let n=It(e.toolCallId),r=It(e.name),o=e.ok;return n===null||r===null||o!==null&&typeof o!="boolean"?null:{toolCallId:n,name:r,ok:o}}function AO(t){let e=jp(t),n=e===null?null:It(e.taskId);if(e===null||n===null)return null;let r=e.forced,o=e.attempt,i=e.source;return{taskId:n,reason:It(e.reason),questionId:It(e.questionId),forced:typeof r=="boolean"?r:null,attempt:Number.isInteger(o)?o:null,message:It(e.message),question:It(e.question),answer:It(e.answer),source:i==="user"||i==="model"?i:null,truncated:e.truncated===!0}}function RE(t){let e=jp(t);if(e===null)return null;let n=It(e.delegationId),r=e.phase;return n===null||typeof r!="string"||!SO.includes(r)?null:{delegationId:n,phase:r,agent:It(e.agent),status:It(e.status),tool:kO(e.tool),task:AO(e.task)}}var ec=class{#e;#t=new Map;#n=new Map;constructor(e){this.#e=e}report(e){let n=RE(e);n!==null&&this.#s(n)}start(e,n,r){r!==null&&(this.#n.set(e,r),this.#s({delegationId:r,agent:n===""?null:n,phase:Oe.STARTED,status:G(this.#e.strings().subAgentDelegatedTo,{agent:n}),tool:null,task:null}))}finish(e){this.#r(e,Oe.FINISHED,null)}fail(e,n,r=null){let o=r===null?void 0:pm.get(r),i=n===""?this.#e.strings().subAgentFailed:n;if(o===void 0){this.#r(e,Oe.FAILED,i);return}this.#r(e,o,null,i)}clear(){this.#t.clear(),this.#n.clear()}#r(e,n,r,o=null){let i=this.#n.get(e);if(i===void 0)return;let s=this.#t.get(i)?.agent??null;this.#s({delegationId:i,agent:s,phase:n,status:r??this.#o(n,s,o),tool:null,task:null})}#o(e,n,r){let o=this.#e.strings();if(n===null)return r??o.subAgentWorking;let i=e===Oe.CANCELLED?o.subAgentCancelled:e===Oe.UNFINISHED?o.subAgentUnfinished:o.subAgentFinished;return G(i,{agent:n})}#i(){let e=this.#e.threadId();return{available:()=>this.#e.controls()!==null,send:async(n,r)=>{let o=this.#e.controls();return o===null?{ok:!1,status:0,reason:null}:o.send(e,n,r)}}}#s(e){let n=this.#e.card(e.delegationId);if(n===void 0)return;let r=this.#t.get(e.delegationId);r===void 0&&(r=new Ql(this.#e.strings(),this.#i()),this.#t.set(e.delegationId,r),n.subagentSlot.appendChild(r.element)),r.report(e),this.#e.follow()}};function RO(t){return{[ie.PENDING]:t.toolRunning,[ie.DEFERRED]:t.toolDeferred,[ie.DONE]:t.toolDone,[ie.ERROR]:t.toolError,[ie.DECLINED]:t.toolDeclined,[ie.INTERRUPTED]:t.toolInterrupted}}function IO(t){return{[ie.DONE]:t.resultLabel,[ie.ERROR]:t.errorLabel,[ie.DECLINED]:t.declinedLabel,[ie.INTERRUPTED]:t.interruptedLabel}}function CO(t){return new Map([["reviewer",t.answeredByReviewer],["routine",t.answeredByRoutine]])}function NO(t){let e=IE(t);return e===void 0?t:JSON.stringify(e,null,2)}function IE(t){try{return JSON.parse(t)}catch{return}}var yi=class{element;approvalSlot;subagentSlot;#e;#t;#n;#r;#o;#i;args;#s;#a;#l=!1;constructor(e,n,r,o=xe,i={}){this.#i=o,this.args=n,this.#s=e,this.#a=i.formatPayload??null,this.element=document.createElement("div"),this.element.className="tool-call",this.element.setAttribute("data-tool-name",e),this.element.setAttribute("data-expanded","false");let s=document.createElement("div");s.className="tool-call-head",s.setAttribute("part","tool-card-head");let a=document.createElement("span");a.className="tool-call-icon",a.setAttribute("part","tool-card-icon"),a.setAttribute("aria-hidden","true");let c=document.createElement("span");c.className="tool-call-name",c.setAttribute("part","tool-card-name"),c.textContent=r??e,this.#e=document.createElement("span"),this.#e.className="tool-call-status",this.#d(ie.PENDING),this.#t=document.createElement("span"),this.#t.className="tool-call-decision",this.#t.setAttribute("part","tool-card-decision"),this.#t.hidden=!0,s.append(a,c,this.#e,this.#t);let l=this.#h("args",o.argumentsLabel);this.#p(l,{kind:"arguments",toolName:e,args:n},n,JSON.stringify(n,null,2),i.display);let d=Object.keys(n).length>0;l.root.hidden=!d,this.element.toggleAttribute("data-has-args",d);let u=this.#h("result",o.resultLabel);this.#r=u,this.#o=u.label,u.root.hidden=!0,this.#n=document.createElement("button"),this.#n.type="button",this.#n.className="tool-call-toggle",this.#n.setAttribute("part","tool-card-toggle"),this.#n.setAttribute("aria-expanded","false"),this.#n.textContent=o.details,this.#n.addEventListener("click",()=>this.#u(!this.#g()));let p=document.createElement("div");p.className="tool-call-body",p.setAttribute("part","tool-card-body"),p.append(l.root,u.root),this.approvalSlot=document.createElement("div"),this.approvalSlot.className="tool-call-approval",this.approvalSlot.setAttribute("part","tool-card-approval"),this.subagentSlot=document.createElement("div"),this.subagentSlot.className="tool-call-subagent",this.subagentSlot.setAttribute("part","tool-card-subagent");let f=gl(i.metadata,o);this.element.append(s,...f===null?[]:[f],this.subagentSlot,this.#n,p,this.approvalSlot)}mark(e){this.#l||this.#d(e)}setAsking(e){this.element.toggleAttribute("data-asking",e)}recordDecision(e){this.element.setAttribute("data-decision",e),this.#t.textContent=e==="approved"?this.#i.decisionApproved:this.#i.decisionDeclined,this.#t.hidden=!1}#c(e){if(typeof e!="string")return;let n=e.indexOf(":"),r=e.slice(0,n),o=n<0?void 0:CO(this.#i).get(r);if(o===void 0)return;this.element.setAttribute("data-answered-by",r);let i=document.createElement("span");i.className="tool-call-answered-by",i.setAttribute("part","tool-card-answered-by"),i.textContent=o,this.#t.after(i)}get settled(){return this.#l}settle(e,n,r){this.#l||(this.#l=!0,this.#d(e),this.#c(r),n.trim()!==""&&(this.#o.textContent=IO(this.#i)[e],this.#p(this.#r,{kind:"result",toolName:this.#s,status:e,text:n},IE(n),NO(n)),this.#r.root.hidden=!1,this.element.setAttribute("data-has-result","")))}#d(e){this.element.setAttribute("data-status",e),this.element.setAttribute("part",`tool-card tool-card-${e}`),this.#e.setAttribute("part",`tool-card-status tool-card-status-${e}`),this.#e.textContent=RO(this.#i)[e]}#p(e,n,r,o,i={}){let{body:s}=e,a=this.#a===null?null:this.#a(n);if(a!==null){if(s.setAttribute("data-formatted","true"),typeof a=="string"){s.textContent=a;return}s.replaceChildren(a);return}let c=bl(r,this.#i,i);if(c===null){s.textContent=o;return}let l=()=>{s.setAttribute("data-formatted","true"),s.replaceChildren(c)};l();let d=document.createElement("button");d.type="button",d.className="tool-call-raw-toggle",d.setAttribute("part","tool-card-raw-toggle"),d.setAttribute("aria-pressed","false"),d.textContent=this.#i.toolPayloadViewRaw,d.addEventListener("click",()=>{let u=d.getAttribute("aria-pressed")!=="true";if(d.setAttribute("aria-pressed",String(u)),d.textContent=u?this.#i.toolPayloadHideRaw:this.#i.toolPayloadViewRaw,u){s.removeAttribute("data-formatted"),s.textContent=o;return}l()}),e.head.append(d)}#h(e,n){let r=document.createElement("div");r.className=`tool-call-section tool-call-section--${e}`,r.setAttribute("part",`tool-card-section tool-card-${e}-section`);let o=document.createElement("div");o.className="tool-call-section-head",o.setAttribute("part","tool-card-section-head");let i=document.createElement("span");i.className="tool-call-section-label",i.setAttribute("part",`tool-card-section-label tool-card-${e}-label`),i.textContent=n,o.append(i);let s=document.createElement("pre");return s.className=`tool-call-${e}`,s.setAttribute("part",`tool-card-${e}`),r.append(o,s),{root:r,head:o,label:i,body:s}}#g(){return this.element.getAttribute("data-expanded")==="true"}#u(e){this.element.setAttribute("data-expanded",String(e)),this.#n.setAttribute("aria-expanded",String(e))}};var nc=class{#e;#t;constructor(e,n){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n}list(){return this.#o(this.#e,{method:"GET"},e=>{let{routines:n,grantable:r}=e??{};return Array.isArray(n)?{routines:n.map(tc).filter(o=>o!==null),grantable:Array.isArray(r)?CE(r):[]}:null})}create(e){return this.#r(this.#e,"POST",e,tc)}update(e,n){return this.#r(this.#n(e),"PUT",n,tc)}setEnabled(e,n){return this.#r(this.#n(e),"PATCH",{enabled:n},tc)}runNow(e){return this.#r(`${this.#n(e)}run/`,"POST",{},n=>{let r=n?.threadId;return typeof r=="string"?r:null})}runs(e){return this.#o(`${this.#n(e)}runs/`,{method:"GET"},n=>{let r=n?.runs;return Array.isArray(r)?r.map(o=>{let{threadId:i,state:s}=o??{};return{threadId:typeof i=="string"?i:null,state:typeof s=="string"?s:null}}):null})}#n(e){return`${this.#e}${encodeURIComponent(e)}/`}#r(e,n,r,o){let i={method:n,headers:{"Content-Type":"application/json"},body:JSON.stringify(r)};return this.#o(e,i,o)}async#o(e,n,r){let o;try{o=await this.#t(e,n)}catch{return{ok:!1,status:0,message:null,destructive:[]}}let i=await o.json().catch(()=>null);if(o.ok){let c=r(i);if(c!==null)return{ok:!0,value:c}}let{error:s,destructive:a}=i??{};return{ok:!1,status:o.status,message:typeof s=="string"?s:null,destructive:Array.isArray(a)?a.filter(c=>typeof c=="string"):[]}}};function CE(t){let e=[];for(let n of t){let{name:r,destructive:o}=n??{};typeof r=="string"&&e.push({name:r,destructive:o===!0})}return e}function OO(t){let e=t??{},{kind:n,weekdays:r,at:o}=e,i=e.every_hours;if(n==="weekly"&&Array.isArray(r)&&typeof o=="string"){let s=r.filter(a=>Number.isInteger(a));return{kind:n,weekdays:s,at:o}}return n==="interval"&&typeof i=="number"?{kind:n,every_hours:i}:null}function tc(t){let e=t??{},{id:n,name:r,prompt:o,timezone:i,pausedReason:s,nextFireAt:a,lastThreadId:c}=e,l=OO(e.schedule);if(typeof n!="string"||typeof r!="string"||typeof o!="string"||typeof i!="string"||l===null)return null;let d=e.preapprovedTools;return{id:n,name:r,prompt:o,schedule:l,timezone:i,enabled:e.enabled!==!1,pausedReason:typeof s=="string"?s:"",nextFireAt:typeof a=="string"?a:null,preapprovedTools:Array.isArray(d)?CE(d):[],lastThreadId:typeof c=="string"?c:null}}function Zp(t,e,n,r){let o=document.createElement("slot");o.name=t,o.append(...n);let i=new WeakSet,s=a=>{let c=a===void 0?o.assignedElements():[...a.children].filter(l=>l.slot===t);for(let l of c)i.has(l)||(i.add(l),l.value=e)};return o.addEventListener("slotchange",()=>s()),{slot:o,bind:s,value:()=>{let[a]=o.assignedElements();return a===void 0?r():String(a.value)}}}function OE(t,e,n){let[r="",o=""]=t.split(":"),i=document.createElement("div");i.className="routine-time",i.setAttribute("part","routine-time"),i.setAttribute("role","group"),i.setAttribute("aria-labelledby",e);let s=NE("hour",n.routineHour),a=NE("minute",n.routineMinute);Wp(s,1,24,r),Wp(a,5,60,o);let c=document.createElement("span");return c.className="routine-time-colon",c.setAttribute("aria-hidden","true"),c.textContent=":",i.append(s,c,a),{element:i,value:()=>`${s.value}:${a.value}`,useStep:l=>{let d=Number(l);Number.isInteger(d)&&d>=1&&d<=30&&Wp(a,d,60,a.value)}}}function NE(t,e){let n=document.createElement("select");return n.id=`routine-field-at-${t}`,n.setAttribute("aria-label",e),n}function Wp(t,e,n,r){let o=[];for(let i=0;i<n;i+=e)o.push(String(i).padStart(2,"0"));o.includes(r)||(o.push(r),o.sort()),t.replaceChildren(...o.map(i=>MO(i))),t.value=r}function MO(t){let e=document.createElement("option");return e.value=t,e.textContent=t,e}function ME(t){let e=Intl.DateTimeFormat().resolvedOptions().timeZone,n=document.createElement("input");n.type="text",n.autocomplete="off",n.spellcheck=!1,n.value=t===""?e:t;let r=document.createElement("datalist");r.id="routine-zones";let o=new Set([...Intl.supportedValuesOf("timeZone"),n.value,e]);return r.append(...[...o].sort().map(i=>PO(i))),n.setAttribute("list",r.id),{input:n,list:r}}function PO(t){let e=document.createElement("option");return e.value=t,e.textContent=t,e}var qp=Date.UTC(2024,0,1),LO=864e5;function rc(t,e){return new Intl.DateTimeFormat(e,{weekday:"short",timeZone:"UTC"}).format(qp+t*LO)}function PE(t,e,n,r,o=null){let i=document.createElement("form");i.className="skill-form routine-form",i.setAttribute("part","routine-form"),i.noValidate=!0,i.addEventListener("submit",ue=>{ue.preventDefault(),r()});let s=document.createElement("div");s.className="skill-form-error",s.setAttribute("role","alert"),s.hidden=!0;let a=(ue,se,De,mt,go=De)=>{let Nn=document.createElement("div");Nn.className="skill-field",Nn.dataset.field=ue;let wr=document.createElement("label");if(wr.className="skill-field-label",wr.textContent=se,De.id=`routine-field-${ue}`,wr.htmlFor=De.id,Nn.append(wr,go),mt!==void 0){let vo=document.createElement("div");vo.className="skill-field-hint",vo.textContent=mt,Nn.append(vo)}return Nn},c=(ue,se)=>{let De=document.createElement("input");return De.type=ue,De.autocomplete="off",De.value=se,De},l=c("text",t.name),d=document.createElement("textarea");d.rows=4,d.value=t.prompt;let u=document.createElement("fieldset");u.className="skill-field routine-when";let p=document.createElement("legend");p.className="skill-field-label",p.textContent=n.routineSchedule;let f=document.createElement("div");f.className="routine-kinds";let g=(ue,se)=>{let De=document.createElement("label"),mt=c("radio",ue);return mt.name="routine-kind",mt.checked=t.schedule.kind===ue,mt.addEventListener("change",U),De.append(mt,se),f.append(De),mt},m=g("weekly",n.routineWeekly);g("interval",n.routineInterval);let v=document.createElement("div");v.className="routine-weekly";let T=document.createElement("div");T.className="routine-days";let w=t.schedule.kind==="weekly"?t.schedule.weekdays:[0,1,2,3,4],P=[0,1,2,3,4,5,6].map(ue=>{let se=document.createElement("label");se.className="routine-day",se.setAttribute("part","routine-day");let De=c("checkbox",String(ue));return De.checked=w.includes(ue),se.append(De,rc(ue)),T.append(se),De}),F=t.schedule.kind==="weekly"?t.schedule.at:"09:00",y=document.createElement("span");y.className="skill-field-label",y.id="routine-label-at",y.textContent=n.routineAt;let E=OE(F,y.id,n),k=Zp("routine-time",F,[E.element],E.value),b=document.createElement("div");b.className="skill-field",b.dataset.field="at",b.append(y,k.slot),v.append(T,b);let _=c("number",String(t.schedule.kind==="interval"?t.schedule.every_hours:24));_.min="1",_.max="8784";let A=a("every",n.routineEvery,_);A.classList.add("routine-interval");let N=ME(t.timezone),D=Zp("routine-timezone",N.input.value,[N.input,N.list],()=>N.input.value);u.append(p,f,v,A,a("timezone",n.routineTimezone,N.input,void 0,D.slot));function U(){v.hidden=!m.checked,A.hidden=m.checked}U();let V=ue=>{E.useStep(ue.getAttribute("data-routine-minute-step")),k.bind(ue),D.bind(ue)};o!==null?V(o):queueMicrotask(()=>{let ue=i.getRootNode();ue instanceof ShadowRoot&&V(ue.host)});let ne=document.createElement("fieldset");ne.className="skill-field routine-tools",ne.setAttribute("part","routine-tools");let Z=document.createElement("legend");Z.className="skill-field-label",Z.textContent=n.routineTools;let ve=document.createElement("div");ve.className="skill-field-hint",ve.textContent=e.length===0?n.routineNoTools:n.routineToolsHint,ne.append(Z,ve);let Fe=new Set(t.preapprovedTools),ft=new Set(t.confirmDestructive);for(let ue of e)ne.append(zO(ue,Fe,ft,n));return i.append(s,a("name",n.routineName,l),a("prompt",n.routinePrompt,d,n.routinePromptHint),u,ne),{form:i,read:()=>{let ue=e.map(se=>se.name).filter(se=>Fe.has(se));return{name:l.value,prompt:d.value,schedule:m.checked?{kind:"weekly",weekdays:P.flatMap((se,De)=>se.checked?[De]:[]),at:k.value()}:{kind:"interval",every_hours:Number(_.value)},timezone:D.value(),enabled:t.enabled,preapprovedTools:ue,confirmDestructive:e.filter(se=>se.destructive&&Fe.has(se.name)).map(se=>se.name)}},showError:ue=>{s.textContent=ue,s.hidden=!1,s.scrollIntoView({block:"nearest"})}}}function zO(t,e,n,r){let o=document.createElement("div");o.className="routine-tool",o.setAttribute("part","routine-tool");let i=document.createElement("label");i.className="skill-switch";let s=document.createElement("span"),a=document.createElement("code");if(a.textContent=t.name,s.append(a),t.destructive){let g=document.createElement("span");g.className="routine-destructive",g.setAttribute("part","routine-destructive"),g.textContent=r.routineDestructive,s.append(g)}let c=document.createElement("input");c.type="checkbox",c.name=t.name,c.checked=e.has(t.name),i.append(s,c),o.append(i);let l=document.createElement("div");l.className="routine-confirm",l.setAttribute("role","alertdialog"),l.hidden=!0;let d=document.createElement("p"),u=G(r.routineGrantDestructive,{name:t.name});d.textContent=u;let p=document.createElement("button");p.type="button",p.className="skill-editor-btn skill-editor-btn--danger",p.textContent=r.routineGrant;let f=document.createElement("button");return f.type="button",f.className="skill-editor-btn skill-editor-btn--ghost",f.textContent=r.cancel,l.append(d,p,f),l.setAttribute("aria-label",u),o.append(l),c.addEventListener("change",()=>{if(!c.checked){e.delete(t.name),n.delete(t.name),l.hidden=!0;return}if(t.destructive&&!n.has(t.name)){c.checked=!1,l.hidden=!1,p.focus();return}e.add(t.name)}),p.addEventListener("click",()=>{n.add(t.name),e.add(t.name),c.checked=!0,l.hidden=!0,c.focus()}),f.addEventListener("click",()=>{l.hidden=!0,c.focus()}),o}function LE(t,e,n,r=Intl.DateTimeFormat().resolvedOptions().timeZone,o){if(t.kind==="interval")return t.every_hours===1?n.routineHourly:G(n.routineEveryHours,{n:t.every_hours});let i=/^(\d{1,2}):(\d{2})$/.exec(t.at),s=i===null?0:Number(i[1])*60+Number(i[2]),a=new Intl.DateTimeFormat(o,{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).format(qp+s*6e4),c=[...new Set(t.weekdays)].sort((u,p)=>u-p),l=c.join(","),d;if(l==="0,1,2,3,4,5,6")d=G(n.routineDaily,{time:a});else if(l==="0,1,2,3,4")d=G(n.routineWeekdays,{time:a});else{let u=new Intl.ListFormat(o,{style:"long"}).format(c.map(p=>rc(p,o)));d=G(n.routineOnDays,{days:u,time:a})}return e===r?d:G(n.routineInZone,{schedule:d,zone:e})}var oc=class{#e;#t=[];#n=[];#r=new Map;#o="closed";#i=0;#s=null;#a=!1;constructor(e){this.#e=e}get isOpen(){return this.#o!=="closed"}get atRoot(){return this.#o!=="edit"}refresh(){this.#o==="list"&&this.#a&&this.#d()}open(e){this.#l(e),this.#c(!1)}openFromConversation(e){this.#l(e),this.#c(!0)}back(){if(this.#o==="edit"){this.#o="list",this.#d();return}this.#e.onClose()}reset(){this.#i+=1,this.#t=[],this.#n=[],this.#r=new Map,this.#s=null,this.#a=!1,this.#o="closed"}#l(e){this.reset(),this.#s=e,this.#o="list"}async#c(e){let n=this.#i,r=this.#s,o=await r.list();if(n!==this.#i)return;if(!o.ok){let s=this.#e.strings(),a=document.createElement("p");a.className="skill-editor-unavailable",a.setAttribute("role","alert"),a.textContent=s.routinesUnavailable,this.#e.view.show({title:s.routines,body:[a]});return}this.#t=o.value.routines,this.#n=o.value.grantable,this.#a=!0;let i=e?this.#e.fromConversation():null;i===null?this.#d():this.#h(null,i);for(let s of this.#t)r.runs(s.id).then(a=>{n!==this.#i||!a.ok||(this.#r.set(s.id,a.value[0]??null),this.#o==="list"&&this.#d())})}#d(){let e=this.#e.strings(),n=Ze("new-routine",e.newRoutine,Rr);n.addEventListener("click",()=>this.#h(null,null));let r=[];if(this.#e.fromConversation()!==null){let i=document.createElement("button");i.type="button",i.className="skill-editor-btn skill-editor-btn--block",i.setAttribute("part","make-routine"),i.textContent=e.makeRoutine,i.addEventListener("click",()=>this.#h(null,this.#e.fromConversation())),r.push(i)}if(this.#t.length===0){let i=document.createElement("div");i.className="skill-empty",i.setAttribute("part","routine-empty");let s=document.createElement("h3");s.textContent=e.noRoutines;let a=document.createElement("p");a.textContent=e.noRoutinesBody,i.append(s,a),this.#e.view.show({title:e.routines,actions:[n],body:[i],footer:r});return}let o=document.createElement("div");o.className="skill-rows",o.setAttribute("part","routine-rows");for(let i of this.#t)o.append(this.#p(i));this.#e.view.show({title:e.routines,sub:String(this.#t.length),actions:[n],body:[o],footer:r})}#p(e){let n=this.#e.strings(),r=document.createElement("div");r.className=e.enabled?"skill-row routine-row":"skill-row routine-row skill-row--off",r.setAttribute("part","routine-row"),r.dataset.routineId=e.id;let o=document.createElement("button");o.type="button",o.className="skill-row-open";let i=document.createElement("span");i.className="skill-row-name routine-row-name",i.textContent=e.name;let s=document.createElement("span");s.className="skill-row-desc routine-schedule",s.textContent=LE(e.schedule,e.timezone,n);let a=document.createElement("span");a.className="routine-next",a.textContent=DO(e,n);let c=document.createElement("span");c.className="skill-row-meta",c.append(a),o.append(i,s,c),o.addEventListener("click",()=>this.#h(e,null));let l=this.#r.get(e.id),d=UO(e,l,n),u=l?.threadId??e.lastThreadId,p=document.createElement(u===null?"span":"button");p.className="routine-last",p.setAttribute("part","routine-last"),p.textContent=d,p instanceof HTMLButtonElement&&u!==null&&(p.type="button",p.addEventListener("click",()=>this.#e.onOpenThread(u)));let f=document.createElement("button");f.type="button",f.className="skill-editor-btn skill-editor-btn--ghost",f.setAttribute("part","routine-toggle"),f.textContent=e.enabled?n.pause:n.resume,f.addEventListener("click",()=>{this.#m(e,!e.enabled)});let g=document.createElement("button");g.type="button",g.className="skill-editor-btn skill-editor-btn--ghost",g.setAttribute("part","routine-run"),g.textContent=n.runNow,g.addEventListener("click",()=>{this.#v(e)});let m=document.createElement("div");return m.className="routine-actions",m.append(p,f,g),r.append(o,m),r}#h(e,n){let r=this.#e.strings();this.#o="edit";let o=this.#g(e),i=e===null?{name:n?.name??"",prompt:n?.prompt??"",schedule:{kind:"weekly",weekdays:[0,1,2,3,4],at:"09:00"},timezone:Intl.DateTimeFormat().resolvedOptions().timeZone,enabled:!0,preapprovedTools:[],confirmDestructive:[]}:{name:e.name,prompt:e.prompt,schedule:e.schedule,timezone:e.timezone,enabled:e.enabled,preapprovedTools:e.preapprovedTools.map(d=>d.name),confirmDestructive:e.preapprovedTools.filter(d=>d.destructive).map(d=>d.name)},s=document.createElement("button"),a=PE(i,o,r,()=>s.click(),this.#e.element),c=document.createElement("button");c.type="button",c.className="skill-editor-btn skill-editor-btn--ghost",c.textContent=r.cancel,c.addEventListener("click",()=>this.back()),s.type="button",s.className="skill-editor-btn skill-editor-btn--primary",s.textContent=e===null?r.create:r.save,s.addEventListener("click",()=>{this.#u(e,a.read(),d=>a.showError(d))});let l=document.createElement("span");l.className="skill-editor-grow",this.#e.view.show({title:e===null?r.newRoutineTitle:r.editRoutineTitle,...e===null?{}:{sub:e.name},body:[a.form],footer:[l,c,s]})}#g(e){let n=new Map;for(let r of[...this.#n,...e?.preapprovedTools??[]])n.set(r.name,(n.get(r.name)??!1)||r.destructive);return[...n].map(([r,o])=>({name:r,destructive:o}))}async#u(e,n,r){let o=this.#s,i=this.#i,s=e===null?await o.create(n):await o.update(e.id,n);if(i===this.#i){if(!s.ok){r(s.message??this.#e.strings().routineSaveFailed);return}this.#b(s.value,this.#e.strings().routineSaved)}}async#m(e,n){let r=this.#s,o=this.#i,i=await r.setEnabled(e.id,n);if(o!==this.#i)return;let s=this.#e.strings();if(!i.ok){this.#e.view.announce(i.message??s.routineSaveFailed);return}this.#b(i.value,n?s.routineResumedStatus:s.routinePausedStatus,!1)}async#v(e){let n=this.#s,r=this.#i,o=await n.runNow(e.id);if(r!==this.#i)return;let i=this.#e.strings();if(!o.ok){this.#e.view.announce(o.message??i.routineSaveFailed);return}this.#r.set(e.id,{threadId:o.value,state:"pending"}),this.#o==="list"&&this.#d(),this.#e.view.announce(G(i.routineStarted,{name:e.name}))}#b(e,n,r=!0){let o=this.#t.some(i=>i.id===e.id);this.#t=o?this.#t.map(i=>i.id===e.id?e:i):[e,...this.#t],r&&(this.#o="list"),this.#o==="list"&&this.#d(),this.#e.view.announce(G(n,{name:e.name}))}};function DO(t,e){if(!t.enabled||t.nextFireAt===null)return t.pausedReason===""?e.routinePaused:G(e.routinePausedBecause,{reason:t.pausedReason});let n=new Intl.DateTimeFormat(void 0,{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}).format(new Date(t.nextFireAt));return G(e.routineNext,{time:n})}function UO(t,e,n){let r=e?.state??null;return r==="pending"?n.routineLastPending:r==="lapsed"?n.routineLastLapsed:r==="finished"?n.routineLastFinished:(e??null)===null&&t.lastThreadId===null?n.routineLastNever:n.routineLastUnknown}var zE=`
/* Charts.
 *
 * The SVG scales to the column and carries no colours of its own beyond the
 * series palette, so a host restyles it the same way it restyles everything
 * else. Series colours are custom properties with fallbacks rather than fixed
 * values, and the axis furniture inherits currentColor at low opacity so it
 * reads correctly in either theme without a second palette.
 */
/* A chart is sized like a message, not like a panel: it takes the width it
   needs and stops, rather than stretching into whatever room the transcript
   has. A message bubble caps at 80% for the same reason -- widening the panel
   should not resize what is already in it. The cap is a token so a host with a
   wide panel and a real reason can raise it; the default is the width this
   renderer has always drawn at. Below the cap the block still fills its column,
   which is what a narrow panel needs. */
.chart-block {
  align-self: flex-start;
  width: 100%;
  max-width: var(--_chart-max-width);
  margin: 6px 0;
  color: var(--_fg);
}

/* The drawing fills the block's width and carries its own height in the
   viewBox, so it is laid out rather than magnified: block display keeps the
   inline baseline gap from adding a stripe under every chart. */
.chart-block svg {
  display: block;
  width: 100%;
  height: auto;
}

.chart-title {
  margin-bottom: 2px;
  font-size: 0.85em;
  font-weight: 600;
  opacity: 0.85;
}

.chart-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin-top: 4px;
  font-size: 0.78em;
  opacity: 0.75;
}

.chart-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.chart-legend-swatch {
  width: 9px;
  height: 9px;
  border-radius: 2px;
  flex: 0 0 auto;
}
`;var DE=`
/* \u2500\u2500 File attachments \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
/* The picker button sits in the composer's tool row; hidden until
   data-attachments-url. */
.attach-input {
  display: none;
}

/* The mic button's mount point; filled only once ComposerVoice.wire mounts
   the control, which it skips unless transcription is configured. */
.voice-slot {
  display: contents;
}

/* Recording: a red tint + a gentle pulse so it's clearly "live". */
.voice-btn[data-state="recording"] {
  background: var(--_danger);
  color: var(--_on-danger);
  animation: ag-ui-voice-pulse 1.2s ease-in-out infinite;
}

.voice-btn[data-state="recording"]:hover {
  background: var(--_danger);
  color: var(--_on-danger);
}

@keyframes ag-ui-voice-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

@media (prefers-reduced-motion: reduce) {
  .voice-btn[data-state="recording"] {
    animation: none;
  }
}

/* Pending-attachments tray, above the input row; collapses (hidden) when empty. */
.attachment-slot {
  display: contents;
}

/* The padding is the only separation the tray gets: its slot is display:
   contents, so the tray is a direct child of the .chat column, and that column
   sets no gap. The bottom value keeps a chip off the composer's top edge.
   The inline value here is only the default: the page placement overrides
   padding-inline further down to compute its reading-column gutter, and wins
   on specificity whichever way this declaration is written. Read the two
   together before changing either. */
.attachment-tray {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px 12px;
}

/* The tray sets the hidden property while empty, and an author display beats
   the UA stylesheet's rule for it, so without this the empty tray keeps
   laying out and its padding is permanent dead space above the composer. */
.attachment-tray[hidden] {
  display: none;
}

.attachment-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}
`;var UE=`
/* \u2500\u2500 Composer \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   One surface owns the border, the background and the focus ring; the field
   and its tool row sit inside it, rather than being siblings stretched to the
   textarea's height. */
.input-row {
  display: flex;
  padding: 12px;
  border-top: 1px solid var(--_border);
}

.composer {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 6px 6px 10px;
  background: var(--_input-bg);
  border: 1px solid var(--_border);
  border-radius: var(--_composer-radius);
  transition: border-color var(--_motion) var(--_ease);
}

.composer:focus-within {
  border-color: var(--_accent);
}

/* The field grows with its content (sized by #autoGrow) up to the ceiling,
   then scrolls. border-box keeps that measurement stable: with content-box the
   padding would be added to every scrollHeight read and the field would creep
   taller on each keystroke. */
.input {
  box-sizing: border-box;
  resize: none;
  max-height: var(--_composer-max-height);
  overflow-y: auto;
  /* Scrolling past the end of this must not scroll the page behind it. */
  overscroll-behavior: contain;
  padding: 6px 4px 2px;
  background: transparent;
  border: none;
  font: inherit;
  color: inherit;
  outline: none;
}

.composer-tools {
  display: flex;
  align-items: center;
  gap: 2px;
}

/* Icon buttons: quiet at rest, so the field is what the eye lands on. They
   keep their size when the row is short of width: the place chip beside them
   is what gives way. */
.attach-btn,
.voice-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: var(--_tool-btn-size);
  height: var(--_tool-btn-size);
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--_muted);
  font: inherit;
  line-height: 1;
  cursor: pointer;
  transition:
    background-color var(--_motion) var(--_ease),
    color var(--_motion) var(--_ease);
}

.attach-btn:hover,
.voice-btn:hover {
  background: var(--_hover);
  color: var(--_fg);
}

.attach-btn:disabled,
.voice-btn:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The same trap the attachment tray carries a note about, two rules along: an
   author display beats the UA stylesheet's rule for the hidden property, so a
   button the element has explicitly hidden keeps laying out and painting. The
   clip is hidden until a host supplies an upload handler or an attachments URL,
   and without this it is a visible control that cannot do anything.

   The mic needs no such rule, and the asymmetry is worth knowing before adding
   one: it is not hidden when unconfigured, it is never built. The voice wiring
   returns before constructing the button, leaving only an empty voice slot that
   is display: contents. A hidden-state rule for the mic would match nothing. */
.attach-btn[hidden] {
  display: none;
}

/* Send closes the row on the right: a circle, the only filled control in the
   composer, so "the thing that acts" reads at a glance. */
.send {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: var(--_send-size);
  height: var(--_send-size);
  padding: 0;
  border: none;
  border-radius: 50%;
  background: var(--_accent);
  color: var(--_on-accent);
  font: inherit;
  line-height: 1;
  cursor: pointer;
  transition:
    background-color var(--_motion) var(--_ease),
    transform var(--_motion) var(--_ease-pop);
}

.send:hover {
  transform: scale(1.08);
}

.send:active {
  transform: scale(0.92);
}

.send:disabled {
  opacity: 0.5;
  cursor: default;
  transform: none;
}

/* The composer button doubles as the Stop control while a run is in flight \u2014
   same circle, different glyph, so nothing moves when a run starts. */
.send[data-state="running"] {
  background: var(--_muted);
}

.send[data-state="idle"] .send-stop,
.send[data-state="running"] .send-send {
  display: none;
}

/* Glyphs \u2014 one class, painted from the button's own colour so every state
   (hover, recording, running) carries the icon with it. */
.glyph {
  width: var(--_glyph-size);
  height: var(--_glyph-size);
  fill: none;
  stroke: currentColor;
  stroke-width: var(--_glyph-stroke);
  stroke-linecap: round;
  stroke-linejoin: round;
}

.glyph--solid {
  fill: currentColor;
  stroke: none;
}

/* In an icon holder (header brand, launcher) the glyph takes the holder's size
   rather than the composer's. */
.icon-holder .glyph {
  width: 100%;
  height: 100%;
}
`;var $E=`
/* Skills \u2014 chips row + the /-command palette, above the input. */
.skill-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 10px 12px;
}

/* The row is hidden whenever the host offers no skills, which is most elements
   most of the time, and an author display beats the user-agent rule for the
   hidden attribute. Without this it kept its padding: 20px of panel between
   the transcript and the composer, under every placement, reading as the gap
   under whatever the transcript ends with. */
.skill-chips[hidden] {
  display: none;
}

.skill-chip {
  border: 1px solid var(--_border);
  border-radius: 999px;
  padding: 4px 12px;
  font: inherit;
  font-size: 0.9em;
  cursor: pointer;
  background: var(--_assistant-bg);
  color: var(--_fg);
}

.skill-chip:hover {
  border-color: var(--_accent);
}

/* Follow-up suggestion chips. Deliberately the skill chips' shape rather than a
   second chip vocabulary -- both are "a question you could ask", and the only
   difference is who chose it. Inside the transcript, so they scroll with the
   answer they follow instead of hovering above the composer. */
.suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-self: stretch;
}

.suggestion-chip {
  border: 1px solid var(--_border);
  border-radius: 999px;
  padding: 4px 12px;
  font: inherit;
  font-size: 0.9em;
  text-align: left;
  cursor: pointer;
  background: var(--_assistant-bg);
  color: var(--_fg);
}

.suggestion-chip:hover,
.suggestion-chip:focus-visible {
  border-color: var(--_accent);
}

.skill-palette {
  margin: 8px 12px 0;
  display: flex;
  flex-direction: column;
  max-height: 220px;
  overflow: auto;
  /* Scrolling past the end of this must not scroll the page behind it. */
  overscroll-behavior: contain;
  background: var(--_bg);
  border: 1px solid var(--_border);
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(20, 20, 50, 0.16);
}

/* Closed nearly all of the time and mounted on every element. The display
   above beats the user-agent rule for the hidden attribute, so without this a
   closed palette still painted its margin, border and shadow as a line over
   the composer. */
.skill-palette[hidden] {
  display: none;
}

.skill-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: flex-start;
  padding: 8px 12px;
  border: none;
  background: none;
  font: inherit;
  text-align: left;
  cursor: pointer;
  color: var(--_fg);
}

.skill-item[aria-selected="true"] {
  background: var(--_assistant-bg);
}

.skill-item-title {
  font-weight: 600;
}

/* The way out to the skill editor, at the foot and set apart from the skills. */
.skill-item--manage {
  border-top: 1px solid var(--_border);
  color: var(--_accent);
  font-size: 0.9em;
}

.skill-item--manage:first-child {
  border-top: none;
}

.skill-item-desc {
  font-size: 0.85em;
  color: var(--_muted);
}

/* The hint sits directly above the composer's top border, so a zero bottom
   margin left the text touching the divider. */
.skill-hint {
  margin: 8px 12px;
  font-size: 0.85em;
  line-height: 1.4;
  color: var(--_danger);
}
`;var HE=`
/* Chat-history drawer \u2014 a slide-over within the chat panel.
   The hidden attribute stays the single source of truth for open/closed (no
   JS-driven animation state): display is transitioned discretely, so on close
   the drawer stays displayed for the whole exit and is removed only at the end,
   which is what lets the backdrop fade and the panel slide out. */
.drawer {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  /* Visible at once on the way in. Opening moves focus to the list in the
     same task that unhides it, and an element still hidden cannot take focus:
     a transition on visibility starts at its first value, so easing it in
     left the drawer hidden at exactly that instant and the focus call was
     dropped at every placement. Reduced motion shortens the transition
     without removing it, so it had the same first frame. */
  transition: visibility 0s;
}

/* Closed. The overlay keeps its box (display, not none) so the backdrop and
   panel inside it stay rendered and can transition both ways; visibility is
   what takes the whole subtree out of the tab order, the a11y tree and hit
   testing at rest. On the way out it is delayed rather than eased, so it
   flips only once the slide has finished. A transition is read from the
   state being entered, which is what lets the two directions differ. */
.drawer[hidden] {
  display: flex;
  visibility: hidden;
  pointer-events: none;
  transition: visibility 0s var(--_motion);
}

.drawer[hidden] .drawer-backdrop {
  opacity: 0;
}

.drawer[hidden] .drawer-panel {
  transform: translateX(-100%);
}

.checkpoints {
  position: absolute;
  inset-block-start: 3rem;
  inset-inline: 0.75rem;
  z-index: 6;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.5rem;
  border: 1px solid var(--_border);
  border-radius: 0.5rem;
  /* It floats over the transcript, so it is the panel's own colour first, with
     the theme's answer tint over it; a theme that draws answers with no bubble
     leaves that tint transparent, and the panel showed what it covered. */
  background: linear-gradient(var(--_assistant-bg), var(--_assistant-bg)) var(--_bg);
  box-shadow: 0 6px 24px rgb(0 0 0 / 12%);
  max-height: 60%;
  overflow-y: auto;
  /* Scrolling past the end of this must not scroll the page behind it. */
  overscroll-behavior: contain;
  transform-origin: top center;
  /* Visibility flips at once on the way in, for the drawer's reason: opening
     focuses the panel in the same task that unhides it, and an element still
     hidden cannot take focus. The fade and the scale still ease in. */
  transition:
    opacity var(--_motion) var(--_ease),
    transform var(--_motion) var(--_ease),
    visibility 0s;
}

/* Same idiom as the drawer: laid out at rest, hidden by visibility, so the
   popover can animate open and closed. The whole list is restated because a
   transition is read from the state being entered; only visibility differs,
   delayed rather than eased so it flips once the exit has played. */
.checkpoints[hidden] {
  display: flex;
  visibility: hidden;
  pointer-events: none;
  opacity: 0;
  transform: scale(0.96) translateY(-6px);
  transition:
    opacity var(--_motion) var(--_ease),
    transform var(--_motion) var(--_ease),
    visibility 0s var(--_motion);
}

.checkpoints-title {
  font-size: 0.75rem;
  font-weight: 600;
  opacity: 0.7;
}

/* The rows sit in this list, not in the panel, so the panel's gap only parted
   the title from them and each row's surface ran into the next. */
.checkpoints-list {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.checkpoints-empty {
  padding: 0.5rem 0.25rem;
  font-size: 0.8125rem;
  opacity: 0.7;
}

/* A row is a label and two buttons, and nothing about the row itself is
   pressable. Hover is the affordance of something clickable, and a lit-up row made the
   buttons look like decoration on a clickable strip, so the resting surface
   groups the row and only the buttons respond to hover.

   It wraps for the same reason the tool-call head does. Every child but the label
   is fixed-width, so in a narrow panel the label is the only thing that can give
   -- and a flex-basis of zero lets it give everything. Adding the run id was
   enough to crush "just now" to zero pixels: present, correct, and invisible.
   Wrapping puts the buttons on their own line instead. */
.checkpoint-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  padding: 0.3125rem 0.4375rem;
  border-radius: 0.375rem;
  background: var(--_hover);
}

/* Grows into spare room, and refuses to shrink past the shortest thing it ever
   says. A time is short and bounded, so there is no case for eliding it. */
.checkpoint-label {
  flex: 1 1 auto;
  min-width: 7ch;
  font-size: 0.8125rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* When the label holds the run's first message, the time moves here: still worth
   showing, no longer what identifies the row. Muted and unshrinkable, so it does
   not compete with the words beside it. */
.checkpoint-time {
  flex: 0 0 auto;
  font-size: 0.6875rem;
  opacity: 0.7;
  white-space: nowrap;
}

/* Enough of the run id to tell two runs apart when both say "just now". Muted
   and monospaced: it is a reference, not a name. */
.checkpoint-id {
  flex: 0 0 auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.6875rem;
  opacity: 0.55;
}

/* On the panel's own surface, not the row's: the row now paints the hover token
   itself, and a badge the same colour as what it sits on is not a badge. */
.checkpoint-branch {
  font-size: 0.6875rem;
  padding: 0 0.375rem;
  border-radius: 999px;
  background: linear-gradient(var(--_assistant-bg), var(--_assistant-bg)) var(--_bg);
  opacity: 0.8;
}

/* The pair is one flex item, so a narrow row wraps it whole and never parts
   Resume from Fork. It rides the trailing edge on either line. */
.checkpoint-actions {
  display: flex;
  flex: 0 0 auto;
  gap: 0.5rem;
  margin-inline-start: auto;
}

/* The two things in the row that actually do something, so they are the two
   things that look like it: a filled surface at rest rather than a transparent
   outline, which on top of the old row highlight was nearly invisible. */
.checkpoint-action {
  font: inherit;
  font-size: 0.75rem;
  line-height: 1.4;
  cursor: pointer;
  padding: 0.1875rem 0.5625rem;
  border: 1px solid var(--_border);
  border-radius: 0.375rem;
  background: var(--_bg);
  color: inherit;
  transition:
    background var(--_motion) var(--_ease),
    border-color var(--_motion) var(--_ease),
    transform var(--_motion) var(--_ease);
}

/* Resume is what a reader wants nine times in ten; fork is the deliberate choice
   beside it. Filled and outlined, the same pair the confirmation and approval
   cards already use for their primary and secondary action. */
.checkpoint-resume {
  font-weight: 600;
  border-color: var(--_accent);
  background: var(--_accent);
  color: var(--_on-accent);
}

.checkpoint-fork:hover {
  background: var(--_hover);
  border-color: var(--_accent);
}

/* The filled one cannot go lighter on hover without losing its contrast with the
   white label, so it dims instead. */
.checkpoint-resume:hover {
  opacity: 0.88;
}

/* Pressed: a pixel down, so the click is felt as well as seen. */
.checkpoint-action:active {
  transform: translateY(1px);
}

/* Keyboard focus was invisible here, in a panel that traps focus and is reached
   by Tab -- so the one navigation path guaranteed to land on these buttons was
   the one with nothing to show for it. */
.checkpoint-action:focus-visible {
  outline: 2px solid var(--_accent);
  outline-offset: 2px;
}

.drawer-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(20, 20, 50, 0.32);
  opacity: 1;
  transition: opacity var(--_motion) var(--_ease);
}

.drawer-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(300px, 85%);
  height: 100%;
  background: var(--_bg);
  border-right: 1px solid var(--_border);
  box-shadow: var(--_shadow);
  overflow: hidden;
  transform: none;
  transition: transform var(--_motion) var(--_ease);
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--_space);
  padding: var(--_pad);
  border-bottom: 1px solid var(--_border);
}

.drawer-title {
  /* Takes the slack so the two controls group at the trailing edge. With
     space-between and three items the middle one floats, which reads as the
     title and the close button being a pair with New chat wedged between
     them. Truncates rather than pushing them off the row. */
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}

.drawer-new {
  flex: 0 0 auto;
  border: 1px solid var(--_border);
  border-radius: var(--_radius);
  background: var(--_bg);
  color: var(--_accent);
  padding: 4px 10px;
  font: inherit;
  font-size: 0.85em;
  cursor: pointer;
}

/* Narrows the list. Sits under the header rather than in it: the header's two
   controls act on the conversation, and a field that filters what is below it
   belongs with what it filters. */
/* What is waiting for the run to finish. Above the composer, beside the
   attachment tray, because both are things already handed over and not yet
   sent. Each chip is a button: pressing it takes that message back. */
.queued {
  display: flex;
  flex-wrap: wrap;
  gap: var(--_space);
  padding: 0 var(--_pad) var(--_space);
}

/* Empty whenever no run is in flight, and hidden then. Same reason as the
   palette: the display above would otherwise keep the bottom padding as dead
   space over the composer. */
.queued[hidden] {
  display: none;
}

.queued-chip {
  max-width: 100%;
  overflow: hidden;
  padding: 4px 10px;
  border: 1px dashed var(--_border);
  border-radius: var(--_msg-radius);
  background: var(--_bg);
  color: var(--_muted);
  font: inherit;
  font-size: 0.9em;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.queued-chip:hover {
  border-style: solid;
  color: var(--_fg);
}

.drawer-filter {
  flex: 0 0 auto;
  box-sizing: border-box;
  width: calc(100% - var(--_pad) * 2);
  margin: var(--_space) var(--_pad) 0;
  padding: 6px 10px;
  border: 1px solid var(--_border);
  border-radius: var(--_radius);
  background: var(--_input-bg);
  color: var(--_fg);
  font: inherit;
  font-size: 0.9em;
}

.drawer-filter::placeholder {
  color: var(--_muted);
}

.drawer-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  /* Scrolling past the end of this must not scroll the page behind it. */
  overscroll-behavior: contain;
}

.drawer-empty {
  padding: var(--_pad);
  font-size: 0.9em;
  color: var(--_muted);
}

/* An age group's heading: quieter than the rows it heads, and not a stop for Tab. */
.drawer-group-label {
  padding: 0.75rem var(--_pad) 0.25rem;
  border-bottom: 1px solid var(--_border);
  font-size: 0.75em;
  font-weight: 600;
  color: var(--_muted);
}

.drawer-row {
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid var(--_border);
}

.drawer-row--active {
  background: var(--_assistant-bg);
}

/* Child sessions' rows, in a group under their parent's row. The groups nest,
   so a grandchild steps in again without a rule per level. */
.drawer-children {
  padding-inline-start: 14px;
}

/* The breadcrumb from a child session back to its parent: one muted line
   between the header and the transcript. */
.parent-breadcrumb {
  display: flex;
  min-width: 0;
  padding: 4px 14px;
  border-bottom: 1px solid var(--_border);
}

.parent-breadcrumb[hidden] {
  display: none;
}

.parent-breadcrumb-link {
  min-width: 0;
  max-width: 100%;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  font-size: var(--_text-xs);
  color: var(--_muted);
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}

.parent-breadcrumb-link::before {
  content: "\\2190\\00a0";
}

.parent-breadcrumb-link:hover {
  color: var(--_fg);
  text-decoration: underline;
}

.drawer-row-select {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 12px;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.drawer-row-title {
  font-weight: 600;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.drawer-row-time {
  font-size: 0.72em;
  color: var(--_muted);
}

.drawer-row-preview {
  font-size: 0.8em;
  color: var(--_muted);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.drawer-row-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 0 6px;
}

.drawer-row-rename,
.drawer-row-delete {
  border: none;
  background: none;
  color: var(--_muted);
  font-size: 0.9em;
  padding: 4px;
  cursor: pointer;
}

.drawer-rename-input {
  flex: 1;
  min-width: 0;
  margin: 6px 10px;
  padding: 4px 8px;
  border: 1px solid var(--_accent);
  border-radius: 6px;
  background: var(--_input-bg);
  color: var(--_fg);
  font: inherit;
}

.drawer-confirm {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  font-size: 0.85em;
}

.drawer-confirm-label {
  color: var(--_danger);
}

.drawer-confirm-yes {
  border: none;
  border-radius: 6px;
  background: var(--_danger);
  color: var(--_on-danger);
  padding: 3px 10px;
  font: inherit;
  cursor: pointer;
}

.drawer-confirm-no {
  border: 1px solid var(--_border);
  border-radius: 6px;
  background: none;
  color: inherit;
  padding: 3px 10px;
  font: inherit;
  cursor: pointer;
}

/* Embedded placement: an inline, flush side panel rather than a dimmed,
   floating slide-over. */
:host([placement="embedded"]) .drawer-backdrop {
  background: none;
}

/* The way back out of the list. It sits beside New chat, which is the control
   it must not be mistaken for: one returns you to the conversation you were
   reading, the other replaces it. */
.drawer-close {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.drawer-close:hover {
  background: var(--_hover);
}

:host([placement="embedded"]) .drawer-panel {
  width: 100%;
  border-right: none;
  box-shadow: none;
}
`;var FE=`
/* Approval card \u2014 the server-side-tool gate (approve/deny an interrupt). */
.approval {
  align-self: stretch;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: var(--_bg);
  border: 1px solid var(--_accent);
  border-radius: 10px;
}

.approval[data-resolved] {
  opacity: 0.7;
  border-color: var(--_border);
}

.approval-body {
  font-weight: 600;
}

/* Wraps so that in a narrow card, where the card sits inside a tool card,
   Approve drops under Deny rather than pushing Deny out of the card. */
.approval-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
}

.approval-btn {
  border: 1px solid var(--_border);
  border-radius: 8px;
  padding: 8px 14px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  background: var(--_bg);
  color: var(--_fg);
}

.approval-btn:disabled {
  cursor: default;
  opacity: 0.6;
}

.approval-btn--approve {
  border-color: var(--_accent);
  background: var(--_accent);
  color: var(--_on-accent);
}

/* The approval form, under approveWithEdits with an argument projection: the
   call read as a labelled list, the two ways to edit it, and a field per
   argument. A field stacks its label over its control, which the column
   stretches to the card's width whatever its intrinsic width (a select's is its
   longest choice), so a narrow card holds every control inside it. */
.approval-modes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.approval-mode {
  border: 1px solid var(--_border);
  border-radius: 8px;
  padding: 4px 10px;
  font: inherit;
  font-size: 0.85em;
  cursor: pointer;
  background: var(--_bg);
  color: var(--_fg);
}

.approval-fields {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.approval-field {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.approval-field-label {
  color: var(--_muted);
  font-size: 0.85em;
  overflow-wrap: anywhere;
}

.approval-field-input {
  box-sizing: border-box;
  border: 1px solid var(--_border);
  border-radius: 6px;
  padding: 6px 8px;
  font: inherit;
  background: var(--_input-bg);
  color: var(--_fg);
}

textarea.approval-field-input {
  resize: vertical;
}

.approval-field-input:focus-visible {
  outline: 2px solid var(--_ring);
  outline-offset: 1px;
}

.approval-field-input[aria-invalid="true"] {
  border-color: var(--_danger);
}

/* A checkbox sits before its label on one line rather than under it. */
.approval-field[data-kind="checkbox"] {
  flex-direction: row-reverse;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
}

.approval-field[data-kind="checkbox"] .approval-field-input {
  margin: 0;
}

/* Always allow on a connector's call: the box before its label on one line, a
   long tool name wrapping inside the card rather than past it; the line that
   replaces it when the write is refused or fails reads like the provenance line,
   and so does the line a shared connector's card shows in the box's place. */
.approval-always {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  font-size: 0.85em;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.approval-always input {
  flex: none;
  margin: 0;
}

.approval-always-note,
.approval-always-asks {
  color: var(--_muted);
  font-size: 0.85em;
  overflow-wrap: anywhere;
}

/* Each class above that declares a display keeps the hidden attribute working. */
.approval-always[hidden],
.approval-modes[hidden],
.approval-fields[hidden],
.approval-field[hidden] {
  display: none;
}
`;var GE=`
/* Inline confirmation card \u2014 lives in the transcript, no focus-stealing overlay. */
.confirm {
  align-self: stretch;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: var(--_bg);
  border: 1px solid var(--_accent);
  border-radius: 10px;
}

.confirm[data-resolved] {
  opacity: 0.7;
  border-color: var(--_border);
}

.confirm-body {
  font-weight: 600;
}

.confirm-args {
  margin: 0;
  padding: 8px 10px;
  max-height: 140px;
  overflow: auto;
  font-size: 12px;
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  background: var(--_assistant-bg);
  border-radius: 8px;
  white-space: pre-wrap;
  word-break: break-word;
}

.confirm-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
}

.confirm-btn {
  border: 1px solid var(--_border);
  border-radius: 8px;
  padding: 8px 14px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  background: var(--_bg);
  color: var(--_fg);
}

.confirm-btn:disabled {
  cursor: default;
  opacity: 0.6;
}

.confirm-btn--confirm {
  border-color: var(--_accent);
  background: var(--_accent);
  color: var(--_on-accent);
}

/* The session waiver. Deliberately the quietest of the three: it is the widest
   decision on the card, so it should be reachable without being the one the eye
   lands on when the user means to say yes once. */
.confirm-btn--always {
  font-weight: 500;
  opacity: 0.85;
}

.confirm-btn--always:hover,
.confirm-btn--always:focus-visible {
  opacity: 1;
}

/* Editable arguments on an approval card. A plain field rather than a code
   editor: it holds the JSON a card already displays, and the only interaction
   is correcting a value before letting the call run. */
.approval-edit {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.approval-args {
  box-sizing: border-box;
  width: 100%;
  resize: vertical;
  border: 1px solid var(--_border);
  border-radius: 8px;
  padding: 8px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.85em;
  background: var(--_bg);
  color: var(--_fg);
}

.approval-args:focus-visible {
  border-color: var(--_accent);
  outline: none;
}

.approval-error {
  font-size: 0.85em;
  color: var(--_danger);
}

/* Message action row. Sits under a finished assistant bubble.
`;var BE=`
/* Question card \u2014 the built-in ask_user prompt (radios and/or free text). */
.question {
  align-self: stretch;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: var(--_bg);
  border: 1px solid var(--_accent);
  border-radius: 10px;
}

.question[data-resolved] {
  opacity: 0.7;
  border-color: var(--_border);
}

.question-body {
  font-weight: 600;
}

.question-options {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.question-choice {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.question-input {
  box-sizing: border-box;
  width: 100%;
  padding: 8px 10px;
  font: inherit;
  color: var(--_fg);
  background: var(--_bg);
  border: 1px solid var(--_border);
  border-radius: 8px;
}

.question-input:disabled {
  opacity: 0.6;
}

.question-actions {
  display: flex;
  justify-content: flex-end;
}

.question-btn {
  border: 1px solid var(--_accent);
  border-radius: 8px;
  padding: 8px 14px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  background: var(--_accent);
  color: var(--_on-accent);
}

.question-btn:disabled {
  cursor: default;
  opacity: 0.6;
}
`;var VE=`
/* One quiet pill: a mark, the place, its detail, and the eye toggle. Muted at
   rest so it reads as a fact about the message rather than a control. It takes
   what the row's buttons leave and shrinks before Send can leave the row: the
   label truncates with an ellipsis and the chip's title carries it in full. */
.place {
  display: inline-flex;
  align-items: center;
  flex: 0 1 auto;
  gap: 6px;
  min-width: 0;
  height: var(--_tool-btn-size);
  box-sizing: border-box;
  margin-inline-start: 4px;
  padding: 0 2px 0 8px;
  border: 1px solid var(--_border);
  border-radius: 999px;
  color: var(--_muted);
  font-size: 0.85em;
  line-height: 1;
}

.place-icon {
  display: inline-flex;
  flex: none;
}

.place-icon .glyph,
.place-toggle .glyph,
.place-icon img {
  width: 14px;
  height: 14px;
}

.place-icon img {
  border-radius: 3px;
}

.place-text {
  display: inline-flex;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
}

.place-label,
.place-detail {
  flex: 0 1 auto;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.place-label {
  color: var(--_fg);
}

.place-detail::before {
  content: "\\00B7";
  margin-inline-end: 6px;
}

.place-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--_muted);
  cursor: pointer;
}

.place-toggle:hover {
  background: var(--_hover);
  color: var(--_fg);
}

/* An author display beats the user-agent rule for the hidden property, so each
   class above that sets one says it again for the hidden state: a chip with no
   place takes no space in the row. */
.place[hidden],
.place-icon[hidden],
.place-text[hidden],
.place-detail[hidden],
.place-toggle[hidden] {
  display: none;
}

/* Withheld from the next message: dashed and struck through, so the chip still
   says where the user is while saying plainly the agent is not told. */
.place[data-excluded] {
  border-style: dashed;
}

.place[data-excluded] .place-label,
.place[data-excluded] .place-detail {
  color: var(--_muted);
  text-decoration: line-through;
}
`;var jE=`
/* \u2500\u2500 Collapse \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Collapsing shrinks the widget to the round floating launcher: the panel
   scales toward the launcher's corner and fades, the launcher pops in from the
   same point. Both halves are transform and opacity only, so the morph runs on
   the compositor and never reflows the host page.

   The host box keeps its expanded size, since animating it would animate
   layout and a dragged --ag-ui-width would fight the launcher's own size.
   Nothing paints there once the panel is gone, so the box only has to stop
   swallowing clicks: pointer events go to none and the launcher takes them.

   Two placements do not use it: "sidebar" slides to its rail (below), and
   "embedded" keeps its header bar, having no corner for a floating circle that
   would escape the host's layout. "page" has no collapsed state at all. */
:host([collapsed]) {
  pointer-events: none;
  /* A collapsed host has to be allowed to shrink, and in the layout hosts
     actually use it is not. Every collapse path here works by letting the host
     size to its content -- the in-flow ones set height: auto, the floating one
     leaves only the launcher -- and a flex or grid parent whose align-items is
     the default stretch value overrides all of it. The panel then hides and the box
     it occupied stays: a header bar over several hundred pixels of nothing.
     Every known consumer hit this, because putting the element in a flex column
     beside the page content is the obvious way to embed it. */
  align-self: start;
}

:host([collapsed]) .chat {
  opacity: 0;
  transform: scale(0.94);
  visibility: hidden;
}

/* visibility keeps the panel out of the tab order and the a11y tree at rest
   without display:none killing the transition. It interpolates so any progress
   below 1 still counts as visible: the panel stays on screen for the whole
   collapse, flips hidden exactly at the end, and on expand is visible from the
   first frame. */
.chat {
  transform-origin: bottom right;
  transition:
    opacity var(--_motion) var(--_ease),
    transform var(--_motion) var(--_ease),
    visibility var(--_motion) var(--_ease);
}

:host([placement="bottom-left"]) .chat {
  transform-origin: bottom left;
}

/* Once the launcher has been dragged the element places itself, and stamps the
   corner it chose to open away from. The morph has to start at that same
   corner: scaling out of the one the placement originally guessed reads as the
   panel leaping across the screen before it opens.

   Equal specificity to the placement rule above, so source order is what lets
   the stamped value win -- the same arrangement the resize grip uses, and the
   same trap. Write these with = on the whole hyphenated token; a ~= would match
   whitespace-separated words and so could never match at all. */
:host([data-expand-corner="top-left"]) .chat {
  transform-origin: top left;
}

:host([data-expand-corner="top-right"]) .chat {
  transform-origin: top right;
}

:host([data-expand-corner="bottom-left"]) .chat {
  transform-origin: bottom left;
}

:host([data-expand-corner="bottom-right"]) .chat {
  transform-origin: bottom right;
}

/* The in-flow placement keeps the original collapse: hide the body, let the
   host shrink to the header bar. */
:host([collapsed][placement="embedded"]) {
  height: auto;
  max-height: none;
  pointer-events: auto;
}

:host([collapsed][placement="embedded"]) .chat {
  opacity: 1;
  transform: none;
  visibility: visible;
}

/* It keeps the header bar, so the launcher must stay out of the way: an
   embedded host is position: static, which would let an absolutely-positioned
   circle escape the layout and land against whatever the page positions. */
:host([collapsed][placement="embedded"]) .launcher {
  visibility: hidden;
  opacity: 0;
}

:host([collapsed][placement="embedded"]) .messages-wrap,
:host([collapsed][placement="embedded"]) .messages,
:host([collapsed][placement="embedded"]) .input-row,
:host([collapsed][placement="embedded"]) slot[name="above-composer"],
:host([collapsed][placement="embedded"]) .skill-chips,
:host([collapsed][placement="embedded"]) .skill-palette,
:host([collapsed][placement="embedded"]) .skill-hint {
  display: none;
}

/* The above-composer slot is in the list above because it is the host's content
   against the composer: a bare slot has no box of its own, so hiding the input
   row alone left the slotted row showing under the header bar. Its sibling slot
   below the composer is a footer and is left to the host. */

/* The page placement has no collapsed state, so it offers no control for one.
   A dedicated route has no "away" to go to: shrinking it left a strip of
   application chrome fixed over a route that no longer had an owner, and this
   is the one placement where the launcher that would bring it back is hidden.

   Hiding the control is only half of it. The state has another way in -- the
   attribute can be written straight onto the element, and a value stored under
   a different placement is restored on connect -- and the JS guards that catch
   those cannot see an attribute set directly. So the placement neutralises the
   state here as well: with the collapse rules above no longer naming "page", an
   unguarded collapsed attribute would otherwise fall through to the generic
   rule that scales the panel away and drops pointer events, leaving nothing on
   screen and no launcher to press. */
:host([placement="page"]) .header-btn--collapse {
  display: none;
}

:host([placement="page"][collapsed]) {
  pointer-events: auto;
  align-self: auto;
}

:host([placement="page"][collapsed]) .chat {
  opacity: 1;
  transform: none;
  visibility: visible;
}

/* \u2500\u2500 Bottom bar (collapse-to="bar") \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   The round launcher drawn as a strip along the bottom edge: the title, the
   unread badge and a running mark, with a history button beside it. The
   wrapper draws no box anywhere else, so the launcher lays out against the
   host as it always has; under the bar it is fixed to the bottom of the
   viewport, outside the host's box, which sits where the panel opens.

   Here rather than with the launcher because it restyles the launcher's
   collapsed and pressed states, which this module follows in the cascade.
   The strip stays drawn while the panel is open on a wide viewport, as the
   way to minimise it; the phone block hides it then. */
.dock-bar {
  display: contents;
}

.bar-history,
.bar-place {
  display: none;
}

:host([data-collapsed-to="bar"]) .dock-bar {
  position: fixed;
  inset: auto var(--_viewport-inset-right) var(--_viewport-inset-bottom) var(--_viewport-inset-left);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  box-sizing: border-box;
  min-height: 40px;
  padding: 4px 8px;
  border-top: 1px solid var(--_border);
  background: var(--_bg);
  color: var(--_fg);
  pointer-events: auto;
}

/* A left-hand chat keeps its side: its controls and its panel at the left end. */
:host([data-collapsed-to="bar"][placement="bottom-left"]) .dock-bar {
  justify-content: flex-start;
}

/* The launcher as the strip's title button. Its resting state hides it behind
   an open panel; the bar keeps it on screen, so every part of that state is
   restated, and the hover and press scales are cancelled at the weight of the
   rules that set them. The title truncates rather than taking a fixed width,
   leaving room beside it for whatever a later release adds to the row. */
:host([data-collapsed-to="bar"]) .launcher {
  position: static;
  inset: auto;
  flex: 0 1 auto;
  justify-content: flex-start;
  gap: 8px;
  width: auto;
  min-width: 0;
  max-width: 100%;
  height: auto;
  min-height: 32px;
  padding: 4px 10px;
  border-radius: 8px;
  background: transparent;
  color: var(--_fg);
  box-shadow: none;
  touch-action: manipulation;
  opacity: 1;
  transform: none;
  visibility: visible;
}

:host([data-collapsed-to="bar"]) .launcher:hover {
  background: var(--_wash);
}

/* Bare at rest, like the history button beside it. The themes frame the
   round launcher with a border or a shadow at the weight of the rule above
   and later in the cascade, so the child combinator on the bar is there for
   weight, not scope: the launcher is always the bar's direct child. */
:host([data-collapsed-to="bar"]) .dock-bar > .launcher {
  border: 0;
  box-shadow: none;
}

:host([data-collapsed-to="bar"][collapsed]) .launcher:hover,
:host([data-collapsed-to="bar"][collapsed]) .launcher:active {
  transform: none;
}

:host([data-collapsed-to="bar"]) .launcher .icon-holder {
  flex: none;
  width: 18px;
  height: 18px;
}

:host([data-collapsed-to="bar"]) .rail-label {
  display: block;
  min-width: 0;
  overflow: hidden;
  font-size: 0.9em;
  font-weight: 600;
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* The place beside the title, secondary text that truncates first so the
   history button never leaves the strip. Its shrink factor is large so that
   it gives way before the title does, which is the strip's first word.
   Withheld places keep the chip's
   dashed, struck-through look: the bar must not claim the page is sent. */
:host([data-collapsed-to="bar"]) .bar-place {
  display: inline-flex;
  flex: 0 100 auto;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
  padding: 2px 0;
  border-bottom: 1px solid transparent;
  color: var(--_muted);
  font-size: 0.85em;
  line-height: 1.2;
}

:host([data-collapsed-to="bar"]) .bar-place[hidden],
:host([data-collapsed-to="bar"]) .bar-place .place-detail[hidden] {
  display: none;
}

:host([data-collapsed-to="bar"]) .bar-place[data-excluded] {
  border-bottom-style: dashed;
  border-bottom-color: var(--_border);
}

:host([data-collapsed-to="bar"]) .bar-place[data-excluded] .place-label,
:host([data-collapsed-to="bar"]) .bar-place[data-excluded] .place-detail {
  text-decoration: line-through;
}

:host([data-collapsed-to="bar"]) .launcher-badge {
  position: static;
  flex: none;
  box-shadow: none;
}

/* The running mark: the element already reflects a run as data-running, so
   the bar shows one without a state of its own. */
:host([data-collapsed-to="bar"][data-running]) .launcher::after {
  content: "";
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--_accent);
  animation: ag-ui-dock-running 1.2s ease-in-out infinite;
}

@keyframes ag-ui-dock-running {
  50% {
    opacity: 0.35;
  }
}

@media (prefers-reduced-motion: reduce) {
  :host([data-collapsed-to="bar"][data-running]) .launcher::after {
    animation: none;
  }
}

:host([data-collapsed-to="bar"]) .bar-history {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--_muted);
  font: inherit;
  cursor: pointer;
}

:host([data-collapsed-to="bar"]) .bar-history:hover {
  background: var(--_wash);
  color: var(--_fg);
}

/* Both declare a display of their own, so each needs its own hidden rule. */
:host([data-collapsed-to]) .dock-bar[hidden],
:host([data-collapsed-to]) .bar-history[hidden] {
  display: none;
}

/* A panel a host sized to the whole window stands on the strip, whose fixed box would
   draw over the composer's foot. So it goes as it does on a phone, by display, so the
   bar measures 0 and the host's padding goes with it, and the header's minimise
   control is the way back. Collapsed, the strip is the way back, so it stays. */
:host([data-collapsed-to="bar"][data-fills-window]:not([collapsed])) .dock-bar {
  display: none;
}

/* History from the bar: the panel's own drawer, moved beside the bar while
   the panel is away, drawn as a popover standing on the bar's end. There is
   no backdrop; a press outside the bar closes it, as Escape does.

   Its outer edge keeps the panel's gutter, so the popover and the panel line
   up on the side they share. The bar is already inset by the host's reserved
   edges, so the gutter alone is the whole offset from it, and the width cap
   leaves the gutter free on both sides. A phone keeps a narrow margin
   instead, in the block below: the panel there is the whole screen, so there
   is no edge to line up with. */
:host([data-collapsed-to="bar"]) .dock-bar > .drawer {
  inset: auto var(--_edge-gutter) calc(100% + 8px) auto;
  width: min(320px, calc(var(--_viewport-width) - 2 * var(--_edge-gutter)));
  height: min(440px, calc(var(--_viewport-height) - var(--_dock-bottom, 0px) - 16px));
  border-radius: var(--_panel-radius);
  box-shadow: var(--_shadow);
  overflow: hidden;
}

:host([data-collapsed-to="bar"][placement="bottom-left"]) .dock-bar > .drawer {
  inset: auto auto calc(100% + 8px) var(--_edge-gutter);
}

@media (max-width: 600px) {
  :host([data-collapsed-to="bar"]:not([data-small-viewport="off"])) .dock-bar > .drawer {
    inset: auto 8px calc(100% + 8px) auto;
    width: min(320px, calc(100vw - 16px));
  }

  :host([data-collapsed-to="bar"][placement="bottom-left"]:not([data-small-viewport="off"])) .dock-bar > .drawer {
    inset: auto auto calc(100% + 8px) 8px;
  }
}

:host([data-collapsed-to="bar"]) .dock-bar > .drawer .drawer-backdrop {
  display: none;
}

/* The popover closes in one step. The in-panel drawer slides its panel out
   and holds the overlay's visibility until the slide ends; here the overlay
   is the popover's own box, rounded and clipped, so the slide moved the list
   inside a box that stayed put (read as a shrink) and the box went only once
   the slide had finished. This outweighs the drawer's own hidden rule, so the
   box hides at once, and whatever the list inside does is out of sight. The
   way in needs no rule: the drawer is moved into the bar as it opens, and a
   moved element starts no transition. Nothing is left for reduced motion. */
:host([data-collapsed-to="bar"]) .dock-bar > .drawer {
  transition: none;
}

/* Border-box, so the list's own border sits inside the popover's clipped box
   rather than 2px past its bottom edge. */
:host([data-collapsed-to="bar"]) .dock-bar > .drawer .drawer-panel {
  box-sizing: border-box;
  width: 100%;
  border: 1px solid var(--_border);
  border-radius: inherit;
  box-shadow: none;
}

/* \u2500\u2500 The host's own bar (collapse-to="none") \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Collapsed is hidden: no launcher, no rail, no header bar. The host's control
   calls the public API, and the panel rises from its anchor (the dock module)
   or from the placement's corner. Each placement's own collapsed rule is
   overridden at its weight or above, later in the cascade. */
:host([data-collapsed-to="none"][collapsed]) {
  pointer-events: none;
}

:host([data-collapsed-to="none"][collapsed]) .launcher {
  display: none;
}

:host([data-collapsed-to="none"][collapsed][placement="sidebar"]) {
  width: 0;
}

:host([data-collapsed-to="none"][collapsed][placement="embedded"]) {
  display: none;
}

/* The conversation list from the host's button: the panel's own drawer, moved
   out of the hidden panel and stood beside the button, below one in the top half
   of the viewport and above one in the bottom half. The element writes where,
   from the button's box. No backdrop: a press outside closes it, as Escape does.
   The wrapper draws no box; the host stops taking presses while collapsed, so
   the list takes its own back. A phone keeps a narrow margin on both sides. */
.threads-popover {
  display: contents;
}

:host([data-collapsed-to="none"]) .threads-popover > .drawer {
  position: fixed;
  inset: var(--_threads-top, auto) var(--_threads-right, 8px) var(--_threads-bottom, auto) auto;
  width: min(320px, calc(var(--_viewport-width) - 16px));
  height: min(440px, var(--_threads-room, 440px));
  border-radius: var(--_panel-radius);
  box-shadow: var(--_shadow);
  overflow: hidden;
  pointer-events: auto;
  transition: none;
}

:host([data-collapsed-to="none"]) .threads-popover > .drawer[hidden] {
  pointer-events: none;
}

@media (max-width: 600px) {
  :host([data-collapsed-to="none"]:not([data-small-viewport="off"])) .threads-popover > .drawer {
    right: 8px;
    left: 8px;
    width: auto;
  }
}

:host([data-collapsed-to="none"]) .threads-popover > .drawer .drawer-backdrop {
  display: none;
}

:host([data-collapsed-to="none"]) .threads-popover > .drawer .drawer-panel {
  box-sizing: border-box;
  width: 100%;
  border: 1px solid var(--_border);
  border-radius: inherit;
  box-shadow: none;
}
`;var ZE=`
/* \u2500\u2500 Dock \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   A docked panel rises from the bar along the bottom edge, or from the host's
   own control, instead of resting in a corner of its own. The element stamps
   what it collapses to as data-collapsed-to, and writes where the dock is as
   two private properties: --_dock-bottom, the bar's height or the distance
   from the layout viewport's bottom to the anchor's top, and --_dock-right,
   the anchor's distance from the right edge (a third, --_dock-top, for a
   panel below its anchor). Both are read with a 0px
   fallback, so a panel measured before the bar has laid out stands where a
   bar of no height would put it.

   The cap follows the token block's rule: what the host left free less the
   one gutter the anchored edge spends, so a panel grown to the cap runs from
   just above the bar to the far edge. A host therefore needs no inset to keep
   the panel off its bar; --ag-ui-inset still wins when set. A panel the user
   dragged off its dock is written there inline, which is how the dragged spot
   outranks every rule below, the anchor gap included; the element holds that
   spot above the bar or the anchor itself, and drops it on a phone, where the
   small-viewport block reads the same property first.

   These blocks restate tokens and nothing else, and sit ahead of the phone
   block at no more weight than it has, so on a phone the panel is the screen
   as every other placement is there. The bar measures 0 while it is not drawn
   (a phone with the panel open), which is what lets the side and full shapes
   below fall back to the whole height without a phone rule of their own.

   Each placement keeps its own side and shape; only the bottom edge moves. */
:host([data-collapsed-to="bar"]) {
  --_inset: var(
    --ag-ui-inset,
    auto calc(var(--_edge-gutter) + var(--_viewport-inset-right))
      calc(
        var(--_edge-gutter) + var(--_viewport-inset-bottom) +
          max(var(--_dock-bottom, 0px), var(--_keyboard-inset))
      )
      auto
  );
  --_max-height: var(--ag-ui-max-height, calc(var(--_viewport-height) - var(--_dock-bottom, 0px) - var(--_edge-gutter)));
}

:host([data-collapsed-to="bar"][placement="bottom-left"]) {
  --_inset: var(
    --ag-ui-inset,
    auto auto
      calc(
        var(--_edge-gutter) + var(--_viewport-inset-bottom) +
          max(var(--_dock-bottom, 0px), var(--_keyboard-inset))
      )
      calc(var(--_edge-gutter) + var(--_viewport-inset-left))
  );
}

/* The column and the full-screen panel stop at the bar rather than covering
   it, so the bar stays where the user minimises from. */
:host([data-collapsed-to="bar"][placement="side"]) {
  --_inset: var(
    --ag-ui-inset,
    calc(var(--_viewport-inset-top) + var(--_keyboard-inset-top)) var(--_viewport-inset-right)
      calc(var(--_viewport-inset-bottom) + var(--_dock-bottom, 0px)) auto
  );
  --_height: var(--ag-ui-height, calc(var(--_viewport-height) - var(--_dock-bottom, 0px)));
  --_max-height: var(--ag-ui-max-height, calc(var(--_viewport-height) - var(--_dock-bottom, 0px)));
}

:host([data-collapsed-to="bar"][placement="full"]) {
  --_inset: var(
    --ag-ui-inset,
    calc(var(--_viewport-inset-top) + var(--_keyboard-inset-top)) var(--_viewport-inset-right)
      calc(var(--_viewport-inset-bottom) + var(--_dock-bottom, 0px)) var(--_viewport-inset-left)
  );
  --_height: var(--ag-ui-height, calc(var(--_viewport-height) - var(--_dock-bottom, 0px)));
  --_max-height: var(--ag-ui-max-height, calc(var(--_viewport-height) - var(--_dock-bottom, 0px)));
}

/* The host's own bar: the panel stands the anchor gap (8px unless the host
   says otherwise) above the anchor and lines up with its right edge. Only
   once the element found the anchor; until then, and when it never does, the
   placement's own corner stands.

   The cap spends the larger of the gap and the gutter. The gutter alone is
   what this always spent, so the default is unchanged; but a host that opens
   the gap past the gutter to clear a tall toolbar would otherwise push a
   panel grown to the cap off the top of the window by the difference.

   The width cap spends a gutter on each side: the panel is held off both
   window edges, so one gutter would leave a panel grown to the cap flush
   against the edge the anchor holds it to. */
:host([data-collapsed-to="none"][data-dock-anchored]) {
  --_inset: var(--ag-ui-inset, auto var(--_dock-right, 0px) calc(var(--_dock-bottom, 0px) + var(--_anchor-gap)) auto);
  --_max-width: var(--ag-ui-max-width, calc(var(--_viewport-width) - 2 * var(--_edge-gutter)));
  --_max-height: var(
    --ag-ui-max-height,
    calc(var(--_viewport-height) - var(--_dock-bottom, 0px) - max(var(--_edge-gutter), var(--_anchor-gap)))
  );
}

/* The same, below the anchor, for a host whose control sits in a header: the
   element stamps the side it resolved from anchor-side as the attribute's
   value and writes the anchor's bottom as --_dock-top. Keyed on that value
   rather than on another attribute, so the rule weighs what the one above
   weighs and the phone block after it still wins by order. --_dock-right is
   the anchor's right edge unless the panel would then cross the left gutter,
   on either side. */
:host([data-collapsed-to="none"][data-dock-anchored="below"]) {
  --_inset: var(--ag-ui-inset, calc(var(--_dock-top, 0px) + var(--_anchor-gap)) var(--_dock-right, 0px) auto auto);
  --_max-height: var(
    --ag-ui-max-height,
    calc(var(--_viewport-height) - var(--_dock-top, 0px) - max(var(--_edge-gutter), var(--_anchor-gap)))
  );
}
`;var WE=`
/* Embedded: drop the floating chrome and the high z-index stacking context so
   the widget lives in the host's own layout (fixes overlay/z-index clashes). */
:host([placement="embedded"]) {
  --_position: var(--ag-ui-position, static);
  --_width: var(--_drag-width, var(--ag-ui-width, 100%));
  --_height: var(--_drag-height, var(--ag-ui-height, 100%));
  --_max-width: var(--ag-ui-max-width, 100%);
  --_max-height: var(--ag-ui-max-height, 100%);
  --_shadow: var(--ag-ui-shadow, none);
  --_z-index: var(--ag-ui-z-index, auto);
}
`;var qE=`
/* \u2500\u2500 Launcher \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   What a collapsed widget shrinks to: a round floating button by default, the
   sidebar's slim edge rail under that placement. A sibling of the panel, so it
   survives the panel being hidden, and the only part of a collapsed widget
   that takes pointer events. */
.launcher {
  display: flex;
  position: absolute;
  inset: var(--_launcher-inset);
  align-items: center;
  justify-content: center;
  width: var(--_launcher-size);
  height: var(--_launcher-size);
  padding: 0;
  border: none;
  border-radius: var(--_launcher-radius);
  background: var(--_launcher-bg);
  color: var(--_launcher-fg);
  box-shadow: var(--_shadow);
  font: inherit;
  cursor: pointer;
  pointer-events: auto;
  /* A touch drag on the launcher moves it; without this the page scrolls under
     the finger instead and the launcher never moves at all. */
  touch-action: none;
  opacity: 0;
  transform: scale(0.4);
  visibility: hidden;
  transition:
    opacity var(--_motion) var(--_ease),
    transform var(--_motion) var(--_ease-pop),
    visibility var(--_motion) var(--_ease);
}

/* The launcher grows out of the corner the panel shrank into. It stays laid
   out at rest rather than display:none, which is what lets it animate both in
   and out: an unrendered element has no before-change style to transition
   from, and one flipping display to none cannot transition at all. visibility
   keeps it unpaintable, untabbable and unclickable in between, so the expanded
   panel's own controls underneath stay reachable. */
:host([collapsed]) .launcher {
  opacity: 1;
  transform: none;
  visibility: visible;
}

:host([collapsed]) .launcher:hover {
  transform: scale(1.06);
}

:host([collapsed]) .launcher:active {
  transform: scale(0.94);
}

/* A drag is a press and a hover at the same time, so both scale rules above are
   live throughout it. Cancelling them is what keeps the launcher the size of
   the thing under the pointer while it travels; the position itself comes from
   inset, which nothing here transitions, so it tracks the pointer exactly. */
:host([collapsed]) .launcher[data-dragging] {
  transform: none;
  cursor: grabbing;
}

.launcher .icon-holder {
  width: var(--_launcher-icon-size);
  height: var(--_launcher-icon-size);
}

/* The unread badge rides the launcher's top-right corner. The ring in the
   widget's own background is what separates it from the launcher underneath,
   whatever colour the host themes either one. */
.launcher-badge {
  position: absolute;
  top: -2px;
  right: -2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--_badge-size);
  height: var(--_badge-size);
  padding: 0 5px;
  border-radius: 999px;
  background: var(--_badge-bg);
  color: var(--_badge-fg);
  font-size: var(--_badge-font-size);
  font-weight: 600;
  line-height: 1;
  box-shadow: 0 0 0 2px var(--_bg);
}

.launcher-badge[hidden] {
  display: none;
}

/* The sidebar collapses to an edge rail instead: full height, square, flush
   against the dock. It slides in with the panel rather than popping. */
/* The edge rail. It reads as the docked edge of a panel rather than a coloured
   stripe: the surface the panel is made of, a border on the side it docks
   against, and the accent kept for the icon -- a full-height slab of accent is
   the loudest thing on the page and says the least about itself.

   Content sits at the top rather than centred, because a control floating in
   the middle of a screen-high column has nothing to belong to. */
:host([placement="sidebar"][collapsed]) .launcher {
  inset: 0;
  width: auto;
  height: auto;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
  padding-top: 14px;
  border: 0;
  border-inline-start: 1px solid var(--_border);
  border-radius: 0;
  background: var(--_bg);
  color: var(--_fg);
  box-shadow: none;
  transform: none;
}

:host([placement="sidebar"][data-side="left"][collapsed]) .launcher {
  border-inline-start: 0;
  border-inline-end: 1px solid var(--_border);
}

/* The icon keeps the accent, so there is one obvious thing to press.

   The glyph is sized here rather than left to fill the holder. A glyph in an
   icon holder takes the holder's whole box by default, which is right where the
   holder is only a box and wrong the moment it becomes a filled circle: the
   mark then runs edge to edge and reads as a square crammed into a disc. The
   proportion is the floating launcher's own -- a 26px glyph in a 56px bubble --
   so the two collapsed states look like the same widget. */
:host([placement="sidebar"][collapsed]) .launcher .icon-holder {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--_header-bg);
  color: var(--_header-fg);
}

:host([placement="sidebar"][collapsed]) .launcher .icon-holder .glyph,
:host([placement="sidebar"][collapsed]) .launcher .icon-holder .icon-img {
  width: 16px;
  height: 16px;
}

/* Written down the rail, which is the only direction it fits. Reading upward
   is the convention for a right-hand edge and matches how a docked panel's
   label is set everywhere it appears. */
.rail-label {
  display: none;
}

:host([placement="sidebar"][collapsed]) .rail-label {
  display: block;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  max-height: calc(100% - 96px);
  overflow: hidden;
  font-size: 0.9em;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
  text-overflow: ellipsis;
}

:host([placement="sidebar"][data-side="left"][collapsed]) .rail-label {
  writing-mode: vertical-rl;
  transform: none;
}

/* Every transition in the stylesheet is timed by --_motion, so collapsing it to a
   frame is the whole reduced-motion story: states still change (and display
   still flips at the end of its discrete transition), nothing travels. */
@media (prefers-reduced-motion: reduce) {
  :host {
    --_motion: var(--ag-ui-motion, 0.001s);
  }
}
`;var YE=`
/* Page: full-bleed background with a centred reading column capped at
   --ag-ui-content-max-width, where "full" is edge-to-edge and left-aligned.
   The column comes from symmetric auto padding on the scroll area and
   composer rather than a per-row wrapper, so user pills still right-align and
   the assistant well spans the column. */
:host([placement="page"]) {
  --_inset: var(
    --ag-ui-inset,
    calc(var(--_viewport-inset-top) + var(--_keyboard-inset-top)) var(--_viewport-inset-right)
      var(--_viewport-inset-bottom) var(--_viewport-inset-left)
  );
  --_width: var(--ag-ui-width, var(--_viewport-width));
  --_height: var(--ag-ui-height, var(--_viewport-height));
  --_max-width: var(--ag-ui-max-width, var(--_viewport-width));
  --_max-height: var(--ag-ui-max-height, var(--_viewport-height));
  --_panel-radius: var(--ag-ui-panel-radius, 0);
}

:host([placement="page"]) .messages {
  padding-inline: max(var(--_pad), calc((100% - var(--_content-max-width)) / 2));
}

:host([placement="page"]) .input-row {
  padding-inline: max(12px, calc((100% - var(--_content-max-width)) / 2));
}

/* The rows between the message list and the composer line up with the column
   too. Chips and tray are padding-based while palette and hint are
   margin-based, so each gets its own inline axis nudged by the same gutter. */
:host([placement="page"]) .skill-chips,
:host([placement="page"]) .attachment-tray {
  padding-inline: max(12px, calc((100% - var(--_content-max-width)) / 2));
}

:host([placement="page"]) .skill-palette,
:host([placement="page"]) .skill-hint {
  margin-inline: max(12px, calc((100% - var(--_content-max-width)) / 2));
}

/* In the reading column the assistant well uses the full width; the user
   message stays a right-aligned pill (its default align-self + max-width). */
:host([placement="page"]) .message--assistant {
  max-width: 100%;
}
`;var KE=`
/* \u2500\u2500 Placement presets \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
/* Maximized, from the header control: a corner or docked panel takes the
   maximized size on both axes. Set on the box rather than the size aliases, so
   the size the user dragged is not read and the aliases stay the host's. The
   element refuses the state on page, full, embedded and at 600px or less, so
   no rule here has to. A collapsed attribute written straight on, which the
   element is not told of, still draws the collapsed box. A side column grows
   its width only, below and in the sidebar module. */
:host([maximized]:not([collapsed]):not([placement="side"]):not([placement="sidebar"])) {
  width: var(--_maximized-width);
  height: var(--_maximized-height);
}

:host([placement="bottom-left"]) {
  --_inset: var(
    --ag-ui-inset,
    auto auto calc(var(--_edge-gutter) + var(--_viewport-inset-bottom) + var(--_keyboard-inset))
      calc(var(--_edge-gutter) + var(--_viewport-inset-left))
  );
}

:host([placement="side"]) {
  --_inset: var(--ag-ui-inset, calc(var(--_viewport-inset-top) + var(--_keyboard-inset-top)) var(--_viewport-inset-right) var(--_viewport-inset-bottom) auto);
  --_width: var(--_drag-width, var(--ag-ui-width, 420px));
  --_height: var(--ag-ui-height, var(--_viewport-height));
  --_max-height: var(--ag-ui-max-height, var(--_viewport-height));
  --_panel-radius: var(--ag-ui-panel-radius, 0);
}

:host([placement="side"][maximized]:not([collapsed])) {
  width: var(--_maximized-width);
}

:host([placement="full"]) {
  --_inset: var(
    --ag-ui-inset,
    calc(var(--_viewport-inset-top) + var(--_keyboard-inset-top)) var(--_viewport-inset-right)
      var(--_viewport-inset-bottom) var(--_viewport-inset-left)
  );
  --_width: var(--ag-ui-width, var(--_viewport-width));
  --_height: var(--ag-ui-height, var(--_viewport-height));
  --_max-width: var(--ag-ui-max-width, var(--_viewport-width));
  --_max-height: var(--ag-ui-max-height, var(--_viewport-height));
  --_panel-radius: var(--ag-ui-panel-radius, 0);
}
`;var XE=`
/* Resize grips: every edge and every corner, so the panel can be dragged from
   whichever side the reader is already near. Absent entirely where the
   placement is full-bleed, since there is nothing to drag.

   The whole set is always laid out. Which edges the *layout* pins is not a
   question the stylesheet needs to answer any more -- it decided where the one
   grip went, and there is no longer one grip. The element still measures and
   stamps data-resize-anchor, because it decides what a drag on a pinned edge
   costs in position and which grip carries the tab stop, but no rule here
   reads it. */
.resize-handle {
  position: absolute;
  z-index: 2;
  background: transparent;
  touch-action: none;
}

/* No grips while maximized: the element refuses the resize, so restore always
   lands on the size stored before it. */
:host([maximized]) .resize-handle {
  display: none;
}

.resize-handle:focus-visible {
  outline: 2px solid var(--_accent);
  outline-offset: -2px;
}

/* Corners first in the file and last in the DOM, so they take the pointer
   where they overlap an edge strip. */
.resize-handle--top-left,
.resize-handle--top-right,
.resize-handle--bottom-left,
.resize-handle--bottom-right {
  width: var(--_grip-corner);
  height: var(--_grip-corner);
}

.resize-handle--top-left {
  top: 0;
  left: 0;
  cursor: nwse-resize;
}

.resize-handle--top-right {
  top: 0;
  right: 0;
  cursor: nesw-resize;
}

.resize-handle--bottom-left {
  bottom: 0;
  left: 0;
  cursor: nesw-resize;
}

.resize-handle--bottom-right {
  bottom: 0;
  right: 0;
  cursor: nwse-resize;
}

/* Edge strips, held clear of the corners at both ends so a corner drag is
   never swallowed by the edge next to it. */
.resize-handle--left,
.resize-handle--right {
  top: var(--_grip-corner);
  bottom: var(--_grip-corner);
  width: var(--_grip-edge);
  cursor: ew-resize;
}

.resize-handle--left {
  left: 0;
}

.resize-handle--right {
  right: 0;
}

.resize-handle--top,
.resize-handle--bottom {
  left: var(--_grip-corner);
  right: var(--_grip-corner);
  height: var(--_grip-edge);
  cursor: ns-resize;
}

.resize-handle--top {
  top: 0;
}

.resize-handle--bottom {
  bottom: 0;
}

/* A docked panel a host sized to the whole window has nothing to give a grip: its size
   is the host's, and a place a grip left would outlast that size with the bar back
   under it. They go as they do on a phone. A corner panel keeps them, since it has no
   bar to stand clear of and a grip's place is its own. */
:host([data-collapsed-to="bar"][data-fills-window]) .resize-handle,
:host([data-collapsed-to="none"][data-fills-window]) .resize-handle {
  display: none;
}

/* Docked: the placement owns the height, so the horizontal edges and every
   corner are inert and must not advertise a drag that does nothing. The two
   vertical edges remain, which is the same affordance these placements had
   when there was one grip -- now on both sides, since either may be the inner
   one depending on which side the rail is docked to. */
:host([placement="sidebar"]) .resize-handle--top,
:host([placement="sidebar"]) .resize-handle--bottom,
:host([placement="sidebar"]) .resize-handle--top-left,
:host([placement="sidebar"]) .resize-handle--top-right,
:host([placement="sidebar"]) .resize-handle--bottom-left,
:host([placement="sidebar"]) .resize-handle--bottom-right,
:host([placement="side"]) .resize-handle--top,
:host([placement="side"]) .resize-handle--bottom,
:host([placement="side"]) .resize-handle--top-left,
:host([placement="side"]) .resize-handle--top-right,
:host([placement="side"]) .resize-handle--bottom-left,
:host([placement="side"]) .resize-handle--bottom-right {
  display: none;
}

/* The vertical edges run the full height once no corner shares them. */
:host([placement="sidebar"]) .resize-handle--left,
:host([placement="sidebar"]) .resize-handle--right,
:host([placement="side"]) .resize-handle--left,
:host([placement="side"]) .resize-handle--right {
  top: 0;
  bottom: 0;
  width: var(--_grip-edge-docked);
}

/* Full-bleed: nothing to drag. */
:host([placement="full"]) .resize-handle,
:host([placement="page"]) .resize-handle {
  display: none;
}

/* The visible mark on a grip.

   Filling the whole strip was what the single corner grip did, and at 14px
   square nobody ever saw it. On a strip running the length of an edge the same
   fill reads as a border the panel grew -- square ended, stopping short of the
   corner radius at both ends, and easily mistaken for a rendering fault rather
   than for something to grab.

   So the hit area stays the full strip and the mark is a short pill centred on
   it, which cannot be read as an edge of anything and never meets the radius.

   It shows on hover and focus as well as during the drag. With eight grips, a
   mark that appears only once you are already dragging is a mark that never
   told anyone the grips were there. */
.resize-handle::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background: var(--_accent);
  opacity: 0;
  transition: opacity var(--_motion) var(--_ease);
}

.resize-handle--top::after,
.resize-handle--bottom::after {
  width: var(--_grip-mark-length);
  height: var(--_grip-mark-thickness);
}

.resize-handle--left::after,
.resize-handle--right::after {
  width: var(--_grip-mark-thickness);
  height: var(--_grip-mark-length);
}

/* A corner has no length to run along, so it gets a dot instead of a pill. */
.resize-handle--top-left::after,
.resize-handle--top-right::after,
.resize-handle--bottom-left::after,
.resize-handle--bottom-right::after {
  width: var(--_grip-mark-thickness);
  height: var(--_grip-mark-thickness);
}

.resize-handle:hover::after,
.resize-handle:focus-visible::after {
  opacity: 0.5;
}

/* Equal specificity to the pair above, so source order is what makes the drag
   the stronger of the two states. */
.resize-handle[data-dragging]::after {
  opacity: 0.9;
}
`;var JE=`
/* Sidebar: a full-height docked panel that slides open/closed and
   collapses to a slim icon rail (not the floating launcher). Docked right by
   default; data-side="left" docks it left. Overlay by default \u2014 set
   --ag-ui-position: static (and place this element in your own layout) for a
   host-managed push instead. */
:host([placement="sidebar"]) {
  --_inset: var(--ag-ui-inset, calc(var(--_viewport-inset-top) + var(--_keyboard-inset-top)) var(--_viewport-inset-right) var(--_viewport-inset-bottom) auto);
  --_width: var(--_drag-width, var(--ag-ui-width, 420px));
  --_height: var(--ag-ui-height, var(--_viewport-height));
  --_max-height: var(--ag-ui-max-height, var(--_viewport-height));
  --_panel-radius: var(--ag-ui-panel-radius, 0);
  transition: width var(--_motion) var(--_ease);
}

/* Maximized grows the column's width only: the host and the panel pinned
   inside it, which reads its own width. */
:host([placement="sidebar"][maximized]:not([collapsed])),
:host([placement="sidebar"][maximized]:not([collapsed])) .chat {
  width: var(--_maximized-width);
}

/* A side column leaves --ag-ui-min-page-width of the page beside it, whatever
   its width came from: a drag, the token or maximize. Unset, the host keeps its
   own cap (the fallback makes the second term endless) and the panel reads no
   cap at all. Above the phone width only, where the column is the screen. */
@media (min-width: 601px) {
  :host([placement="sidebar"]),
  :host([placement="side"]) {
    max-width: min(
      var(--_max-width),
      calc(var(--_viewport-width) - var(--_min-page-width-set, calc(-1px * infinity)))
    );
  }

  :host([placement="sidebar"]) .chat {
    max-width: calc(var(--_viewport-width) - var(--_min-page-width-set));
  }
}

:host([placement="sidebar"][data-side="left"]) {
  --_inset: var(
    --ag-ui-inset,
    calc(var(--_viewport-inset-top) + var(--_keyboard-inset-top)) auto var(--_viewport-inset-bottom)
      var(--_viewport-inset-left)
  );
}

/* The docked panel is pinned to the edge it docks against rather than filling
   the host as a flex child. Collapsing shrinks the host to the rail width, and
   a flex child would be squashed to 52px on the way out instead of sliding out
   at full width. */
/* The panel is taken out of flow so the collapse can slide it out at full
   width; see the note above. That makes the host its containing block, and the
   host is only one by accident: it is position: fixed by default. A host that
   takes the documented route to a pushed layout instead of an overlay sets
   --ag-ui-position: static, and a static element establishes nothing -- so the
   panel resolved against the initial containing block, landed at the document
   origin, and scrolled away with the page. Docked left it pinned to the
   document's left edge rather than the host's.

   It looked correct wherever it was first tried, because a full-height column
   at the top of an unscrolled document is exactly where those two answers
   coincide. Containment makes the host a containing block whatever its
   position, so the panel stays in the box the host was given. It is a no-op in
   the default case, which is already positioned. */
:host([placement="sidebar"]) {
  contain: layout;
}

:host([placement="sidebar"]) .chat {
  position: absolute;
  inset: 0 0 0 auto;
  width: var(--_width);
  transform-origin: right center;
}

:host([placement="sidebar"][data-side="left"]) .chat {
  inset: 0 auto 0 0;
  transform-origin: left center;
}

/* Collapsed sidebar: shrink the host to the rail width and slide the panel out
   through the edge it docks against. Higher specificity than the generic
   collapse rules, so it wins regardless of source order. */
/* The rail is the full height of what the host left, not of the screen. It
   said 100vh and pinned its own bottom, which put it under any chrome the host
   had reserved -- and the icon lives at the top of the rail, so the one control
   that reopens the panel was the first thing to disappear behind a sticky
   header. */
:host([placement="sidebar"][collapsed]) {
  width: var(--_rail-width);
  height: var(--_viewport-height);
  max-height: var(--_viewport-height);
  pointer-events: auto;
}

:host([placement="sidebar"][collapsed]) .chat {
  transform: translateX(100%);
}

:host([placement="sidebar"][data-side="left"][collapsed]) .chat {
  transform: translateX(-100%);
}

@media (prefers-reduced-motion: reduce) {
  :host([placement="sidebar"]),
  :host([placement="sidebar"]) .chat {
    transition: none;
  }
}
`;var QE=`
/* Small viewports: one shape, reached from whichever placement the host chose.

   A phone is not an eighth placement, it is an override that collapses the
   others onto one of them. The host picked a placement for the desktop it was
   designing; a 380x560 panel with a 24px margin is not a smaller version of
   that decision, it is most of the screen with a frame drawn round it.

   The breakpoint is a literal because a custom property cannot be read in a
   media query -- which is exactly why there is an opt-out. Everything the block
   sets is a token a host can re-state, but the *trigger* is unreachable, so a
   host whose layout wants a different threshold, or none, sets
   data-small-viewport="off" and keeps its desktop shape at every width. 600px is above every common phone in portrait and below every
   tablet in landscape, and it is a width rather than a pointer test on purpose:
   a touch laptop is coarse-pointered and wide, a narrow desktop window is
   fine-pointered and small, and conflating the two gets both wrong. What the
   pointer decides is which controls make sense, further down.

   The size the user dragged is deliberately not read here. The desktop
   placements read it before the host token, and this block restates the sizes
   without it, so a persisted or freshly dragged size cannot change the shape
   of a phone, and a window narrowed after a drag goes full-bleed.

   Two placements are left alone. "page" is already this shape. "embedded" sits
   in a box the host sized and placed, and taking that over would break the app
   shell it was embedded into -- the host is the only party that knows whether
   its column should become the whole screen. */
@media (max-width: 600px) {
  :host([placement="floating"]:not([data-small-viewport="off"])),
  :host([placement="bottom-left"]:not([data-small-viewport="off"])),
  :host([placement="sidebar"]:not([data-small-viewport="off"])),
  :host([placement="side"]:not([data-small-viewport="off"])),
  :host(:not([placement]):not([data-small-viewport="off"])),
  :host([placement=""]:not([data-small-viewport="off"])) {
    --_inset: var(
      --ag-ui-inset,
      calc(var(--_viewport-inset-top) + var(--_keyboard-inset-top)) var(--_viewport-inset-right)
        calc(var(--_viewport-inset-bottom) + var(--_keyboard-inset))
        var(--_viewport-inset-left)
    );
    --_width: var(--ag-ui-width, var(--_viewport-width));
    --_height: var(--ag-ui-height, var(--_viewport-height));
    --_max-width: var(--ag-ui-max-width, var(--_viewport-width));
    --_max-height: var(--ag-ui-max-height, var(--_viewport-height));
    --_panel-radius: var(--ag-ui-panel-radius, 0);
    --_shadow: var(--ag-ui-shadow, none);
  }

  /* Nothing to resize once the panel is the screen, and the grips would sit
     under the thumbs holding the phone. */
  :host([placement="floating"]:not([data-small-viewport="off"])) .resize-handle,
  :host([placement="bottom-left"]:not([data-small-viewport="off"])) .resize-handle,
  :host([placement="sidebar"]:not([data-small-viewport="off"])) .resize-handle,
  :host([placement="side"]:not([data-small-viewport="off"])) .resize-handle,
  :host(:not([placement]):not([data-small-viewport="off"])) .resize-handle,
  :host([placement=""]:not([data-small-viewport="off"])) .resize-handle {
    display: none;
  }

  /* The bottom bar shows only while collapsed. With the panel open the panel
     is the screen, its header's minimise control is the way back, and a
     second strip fixed to the bottom edge would sit under the keyboard while
     the composer has focus. Hidden by display, so the bar measures 0 and the
     host's padding goes with it. */
  :host([data-collapsed-to="bar"]:not([collapsed]):not([data-small-viewport="off"])) .dock-bar {
    display: none;
  }
}
`;var eT=`
.child-report {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-self: flex-start;
  max-width: 100%;
  min-width: 0;
  padding: 8px 12px;
  border: 1px solid var(--_border);
  border-left: 3px solid var(--_accent);
  border-radius: 8px;
  overflow-wrap: anywhere;
}

.child-report[hidden] {
  display: none;
}

.child-report[data-outcome="failed"] {
  border-left-color: var(--_danger);
}

.child-report-title {
  color: var(--_muted);
  font-size: 0.85em;
}

.child-report-body {
  white-space: pre-wrap;
}

.child-report-link {
  align-self: flex-start;
  max-width: 100%;
  padding: 2px 0;
  border: none;
  background: none;
  font: inherit;
  text-align: left;
  color: var(--_accent);
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
  overflow-wrap: anywhere;
}

.child-report-link:hover {
  text-decoration-thickness: 2px;
}
`;var tT=`
.mcp-app-view-stage[data-display-mode="fullscreen"] {
  position: fixed;
  inset: 0;
  width: auto;
  height: auto;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  overflow: hidden;
  color: var(--_fg);
  z-index: var(--_z-index);
  display: flex;
  flex-direction: column;
  background: var(--_bg);
}

/* The bridge keeps the view's own height inline for the return; the sheet
   outweighs it only while fullscreen. */
.mcp-app-view-stage[data-display-mode="fullscreen"] > .mcp-app-view-frame {
  flex: 1 1 0;
  min-height: 0;
  height: auto !important;
}

.mcp-app-view-exit {
  display: block;
  flex: none;
  align-self: flex-end;
  margin: 8px;
  padding: 4px 12px;
  border: 1px solid var(--_border);
  border-radius: var(--_radius);
  background: var(--_bg);
  color: var(--_fg);
  font: inherit;
  font-size: 0.9em;
  cursor: pointer;
}

.mcp-app-view-exit[hidden] {
  display: none;
}

.mcp-app-view-exit:hover {
  background: var(--_hover);
}

.mcp-app-view-exit:focus-visible {
  outline: 2px solid var(--_ring);
  outline-offset: 2px;
}

/* Whose view a connector's view is, and the domains it was refused: above the
   frame, in the host's styling and outside the frame, inline and fullscreen. */
.mcp-app-view-provenance {
  flex: none;
  margin: 0 0 6px;
  color: var(--_muted);
  font-size: 0.85em;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.mcp-app-view-stage[data-display-mode="fullscreen"] > .mcp-app-view-provenance {
  margin: 0 8px 6px;
}

.mcp-app-view-refused {
  margin-top: 2px;
}

/* The card that asks whether a view may send a message or run a tool: under
   the frame inline, and pinned under it in the fullscreen sheet. Its look is
   the confirmation card's own. */
.mcp-app-view-stage > .mcp-app-consent {
  margin-top: 8px;
}

.mcp-app-view-stage[data-display-mode="fullscreen"] > .mcp-app-consent {
  flex: none;
  margin: 8px;
}
`;var nT=`
.run-notice {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  max-width: 100%;
  margin: 2px 0;
  padding: 3px 10px;
  border: 1px dashed var(--_border);
  border-radius: 999px;
  background: transparent;
  color: var(--_muted);
  font-size: 0.8em;
  line-height: 1.4;
}

.run-notice-icon {
  flex: none;
  opacity: 0.75;
}

/* The one control a notice may carry. Quiet, because it reports something
   already done rather than asking for a decision. */
.run-notice-undo {
  flex: 0 0 auto;
  margin-inline-start: auto;
  padding: 2px 8px;
  border: 1px solid var(--_border);
  border-radius: var(--_radius);
  background: var(--_bg);
  color: var(--_accent);
  font: inherit;
  font-size: 0.9em;
  cursor: pointer;
}

.run-notice-undo:hover:not(:disabled) {
  background: var(--_hover);
}

.run-notice-undo:disabled {
  opacity: 0.5;
  cursor: default;
}

.run-notice-text {
  min-width: 0;
  overflow-wrap: anywhere;
}
`;var rT=`
.subagent-controls {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 2px 0 4px;
}

.subagent-controls[hidden] {
  display: none;
}

.subagent-actions[hidden] {
  display: none;
}

.subagent-question {
  margin: 0;
  color: var(--_fg);
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.subagent-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}

.subagent-steer,
.subagent-answer,
.subagent-cancel,
.subagent-reply-send {
  flex: none;
  padding: 3px 10px;
  border: 1px solid var(--_border);
  border-radius: 6px;
  background: var(--_bg);
  color: var(--_fg);
  font: inherit;
  font-size: 0.9em;
  cursor: pointer;
}

.subagent-steer[aria-expanded="true"],
.subagent-reply-send {
  border-color: var(--_accent);
  color: var(--_accent);
}

/* Answer is the control a waiting task needs, so it is the filled one. */
.subagent-answer {
  border-color: var(--_accent);
  background: var(--_accent);
  color: var(--_on-accent);
}

.subagent-cancel {
  color: var(--_danger);
}

.subagent-steer:disabled,
.subagent-answer:disabled,
.subagent-cancel:disabled,
.subagent-reply-send:disabled {
  cursor: default;
  opacity: 0.6;
}

.subagent-steer[hidden],
.subagent-answer[hidden],
.subagent-cancel[hidden] {
  display: none;
}

.subagent-reply {
  display: flex;
  gap: 6px;
  min-width: 0;
  margin: 0;
}

.subagent-reply[hidden] {
  display: none;
}

.subagent-reply-input {
  flex: 1 1 auto;
  min-width: 0;
  box-sizing: border-box;
  padding: 4px 8px;
  border: 1px solid var(--_border);
  border-radius: 6px;
  background: var(--_bg);
  color: var(--_fg);
  font: inherit;
}

.subagent-control-error {
  margin: 0;
  color: var(--_danger);
  font-size: 0.9em;
}
`;var oT=`
/* \u2500\u2500 Thoughts region \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   A muted, collapsible chain-of-thought at the top of the answer group: open
   while the model reasons, folded once the answer text starts. A block with
   no text is a label alone, with no toggle and no body. */
.thoughts {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: var(--_muted);
}

.thoughts-toggle {
  align-self: flex-start;
  border: none;
  padding: 0;
  background: none;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  color: var(--_muted);
  cursor: pointer;
}

.thoughts-toggle::before {
  content: var(--_disclosure-expanded) " ";
}

.thoughts-toggle[aria-expanded="false"]::before {
  content: var(--_disclosure-collapsed) " ";
}

/* The label is the whole header while the reasoning has no text, a plain line
   with nothing to open; once there is text it sits inside the toggle, which
   sets the same weight. */
.thoughts-label {
  align-self: flex-start;
  font-weight: 600;
}

/* A gentle pulse on the label while reasoning is still streaming. */
.thoughts[data-streaming] .thoughts-label {
  animation: ag-ui-thoughts-pulse 1.4s ease-in-out infinite;
}

@keyframes ag-ui-thoughts-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

.thoughts-body {
  margin: 0;
  padding: 4px 0 4px 10px;
  border-left: 2px solid var(--_border);
  max-height: 220px;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: inherit;
}

.thoughts-body[hidden] {
  display: none;
}

@media (prefers-reduced-motion: reduce) {
  .thoughts[data-streaming] .thoughts-label {
    animation: none;
  }
}
`;var wi=['[data-tool-display="inline"]','[data-tool-display="minimal"]','[data-tool-display="compact"]','[data-tool-display="full"]'].join(", "),me=`:host(:where(:not(${wi})))`,ic=`:host(:is(${wi}))`,iT=['[data-tool-group-display="full"]','[data-tool-group-display="minimal"]','[data-tool-group-display="inline"]'].join(", ");function ur(t){let e=t==="compact"?`:not(${iT})`:`[data-tool-group-display="${t}"]`;return`:host(:where(:not(${wi}))${e}) .tool-group-list .tool-call`}var sT=`
/* \u2500\u2500 The folded tool-step group \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   One quiet row per run of consecutive calls, the cards one click down as
   plain lines rather than boxes. Every rule is scoped to grouped mode, so
   none of it reaches a group drawn earlier once the host moves to a card
   mode. */
${me} .tool-group {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

${me} .tool-group-head {
  appearance: none;
  align-self: flex-start;
  max-width: 100%;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 0 -6px;
  padding: 4px 6px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--_muted);
  font: inherit;
  font-size: var(--_text-sm);
  line-height: 1.3;
  text-align: left;
  cursor: pointer;
}

${me} .tool-group-head:not(:disabled):hover {
  background: var(--_hover);
  color: var(--_fg);
}

/* A one-step row with nothing behind it -- a call with no arguments and no
   result yet, or a blank one -- is a label, not a control: the step group
   disables it and drops its expanded state, and this drops the pointer and
   the chevron. Disabled rather than enabled-and-inert, so it takes no focus. */
${me} .tool-group-head:disabled {
  cursor: default;
}

${me} .tool-group-head:disabled .tool-group-chevron {
  display: none;
}

${me} .tool-group-head:focus-visible {
  outline: 2px solid var(--_ring);
  outline-offset: 1px;
}

${me} .tool-group-label {
  min-width: 0;
  font-weight: 500;
  color: var(--_ink-2);
  overflow-wrap: anywhere;
}

${me} .tool-group-meta {
  min-width: 0;
  color: var(--_muted);
  overflow-wrap: anywhere;
}

/* Each note opens with a middle dot, which also parts the first note from
   the label. */
${me} .tool-group-note::before {
  content: "\\00B7";
  margin: 0 6px 0 2px;
}

/* The pre-approved count belongs to the folded row: opened, each card says it.
   A meta holding nothing else goes with it, or its gap would stay. */
${me} .tool-group[data-open="true"] .tool-group-note--pre-approved,
${me} .tool-group[data-open="true"] .tool-group-meta:has(> .tool-group-note--pre-approved:only-child) {
  display: none;
}

${me} .tool-group[data-state="error"] .tool-group-meta {
  color: var(--_danger);
}

${me} .tool-group-icon {
  flex: none;
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  background: currentColor;
  mask: var(--_ico-check) center / contain no-repeat;
  color: var(--_success);
}

${me} .tool-group[data-state="error"] .tool-group-icon {
  mask-image: var(--_ico-error);
  color: var(--_danger);
}

${me} .tool-group[data-state="running"] .tool-group-icon {
  mask: none;
  background: none;
  border: 2px solid var(--_muted);
  border-top-color: transparent;
  border-radius: 50%;
  animation: ag-ui-tool-spin var(--_tool-spin-duration) linear infinite;
}

/* Waiting on the user: a steady accent dot rather than a spinner, and the
   count in the accent's ink. */
${me} .tool-group[data-state="waiting"] .tool-group-icon {
  mask: none;
  border-radius: 50%;
  transform: scale(0.6);
  background: var(--_accent);
}

${me} .tool-group[data-state="waiting"] .tool-group-meta {
  color: var(--_accent-ink);
  font-weight: 500;
}

${me} .tool-group-chevron {
  flex: none;
  width: 12px;
  height: 12px;
  background: currentColor;
  mask: var(--_ico-chevron) center / contain no-repeat;
  opacity: 0.7;
  transition: transform var(--_motion) var(--_ease);
}

${me} .tool-group[data-open="true"] .tool-group-chevron {
  transform: rotate(90deg);
}

@media (prefers-reduced-motion: reduce) {
  ${me} .tool-group[data-state="running"] .tool-group-icon {
    animation: none;
  }
}

${me} .tool-group-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 2px 0 4px 6px;
  padding-left: 13px;
  border-left: 1px solid var(--_border);
}

${me} .tool-group[data-open="false"] .tool-group-list {
  display: none;
}

/* A card inside the group is one line of the list: icon, name, and its
   Details control at the end, with the arguments and result opening under
   the whole row. Its ink is the second ink in every theme, unless the host
   set the tool token, which then reaches the grouped calls too. */
${me} .tool-group .tool-call {
  max-width: 100%;
  align-self: stretch;
  flex-flow: row wrap;
  align-items: center;
  gap: 2px 10px;
  padding: 3px 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--_tool-fg-set, var(--_ink-2));
  font-family: inherit;
  font-size: var(--_text-sm);
}

${me} .tool-group .tool-call-head {
  flex: 1 1 auto;
  justify-content: flex-start;
}

${me} .tool-group .tool-call-name {
  flex: 0 1 auto;
  font-weight: 450;
}

/* The repeat ordinal on a step whose label an earlier step has. */
${me} .tool-call-repeat {
  color: var(--_muted);
  font-variant-numeric: tabular-nums;
}

${me} .tool-group .tool-call-toggle {
  font-family: inherit;
  font-size: var(--_text-xs);
  color: var(--_muted);
}

${me} .tool-group .tool-call-body,
${me} .tool-group .tool-call-approval,
${me} .tool-group .tool-call-subagent {
  flex-basis: 100%;
}

/* The inner display mode: how an opened group draws its calls. The same
   visibility rules the card modes apply to a flat card, so a call inside the
   group shows the regions the flat card of that mode shows. The flat inline
   mode's chrome rule is left out on purpose: a card in the group has already
   lost its box and is laid out as a row of the list, and that rule's padding
   and gap would undo the row. Selected from the host attribute, so changing it
   restyles groups already on screen. */
${ur("compact")}[data-expanded="false"] .tool-call-section {
  display: none;
}

${ur("inline")} .tool-call-section--args {
  display: none;
}

${ur("minimal")} .tool-call-toggle,
${ur("minimal")} .tool-call-body {
  display: none;
}

/* The toggle over nothing, as the card modes refuse it: under every inner mode
   but compact the arguments are not behind the toggle, so a call whose result
   is missing or blank has nothing for it to open. */
:host(:where(:not(${wi})):is(${iT})) .tool-group-list .tool-call:not([data-has-result]) .tool-call-toggle {
  display: none;
}

/* A call waiting on an approval shows its arguments in every inner mode, as it
   does in every card mode, and for the same reason: the arguments are what
   tell three gated calls of one tool apart. These come after the hides above,
   which they tie with on weight. The arguments region only, never every
   section, since the result region carries the hidden attribute until a
   result exists and a display value here would override it. The arguments
   region carries it too when the call has none, so it is excluded while
   hidden rather than framed empty. */
${ur("minimal")}[data-status="deferred"] .tool-call-body {
  display: flex;
}

${ur("compact")}[data-status="deferred"] .tool-call-section--args:not([hidden]),
${ur("inline")}[data-status="deferred"] .tool-call-section--args:not([hidden]) {
  display: flex;
}

/* A one-step group already names its call in the row, so the card's own head
   is not drawn inside it. Under the minimal inner mode a card is only its head,
   so the row has nothing to open onto and draws no chevron. Grouped-only, so a
   card mode keeps the head. data-count is rewritten live as a run grows.

   A call that records who let it through, a person's decision or a reviewer's
   or routine's approval, keeps its head for that note alone, and keeps the
   chevron under minimal so the note can be reached. */
${me} .tool-group[data-count="1"] .tool-call:not([data-answered-by], [data-decision]) .tool-call-head,
${me} .tool-group[data-count="1"] .tool-call:is([data-answered-by], [data-decision]) .tool-call-head > :not(.tool-call-answered-by, .tool-call-decision) {
  display: none;
}

:host(:where(:not(${wi}))[data-tool-group-display="minimal"]) .tool-group[data-count="1"]:not(:has(.tool-call:is([data-answered-by], [data-decision]))) .tool-group-chevron {
  display: none;
}

/* Grouping is decided as each card is built, so a card mode set afterwards
   finds groups already drawn. It flattens them: the group and its list stop
   generating boxes, the row and the repeat ordinals go, and every card lays
   out as a direct child of the answer, exactly as a card built in that mode
   does. */
${ic} .tool-group,
${ic} .tool-group-list {
  display: contents;
}

${ic} .tool-group-head,
${ic} .tool-call-repeat {
  display: none;
}

/* Each of these declares its own display, which beats the user-agent rule for
   the hidden attribute, so each needs its own. The host prefix is there for
   weight, not scope: it lifts these over the card-mode rules above that set
   display, which are heavier than a bare class and attribute. */
:host .tool-group[hidden],
:host .tool-group-head[hidden],
:host .tool-group-list[hidden] {
  display: none;
}
`;var aT=`
.tool-call {
  align-self: flex-start;
  max-width: 80%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--_tool-bg);
  border: 1px solid var(--_border);
  color: var(--_tool-fg);
}

/* Wraps, because the name is the only flexible child and every badge the row
   gains is taken out of it. An approved call adds a third fixed badge, which in
   a sidebar-width panel left the name 37px and broke it mid-word. Badges drop to
   their own row instead. */
.tool-call-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.tool-call-name {
  /* An auto basis, and a min-width floor rather than zero: the name may shrink,
     but not below something readable, so wrapping moves a badge instead of
     shredding a word. Breaking anywhere still applies to a name that cannot fit
     on a line of its own, which is what keeps a long unbroken tool name inside
     the card. */
  flex: 1 1 auto;
  min-width: 6ch;
  font-weight: 600;
  overflow-wrap: anywhere;
}

/* Leading status icon. Empty in the DOM \u2014 the glyph/spinner is drawn
   here from the card's data-status, so it stays themeable. */
.tool-call-icon {
  flex: none;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  font-size: 12px;
  line-height: 1;
}

/* Pending: a real spinning ring. Speed is tunable; reduced motion stops it. */
.tool-call[data-status="pending"] .tool-call-icon {
  border: 2px solid var(--_muted);
  border-top-color: transparent;
  border-radius: 50%;
  animation: ag-ui-tool-spin var(--_tool-spin-duration) linear infinite;
}

@keyframes ag-ui-tool-spin {
  to { transform: rotate(360deg); }
}

/* Deferred: no spinner, because nothing is spinning. A steady accent dot, since
   the state is waiting-on-you rather than an outcome. */
.tool-call[data-status="deferred"] .tool-call-icon {
  border-radius: 50%;
  background: var(--_accent);
}

/* Settled: a themeable glyph coloured by outcome. */
.tool-call[data-status="done"] .tool-call-icon::before {
  content: var(--_tool-icon-done);
  color: var(--_success);
}

.tool-call[data-status="error"] .tool-call-icon::before {
  content: var(--_tool-icon-error);
  color: var(--_danger);
}

.tool-call[data-status="declined"] .tool-call-icon::before {
  content: var(--_tool-icon-declined);
  color: var(--_muted);
}

/* Not finished: muted like declined, since nothing failed, but its own glyph,
   since nobody refused it either. */
.tool-call[data-status="interrupted"] .tool-call-icon::before {
  content: var(--_tool-icon-interrupted);
  color: var(--_muted);
}

@media (prefers-reduced-motion: reduce) {
  .tool-call[data-status="pending"] .tool-call-icon {
    animation: none;
  }
}

/* Inline display mode: the lightest card. Drop the box chrome so the status row
   reads as one line of the answer; the result toggle still expands below it. */
:host([data-tool-display="inline"]) .tool-call {
  max-width: 100%;
  background: transparent;
  border: none;
  padding: 2px 0;
  gap: 2px;
}

.tool-call-status {
  flex: none;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  background: rgba(127, 127, 127, 0.16);
  color: var(--_muted);
}

.tool-call[data-status="deferred"] .tool-call-status {
  color: var(--_accent);
}

.tool-call[data-status="done"] .tool-call-status {
  color: var(--_success);
}

.tool-call[data-status="error"] .tool-call-status {
  color: var(--_danger);
}

.tool-call[data-status="declined"] .tool-call-status,
.tool-call[data-status="interrupted"] .tool-call-status {
  color: var(--_muted);
}

.tool-call-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tool-call-section {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

/* A call with no arguments drops the region rather than framing an empty
   object, and a settled card drops the result region until it has one -- both
   by setting the hidden property, and an author display beats the user-agent
   rule for that attribute. Without this the region kept laying out: 42px of
   card holding the ARGUMENTS heading over nothing, on every call the agent
   made with no arguments, in the display mode that shows arguments by
   default. */
.tool-call-section[hidden] {
  display: none;
}

/* The heading that tells the two payloads apart. Without it the arguments and
   the result were one run of text and a reader had to guess the boundary. */
.tool-call-section-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--_muted);
}

.skill-item-token {
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 0.92em;
  color: var(--_accent);
  margin-right: 6px;
}

/* The lasting record of a human decision on a gated call \u2014 without it an
   approved call looks exactly like one that was never gated. The answered-by
   mark is the same record for a call a reviewer model or a routine approved
   with no person asked, so it wears the same note. Neither declares a display,
   so the hidden attribute on the decision still hides it. */
.tool-call-decision,
.tool-call-answered-by {
  flex: none;
  font-size: 11px;
  font-style: italic;
  color: var(--_muted);
}

.tool-call-args,
.tool-call-result {
  margin: 0;
  padding: 6px 8px;
  max-height: 160px;
  overflow: auto;
  background: var(--_bg);
  border: 1px solid var(--_border);
  border-radius: 6px;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--_fg);
}

/* A region drawn as something other than raw text (a host formatter's node or
   string, or the readable list), marked by the card. Preformatted
   whitespace is what makes the built-in block read as written, and it is the one
   thing a host cannot want: a table inherits it as mangled cell spacing, and a
   sentence as line breaks nobody typed.

   Whitespace only. The card's own face, frame, padding and scroll cap stay,
   because the card is one visual object -- the head row and the status pill are
   monospaced too -- and a region that dropped the family would be the only part
   of it wearing a different one. A host that wants that restyles the
   tool-card-result part, which does not need the formatter at all. */
.tool-call-args[data-formatted],
.tool-call-result[data-formatted] {
  white-space: normal;
}

/* The heading row of a region: its label, and the View raw control when the
   region drew a readable list. Wraps, so the control drops under the label in a
   narrow panel rather than pushing past the card's edge. */
.tool-call-section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px 8px;
}

/* Plain text, like the Details control: it swaps what the region shows and
   needs no frame of its own. Declares no display, so hidden still hides it. */
.tool-call-raw-toggle {
  border: none;
  padding: 0;
  background: none;
  font: inherit;
  font-size: 10px;
  color: var(--_accent);
  cursor: pointer;
}

/* A record drawn as a label/value list. The label column is as wide as its
   widest label up to twenty characters, so a short key sits on one line and the
   card grows to fit the list (up to its own max width); a longer key wraps in
   that column. The value column keeps a floor of eight characters, so a long
   key in a narrow card cannot starve it. The caps are lengths, not percentages:
   a percentage here resolves against the card's own shrink-to-fit width and
   squeezed every label. A value keeps the line breaks it was written with, since
   the region around it relaxed them. */
.tool-call-fields {
  display: grid;
  grid-template-columns: fit-content(20ch) minmax(8ch, 1fr);
  gap: 2px 10px;
  margin: 0;
}

.tool-call-field {
  display: contents;
}

.tool-call-field-label {
  color: var(--_muted);
  overflow-wrap: anywhere;
}

.tool-call-field-value {
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

/* Words the card chose rather than the tool sent: an empty value and the count
   a nested value collapses to. A yes or no is an answer, so it keeps full colour. */
.tool-call-field-value[data-kind="empty"],
.tool-call-field-value[data-kind="count"] {
  color: var(--_muted);
  font-style: italic;
}

/* Each class above that declares a display keeps the hidden attribute working. */
.tool-call-section-head[hidden],
.tool-call-fields[hidden],
.tool-call-field[hidden] {
  display: none;
}

/* Display modes are pure visibility over one DOM shape, selected from the host
   attribute rather than a value stamped on the card at build time, so flipping
   data-tool-display re-styles cards already on screen. See ToolCallCard.

   Default (no attribute) is the full mode: arguments always visible, result
   behind the toggle. */
.tool-call[data-expanded="false"] .tool-call-section--result {
  display: none;
}

/* Compact: one toggle over both regions, so a settled card is a single line
   until asked. */
:host([data-tool-display="compact"]) .tool-call[data-expanded="false"] .tool-call-section {
  display: none;
}

/* Inline: the result only; the call's arguments are noise at this density. */
:host([data-tool-display="inline"]) .tool-call .tool-call-section--args {
  display: none;
}

/* Minimal: the status row and nothing else, so there is no toggle to press. */
:host([data-tool-display="minimal"]) .tool-call .tool-call-toggle,
:host([data-tool-display="minimal"]) .tool-call .tool-call-body {
  display: none;
}

/* A pending card has no result yet, and in the modes where the arguments are
   hidden too there is nothing behind the toggle. Hide the control rather than
   offer one that expands onto nothing. A deferred card is the same, and its
   arguments are shown unconditionally by the rules below. */
.tool-call[data-status="pending"] .tool-call-toggle,
.tool-call[data-status="deferred"] .tool-call-toggle,
:host([data-tool-display="inline"]) .tool-call[data-status="pending"] .tool-call-toggle {
  display: none;
}

/* A settled card offers the toggle only over something. The card marks
   non-empty arguments with data-has-args and a non-blank result with
   data-has-result, and a call with neither has nothing behind it in any
   mode. Full shows the arguments without the toggle and inline never shows
   them, so there only a result is worth opening; compact folds both. A
   step group restates the full and inline half for the calls inside it. */
.tool-call:not([data-has-args]):not([data-has-result]) .tool-call-toggle,
:host([data-tool-display="full"]) .tool-call:not([data-has-result]) .tool-call-toggle,
:host([data-tool-display="inline"]) .tool-call:not([data-has-result]) .tool-call-toggle {
  display: none;
}

/* The approval prompt for a gated call, rendered inside that call's own card.
   Empty on every card nobody is being asked about, so it collapses instead of
   adding a gap to each one. */
.tool-call-approval:empty {
  display: none;
}

.tool-call-approval {
  margin-top: 8px;
}

/* A card that is asking a question shows what it is asking about, in every
   display mode. Three gated calls of one tool ask the same words, so the
   arguments are the only thing telling them apart, and a density setting must
   not be able to hide the answer to "which one is this". */
:host([data-tool-display="minimal"]) .tool-call[data-status="deferred"] .tool-call-body {
  display: flex;
}

/* The arguments region only, never every section: the result region carries the
   hidden attribute until a result exists, and a display value here overrides it,
   framing an empty RESULT heading under the question. The arguments region is
   hidden too when the call has none, and is left alone then, or it would frame
   an empty ARGUMENTS heading. */
:host([data-tool-display="compact"]) .tool-call[data-status="deferred"] .tool-call-section--args:not([hidden]),
:host([data-tool-display="inline"]) .tool-call[data-status="deferred"] .tool-call-section--args:not([hidden]) {
  display: flex;
}

/* A delegated sub-agent's progress, inside the card that delegated. Empty on
   every card that delegated nothing, so it collapses rather than adding a gap
   to each one -- the same shape the approval slot uses. */
.tool-call-subagent:empty {
  display: none;
}

.tool-call-subagent {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.subagent {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

/* The collapsed row is the status and the expander at once, which is what keeps
   a ten-step child one row until somebody opens it. Full width and left-aligned,
   because it is a line of the card rather than a button on it. */
.child-session-link {
  display: flex;
  align-self: flex-start;
  max-width: 100%;
  padding: 2px 0;
  border: none;
  background: none;
  font: inherit;
  text-align: left;
  color: var(--_accent);
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
  overflow-wrap: anywhere;
}

.child-session-link[hidden] {
  display: none;
}

/* Underlined at rest, because the default accent is close to the body colour
   and the line is what says it is a link; hover thickens the line. */
.child-session-link:hover {
  text-decoration-thickness: 2px;
}

/* A child parked on a person: worded so, and drawn in the danger colour so it
   is seen. Still only a link; the answer is given in the child's thread. */
.child-session-link[data-status="waiting"] {
  color: var(--_danger);
  font-weight: 600;
}

.subagent-row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  box-sizing: border-box;
  padding: 2px 0;
  border: none;
  background: none;
  font: inherit;
  text-align: left;
  color: var(--_muted);
  cursor: pointer;
}

/* Nothing behind the row yet -- a delegation that failed before calling
   anything. Drop the affordances rather than offer a control that expands onto
   an empty region, which is the refusal the card's own toggle already makes. */
.subagent-row:disabled {
  cursor: default;
}

.subagent-row::after {
  content: var(--_disclosure-collapsed);
  flex: none;
  margin-left: auto;
  color: var(--_accent);
}

.subagent-row[aria-expanded="true"]::after {
  content: var(--_disclosure-expanded);
}

.subagent-row:disabled::after {
  display: none;
}

/* Empty in the DOM; the glyph is drawn here from the panel's data-phase, so a
   host re-themes it through the same tool-icon custom properties the card uses. */
.subagent-icon {
  flex: none;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 10px;
  height: 10px;
  font-size: 10px;
  line-height: 1;
}

/* Anything that is not a terminal phase is the child still working. Selected by
   what it is not, so a phase this client has not heard of still spins rather
   than rendering as a blank. A task waiting on an answer is not working, so it
   is left out too and drawn below. */
.subagent[data-phase]:not([data-phase="finished"]):not([data-phase="failed"]):not(
    [data-phase="cancelled"]
  ):not([data-phase="unfinished"]):not([data-awaiting-answer])
  .subagent-icon {
  border: 2px solid var(--_muted);
  border-top-color: transparent;
  border-radius: 50%;
  animation: ag-ui-tool-spin var(--_tool-spin-duration) linear infinite;
}

.subagent[data-phase="finished"] .subagent-icon::before {
  content: var(--_tool-icon-done);
  color: var(--_success);
}

.subagent[data-phase="failed"] .subagent-icon::before {
  content: var(--_tool-icon-error);
  color: var(--_danger);
}

/* A task the parent cancelled, or one still open when the run ended: nothing
   failed, so muted, on the card's own declined and interrupted glyphs. */
.subagent[data-phase="cancelled"] .subagent-icon::before {
  content: var(--_tool-icon-declined);
  color: var(--_muted);
}

.subagent[data-phase="unfinished"] .subagent-icon::before {
  content: var(--_tool-icon-interrupted);
  color: var(--_muted);
}

/* An open question: the task waits on the parent, so a still ring in the accent
   colour instead of the spinner. Cleared on the answer or the close. */
.subagent[data-awaiting-answer] .subagent-icon {
  border: 2px solid var(--_accent);
  border-radius: 50%;
}

@media (prefers-reduced-motion: reduce) {
  .subagent .subagent-icon {
    animation: none;
  }
}

/* The server's own pre-rendered line. Shrinks and wraps rather than pushing the
   chevron out of the card, which is what a fixed-width sibling in a flex row
   does to a panel at sidebar width. */
.subagent-status {
  flex: 1 1 auto;
  min-width: 0;
  overflow-wrap: anywhere;
}

/* The child's own calls. Indented and ruled, so the nesting is visible without
   a second card frame around it. */
.subagent-steps {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-left: 4px;
  padding-left: 10px;
  border-left: 1px solid var(--_border);
}

.subagent-steps[hidden] {
  display: none;
}

.subagent-step {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  color: var(--_muted);
}

.subagent-step-icon {
  flex: none;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 8px;
  height: 8px;
  font-size: 9px;
  line-height: 1;
}

/* No outcome yet: the wire says null while the call is in flight, and the
   absence of the attribute is how that arrives here. A hollow ring, not a
   spinner -- several can be on screen at once and the row above already spins. */
.subagent-step:not([data-ok]) .subagent-step-icon {
  border: 1px solid var(--_muted);
  border-radius: 50%;
}

.subagent-step[data-ok="true"] .subagent-step-icon::before {
  content: var(--_tool-icon-done);
  color: var(--_success);
}

.subagent-step[data-ok="false"] .subagent-step-icon::before {
  content: var(--_tool-icon-error);
  color: var(--_danger);
}

.subagent-step-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow-wrap: anywhere;
}

.tool-call-toggle {
  align-self: flex-start;
  border: none;
  padding: 0;
  background: none;
  font: inherit;
  font-weight: 600;
  color: var(--_accent);
  cursor: pointer;
}

.tool-call-toggle::before {
  content: var(--_disclosure-collapsed) " ";
}

.tool-call-toggle[aria-expanded="true"]::before {
  content: var(--_disclosure-expanded) " ";
}
`;var lT=`
.routine-row {
  flex-direction: column;
  align-items: stretch;
  gap: 0;
}

.routine-row-name {
  font-family: inherit;
}

.routine-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 0 10px 8px;
}

.routine-last {
  margin-inline-end: auto;
  padding: 0;
  border: none;
  background: none;
  color: var(--_muted);
  font: inherit;
  font-size: var(--_text-xs);
}

button.routine-last {
  text-decoration: underline;
  cursor: pointer;
}

.routine-actions .skill-editor-btn {
  padding: 4px 8px;
}

.routine-kinds,
.routine-days {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  font-size: var(--_text-sm);
}

.routine-days {
  gap: 4px;
}

.routine-kinds label,
.routine-day {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

/* A day is a toggle pill: its checkbox stays in the tab order and the
   accessibility tree, out of sight, and the pill shows its state. */
.routine-day {
  position: relative;
  padding: 2px 10px;
  border: 1px solid var(--_border);
  border-radius: 999px;
  color: var(--_muted);
}

.routine-day:has(:checked) {
  border-color: var(--_accent);
  background: var(--_accent);
  color: var(--_on-accent);
}

.routine-day:has(:focus-visible) {
  outline: 2px solid var(--_ring);
  outline-offset: 1px;
}

.routine-day input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.routine-weekly {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.routine-time[hidden],
.routine-weekly[hidden],
.routine-interval[hidden],
.routine-confirm[hidden] {
  display: none;
}

.routine-form select,
.routine-form input[type="number"] {
  box-sizing: border-box;
  width: 100%;
  max-width: 12em;
  padding: 6px 8px;
  border: 1px solid var(--_border);
  border-radius: 6px;
  background: var(--_input-bg);
  color: inherit;
  font: inherit;
}

/* The time is two selects drawn by the panel's tokens, not the browser's
   time popup; they size to their two digits. */
.routine-time {
  display: flex;
  align-items: center;
  gap: 4px;
}

.routine-time select {
  width: auto;
}

.routine-tool .skill-switch span {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.routine-tool code {
  font-family: var(--_code-font);
  font-size: var(--_text-sm);
  overflow-wrap: anywhere;
}

.routine-destructive {
  padding: 0 6px;
  border: 1px solid currentColor;
  border-radius: 999px;
  color: var(--_danger);
  font-size: var(--_text-xs);
}

.routine-confirm {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--_wash);
  font-size: var(--_text-sm);
}

.routine-confirm p {
  flex-basis: 100%;
  margin: 0;
}

.drawer-row-routine {
  align-self: flex-start;
  max-width: 100%;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--_wash);
  color: var(--_muted);
  font-size: 0.72em;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
`;var cT=`
.chat {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  background: var(--_bg);
  border: 1px solid var(--_border);
  border-radius: var(--_panel-radius);
  box-shadow: var(--_shadow);
  overflow: hidden;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--_border);
  background: var(--_header-bg);
  color: var(--_header-fg);
}

/* The header is the panel's title bar: on the placements that let the widget
   be moved it drags the whole thing, matching the launcher's own drag. The
   selector lists those placements rather than asking JS to stamp an attribute,
   because a cursor that appears one frame late reads as a control that only
   sometimes exists. touch-action keeps a finger drag here moving the panel
   instead of scrolling the page behind it. */
:host(:not([placement])) .header,
:host([placement=""]) .header,
:host([placement="floating"]) .header,
:host([placement="bottom-left"]) .header {
  cursor: move;
  touch-action: none;
}

/* A host that turned the drag off keeps a header that says so. */
:host([data-launcher-drag="false"]) .header {
  cursor: auto;
  touch-action: auto;
}

/* A panel that is the screen has nowhere to go, so its header refuses the drag
   and must not offer it. No selector can see that a host has sized the panel to
   the window, so the placement stamps this from the measurement that refuses the
   drag. :host is carried for the specificity, not the scope, as below. Before the
   dragging rule, so a drag the header did take keeps its grabbing cursor. */
:host .header[data-fills-screen] {
  cursor: auto;
}

/* :host is carried for the specificity, not the scope: the placement rules
   above are a host selector plus a class plus an attribute, and a bare
   .header[data-dragging] loses to them -- silently, because the drag still
   works and only the cursor is wrong. */
:host .header[data-dragging] {
  cursor: grabbing;
}

/* The cursor inherits, so a control a host slots into the header would show
   the drag cursor over something the drag deliberately ignores. Named to
   match the controls panel_drag steps aside for. */
.header ::slotted(:is(button, a, input, select, textarea)) {
  cursor: pointer;
}

.header-title {
  flex: 1;
  min-width: 0;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Header / launcher icon holder: a slot, with a data-icon-url <img>
   fallback, sized via --ag-ui-icon-size. */
.icon-holder {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: var(--_icon-size);
  height: var(--_icon-size);
  line-height: 1;
}

.icon-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: var(--_icon-radius);
}

.header-controls {
  display: flex;
  gap: var(--_header-gap);
  flex: none;
}

/* Under every theme: once the host sets the header text, the header behind the
   buttons is the host's colour, so their rest opacity goes. The frame's 0.85
   lets the header through the glyph, which took white on a mid-blue header from
   5.1:1 to 4.2:1. With the header text set, the opacity below reads a colour,
   which no opacity can be, so it is invalid at computed-value time and falls to
   the initial 1; unset, it reads the fallback. The glyph is each theme's own
   business: this inherits the header text, and a theme that draws the buttons
   in another ink reads the same switch to yield. */
.header-btn {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: var(--_header-btn-size);
  height: var(--_header-btn-size);
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  line-height: 1;
  padding: 0;
  border-radius: 6px;
  cursor: pointer;
  opacity: var(--_header-fg-set, 0.85);
}

/* The square is the host's own when it set one; otherwise it is mixed from the
   header text when the host set that, so it reads on any header the host
   painted; otherwise it is the theme's own. See the alias in the token defaults. */
.header-btn:hover {
  opacity: 1;
  background: var(--_header-btn-hover);
}

/* Every built-in header mark is a drawn glyph at the composer's size; the theme
   toggle's holder takes that size too, so its moon matches its neighbours. */
.header-btn .glyph,
.header-btn .icon-holder {
  width: var(--_glyph-size);
  height: var(--_glyph-size);
}
`;var dT=`
/* A sibling of the header rather than inside it, so a press on its padding never
   starts a panel drag; placed under the header by an inline inset the menu sets
   as it opens. */
.header-menu {
  position: absolute;
  inset-inline-end: 8px;
  z-index: 7;
  display: flex;
  flex-direction: column;
  min-width: 11rem;
  max-width: calc(100% - 16px);
  padding: 4px;
  border: 1px solid var(--_border);
  border-radius: 8px;
  background: var(--_bg);
  color: var(--_fg);
  box-shadow: 0 6px 24px rgb(0 0 0 / 16%);
}

/* The display above beats the user-agent rule for the hidden attribute. */
.header-menu[hidden] {
  display: none;
}

/* A control in the menu is a row: its glyph, then its name, in the panel's ink
   rather than the header's, since the menu sits on the panel. The leading :host
   is there for weight, not scope: each theme restates the header button's ink
   at this weight, and this module comes after the themes. */
:host .header-menu .header-btn {
  width: auto;
  height: 32px;
  justify-content: flex-start;
  gap: 10px;
  padding: 0 10px;
  border-radius: 6px;
  color: var(--_fg);
  opacity: 1;
  font-size: 0.875rem;
  text-align: start;
}

:host .header-menu .header-btn:hover,
:host .header-menu .header-btn:focus-visible {
  color: var(--_fg);
  background: var(--_hover);
}

/* The header button's line-height is one font size, which the clip would cut
   the descenders at. */
.header-menu .header-btn::after {
  content: attr(aria-label);
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
`;var uT=`
/* While a full-panel view is open, everything under the header but the view
   is out of the layout. Hidden, not detached: a live view in the transcript
   keeps its frame, and the scroll position survives the visit. The attribute
   selector outranks the display each of these siblings sets at rest. */
.chat[data-panel-view] > :not(.header, .header-menu, .panel-view, .resize-handle) {
  display: none;
}

.panel-view {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  background: var(--_bg);
  color: var(--_fg);
}

/* The display above beats the user-agent rule for the hidden attribute. */
.panel-view[hidden] {
  display: none;
}

.panel-view-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 8px;
  border-bottom: 1px solid var(--_border);
}

.panel-view-heading {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}

.panel-view-title {
  margin: 0;
  font-size: var(--_text-md);
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.panel-view-sub {
  color: var(--_muted);
  font-size: var(--_text-sm);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.panel-view-sub[hidden] {
  display: none;
}

.panel-view-actions {
  display: flex;
  gap: 4px;
}

.panel-view-body {
  flex: 1;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 12px;
}

.panel-view-footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 12px;
  border-top: 1px solid var(--_border);
}

.panel-view-footer[hidden] {
  display: none;
}

.panel-view-status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.panel-view-status:not(:empty) {
  position: static;
  width: auto;
  height: auto;
  clip-path: none;
  padding: 6px 12px;
  font-size: var(--_text-sm);
  color: var(--_muted);
  border-top: 1px solid var(--_border);
}
`;var hT=`
select:not([multiple]):not([size]) {
  appearance: none;
  padding-right: 28px;
  background-image:
    linear-gradient(45deg, transparent 50%, var(--_select-chevron) 50%),
    linear-gradient(135deg, var(--_select-chevron) 50%, transparent 50%);
  background-position:
    calc(100% - 15px) 50%,
    calc(100% - 10px) 50%;
  background-size: 5px 5px;
  background-repeat: no-repeat;
}
`;var pT=`
/* \u2500\u2500 Density \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
:host([density="compact"]) {
  --_font-size: var(--ag-ui-font-size, 13px);
  --_space: var(--ag-ui-space, 6px);
  --_pad: var(--ag-ui-pad, 10px);
  --_msg-pad: var(--ag-ui-msg-pad, 5px 9px);
  --_msg-radius: var(--ag-ui-msg-radius, 10px);
}
`;var fT=`
/* \u2500\u2500 Token defaults \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Every public --ag-ui-* token is read here into a private --_* alias, and
   only the alias is used by the rules below.

   The indirection is what makes ancestor theming work. Declaring the public
   name on :host would set it on the host element, and a value on an element
   always beats one inherited from an ancestor, so tokens put on a wrapper
   would have no effect. Reading the public name with the default as a var()
   fallback leaves it undeclared on the element, so an ancestor's value
   inherits normally while one aimed at the element still wins.

   Two invariants hold this together:
   1. No rule outside a :host block may reference a public name
      directly. A public name read outside these blocks resolves to nothing and
      silently drops its declaration rather than erroring, so the miss shows up
      as a missing colour, not a failure.
   2. Every --_* alias in use is declared here. Aliases inherit like any custom
      property, so an undeclared one would pick up a same-named property from
      the host page; declaring it on :host shields the shadow tree from that. */
:host {
  /* Colors. The default theme, Quiet: three seeds, and every other shade
     mixed from them in oklch, so a host that sets only --ag-ui-accent (or
     only the background and text) gets a whole widget rethemed. The seeds use
     light-dark, so the scheme word on the theme attribute picks the half;
     see scheme_styles in the themes directory. Every derived shade still
     reads its own public token first, so each stays an override point. */
  color-scheme: light;
  --_bg: var(--ag-ui-bg, light-dark(#ffffff, #161618));
  --_fg: var(--ag-ui-fg, light-dark(#1b1b1d, #ececee));
  --_accent: var(--ag-ui-accent, light-dark(#232326, #f0f0f2));
  --_ink-2: var(--ag-ui-ink-2, color-mix(in oklch, var(--_fg) 78%, var(--_bg)));
  --_ink-3: var(--ag-ui-ink-3, color-mix(in oklch, var(--_fg) 64%, var(--_bg)));
  --_line: var(--ag-ui-line, color-mix(in oklch, var(--_fg) 11%, var(--_bg)));
  --_line-strong: var(--ag-ui-line-strong, color-mix(in oklch, var(--_fg) 20%, var(--_bg)));
  --_wash: var(--ag-ui-wash, color-mix(in oklch, var(--_fg) 4.5%, var(--_bg)));
  --_accent-ink: var(--ag-ui-accent-ink, color-mix(in oklch, var(--_accent) 82%, var(--_fg)));
  /* The focus ring is drawn on the panel, so it has to hold 3:1 against
     --_bg whatever accent a host brings (WCAG 2.4.13). Two parts accent to
     three parts ink does that at the worst case, an accent at the far end
     from the ink (white on a light panel, black on a dark one): the ink
     alone sits far above 3:1, and three fifths of it keeps the mix there
     while the hue still reads as the accent. Half and half fell to 2.3:1
     for black on the code theme. The accent over transparent, as before,
     measured only the accent, and a light host accent fell to 1.6:1. */
  --_ring: var(--ag-ui-ring, color-mix(in oklch, var(--_accent) 40%, var(--_fg)));
  /* The user's turn is the accent at a whisper. With Quiet's graphite accent
     that is a neutral wash; once a host sets a brand accent it becomes a tint
     of the brand, which is the one thing Soft does that Quiet keeps. */
  --_user-bg: var(--ag-ui-user-bg, color-mix(in oklch, var(--_accent) 12%, var(--_bg)));
  --_user-fg: var(--ag-ui-user-fg, var(--_fg));
  --_assistant-bg: var(--ag-ui-assistant-bg, transparent);
  --_hover: var(--ag-ui-hover, color-mix(in oklch, var(--_fg) 6%, var(--_bg)));
  --_input-bg: var(--ag-ui-input-bg, var(--_bg));
  --_select-chevron: var(--ag-ui-select-chevron, currentColor);
  --_tool-bg: var(--ag-ui-tool-bg, transparent);
  --_tool-fg: var(--ag-ui-tool-fg, var(--_ink-2));
  --_header-bg: var(--ag-ui-header-bg, var(--_bg));
  --_header-fg: var(--ag-ui-header-fg, var(--_fg));
  /* Switches: a public token read with no fallback, named for it with -set.
     With the token unset the switch computes to the guaranteed-invalid value,
     so a rule that reads it with a fallback gets the fallback; that is how a
     rule tells a token the host set from the theme's default for it. Every
     theme's header buttons follow the header text only once a host sets it,
     and a step group's calls follow the tool token only once a host sets it
     (classic defaults --_tool-fg to the accent, which a group never drew). */
  --_header-fg-set: var(--ag-ui-header-fg);
  --_tool-fg-set: var(--ag-ui-tool-fg);
  /* The header buttons' hover square, by default, once the header text is
     set. Here it is the text at about a fifth, which every browser can mix;
     where relative colour syntax is supported (see the block at the end) it
     is the text's opposite instead. It reads the switch, so it is unset with
     it, and the square below falls to the theme's own: the panel's hover shade
     here, restated by each theme that draws another, so one rule in the frame
     paints them all. */
  --_header-btn-hover-auto: color-mix(in srgb, var(--_header-fg-set) 18%, transparent);
  --_header-btn-hover: var(--ag-ui-header-btn-hover, var(--_header-btn-hover-auto, var(--_hover)));
  --_border: var(--ag-ui-border, var(--_line));
  --_radius: var(--ag-ui-radius, 12px);
  /* The panel's own frame, which is the one corner a placement can put against
     the edge of the viewport. The placements that do (page, sidebar, side, full,
     and all but embedded on a small viewport) square this and leave --_radius alone, so
     the answer well and the controls inside the panel stay as round as the
     theme says: none of them meets that edge. */
  /* What a theme sets for the frame; the effective value below is what a
     placement squares, so the two never fight over one property. A host's
     --ag-ui-radius still rounds the frame, as it did before themes gave the
     frame a radius of its own; only the theme's own default differs. */
  --_frame-radius: var(--ag-ui-frame-radius, var(--ag-ui-radius, 14px));
  --_panel-radius: var(--ag-ui-panel-radius, var(--_frame-radius));

  /* Body text and raised chrome, read only by the code-block copy button.
     The defaults restate what it inherits, so a host that sets neither sees
     no repaint \u2014 see the note on .code-copy. */
  --_text: var(--ag-ui-text, var(--_fg));
  --_surface: var(--ag-ui-surface, transparent);

  /* Message action row: the control box and the mark inside it. The box has a
     floor of 24px so it stays a reliable target at every density. */
  --_action-size: var(--ag-ui-action-size, 28px);
  /* The header's own controls. Sized rather than left to their contents: a row
     of buttons each as wide as the glyph inside it comes out uneven, and uneven
     buttons two pixels apart read as one smudge rather than five controls. */
  --_header-btn-size: var(--ag-ui-header-btn-size, 30px);
  --_header-gap: var(--ag-ui-header-gap, 4px);
  --_action-icon-size: var(--ag-ui-action-icon-size, 15px);
  --_tooltip-bg: var(--ag-ui-tooltip-bg, var(--_fg));
  --_tooltip-fg: var(--ag-ui-tooltip-fg, var(--_bg));

  /* Text and marks drawn on top of the accent and danger fills. Separate
     tokens because they are not free: a host that themes the accent to a pale
     colour has white-on-pale with no way to correct it, which is the one
     theming change that makes a control unreadable rather than merely off. */
  /* Picked from the accent's own luminance where relative colour syntax is
     supported (the first block after this rule). Without it, this value: the
     scheme's colour, which is the right side for each newer theme's own
     accent in both schemes. Classic and code take white instead, in the
     second block. */
  --_on-accent: var(--ag-ui-on-accent, light-dark(#ffffff, #111111));
  --_on-danger: var(--ag-ui-on-danger, #ffffff);

  /* Resize grips: the corner squares and the edge strips between them. Wide
     enough to hit without being wide enough to swallow a click on the content
     underneath, and adjustable for a host with a coarser pointer. */
  --_grip-corner: var(--ag-ui-grip-corner, 14px);
  --_grip-edge: var(--ag-ui-grip-edge, 6px);
  --_grip-edge-docked: var(--ag-ui-grip-edge-docked, 8px);
  /* The mark drawn inside a grip, as opposed to the area it answers to. */
  --_grip-mark-length: var(--ag-ui-grip-mark-length, 28px);
  --_grip-mark-thickness: var(--ag-ui-grip-mark-thickness, 3px);

  /* Status accents for tool-call cards. */
  --_success: var(--ag-ui-success, light-dark(#15803d, #4ade80));
  --_danger: var(--ag-ui-danger, light-dark(#b91c1c, #f87171));
  --_muted: var(--ag-ui-muted, var(--_ink-3));

  /* Tool-call status icon glyphs (override to re-theme) + spinner speed.
     The pending state is the animated ring; the settled states use these. */
  --_tool-icon-done: var(--ag-ui-tool-icon-done, "\u2713");
  --_tool-icon-error: var(--ag-ui-tool-icon-error, "\u2715");
  --_tool-icon-declined: var(--ag-ui-tool-icon-declined, "\u2298");
  --_tool-icon-interrupted: var(--ag-ui-tool-icon-interrupted, "\u25CC");

  /* Disclosure marks on every expandable row. Tokenised for the same reason
     the status icons above are: a host re-theming one set and not the other
     ends up with two vocabularies in one transcript. */
  --_disclosure-collapsed: var(--ag-ui-disclosure-collapsed, "\u25B8");
  --_disclosure-expanded: var(--ag-ui-disclosure-expanded, "\u25BE");
  --_tool-spin-duration: var(--ag-ui-tool-spin-duration, 0.7s);

  /* Answer well (opt-in via data-answer-well) \u2014 boxes a whole assistant turn. */
  --_well-bg: var(--ag-ui-well-bg, transparent);
  --_well-border: var(--ag-ui-well-border, var(--_border));
  --_well-radius: var(--ag-ui-well-radius, var(--_radius));

  /* Surface \u2014 set --ag-ui-shadow: none for a flush, embedded panel. */
  --_frame-shadow: var(--ag-ui-frame-shadow, 0 1px 2px light-dark(rgb(0 0 0 / 0.05), rgb(255 255 255 / 0.04)), 0 12px 32px -16px light-dark(rgb(0 0 0 / 0.22), rgb(0 0 0 / 0.7)));
  --_shadow: var(--ag-ui-shadow, var(--_frame-shadow));
  --_font: var(--ag-ui-font, Inter, ui-sans-serif, system-ui, sans-serif);
  --_serif: var(--ag-ui-serif, Charter, "Bitstream Charter", "Iowan Old Style", Georgia, serif);
  --_font-size: var(--ag-ui-font-size, var(--_text-md));
  /* The type scale. */
  --_text-xs: var(--ag-ui-text-xs, 11.5px);
  --_text-sm: var(--ag-ui-text-sm, 12.5px);
  --_text-md: var(--ag-ui-text-md, 14px);
  --_text-lg: var(--ag-ui-text-lg, 16px);
  --_leading: var(--ag-ui-leading, 1.55);
  --_code-font: var(--ag-ui-code-font, ui-monospace, "SF Mono", Menlo, monospace);

  /* Header / launcher icon box. */
  --_icon-size: var(--ag-ui-icon-size, 22px);
  --_icon-radius: var(--ag-ui-icon-radius, 4px);

  /* Composer \u2014 one bordered surface holding the field and its tool row. */
  --_composer-radius: var(--ag-ui-composer-radius, 12px);
  --_composer-max-height: var(--ag-ui-composer-max-height, 40vh);
  --_tool-btn-size: var(--ag-ui-tool-btn-size, 30px);
  --_send-size: var(--ag-ui-send-size, 30px);
  --_glyph-size: var(--ag-ui-glyph-size, 18px);
  --_glyph-stroke: var(--ag-ui-glyph-stroke, 1.75);

  /* How wide a chart is allowed to get. A cap rather than a width: below it
     the chart fills its column, and above it a wider panel is just a wider
     panel. */
  --_chart-max-width: var(--ag-ui-chart-max-width, 480px);
  /* Chart series. Quiet draws in ink and keeps hues for the series past two. */
  --_chart-1: var(--ag-ui-chart-1, var(--_fg));
  --_chart-2: var(--ag-ui-chart-2, color-mix(in oklch, var(--_fg) 32%, var(--_bg)));
  --_chart-3: var(--ag-ui-chart-3, #e0803c);
  --_chart-4: var(--ag-ui-chart-4, #b563d8);
  --_chart-5: var(--ag-ui-chart-5, #d84f6e);
  --_chart-6: var(--ag-ui-chart-6, #3ba7c4);

  /* Unread badge on the launcher. */
  --_badge-bg: var(--ag-ui-badge-bg, var(--_danger));
  --_badge-fg: var(--ag-ui-badge-fg, #ffffff);
  --_badge-size: var(--ag-ui-badge-size, 18px);
  --_badge-font-size: var(--ag-ui-badge-font-size, 11px);

  /* The floating launcher a collapsed widget shrinks to. */
  --_launcher-size: var(--ag-ui-launcher-size, 48px);
  --_launcher-bg: var(--ag-ui-launcher-bg, var(--_bg));
  --_launcher-fg: var(--ag-ui-launcher-fg, var(--_fg));
  --_launcher-radius: var(--ag-ui-launcher-radius, 14px);
  --_launcher-icon-size: var(--ag-ui-launcher-icon-size, 22px);
  --_launcher-inset: var(--ag-ui-launcher-inset, auto 0 0 auto);

  /* Motion. One duration and two curves drive every collapse, expand and
     slide-over, so the widget accelerates and settles as one thing. The
     default curve decelerates into place; the pop curve overshoots slightly,
     for something arriving. */
  --_motion: var(--ag-ui-motion, 0.28s);
  --_ease: var(--ag-ui-ease, cubic-bezier(0.32, 0.72, 0, 1));
  --_ease-pop: var(--ag-ui-ease-pop, cubic-bezier(0.34, 1.36, 0.64, 1));

  /* Spacing \u2014 the density preset overrides these. */
  --_space: var(--ag-ui-space, 10px);
  --_pad: var(--ag-ui-pad, 16px);
  --_msg-pad: var(--ag-ui-msg-pad, 8px 12px);
  --_msg-radius: var(--ag-ui-msg-radius, 12px);

  /* Edges of the viewport the host has already spent, and that a fixed
     placement must therefore stay out of: a sticky nav bar, a docked toolbar,
     a device's safe area. Four longhands rather than one shorthand because a
     custom property is a token stream and CSS cannot index one -- the height
     arithmetic below needs the vertical pair on its own.

     Every fixed placement derives from these, and the heights subtract them in
     one place. A host that reserved its chrome by restating --ag-ui-inset per
     placement had to keep --ag-ui-height in step by hand, and forgetting it
     overflowed the panel past the bottom of the screen with nothing to say so.

     These take env(safe-area-inset-*) verbatim, which is what a full-bleed
     placement wants on a device with a notch. */
  --_viewport-inset-top: var(--ag-ui-viewport-inset-top, 0px);
  --_viewport-inset-right: var(--ag-ui-viewport-inset-right, 0px);
  --_viewport-inset-bottom: var(--ag-ui-viewport-inset-bottom, 0px);
  --_viewport-inset-left: var(--ag-ui-viewport-inset-left, 0px);
  /* What is left of the viewport once the host's chrome is taken out, on both
     axes, so a placement never composes this itself and no host can subtract
     an edge from the position and forget it in the height.

     Settable in their own right, and that is not only convention: an on-screen
     keyboard changes no viewport-percentage length -- not vh, not dvh, not svh
     -- so a full-bleed panel on a phone has to be told the height rather than
     deriving it. The value to publish there is the visual viewport's. */
  --_viewport-height: var(
    --ag-ui-viewport-height,
    calc(
      min(var(--_visual-viewport-inset-top) + var(--_visual-viewport-height), 100dvh - var(--_viewport-inset-bottom)) -
        var(--_viewport-inset-top) - var(--_keyboard-inset-top)
    )
  );
  /* That default is the host's box cut to the part of the screen the user can
     see: from the top the panel starts at, the host's reserved top moved down
     by the keyboard inset below, to whichever is further up, the bottom of the
     visible area or the host's reserved bottom. Where nothing has measured, the
     visible area is the layout viewport with no pan, and this is the host's
     box exactly.

     Cut rather than replaced. A measured height used as the whole answer kept
     a bar the host reserved at the top in the position and out of the height,
     so the panel ran that far past the bottom of the visible area, with its
     composer behind the keyboard. */
  /* The measured height of the part of the screen the user can actually see,
     written by the element from the visual viewport and falling back to the
     layout viewport where nothing has measured yet.

     This is the on-screen keyboard, and it needs measuring because no CSS
     length describes it: an on-screen keyboard has no effect on any
     viewport-percentage unit, so 100vh, 100dvh and 100svh are all the same
     number with the keyboard up as without it. A full-bleed panel sized from
     any of them puts its composer behind the keyboard the user is typing into.

     Separate from the token above so a host that states the usable height
     outright still wins: the element writes this one inline, and an inline
     value would otherwise outrank the host's own rule.

     The fallback is dvh rather than vh because the browser's own bars do move
     it, where a keyboard does not. iOS Safari resolves vh to the viewport with
     its bars collapsed, so on a page that does not scroll them away a panel
     sized from it ran under the address bar by the bars' height -- 40px on
     the phone measured -- with a docked composer underneath. dvh is the
     viewport with the bars as they are. */
  --_visual-viewport-height: var(--ag-ui-visual-viewport-height, 100dvh);
  /* How much of the layout viewport is hidden below the visible one, measured
     and written by the element alongside the height above.

     A shorter panel is not enough on its own for anything anchored to the
     bottom. A floating widget is positioned against the layout viewport, so
     with a keyboard up its bottom edge -- and the launcher that lives at that
     corner -- sits behind the keyboard however tall the panel is. This is what
     lifts it clear. */
  /* Two tokens, for the same reason the height above has two: the element
     writes the measurement inline, and a host that states its own value needs
     a knob that outranks that write rather than one the next write replaces.
     A host wanting no keyboard lift at all sets --ag-ui-keyboard-inset: 0px. */
  --_keyboard-inset: var(--ag-ui-keyboard-inset, var(--_visual-viewport-inset-bottom));
  --_visual-viewport-inset-bottom: var(--ag-ui-visual-viewport-inset-bottom, 0px);
  /* How far a panel anchored at the top moves down for a keyboard, below the
     top the host reserved. With the same two-token shape as the lift above;
     0px keeps the panel at the host's top.

     To show the field being typed into, a browser pans the visible area down
     the layout viewport, and a fixed element stays against the layout top, so
     a panel that did not move showed only its lower part, from the pan down,
     with its header off the screen and an empty band under it. It moves by
     what the pan goes past the host's reserved top, not by the whole pan: the
     pan scrolls a bar reserved there away with the rest of the page rather
     than pushing it down, and adding the two put the panel a whole bar below
     the visible area. A corner panel anchored at the bottom does not use this,
     because the band below already accounts for the pan. */
  --_keyboard-inset-top: var(--ag-ui-keyboard-inset-top, max(0px, var(--_visual-viewport-inset-top) - var(--_viewport-inset-top)));
  /* How much of the layout viewport is hidden above the visible one: how far
     the browser panned. Measured and written by the element with the two
     above. */
  --_visual-viewport-inset-top: var(--ag-ui-visual-viewport-inset-top, 0px);
  --_viewport-width: var(
    --ag-ui-viewport-width,
    calc(100vw - var(--_viewport-inset-left) - var(--_viewport-inset-right))
  );

  /* Layout \u2014 override from outside to dock the widget anywhere.
     Set --ag-ui-position: static (and place this element in your own
     grid/flex layout) to embed it in the page flow instead of floating. */
  --_position: var(--ag-ui-position, fixed);
  --_z-index: var(--ag-ui-z-index, 2147483000);
  /* A size the user dragged, written inline on the host by the placement
     code, and read ahead of the host's tokens so the drag wins. There is no
     public token behind it; it is declared initial here only so a chat that
     was never dragged does not inherit one, from a dragged chat it is
     slotted into or from any page rule naming it. The inline value still
     beats this default. */
  --_drag-width: initial;
  --_drag-height: initial;
  /* Where a docked panel stands, written inline the same way by the placement
     code: the bottom bar's height, or the host anchor's distance from the
     bottom and right edges, or from the top to its bottom for a panel opening
     below it. Read only by the dock rules, each with a 0px fallback; declared
     initial so it never inherits any of them. */
  --_dock-bottom: initial;
  --_dock-right: initial;
  --_dock-top: initial;
  /* Where the conversation list stands beside the host's button under
     collapse-to="none", written inline by the element from the button's box.
     Declared initial for the same reason. */
  --_threads-top: initial;
  --_threads-bottom: initial;
  --_threads-right: initial;
  --_threads-room: initial;
  /* The gap between a panel and the host's own button it rises from under
     collapse-to="none". The button usually sits inside a taller toolbar, so a
     host sets this to the button's distance from the toolbar's top plus the
     clearance it wants, and the panel stands clear of the toolbar. */
  --_anchor-gap: var(--ag-ui-anchor-gap, 8px);
  --_width: var(--_drag-width, var(--ag-ui-width, 380px));
  --_height: var(--_drag-height, var(--ag-ui-height, 560px));
  /* The gutter a resting floating panel keeps between itself and the edge of
     the box the host left free. One number, because the inset below spends it
     and the cap beneath has to know it was spent. */
  --_edge-gutter: var(--ag-ui-edge-gutter, 24px);
  --_inset: var(
    --ag-ui-inset,
    auto calc(var(--_edge-gutter) + var(--_viewport-inset-right))
      calc(var(--_edge-gutter) + var(--_viewport-inset-bottom) + var(--_keyboard-inset)) auto
  );
  /* The cap is what the host left free, less the *one* gutter the inset above
     spends on the anchored edge -- not two, and not none.

     Two was the first answer and it was felt on one axis only. The arithmetic
     says why: the default panel is 560 tall against a cap of the viewport
     minus 48, which on an 800px screen with a header reserved is 72px of
     headroom, so the height reaches its cap almost immediately; the default
     width is 380 against a cap near 1230, which is 850px nothing ever reaches.
     Once the size is capped a grip cannot grow the panel, so a pull on the
     anchored edge is written as position instead and the panel travels, and a
     pull on the free edge stops a whole gutter short of an edge a drag can
     reach.

     None was the correction, and it overshot: the panel is anchored bottom-
     right with a gutter already spent there, so a cap of the full usable
     height puts the far edge exactly one gutter outside it. On an 800px screen
     with nothing reserved that is a top of -24 -- the header, and every
     control in it, off the top of the window. Reserve a 120px header and it
     sits inside that instead, which is the one thing the reservation exists to
     prevent.

     One is the fixed point of both complaints. A resting panel grown to the
     cap runs from the usable near edge to its gutter on the far one, so the
     near edge is reachable by a resize exactly as it is by a drag, and neither
     can put any part of the panel outside the box. */
  --_max-width: var(--ag-ui-max-width, calc(var(--_viewport-width) - var(--_edge-gutter)));
  --_max-height: var(--ag-ui-max-height, calc(var(--_viewport-height) - var(--_edge-gutter)));
  /* The size the header's maximize control grows the panel to: the cap above
     unless the host names one. A side column reads the width only. */
  --_maximized-width: var(--ag-ui-maximized-width, var(--_max-width));
  --_maximized-height: var(--ag-ui-maximized-height, var(--_max-height));
  /* The page a side column must leave beside it. A switch, as above: unset, a
     cap that reads it with no fallback drops out and caps nothing. */
  --_min-page-width-set: var(--ag-ui-min-page-width);
  /* Reading-column width for placement="page" (full-bleed, centred content). */
  --_content-max-width: var(--ag-ui-content-max-width, 820px);
  /* The greeting over an empty full-page conversation. The size scales with
     the viewport between a phone and a desktop rather than stepping at a
     breakpoint. */
  --_greeting-font: var(--ag-ui-greeting-font, var(--_font));
  --_greeting-size: var(--ag-ui-greeting-size, clamp(1.5rem, 4vw, 2.25rem));
  /* Slim rail the sidebar placement collapses to. Only that placement reads
     it, but it is declared here so every alias has a default in one place. */
  --_rail-width: var(--ag-ui-rail-width, 52px);

  position: var(--_position);
  inset: var(--_inset);
  z-index: var(--_z-index);
  width: var(--_width);
  max-width: var(--_max-width);
  height: var(--_height);
  max-height: var(--_max-height);
  display: flex;
  font-family: var(--_font);
  font-size: var(--_font-size);
  color: var(--_fg);

  /* Surfaces a theme can tint; Quiet leaves them neutral. */
  --_tint: var(--ag-ui-tint, var(--_wash));
  --_tint-2: var(--ag-ui-tint-2, var(--_user-bg));

  /* Status marks drawn as masks, so they take the colour of their state. */
  --_ico-check: var(--ag-ui-ico-check, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 8.5l3 3 6-7'/%3E%3C/svg%3E"));
  --_ico-error: var(--ag-ui-ico-error, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round'%3E%3Ccircle cx='8' cy='8' r='6.2'/%3E%3Cpath d='M8 4.9v3.7M8 11.1v.1'/%3E%3C/svg%3E"));
  --_ico-declined: var(--ag-ui-ico-declined, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round'%3E%3Ccircle cx='8' cy='8' r='6.2'/%3E%3Cpath d='M3.8 12.2l8.4-8.4'/%3E%3C/svg%3E"));
  --_ico-chevron: var(--ag-ui-ico-chevron, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 3.5l4.5 4.5L6 12.5'/%3E%3C/svg%3E"));
}

/* The colour drawn on the accent, from the accent's own luminance: white on
   an accent darker than WCAG relative luminance 0.179, black on a lighter
   one. That is the crossover where the two give the same contrast, so the
   pick is always the better of the two and never under 4.58:1. A threshold on
   oklch lightness was tried first and missed: indigo 500 sits under the
   threshold that works for greys and took white at 4.47:1. Each channel is
   the same expression over the linear channels, so the result is pure black
   or pure white. A host that sets a mid-tone brand accent in the dark scheme
   would otherwise get the scheme's near-black on it. Relative colour syntax
   with channel arithmetic is Chrome 119, Firefox 128 and Safari 18. Of the
   browsers at or above this package's floor (Chrome 123, Firefox 120, Safari
   17.5), Firefox 120 to 127 lack it, and Safari 17.5 and 17.6 parse an older
   draft that rejects this expression, so the test below asks for the exact
   expression and those engines keep the fallback above. light-dark needs no
   such test: the floor is set where every engine has it. */
@supports (color: color(from red srgb-linear clamp(0, (0.179 - (0.2126 * r + 0.7152 * g + 0.0722 * b)) * 100000, 1) 0 0)) {
  :host {
    --_on-accent: var(--ag-ui-on-accent, color(from var(--_accent) srgb-linear clamp(0, (0.179 - (0.2126 * r + 0.7152 * g + 0.0722 * b)) * 100000, 1) clamp(0, (0.179 - (0.2126 * r + 0.7152 * g + 0.0722 * b)) * 100000, 1) clamp(0, (0.179 - (0.2126 * r + 0.7152 * g + 0.0722 * b)) * 100000, 1)));
  }
}

/* Without relative colour syntax, classic and code keep the white they drew
   before the theme set, not the scheme's colour: their accents are dark in
   both schemes. Only on that path, so where the pick can be computed it is.
   The condition is the one above, negated, and must stay its exact twin. */
@supports not (color: color(from red srgb-linear clamp(0, (0.179 - (0.2126 * r + 0.7152 * g + 0.0722 * b)) * 100000, 1) 0 0)) {
  :host([theme~="classic"]),
  :host([theme~="code"]) {
    --_on-accent: var(--ag-ui-on-accent, #ffffff);
  }
}

/* The header buttons' default hover square as the header text's opposite,
   so white text gets a darker square and dark text a lighter one. A square
   mixed from the text itself moves the ground toward the glyph: white on a
   mid-blue header fell from 5.1:1 to 3.75:1 under the pointer. Moving away
   from it can only raise what the host's own pair reads. Gated on this
   exact expression, so a browser that cannot compute it keeps the square
   mixed from the text rather than losing the square altogether. */
@supports (color: rgb(from red calc(255 - r) calc(255 - g) calc(255 - b))) {
  :host {
    --_header-btn-hover-auto: color-mix(in srgb, rgb(from var(--_header-fg-set) calc(255 - r) calc(255 - g) calc(255 - b)) 18%, transparent);
  }
}
`;var mT=`
.skill-rows {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.skill-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  border-radius: 8px;
}

.skill-row:hover {
  background: var(--_hover);
}

.skill-row-open {
  display: grid;
  gap: 2px;
  flex: 1;
  min-width: 0;
  padding: 8px 10px;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.skill-row-name {
  font-family: var(--_code-font);
  font-size: var(--_text-sm);
  font-weight: 600;
}

/* The name and its scope badge share a line; a long name wraps rather than
   pushing the badge out of the row. */
.skill-row-line {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
}

.skill-row-line[hidden] {
  display: none;
}

.skill-row-line > .skill-row-name {
  min-width: 0;
  overflow-wrap: anywhere;
}

.skill-row-scope {
  flex: 0 0 auto;
  padding: 0 6px;
  border: 1px solid var(--_border);
  border-radius: 999px;
  color: var(--_muted);
  font-size: var(--_text-xs);
}

.skill-row-desc {
  color: var(--_muted);
  font-size: var(--_text-sm);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.skill-row-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--_muted);
  font-size: var(--_text-xs);
}

.skill-row--off .skill-row-name,
.skill-row--off .skill-row-desc {
  opacity: 0.6;
}

.skill-row > .skill-editor-btn {
  margin: 8px 8px 0 0;
  flex: 0 0 auto;
}

.skill-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 32px 12px;
  text-align: center;
}

.skill-empty h3 {
  margin: 0;
  font-size: var(--_text-md);
}

.skill-empty p {
  margin: 0;
  color: var(--_muted);
  max-width: 32ch;
}

.skill-empty code {
  white-space: nowrap;
}

.skill-editor-unavailable {
  margin: 0;
  color: var(--_muted);
}

.skill-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skill-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  border: none;
  min-width: 0;
}

.skill-field-label {
  padding: 0;
  font-size: var(--_text-sm);
  font-weight: 600;
}

.skill-field input[type="text"],
.skill-field textarea {
  box-sizing: border-box;
  width: 100%;
  padding: 6px 8px;
  border: 1px solid var(--_border);
  border-radius: 6px;
  background: var(--_input-bg);
  color: inherit;
  font: inherit;
}

.skill-field-slash {
  display: flex;
  align-items: center;
  gap: 2px;
  font-family: var(--_code-font);
}

.skill-form-body {
  min-height: 160px;
  font-family: var(--_code-font);
  font-size: var(--_text-sm);
  resize: vertical;
}

.skill-field--bad input[type="text"],
.skill-field--bad textarea {
  border-color: var(--_danger);
}

.skill-field-hint {
  color: var(--_muted);
  font-size: var(--_text-xs);
}

.skill-field-error,
.skill-form-error {
  color: var(--_danger);
  font-size: var(--_text-sm);
}

.skill-field-error[hidden],
.skill-form-error[hidden],
.skill-notice[hidden] {
  display: none;
}

.skill-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 0;
  cursor: pointer;
}

.skill-switch span {
  display: flex;
  flex-direction: column;
}

.skill-switch b {
  font-weight: 500;
}

.skill-switch small {
  color: var(--_muted);
  font-size: var(--_text-xs);
}

.skill-notice {
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--_wash);
  font-size: var(--_text-sm);
}

.skill-editor-grow {
  flex: 1;
}

.skill-editor-btn {
  padding: 6px 12px;
  border: 1px solid var(--_border);
  border-radius: 6px;
  background: var(--_bg);
  color: var(--_fg);
  font: inherit;
  font-size: var(--_text-sm);
  cursor: pointer;
  white-space: nowrap;
}

.skill-editor-btn:hover {
  border-color: var(--_accent);
}

.skill-editor-btn--primary {
  border-color: var(--_accent);
  background: var(--_accent);
  color: var(--_on-accent);
}

.skill-editor-btn--ghost {
  border-color: transparent;
  background: transparent;
}

.skill-editor-btn--danger {
  border-color: transparent;
  background: transparent;
  color: var(--_danger);
}

.skill-editor-btn--block {
  flex: 1;
}
`;var gT=`
/* \u2500\u2500 Classic \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   The status pill draws its state's colour on a grey wash, which measured
   3.75:1 for done in the light scheme and under 2.5:1 in the dark one. Each
   state's ink is pulled halfway to the text colour: darker on the light
   panel, lighter on the dark one, still recognisably its state. Scoped to
   classic, so code keeps the pill it always had. */
:host([theme~="classic"]) .tool-call-status {
  color: color-mix(in oklch, var(--_muted) 50%, var(--_fg));
}

:host([theme~="classic"]) .tool-call[data-status="deferred"] .tool-call-status {
  color: color-mix(in oklch, var(--_accent) 50%, var(--_fg));
}

:host([theme~="classic"]) .tool-call[data-status="done"] .tool-call-status {
  color: color-mix(in oklch, var(--_success) 50%, var(--_fg));
}

:host([theme~="classic"]) .tool-call[data-status="error"] .tool-call-status {
  color: color-mix(in oklch, var(--_danger) 50%, var(--_fg));
}

/* The browser's default placeholder measured 3.93:1 on the dark composer.
   The muted ink clears 4.5:1 in both schemes. */
:host([theme~="classic"]) .input::placeholder {
  color: var(--_muted);
  opacity: 1;
}
`;var vT=`
/* \u2500\u2500 Classic \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Today's indigo header, accent user bubble, round launcher and heavy
   shadow, in both schemes. The code theme starts from these as well, since
   it was always this structure in a terminal palette. */
:host([theme~="classic"]),
:host([theme~="code"]) {
  --_bg: var(--ag-ui-bg, light-dark(#ffffff, #15151f));
  --_fg: var(--ag-ui-fg, light-dark(#1a1a2e, #e8e8f2));
  --_accent: var(--ag-ui-accent, #4f46e5);
  --_user-bg: var(--ag-ui-user-bg, #4f46e5);
  --_user-fg: var(--ag-ui-user-fg, #ffffff);
  --_assistant-bg: var(--ag-ui-assistant-bg, light-dark(#f1f1f6, #25253a));
  --_hover: var(--ag-ui-hover, light-dark(#e7e7ee, #303049));
  --_tool-bg: var(--ag-ui-tool-bg, var(--_assistant-bg));
  --_tool-fg: var(--ag-ui-tool-fg, var(--_accent));
  --_header-bg: var(--ag-ui-header-bg, light-dark(var(--_accent), #1f1f30));
  --_header-fg: var(--ag-ui-header-fg, light-dark(#ffffff, #e8e8f2));
  --_header-btn-hover: var(--ag-ui-header-btn-hover, var(--_header-btn-hover-auto, rgba(255, 255, 255, 0.18)));
  --_border: var(--ag-ui-border, light-dark(#e2e2ec, #33334a));
  --_muted: var(--ag-ui-muted, light-dark(#6b7280, #9aa0b4));
  --_success: var(--ag-ui-success, #15803d);
  --_danger: var(--ag-ui-danger, #b91c1c);
  --_tooltip-bg: var(--ag-ui-tooltip-bg, #1f2430);
  --_tooltip-fg: var(--ag-ui-tooltip-fg, #f5f6fa);
  --_font: var(--ag-ui-font, inherit);
  --_frame-radius: var(--ag-ui-frame-radius, var(--_radius));
  --_frame-shadow: var(--ag-ui-frame-shadow, 0 12px 32px light-dark(rgba(20, 20, 50, 0.18), rgba(0, 0, 0, 0.5)));
  --_composer-radius: var(--ag-ui-composer-radius, 14px);
  --_msg-radius: var(--ag-ui-msg-radius, 14px);
  --_launcher-size: var(--ag-ui-launcher-size, 56px);
  --_launcher-bg: var(--ag-ui-launcher-bg, var(--_header-bg));
  --_launcher-fg: var(--ag-ui-launcher-fg, var(--_header-fg));
  --_launcher-radius: var(--ag-ui-launcher-radius, 50%);
  --_launcher-icon-size: var(--ag-ui-launcher-icon-size, 26px);
  --_chart-1: var(--ag-ui-chart-1, #4f7cff);
  --_chart-2: var(--ag-ui-chart-2, #21b573);
}

/* Classic's contrast fixes, which code does not share. The indigo accent
   measured 2.38:1 as tool-name text on the dark card, and the old success
   green 2.38:1 as the done mark there; in the dark scheme the tool name
   takes the accent mixed halfway to the text colour, and success the
   lighter green the other themes use. The light half is unchanged. */
:host([theme~="classic"]) {
  --_tool-fg: var(--ag-ui-tool-fg, light-dark(var(--_accent), color-mix(in oklch, var(--_accent) 50%, var(--_fg))));
  --_success: var(--ag-ui-success, light-dark(#15803d, #4ade80));
}
`;var bT=`
/* \u2500\u2500 Code \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Dark only, monospace, green accent. Restates the colours classic sets,
   after it, so code wins wherever the two would both apply. */
:host([theme~="code"]) {
  --_bg: var(--ag-ui-bg, #0d1117);
  --_fg: var(--ag-ui-fg, #c9d1d9);
  --_accent: var(--ag-ui-accent, #3fb950);
  --_user-bg: var(--ag-ui-user-bg, #238636);
  --_assistant-bg: var(--ag-ui-assistant-bg, #161b22);
  --_hover: var(--ag-ui-hover, #21262d);
  --_header-bg: var(--ag-ui-header-bg, #010409);
  --_header-fg: var(--ag-ui-header-fg, #c9d1d9);
  --_border: var(--ag-ui-border, #30363d);
  --_muted: var(--ag-ui-muted, #8b949e);
  --_font: var(--ag-ui-font, var(--_code-font));
  --_frame-shadow: var(--ag-ui-frame-shadow, 0 12px 32px rgba(0, 0, 0, 0.6));
}
`;var yT=`
/* \u2500\u2500 Ledger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Structure only; the tokens are in ledger_tokens. Serif for what the
   agent says, monospace for what the machine did. */

:host([theme~="ledger"]) .chat {
  line-height: var(--_leading);
  border-color: var(--_line-strong);
}

:host([theme~="ledger"]) .header {
  padding: 8px 10px 8px 14px;
  border-bottom-color: var(--_line-strong);
}

:host([theme~="ledger"]) .header-title {
  font-family: var(--_code-font);
  font-size: var(--_text-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

:host([theme~="ledger"]) .header-title::before {
  content: "";
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 8px;
  background: var(--_accent);
  vertical-align: 1px;
}

/* Both inks yield once the host sets the header text, since the header behind
   them is then the host's colour (see the switches in the token defaults). */
:host([theme~="ledger"]) .header-btn {
  color: var(--_header-fg-set, var(--_ink-3));
  border-radius: 3px;
}

:host([theme~="ledger"]) .header-btn:hover {
  color: var(--_header-fg-set, var(--_fg));
}

:host([theme~="ledger"]) .message--user {
  align-self: stretch;
  max-width: 100%;
  margin-top: 6px;
  padding: 2px 0 2px 12px;
  border-left: 2px solid var(--_fg);
  font-weight: 500;
}

:host([theme~="ledger"]) .message--user + .answer,
:host([theme~="ledger"]) .answer + .message--user {
  margin-top: 4px;
}

:host([theme~="ledger"]) .answer + .message--user {
  border-top: 0;
}

:host([theme~="ledger"]) .message--assistant {
  padding: 0;
  max-width: 100%;
  font-family: var(--_serif);
  font-size: var(--_text-lg);
  line-height: 1.5;
}

:host([theme~="ledger"]) .message--assistant a {
  color: var(--_accent-ink);
}

:host([theme~="ledger"]) .thoughts-toggle {
  font-family: var(--_code-font);
  font-size: var(--_text-xs);
  letter-spacing: 0.01em;
}

/* The step group's row reads as a ledger heading. Unscoped to grouped mode:
   a card mode hides the row and drops the list's box, so neither reaches a
   flattened card. */
:host([theme~="ledger"]) .tool-group-head {
  font-family: var(--_code-font);
  font-size: var(--_text-xs);
  border-radius: 2px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

:host([theme~="ledger"]) .tool-group-list {
  border-left: 1px dashed var(--_line-strong);
}

:host([theme~="ledger"]) .chart-block {
  border-top: 1px solid var(--_line-strong);
  border-bottom: 1px solid var(--_line);
  padding: 8px 0;
}

:host([theme~="ledger"]) .chart-title {
  font-family: var(--_code-font);
  font-size: var(--_text-xs);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

:host([theme~="ledger"]) .input-row {
  padding-block: 10px;
  border-top: 1px solid var(--_line-strong);
}

:host([theme~="ledger"]) .composer {
  border-color: var(--_line-strong);
}

:host([theme~="ledger"]) .composer:focus-within {
  border-color: var(--_fg);
}

:host([theme~="ledger"]) .send {
  border-radius: 3px;
}

:host([theme~="ledger"]) :is(.suggestion-chip, .skill-chip) {
  background: transparent;
  border: 1px solid var(--_line-strong);
  color: var(--_ink-2);
  border-radius: 2px;
  font-family: var(--_code-font);
  font-size: var(--_text-xs);
  padding: 3px 8px;
}

:host([theme~="ledger"]) :is(.suggestion-chip, .skill-chip):hover {
  border-color: var(--_fg);
  color: var(--_fg);
}

:host([theme~="ledger"]) .confirm {
  border: 1px solid var(--_fg);
  border-left: 3px solid var(--_accent);
  border-radius: 2px;
  padding: 10px 12px;
  gap: 10px;
  background: var(--_bg);
}

:host([theme~="ledger"]) .confirm-btn {
  border-radius: 2px;
  padding: 5px 12px;
  font-family: var(--_code-font);
  font-size: var(--_text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-color: var(--_line-strong);
}

:host([theme~="ledger"]) .confirm-btn--confirm {
  border-color: var(--_accent);
}

:host([theme~="ledger"]) .launcher {
  border: 0;
}
`;var wT=`
/* \u2500\u2500 Ledger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   A smaller type scale than the other themes, because density is the point.
   Set before the density presets, so density="compact" still wins. */
:host([theme~="ledger"]) {
  --_bg: var(--ag-ui-bg, light-dark(#fbfaf6, #151513));
  --_fg: var(--ag-ui-fg, light-dark(#1d1c19, #e8e6df));
  --_accent: var(--ag-ui-accent, light-dark(#b8410e, #f08a4b));
  --_code-font: var(--ag-ui-code-font, "JetBrains Mono", ui-monospace, Menlo, monospace);
  --_text-xs: var(--ag-ui-text-xs, 10.5px);
  --_text-sm: var(--ag-ui-text-sm, 12px);
  --_text-md: var(--ag-ui-text-md, 13px);
  --_text-lg: var(--ag-ui-text-lg, 14.5px);
  --_leading: var(--ag-ui-leading, 1.5);
  --_space: var(--ag-ui-space, 8px);
  --_pad: var(--ag-ui-pad, 14px);
  --_radius: var(--ag-ui-radius, 3px);
  --_frame-radius: var(--ag-ui-frame-radius, var(--ag-ui-radius, 6px));
  --_msg-radius: var(--ag-ui-msg-radius, 0px);
  --_composer-radius: var(--ag-ui-composer-radius, 4px);
  --_user-bg: var(--ag-ui-user-bg, transparent);
  --_header-btn-hover: var(--ag-ui-header-btn-hover, var(--_header-btn-hover-auto, var(--_hover)));
  --_frame-shadow: var(--ag-ui-frame-shadow, 0 0 0 1px var(--_line-strong), 0 20px 40px -28px rgb(0 0 0 / 0.45));
  --_launcher-bg: var(--ag-ui-launcher-bg, var(--_fg));
  --_launcher-fg: var(--ag-ui-launcher-fg, var(--_bg));
  --_launcher-radius: var(--ag-ui-launcher-radius, 6px);
  --_launcher-size: var(--ag-ui-launcher-size, 44px);
  --_launcher-icon-size: var(--ag-ui-launcher-icon-size, 20px);
  --_chart-1: var(--ag-ui-chart-1, var(--_fg));
  --_chart-2: var(--ag-ui-chart-2, var(--_accent));
}
`;var ge={modern:':host(:not([theme~="classic"], [theme~="code"]))',quiet:':host(:not([theme~="classic"], [theme~="code"], [theme~="soft"], [theme~="ledger"]))'};var xT=`
/* \u2500\u2500 status as an icon, never a pill \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   The word stays for assistive technology through the card's own label; the
   pill only ever repeated what the icon said. */
${ge.modern} .tool-call-status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

${ge.modern} .tool-call:is([data-status="done"], [data-status="error"], [data-status="declined"]) .tool-call-icon::before {
  content: "";
  width: 14px;
  height: 14px;
  background: currentColor;
  mask: var(--_ico-check) center / contain no-repeat;
}

${ge.modern} .tool-call[data-status="done"] .tool-call-icon {
  color: var(--_success);
}

${ge.modern} .tool-call[data-status="error"] .tool-call-icon {
  color: var(--_danger);
}

${ge.modern} .tool-call[data-status="error"] .tool-call-icon::before {
  mask-image: var(--_ico-error);
}

/* An interrupted call is muted like a declined one but keeps the base glyph
   rather than taking the declined mark: nobody refused it, it only did not
   finish. */
${ge.modern} .tool-call:is([data-status="declined"], [data-status="interrupted"]) .tool-call-icon {
  color: var(--_muted);
}

${ge.modern} .tool-call[data-status="declined"] .tool-call-icon::before {
  mask-image: var(--_ico-declined);
}

/* The settled icon inherits colour from the icon box, so the box's own glyph
   colour from the base rules must not win. */
${ge.modern} .tool-call .tool-call-icon::before {
  color: inherit;
}

/* \u2500\u2500 one chip row \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Follow-up suggestions are the row once a conversation has started; the
   skill chips stay on the empty state only and otherwise live in the slash
   palette, so two rows never compete above the composer. */
:host(:not([theme~="classic"], [theme~="code"], [data-empty])) .skill-chips {
  display: none;
}

/* \u2500\u2500 one action row per answer \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Copy and retry under every interim sentence of a long turn read as noise;
   only the row after the last bubble of a turn stays. */
${ge.modern} .message-actions:has(~ .message--assistant) {
  display: none;
}

${ge.modern} .chart-block {
  box-sizing: border-box;
}

/* The baseline placeholder is the browser default, which measured under
   4.5:1 on every dark surface. A derived ink clears it in both schemes. */
${ge.modern} .input::placeholder {
  color: var(--_ink-3);
  opacity: 1;
}
`;var ET=`
/* \u2500\u2500 Quiet \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   The default. Its tokens are the token defaults; this is the little
   structure it adds on top: no bubble for the agent, hairlines, and a
   composer that sits on the panel rather than in a band. */

${ge.quiet} .chat {
  font-feature-settings: "cv11", "ss01";
  letter-spacing: -0.003em;
  line-height: var(--_leading);
}

${ge.quiet} .header {
  padding: 12px 14px 12px 18px;
}

${ge.quiet} .header-title {
  font-size: var(--_text-md);
  font-weight: 600;
  letter-spacing: -0.01em;
}

/* The buttons sit back in the third ink on the panel. Once the host sets the
   header text they draw in it instead, since the header behind them is then
   the host's colour (see the switches in the token defaults). */
${ge.quiet} .header-btn {
  color: var(--_header-fg-set, var(--_ink-3));
  border-radius: 8px;
}

/* The glyph takes the header text, which is the full ink when that is unset. */
${ge.quiet} .header-btn:hover {
  color: var(--_header-fg);
}

${ge.quiet} .message--user {
  border-radius: var(--_msg-radius);
  padding: 8px 12px;
}

${ge.quiet} .message--assistant {
  padding: 0;
  max-width: 100%;
}

${ge.quiet} .message--assistant a {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--_line-strong);
  text-underline-offset: 3px;
}

${ge.quiet} .thoughts-toggle {
  color: var(--_muted);
  font-size: var(--_text-sm);
}

${ge.quiet} .input-row {
  border-top: 0;
  padding-top: 4px;
}

${ge.quiet} .composer {
  border-color: var(--_line-strong);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.04);
}

${ge.quiet} .composer:focus-within {
  border-color: var(--_ink-3);
  box-shadow: 0 0 0 3px var(--_wash);
}

${ge.quiet} .send {
  border-radius: 9px;
}

${ge.quiet} :is(.suggestion-chip, .skill-chip) {
  background: transparent;
  border: 1px solid var(--_line);
  color: var(--_ink-2);
  border-radius: 999px;
}

${ge.quiet} :is(.suggestion-chip, .skill-chip):hover {
  background: var(--_hover);
  color: var(--_fg);
}

${ge.quiet} .confirm {
  border: 1px solid var(--_line-strong);
  border-radius: var(--_radius);
  padding: 14px;
  gap: 12px;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.04);
}

${ge.quiet} .confirm-btn {
  border-radius: 8px;
  padding: 7px 14px;
  font-weight: 500;
  font-size: var(--_text-sm);
  border-color: var(--_line-strong);
}

${ge.quiet} .confirm-btn--confirm {
  border-color: var(--_accent);
  font-weight: 600;
}

${ge.quiet} .launcher {
  border: 1px solid var(--_line-strong);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.06), 0 8px 24px -10px rgb(0 0 0 / 0.25);
}
`;var TT=`
/* \u2500\u2500 Scheme \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Every theme declares its colours with light-dark, so the scheme is one
   property. Matched as a word, so dark works alone (the default theme,
   dark) and beside a theme name (soft dark). auto follows the operating
   system through color-scheme itself, with no media query to keep in step.
   code is a dark-only theme and has no light half. */
/* Important, so a scheme word holds against a host rule that sets the
   element's color-scheme (a page that follows its own dark mode). A rule
   from outside the shadow tree beats every :host rule at normal weight, and
   the theme toggle writes the word; without this its press changed nothing.
   code stays last, so code light is still dark. */
:host([theme~="light"]) {
  color-scheme: light !important;
}

:host([theme~="dark"]),
:host([theme~="code"]) {
  color-scheme: dark !important;
}

:host([theme~="auto"]) {
  color-scheme: light dark;
}
`;var _T=`
/* \u2500\u2500 Soft \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Structure only; the tokens are in soft_tokens, set before the density
   presets. */

:host([theme~="soft"]) .chat {
  line-height: var(--_leading);
  background: var(--_bg);
}

:host([theme~="soft"]) .header {
  border-bottom-color: transparent;
  padding: 14px 16px 12px 20px;
}

:host([theme~="soft"]) .header-title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: var(--_text-lg);
  font-weight: 600;
  letter-spacing: -0.015em;
}

:host([theme~="soft"]) .header-title::before {
  content: "";
  width: 22px;
  height: 22px;
  border-radius: 8px;
  background: linear-gradient(140deg, color-mix(in oklch, var(--_accent) 55%, var(--_bg)), var(--_accent));
}

/* Both inks yield once the host sets the header text, since the header behind
   them is then the host's colour (see the switches in the token defaults). */
:host([theme~="soft"]) .header-btn {
  color: var(--_header-fg-set, var(--_ink-3));
  border-radius: 10px;
}

:host([theme~="soft"]) .header-btn:hover {
  color: var(--_header-fg-set, var(--_accent-ink));
}

:host([theme~="soft"]) .messages {
  background: linear-gradient(var(--_tint), var(--_bg) 120px);
}

:host([theme~="soft"]) .message--user {
  border-radius: var(--_msg-radius) var(--_msg-radius) 6px var(--_msg-radius);
  padding: 9px 14px;
}

:host([theme~="soft"]) .message--assistant {
  padding: 0 2px;
  max-width: 100%;
}

:host([theme~="soft"]) .message--assistant a {
  color: var(--_accent-ink);
}

/* The step group's row as a tinted pill. Unscoped to grouped mode: a card
   mode hides the row and drops the list's box, so neither reaches a
   flattened card. */
:host([theme~="soft"]) .tool-group-head {
  background: var(--_tint);
  border: 1px solid var(--_border);
  border-radius: 999px;
  padding: 5px 12px 5px 9px;
  margin-left: 0;
}

:host([theme~="soft"]) .tool-group-head:hover {
  background: var(--_tint-2);
}

:host([theme~="soft"]) .tool-group-list {
  border-left-color: var(--_tint-2);
  margin-left: 14px;
}

:host([theme~="soft"]) .chart-block {
  background: var(--_bg);
  border: 1px solid var(--_border);
  border-radius: var(--_radius);
  padding: 12px 14px;
}

:host([theme~="soft"]) .input-row {
  border-top: 0;
  padding-block: 6px 16px;
}

:host([theme~="soft"]) .composer {
  padding: 8px 8px 8px 14px;
  border-color: var(--_border);
  box-shadow: 0 6px 20px -10px color-mix(in oklch, var(--_accent) 35%, transparent);
}

:host([theme~="soft"]) .composer:focus-within {
  border-color: color-mix(in oklch, var(--_accent) 50%, var(--_bg));
  box-shadow: 0 0 0 4px var(--_tint-2);
}

:host([theme~="soft"]) .send {
  border-radius: 999px;
}

:host([theme~="soft"]) :is(.suggestion-chip, .skill-chip) {
  background: var(--_tint-2);
  border: 1px solid transparent;
  color: var(--_accent-ink);
  border-radius: 999px;
  font-weight: 500;
}

:host([theme~="soft"]) :is(.suggestion-chip, .skill-chip):hover {
  border-color: color-mix(in oklch, var(--_accent) 35%, var(--_bg));
}

:host([theme~="soft"]) .confirm {
  background: var(--_tint);
  border: 1px solid var(--_border);
  border-radius: 18px;
  padding: 16px;
  gap: 14px;
}

:host([theme~="soft"]) .confirm-btn {
  border-radius: 999px;
  padding: 8px 16px;
  font-weight: 500;
  background: var(--_bg);
  border-color: var(--_border);
}

:host([theme~="soft"]) .confirm-btn--confirm {
  background: var(--_accent);
  border-color: var(--_accent);
  color: var(--_on-accent);
  font-weight: 600;
}

:host([theme~="soft"]) .launcher {
  border: 0;
  box-shadow: 0 14px 30px -12px color-mix(in oklch, var(--_accent) 70%, transparent);
}
`;var ST=`
/* \u2500\u2500 Soft \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Seeds, plus two surfaces mixed from the accent: a faint wash for the panel
   chrome and a stronger tint for the user's turns. */
:host([theme~="soft"]) {
  --_bg: var(--ag-ui-bg, light-dark(#fdfcff, #17161d));
  --_fg: var(--ag-ui-fg, light-dark(#1f1d2b, #ebe9f5));
  --_accent: var(--ag-ui-accent, light-dark(#6a4fd8, #a593ff));
  --_tint: var(--ag-ui-tint, color-mix(in oklch, var(--_accent) 5%, var(--_bg)));
  --_tint-2: var(--ag-ui-tint-2, color-mix(in oklch, var(--_accent) 13%, var(--_bg)));
  --_header-bg: var(--ag-ui-header-bg, var(--_tint));
  --_header-btn-hover: var(--ag-ui-header-btn-hover, var(--_header-btn-hover-auto, var(--_tint-2)));
  --_user-bg: var(--ag-ui-user-bg, var(--_tint-2));
  --_border: var(--ag-ui-border, color-mix(in oklch, var(--_accent) 14%, var(--_bg)));
  --_radius: var(--ag-ui-radius, 16px);
  --_frame-radius: var(--ag-ui-frame-radius, var(--ag-ui-radius, 24px));
  --_msg-radius: var(--ag-ui-msg-radius, 18px);
  --_composer-radius: var(--ag-ui-composer-radius, 22px);
  --_frame-shadow: var(--ag-ui-frame-shadow, 0 2px 6px light-dark(rgb(30 20 60 / 0.05), rgb(0 0 0 / 0.3)), 0 30px 60px -28px light-dark(color-mix(in oklch, var(--_accent) 45%, transparent), rgb(0 0 0 / 0.75)));
  --_launcher-size: var(--ag-ui-launcher-size, 56px);
  --_launcher-bg: var(--ag-ui-launcher-bg, var(--_accent));
  --_launcher-fg: var(--ag-ui-launcher-fg, var(--_on-accent));
  --_launcher-radius: var(--ag-ui-launcher-radius, 20px);
  --_launcher-icon-size: var(--ag-ui-launcher-icon-size, 24px);
  --_chart-1: var(--ag-ui-chart-1, var(--_accent));
  --_chart-2: var(--ag-ui-chart-2, color-mix(in oklch, var(--_accent) 38%, var(--_bg)));
}
`;var kT=`
.answered-by-model {
  margin: 6px 0 0;
  font-size: 0.8em;
  color: var(--_muted);
  white-space: normal;
  overflow-wrap: anywhere;
}
`;var AT=`
/* A chip carries its own text colour because it carries its own background.
   The same chip renders in two places with opposite inherited colours: the
   composer tray gives it the panel's, a sent user bubble gives it the user
   foreground, which is white on the stock light theme and near-invisible
   against the chip. Pairing the colour with the background it belongs to makes
   both placements read alike. Overridden below for an errored chip, which
   keeps its red. */
.attachment-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  /* Without this the 100% below caps the content box, so the chip still
     overflows its container by its own padding and border. Invisible while a
     character cap kept names short; routine once the container is what bounds
     the name. */
  box-sizing: border-box;
  max-width: 100%;
  padding: 4px 8px;
  border: 1px solid var(--_border);
  border-radius: 999px;
  background: var(--_assistant-bg);
  color: var(--_text);
  font-size: 0.85em;
  position: relative;
}

.attachment-chip--error {
  border-color: var(--_danger);
  color: var(--_danger);
}

/* The type mark. Painted from currentColor, so it carries the chip's state
   with it and turns red along with an errored one; muted by opacity rather
   than a colour, which is what keeps that true. Sized from the chip's own text
   rather than --ag-ui-glyph-size, the way an icon holder's glyph takes the
   holder's size: the composer's 18px buttons would make a chip button-height. */
.attachment-chip-icon {
  display: inline-flex;
  flex: none;
  opacity: 0.75;
}

.attachment-chip-icon .glyph {
  width: 1.25em;
  height: 1.25em;
}

/* No character cap: the chip is already max-width 100%, so its container is
   what bounds the name, and a fixed cap only truncated names the chip had room
   for. min-width: 0 is what lets the flex item shrink past its content, so the
   ellipsis appears at the container edge instead of the chip overflowing. */
.attachment-chip-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.attachment-chip-size {
  color: var(--_muted);
  white-space: nowrap;
}

.attachment-chip--error .attachment-chip-size {
  color: var(--_danger);
}

/* The progress bar fills as the file uploads. */
.attachment-chip-bar {
  flex-basis: 100%;
  height: 3px;
  border-radius: 2px;
  background: var(--_border);
  overflow: hidden;
}

.attachment-chip-bar-fill {
  height: 100%;
  background: var(--_accent);
  transition: width 0.15s ease;
}

.attachment-chip-remove,
.attachment-chip-retry {
  border: none;
  background: none;
  color: inherit;
  cursor: pointer;
  padding: 0;
  line-height: 1;
  opacity: 0.7;
}

.attachment-chip-remove:hover,
.attachment-chip-retry:hover {
  opacity: 1;
}

/* A subtle outline while a file is dragged over the shell. */
.chat--dragover {
  outline: 2px dashed var(--_accent);
  outline-offset: -4px;
}

/* Muted "\u23F9 Stopped" line after a cancelled run \u2014 a note, not an error bubble. */
.stopped-note,
.usage-line {
  align-self: flex-start;
  color: var(--_muted);
  font-size: 12px;
  padding: 2px 4px;
}
`;var RT=`
.citations {
  margin-top: 8px;
  padding-top: 6px;
  border-top: 1px solid var(--_border);
  font-size: 0.85em;
  color: var(--_muted);
  white-space: normal;
}

.citations-summary {
  cursor: pointer;
  width: fit-content;
}

.citation-list {
  margin: 6px 0 0;
  padding-left: 1.4em;
}

.citation + .citation {
  margin-top: 6px;
}

/* A long URL standing in for a missing title would otherwise push the bubble
   wider than the transcript. */
.citation-title {
  color: var(--_text);
  overflow-wrap: anywhere;
}

.citation-anchor {
  display: block;
  color: var(--_text);
}

.citation-excerpt {
  margin: 2px 0 0;
  padding-left: 8px;
  border-left: 2px solid var(--_border);
  overflow-wrap: anywhere;
}
`;var IT=`
/* Empty-state region (slot): at the foot of the transcript, over the composer
   it starts, while it's the only thing in the list; hidden as soon as a
   message, card, or pending indicator renders. */
.empty {
  margin: auto auto 0;
  text-align: center;
  color: var(--_muted);
}

.empty[hidden] {
  display: none;
}

/* The greeting layout: a greeting over an empty conversation, and the
   composer centred beneath it until the conversation has something in it.

   On by default for the page placement, where a conversation is the whole
   route; data-greeting="off" turns it off there. An embedded panel opts in
   with any other data-greeting value. No other placement has it: a panel
   opened from a launcher is already mid-task, and a greeting in a corner
   panel costs space and says little.

   The greeting itself renders under every placement and is hidden here, so a
   placement switch at runtime needs nothing from script. */
.greeting {
  display: none;
}

:host([placement="page"]:not([data-greeting="off"])) .greeting,
:host([placement="embedded"][data-greeting]:not([data-greeting="off"])) .greeting {
  display: block;
  margin-block-end: calc(var(--_space) * 2);
  font-family: var(--_greeting-font);
  font-size: var(--_greeting-size);
  font-weight: 500;
  line-height: 1.2;
  color: var(--_fg);
  overflow-wrap: anywhere;
}

/* Centring is two equal flexible boxes either side of the composer rows: the
   transcript above, which already grows, and this one below. Equal zero bases
   make the two halves the same height whatever they hold, so the rows sit in
   the middle of the panel below its header, and stay there as a draft, an
   attachment tray or a hint grows them, because growth splits into both
   halves at once.

   A pseudo element rather than a node, so no host layout and nothing that
   counts children can see it. It exists whether or not the conversation is
   empty and only its growth changes, because a box that appears and
   disappears is a box nothing can ever transition.

   Only the rule that generates it names the placements. The one that grows it
   needs nothing but the state: where the first rule does not apply there is no
   box to grow. The box is empty, so its automatic basis is already zero, the
   same as the transcript's; nothing here writes the flex shorthand, because
   this selector is the more specific of the two and a shorthand would win
   over the growth. */
:host([placement="page"]:not([data-greeting="off"])) .chat::after,
:host([placement="embedded"][data-greeting]:not([data-greeting="off"])) .chat::after {
  content: "";
}

/* Not while a restore is in flight: a conversation a remote store is still
   fetching is more likely to have messages than not, and centring it first
   would drop the composer the moment they land. */
:host([data-empty]:not([data-restoring])) .chat::after {
  flex-grow: 1;
}

/* Only the send that leaves the empty state travels. The element arms this for
   that one change and disarms it whenever the transcript is cleared, so a
   restored conversation, a thread switch and a new chat all snap. Growth rather
   than a transform, because the rows between the transcript and the composer
   move with it, and growth is continuous where a reorder is not. Reduced motion
   needs no rule of its own: the motion token already collapses to a frame
   there.

   The rule over the composer fades in over the same stretch. Appearing at once,
   it was drawn across the page at the composer's destination while the
   composer was still on its way there. */
:host([data-composer-settling]) .chat::after {
  transition: flex-grow var(--_motion) var(--_ease);
}

:host([data-composer-settling]) .input-row {
  transition: border-color var(--_motion) var(--_ease);
}

/* The rule over the composer separates it from a transcript. Over nothing it
   is a line drawn across the middle of the page. */
:host([placement="page"][data-empty]:not([data-greeting="off"]):not([data-restoring])) .input-row,
:host([placement="embedded"][data-greeting][data-empty]:not([data-greeting="off"]):not([data-restoring])) .input-row {
  border-block-start-color: transparent;
}

/* On a phone the composer stays at the foot and the greeting takes the room
   above it, which is the other way round from everything above.

   Centring is a shape for a screen with room to spare: the composer reads as
   the one thing on the page, and whichever way the rows grow there is space
   left on both sides of them. A phone has no space to spare, and the keyboard
   is what takes it -- opening one leaves a 426px-tall visible area with the
   composer halfway up it and an empty band underneath, which is the half of
   the screen a thumb is already resting on. Docked, the field sits directly
   over the keyboard, where every chat on the platform puts it, and the
   greeting keeps the rest.

   Both rules restate the selector they override, with the breakpoint's own
   opt-out added: this is part of the shape a host keeps its desktop layout
   instead of, so it goes the same way as the rest of that shape. Restating
   rather than adding conditions to the originals keeps each of those rules
   readable as one decision, and source order settles the pair. */
@media (max-width: 600px) {
  :host([data-empty]:not([data-restoring]):not([data-small-viewport="off"])) .chat::after {
    flex-grow: 0;
  }

  /* The empty region fills the transcript instead of being centred in it as a
     block, so the two things in it can go to different places: the prompts the
     host offers to the foot, against the composer, and the greeting to the
     middle of what they leave.

     A prompt chip is a way into the conversation. Against the field it starts,
     it reads as one; under the greeting halfway up the panel, with the field
     at the foot, it reads as decoration next to something else. Nothing here
     moves them on a screen where the composer is still centred: there the
     whole region hangs at the foot of the upper half, directly over the
     composer, and the prompts are already against it.

     Auto block margins on the greeting are what centre it, and they take the
     free space whether or not there are prompts below to leave any, so a host
     that offers none gets a greeting in the middle of the transcript rather
     than one clinging to the composer.
     The region declares a display here, which outranks the rule collapsing a
     hidden one, so it says it is not hidden itself. Nothing sets the two
     apart today -- the transcript writes the hidden property and the host's
     data-empty from one expression -- and that is exactly why: a rule holding
     because of how a method in another file happens to be written is a rule
     holding by luck. */
  :host([placement="page"][data-empty]:not([data-greeting="off"]):not([data-restoring]):not([data-small-viewport="off"])) .empty:not([hidden]),
  :host([placement="embedded"][data-greeting][data-empty]:not([data-greeting="off"]):not([data-restoring]):not([data-small-viewport="off"])) .empty:not([hidden]) {
    margin: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  :host([placement="page"][data-empty]:not([data-greeting="off"]):not([data-restoring]):not([data-small-viewport="off"])) .greeting,
  :host([placement="embedded"][data-greeting][data-empty]:not([data-greeting="off"]):not([data-restoring]):not([data-small-viewport="off"])) .greeting {
    margin-block: auto;
  }
}

/* Nor does the greeting paint while a restore is in flight. Hidden rather than
   removed, so it keeps its place and nothing around it moves when it shows. */
:host([data-restoring]) .greeting {
  visibility: hidden;
}
`;var CT=`
   The wrap is insurance rather than a fix: these buttons are glyph-only, so at
   every width tested they fit on one line and removing the wrap changes
   nothing. It is here because the confirmation row one release earlier did
   overflow when it gained a third button, off the left edge and outside its own
   card, and the difference between the two rows is only that this one's labels
   are icons today. */
.message-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  /* Negative, and that is the point. The answer group is a flex column with its
     own gap, so a positive margin here pushes the row further from the message
     it acts on than the next card is below it -- the buttons then read as
     belonging to whatever follows. Pulling back inside the gap is what makes
     them the message's own. */
  margin-top: -6px;
}

/* The offer borrows the suggestion chip's look; its own rule only keeps it at
   its natural width at the start of the column, as the stopped note sits. */
.run-error-offer {
  align-self: flex-start;
  margin-top: 4px;
}

/* The row's controls are icon-only, so the box is the whole target. Sized from
   a variable a host can raise, with a floor rather than a fixed height: the
   compact density shrinks the font, and a target that shrinks with it lands
   under the 24px minimum that makes a control reliably tappable. It used to,
   at roughly 20px square. */
.message-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--_action-size);
  min-height: var(--_action-size);
  padding: 4px;
  border: none;
  border-radius: 6px;
  font: inherit;
  line-height: 1.2;
  cursor: pointer;
  background: transparent;
  color: var(--_muted);
  opacity: 0.75;
  /* The tooltip below is positioned against this box. */
  position: relative;
}

.message-action:hover,
.message-action:focus-visible {
  opacity: 1;
  background: var(--_border);
}

.message-action-icon {
  display: inline-flex;
  width: var(--_action-icon-size);
  height: var(--_action-icon-size);
}

.message-action-icon .glyph {
  width: 100%;
  height: 100%;
}

/* The label, drawn rather than left to the browser.

   A title attribute is the usual answer and covers only half the readers: it
   never appears on keyboard focus, so tabbing onto an icon-only control shows
   nothing at all. The attribute stays for the pointer users who expect it, and
   this shows the same words on hover and on focus alike.

   Left-aligned rather than centred because the row sits at the left edge of an
   answer inside a scrolling column, and a centred tooltip on the first control
   is clipped by that column. Growing rightward keeps it inside.

   Not exposed to assistive technology: the button already carries the same
   string as its accessible name, and this would be a second copy of it. */
.message-action::after {
  content: attr(data-tooltip);
  position: absolute;
  bottom: calc(100% + 4px);
  left: 0;
  z-index: 3;
  padding: 3px 6px;
  border-radius: 4px;
  background: var(--_tooltip-bg);
  color: var(--_tooltip-fg);
  font-size: 11px;
  line-height: 1.4;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--_motion) var(--_ease);
}

.message-action:hover::after,
.message-action:focus-visible::after {
  opacity: 1;
}

/* Touch has no hover to reveal it, and a tooltip that latches open under a
   finger covers the answer it belongs to. */
@media (hover: none) {
  .message-action::after {
    content: none;
  }
}

/* Touch. Separate from the width breakpoint in the small-viewport placement
   rules on purpose: width decides the layout, the pointer decides which
   controls make sense, and a touch laptop is coarse-pointered and wide while a
   narrow desktop window is fine-pointered and small. */
@media (pointer: coarse) {
  /* A 6px edge strip is not a control, it is a trap that eats a scroll. The
     corners are 14px, still under the 24px floor a target is meant to clear,
     and the panel has other ways to be resized on a device that has a pointer
     precise enough to grab one. */
  .resize-handle {
    display: none;
  }

  /* Platform guidance is 44pt on iOS and 48dp on Android. These sit at 28-30px,
     which clears the WCAG minimum and misses both. */
  :host {
    --_action-size: var(--ag-ui-action-size, 44px);
    --_tool-btn-size: var(--ag-ui-tool-btn-size, 44px);
    --_send-size: var(--ag-ui-send-size, 44px);
    /* Missed the first time these were raised, which left the header -- the
       widget's primary controls, and the only way to reach history, a new chat
       or the collapse -- at half the size of everything beside it. */
    --_header-btn-size: var(--ag-ui-header-btn-size, 44px);
    --_header-gap: var(--ag-ui-header-gap, 6px);
  }

  /* iOS Safari zooms the page when a control under 16px takes focus, which
     drags the whole fixed panel with it and leaves the user pinching back out
     of a chat they only wanted to type into. The composer inherits the widget
     font, which is 14px by default and 13px at compact density, so it has to
     say 16 outright -- and only ever upward, so a host that has deliberately
     set something larger keeps it. */
  .input {
    font-size: max(16px, var(--_font-size));
  }
}

.message-action[aria-pressed="true"] {
  opacity: 1;
  color: var(--_accent);
}

.message-action--confirmed {
  opacity: 1;
  color: var(--_accent);
}
`;var NT=`
/* \u2500\u2500 Answer group / well \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   One .answer per assistant turn wraps the streamed text, its tool cards,
   and the pending indicator so a whole answer reads (and can be boxed) as one
   unit. A flex column on the message-list gap, stretched to the list width so
   its children keep their own left/right alignment. data-answer-well opts into
   the bordered "well"; without it the turn renders as a flat stack. */
.answer {
  display: flex;
  flex-direction: column;
  gap: var(--_space);
  align-self: stretch;
  min-width: 0;
}

:host([data-answer-well]) .answer {
  padding: var(--_pad);
  background: var(--_well-bg);
  border: 1px solid var(--_well-border);
  border-radius: var(--_well-radius);
}

.message {
  max-width: 80%;
  padding: var(--_msg-pad);
  border-radius: var(--_msg-radius);
  line-height: 1.4;
  white-space: pre-wrap;
  /* overflow-wrap, not word-break, and the difference is the whole reason a
     markdown table used to be unreadable.

     Both stop one long unbroken token blowing out the bubble, which is all this
     is for. But word-break: break-word is the legacy spelling of "break
     anywhere", and breaking anywhere drops the *min-content* width of every
     descendant to one character. A table's column algorithm takes min-content
     as an input, so the table always fitted max-width: 100%, the overflow-x:
     auto below it never had anything to scroll, and the columns absorbed the
     pressure by rendering one letter per line instead. A seven-column header
     came out 162px tall.

     overflow-wrap: break-word breaks a word only when it would otherwise
     overflow its line, and leaves min-content alone -- so the bubble is still
     protected and the table is free to be wider than the panel and scroll. */
  overflow-wrap: break-word;
}

/* \u2500\u2500 Incoming-text animations (data-text-animation) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
/* .message--restored (rehydrated history) is excluded: entrance animations are
   for freshly-arriving messages, not the whole transcript replaying on reload.
   Word mode is excluded implicitly \u2014 restored bubbles aren't wrapped. */
:host([data-text-animation="fade"]) .message--assistant:not(.message--restored) {
  animation: ag-ui-msg-fade 0.25s ease both;
}

@keyframes ag-ui-msg-fade {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}

.message--assistant .word {
  animation: ag-ui-word-in 0.3s ease both;
  animation-delay: calc(var(--ag-ui-word-index, 0) * 35ms);
}

@keyframes ag-ui-word-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  :host([data-text-animation="fade"]) .message--assistant,
  .message--assistant .word {
    animation: none;
  }
}

.message--user {
  align-self: flex-end;
  background: var(--_user-bg);
  color: var(--_user-fg);
  border-bottom-right-radius: 4px;
}

/* User messages a run took in while it was working, drawn inside the answer
   group they were delivered into. A column of its own, stretched to the group,
   because the user bubble right-aligns by align-self, which only a flex
   container honours. */
.enqueued-messages {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  align-self: stretch;
  gap: calc(var(--_space) / 2);
  min-width: 0;
}

.enqueued-messages[hidden] {
  display: none;
}

.enqueued-messages-note {
  color: var(--_muted);
  font-size: 0.8em;
}

.message--assistant {
  align-self: flex-start;
  background: var(--_assistant-bg);
  border-bottom-left-radius: 4px;
  /* Assistant bubbles hold rendered markdown/HTML, so collapse the source
     whitespace the renderer leaves between block tags. */
  white-space: normal;
}

/* Rendered-markdown elements inside an assistant bubble. */
.message--assistant > :first-child {
  margin-top: 0;
}

.message--assistant > :last-child {
  margin-bottom: 0;
}

.message--assistant p,
.message--assistant ul,
.message--assistant ol,
.message--assistant blockquote,
.message--assistant pre {
  margin: 0.5em 0;
}

.message--assistant ul,
.message--assistant ol {
  padding-left: 1.3em;
}

.message--assistant a {
  color: var(--_accent);
  text-decoration: underline;
}

.message--assistant code {
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 0.92em;
  background: rgba(127, 127, 127, 0.16);
  padding: 1px 4px;
  border-radius: 4px;
}

.message--assistant pre {
  padding: 8px 10px;
  overflow: auto;
  background: var(--_bg);
  border: 1px solid var(--_border);
  border-radius: 6px;
}

.message--assistant pre code {
  background: none;
  padding: 0;
}

/* The copy button sits inside the block, so it scrolls with wide code rather
   than floating over the bubble. Positioning is on the pre; the button only
   appears once one has been attached. */
.message--assistant pre.has-copy {
  position: relative;
}

/* The only reader of --ag-ui-surface and --ag-ui-text. Their defaults are
   transparent and the body foreground, which is what this button rendered as
   before either token existed; changing them repaints only this control. */
.code-copy {
  position: absolute;
  top: 4px;
  right: 4px;
  padding: 2px 8px;
  font: inherit;
  font-size: 0.75em;
  line-height: 1.6;
  color: var(--_muted);
  background: var(--_surface);
  border: 1px solid var(--_border);
  border-radius: 4px;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.12s ease;
}

/* Revealed on hover or keyboard focus. Focus matters as much as hover here:
   hidden-until-hover is invisible to a keyboard user otherwise. */
.message--assistant pre.has-copy:hover .code-copy,
.code-copy:focus-visible {
  opacity: 1;
}

.code-copy:hover {
  color: var(--_text);
  background: var(--_hover);
}

.code-copy[data-state="copied"] {
  opacity: 1;
  color: var(--_text);
}

.code-copy[data-state="failed"] {
  opacity: 1;
  color: var(--_danger, var(--_text));
}

.message--assistant blockquote {
  padding-left: 10px;
  border-left: 3px solid var(--_border);
  color: var(--_muted);
}

/* Markdown tables. table/thead/tbody/tr/th/td are all in the sanitizer's
   ALLOWED_TAGS, so an agent can emit one. A wide table must scroll inside its
   own box rather than stretch the message: the bubble is width-constrained, so
   without this the columns either crush or push the layout sideways. */
.message--assistant table {
  display: block;
  width: fit-content;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
  font-size: 0.95em;
}

.message--assistant th,
.message--assistant td {
  padding: 6px 10px;
  border: 1px solid var(--_border);
  text-align: left;
  vertical-align: top;
}

.message--assistant th {
  background: var(--_hover);
  font-weight: 600;
}

.pending {
  align-self: flex-start;
  display: inline-flex;
  gap: 4px;
  align-items: center;
  padding: 12px 14px;
  background: var(--_assistant-bg);
  border-radius: 14px;
  border-bottom-left-radius: 4px;
}

.pending-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--_muted);
  animation: ag-ui-pending 1.2s infinite ease-in-out both;
}

.pending-dot:nth-child(2) {
  animation-delay: 0.16s;
}

.pending-dot:nth-child(3) {
  animation-delay: 0.32s;
}

@keyframes ag-ui-pending {
  0%, 80%, 100% { opacity: 0.3; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-3px); }
}

@media (prefers-reduced-motion: reduce) {
  .pending-dot {
    animation: none;
    opacity: 0.6;
  }
}
`;var OT=`
/* Jump-to-latest: shown only once the reader has scrolled away *and* missed
   something. Anchored to the panel rather than the list so it does not scroll
   with the content it is offering to scroll to. */
/* The transcript's own box, and the only one whose foot is the transcript's
   foot. The panel's foot is below the composer, the chips and the footer. */
.messages-wrap {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.jump-latest {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: var(--_pad);
  z-index: 2;
  display: none;
  align-items: center;
  gap: 0.35em;
  padding: 0.4em 0.9em;
  border: 1px solid var(--_border);
  border-radius: 999px;
  /* A raised surface, not the panel's own background. Reusing --_bg made the
     pill the same colour as everything behind it, leaving a 1px border and a
     shadow to carry the whole affordance -- and a dark-on-dark shadow carries
     nothing. --_hover is the token that already means "lifted off the panel",
     and it separates in both themes without competing with the accent the send
     button owns. */
  background: var(--_hover);
  color: var(--_text);
  font: inherit;
  font-size: 0.85em;
  cursor: pointer;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.18);
}

.jump-latest[data-missed="true"] {
  display: flex;
}

.jump-latest:hover {
  border-color: var(--_accent);
}

/* The offer to quote a selection. Positioned in script against the transcript
   box, which is the only ancestor whose top and foot are the transcript's --
   the same reason .jump-latest lives here. The translate is the half the
   script does not do: script sets the point the offer hangs from, CSS decides
   which corner of the offer that point is. */
.quote-selection {
  position: absolute;
  z-index: 2;
  transform: translate(-50%, -100%);
  padding: 0.25em 0.7em;
  border: 1px solid var(--_border);
  border-radius: 999px;
  background: var(--_hover);
  color: var(--_text);
  font: inherit;
  font-size: 0.8em;
  line-height: 1.6;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.18);
}

/* Flipped under the selection when there was no room above it. Only the
   vertical half of the translate changes: it still hangs from its own centre
   horizontally. */
.quote-selection[data-below="true"] {
  transform: translate(-50%, 0);
}

.quote-selection:hover {
  border-color: var(--_accent);
}

/* Screen-reader-only status region. Off-screen rather than display:none or
   visibility:hidden, both of which take the element out of the accessibility
   tree entirely -- a hidden live region announces nothing at all, which is the
   classic way this pattern is written wrong.

   The 1px box with clip-path, rather than width/height 0, is the shape that
   survives: a zero-sized element is dropped from the tree by some engines. */
/* A used-value reader for the four viewport-inset tokens, and the only
   reliable one. getComputedStyle().getPropertyValue() on an unregistered
   custom property hands back the substituted token stream, not a length: it
   returns "4rem" verbatim, and "calc(56px + env(safe-area-inset-top))" as
   "calc(56px + 0px)" -- which parses as NaN and takes the whole inset with it.
   Padding is a real property, so the same tokens come back resolved to px.

   visibility rather than display: none, because a box that generates no
   layout has no used values to read. Zero-sized, absolutely positioned and
   inert, so it costs nothing but the read.

   The padding gives that box the size of the tokens, which a card narrower than
   one of them would scroll to reach. Scrollable overflow counts a box as its
   transform draws it, so a scale of nothing takes it out of that count on every
   side and in either direction, and leaves what is read: the padding's used values,
   and the containing block a percentage resolves against. Position fixed would add
   no scroll either, and would change that block.

   From its own corner, which is inside whatever holds it where the centre of the
   padding need not be: kept for an engine that counts a point with no area. Chromium
   does not, so the suite cannot pin the origin. */
.viewport-probe {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  visibility: hidden;
  pointer-events: none;
  transform: scale(0);
  transform-origin: 0 0;
  padding: var(--_viewport-inset-top) var(--_viewport-inset-right)
    var(--_viewport-inset-bottom) var(--_viewport-inset-left);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  white-space: nowrap;
  clip-path: inset(50%);
}

.messages {
  flex: 1;
  overflow-y: auto;
  /* Scrolling past the end of this must not scroll the page behind it. */
  overscroll-behavior: contain;
  /* The browser's own scroll anchoring competes with the scroller for the same
     job and wins unpredictably -- it can hold the view still exactly when we
     want to follow. Turned off so following is decided in one place. Safari
     does not implement it, which is itself a reason not to depend on it. */
  overflow-anchor: none;
  padding: var(--_pad);
  display: flex;
  flex-direction: column;
  gap: var(--_space);
}
`;var MT=[fT,vT,bT,ST,wT,TT,pT,KE,YE,ZE,QE,JE,qE,WE,cT,jE,OT,IT,NT,oT,aT,rT,XE,UE,VE,DE,zE,nT,tT,AT,GE,CT,FE,BE,$E,HE,uT,hT,mT,lT,kT,eT,RT,sT,gT,xT,ET,_T,yT,dT].join("");function PT(t,e=[],n=""){let r=new CSSStyleSheet;return r.replaceSync(`${MT}${n}`),t.adoptedStyleSheets=[r,...e],r}var LT=4,$O=64,sc=class{trigger;menu;#e;#t=!1;constructor(e){this.#e=e,this.trigger=Ze("more",e.label,qm),this.trigger.setAttribute("aria-haspopup","menu"),this.trigger.setAttribute("aria-expanded","false"),this.trigger.setAttribute("aria-controls","ag-ui-header-menu"),this.menu=document.createElement("div"),this.menu.className="header-menu",this.menu.id="ag-ui-header-menu",this.menu.setAttribute("part","header-menu"),this.menu.setAttribute("role","menu"),this.menu.setAttribute("aria-label",e.label),this.menu.hidden=!0;let{signal:n}=e;this.trigger.addEventListener("click",o=>this.toggle(o.detail===0),{signal:n}),this.trigger.addEventListener("keydown",o=>this.#l(o),{signal:n}),this.menu.addEventListener("keydown",o=>this.#c(o),{signal:n}),this.menu.addEventListener("click",()=>this.close(),{signal:n}),this.menu.addEventListener("focusout",o=>this.#d(o),{signal:n}),document.addEventListener("pointerdown",o=>this.#p(o),{signal:n});let r=new ResizeObserver(()=>this.fit());r.observe(e.header),n.addEventListener("abort",()=>r.disconnect())}get open(){return!this.menu.hidden}fit(){let{controls:e,row:n,movable:r,header:o,title:i}=this.#e,s=this.open,a=this.#n(),c=a!==null&&(e.contains(a)||this.menu.contains(a))?a:null;this.close();let l=n.filter(w=>r.includes(w)||w.parentElement===e);e.replaceChildren(...l);for(let w of r)w.removeAttribute("role"),w.removeAttribute("tabindex");this.menu.replaceChildren();let d=this.#e.menuOnly??null;d!==null&&(d.setAttribute("role","menuitem"),d.tabIndex=-1);let u=this.#e.pinned??[];for(let w of u)w.setAttribute("role","menuitem"),w.tabIndex=-1;let p=d!==null&&this.#t,f=p||u.length>0;f&&this.#s();let g=o.clientWidth>0,m=()=>g&&(o.scrollWidth>o.clientWidth+1||i.clientWidth<$O),v=l.length,T=()=>v>LT+1||(f||this.#o())&&v>LT;for(let w of r){if(!T()&&!m())break;this.#i(w),v-=1}p&&this.menu.append(d),this.menu.append(...u),s&&this.#o()&&this.show(!1),this.#r(c)}offer(e){this.#t!==e&&(this.#t=e,this.fit())}#n(){try{return this.#e.controls.getRootNode().activeElement??null}catch{return null}}#r(e){if(e===null)return;(this.menu.contains(e)&&!this.open||!e.isConnected?this.trigger:e).focus()}toggle(e=!1){this.open?this.close():this.show(e)}show(e){let n=this.#a();if(n.length===0)return;let{header:r}=this.#e;this.menu.style.insetBlockStart=`${r.offsetTop+r.offsetHeight+4}px`,this.menu.hidden=!1,this.trigger.setAttribute("aria-expanded","true"),e!==!1&&(e==="last"?n[n.length-1]:n[0])?.focus()}close(e=!1){this.open&&(this.menu.hidden=!0,this.trigger.setAttribute("aria-expanded","false"),e&&this.trigger.focus())}#o(){return this.menu.childElementCount>0}#i(e){let{row:n}=this.#e;this.#s(),e.setAttribute("role","menuitem"),e.tabIndex=-1;let r=this.#a().find(o=>n.indexOf(o)>n.indexOf(e));this.menu.insertBefore(e,r??null)}#s(){let{controls:e}=this.#e;if(this.trigger.parentElement!==e){let n=e.querySelector(".header-btn--maximize")??e.lastElementChild;e.insertBefore(this.trigger,n)}}#a(){return[...this.menu.children]}#l(e){(e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),this.show(e.key==="ArrowUp"?"last":!0))}#c(e){let n=this.#a(),r=n.indexOf(e.target),i={ArrowDown:(r+1)%n.length,ArrowUp:(r-1+n.length)%n.length,Home:0,End:n.length-1}[e.key];i!==void 0?(e.preventDefault(),n[i]?.focus()):e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.close(!0))}#d(e){let n=e.relatedTarget;n!==null&&!this.menu.contains(n)&&n!==this.trigger&&this.close()}#p(e){let n=e.composedPath();this.open&&!n.includes(this.menu)&&!n.includes(this.trigger)&&this.close()}};function oo(t,e,n,r){let o=document.createElement("span");o.className="icon-holder",o.setAttribute("part",e);let i=document.createElement("slot");if(i.name=t,r!==null){let s=document.createElement("img");s.className="icon-img",s.src=r,s.alt="",i.append(s)}else n!==null&&(i.innerHTML=n);return o.append(i),o}function zT(t){let{strings:e}=t,n=document.createElement("div");n.className="header",n.setAttribute("part","header");let r=t.title;r.className="header-title",r.setAttribute("part","title"),r.textContent=t.titleText,(t.host.querySelector('[slot="icon"]')!==null||t.iconUrl!==null)&&n.append(oo("icon","icon",null,t.iconUrl));let o=document.createElement("slot");o.name="header-actions";let i=document.createElement("div");i.className="header-controls",i.setAttribute("part","header-controls");let s=Ze("history",e.chatHistory,Om);s.addEventListener("click",t.onHistory);let a=Ze("checkpoints",e.checkpoints,zm);a.addEventListener("click",t.onCheckpoints);let c=Ze("new",e.newChat,Nm);c.addEventListener("click",t.onNewChat);let l=Ze("collapse",e.collapse,Io);l.addEventListener("click",t.onCollapse);let d=Ze("maximize",e.maximize,Xi);d.addEventListener("click",t.onMaximize);let u=null;t.onSkills!==null&&(u=Ze("skills",e.skills,Mm),u.addEventListener("click",t.onSkills));let p=null;t.onRoutines!==null&&(p=Ze("routines",e.routines,Md),p.addEventListener("click",t.onRoutines));let f=null;t.onMakeRoutine!==null&&(f=Ze("make-routine",e.makeRoutine,Md),f.addEventListener("click",t.onMakeRoutine));let g=null;t.onConnectors!==null&&(g=Ze("connectors",e.connectors,Pm),g.addEventListener("click",t.onConnectors));let m=t.connectorsButton?g:null,v=t.themeToggle;v!==null&&(v.type="button",v.className="header-btn header-btn--theme",v.setAttribute("part","header-button theme-toggle"),v.title=e.toggleTheme,v.setAttribute("aria-label",e.toggleTheme),v.addEventListener("click",t.onToggleTheme,{signal:t.signal}));let T=t.withCheckpoints?a:null,w=y=>y.filter(E=>E!==null),P=w([u,p,m,s,T,c,v,d,l]);i.append(...w([u,p,m,s,T,c,v,l])),n.append(r,o,i);let F=new sc({header:n,title:r,controls:i,row:P,movable:w([v,m,u,p,T,s]),menuOnly:f,pinned:m===null?w([g]):[],label:e.moreControls,signal:t.signal});return F.fit(),{header:n,checkpoints:a,maximize:d,collapse:l,overflow:F}}function DT(t){let{launcher:e,badge:n,railLabel:r,bar:o,barHistory:i,barPlace:s}=t;e.className="launcher",e.type="button",e.setAttribute("part","launcher"),e.setAttribute("aria-label",t.strings.expand),n.className="launcher-badge",n.setAttribute("part","launcher-badge"),n.setAttribute("aria-hidden","true"),n.hidden=!0,r.className="rail-label",r.setAttribute("part","rail-label"),r.setAttribute("aria-hidden","true"),r.textContent=t.titleText,e.replaceChildren(oo("launcher","launcher-icon",Dm,t.iconUrl),r,n),e.addEventListener("click",t.onOpen,{signal:t.signal}),o.className="dock-bar",o.setAttribute("part","bar"),i.className="bar-history",i.type="button",i.setAttribute("part","bar-history"),i.title=t.strings.chatHistory,i.setAttribute("aria-label",t.strings.chatHistory);let a=document.createElement("span");a.className="bar-history-glyph",a.setAttribute("aria-hidden","true"),a.textContent="\u2630",i.replaceChildren(a),i.addEventListener("click",t.onHistory,{signal:t.signal}),o.replaceChildren(e,s,i)}function UT(t,e,n){switch(t){case"chevron-up":return Rm;case"chevron-down":return Io;case"chevron-left":return Cm;case"chevron-right":return Im}let r=e==="sidebar"||e==="side";return t!=="panel-close"&&!r?Io:r&&n==="left"?Am:km}function $T(t){return t.getAttribute("data-unread-badge")!=="false"}var ac=class{element;#e;#t;#n;#r;#o;#i;#s;#a;#l;constructor(e,n,r={}){this.#a=e,this.#l=r.atRoot??null,this.element=document.createElement("div"),this.element.className="panel-view",this.element.setAttribute("part","panel-view"),this.element.setAttribute("role","region"),this.element.hidden=!0;let o=document.createElement("div");o.className="panel-view-bar",o.setAttribute("part","panel-view-bar"),this.#e=Ze("back",e(),Lm),this.#e.addEventListener("click",n);let i=document.createElement("div");i.className="panel-view-heading",this.#t=document.createElement("h2"),this.#t.className="panel-view-title",this.#t.setAttribute("part","panel-view-title"),this.#l!==null&&(this.#t.tabIndex=-1),this.#n=document.createElement("span"),this.#n.className="panel-view-sub",i.append(this.#t,this.#n),this.#r=document.createElement("div"),this.#r.className="panel-view-actions",o.append(this.#e,i,this.#r),this.#o=document.createElement("div"),this.#o.className="panel-view-body",this.#o.setAttribute("part","panel-view-body"),this.#i=document.createElement("div"),this.#i.className="panel-view-footer",this.#i.setAttribute("part","panel-view-footer"),this.#s=document.createElement("div"),this.#s.className="panel-view-status",this.#s.setAttribute("role","status"),this.element.append(o,this.#o,this.#i,this.#s),this.element.addEventListener("keydown",s=>{s.key==="Escape"&&(s.stopPropagation(),n())})}get isOpen(){return!this.element.hidden}show(e){let n=this.#l?.()??!1,r=this.element.getRootNode().activeElement,o=r!==null&&this.element.contains(r);this.#e.hidden=n;let i=this.#a();this.#e.title=i,this.#e.setAttribute("aria-label",i),this.#t.textContent=e.title,this.#n.textContent=e.sub??"",this.#n.hidden=e.sub===void 0,this.#r.replaceChildren(...e.actions??[]),this.#o.replaceChildren(...e.body),this.#o.scrollTop=0,this.#i.replaceChildren(...e.footer??[]),this.#i.hidden=e.footer===void 0||e.footer.length===0,this.element.setAttribute("aria-label",e.title),this.#s.textContent="",this.element.hidden=!1,this.#l===null?this.#e.focus():o&&(n?this.#t:this.#e).focus()}focusHeading(){this.#t.focus()}announce(e){this.#s.textContent=e}close(){this.element.hidden=!0,this.#r.replaceChildren(),this.#o.replaceChildren(),this.#i.replaceChildren(),this.#s.textContent=""}};function HT(t){return t.getAttribute("data-launcher-icon-url")??t.getAttribute("data-icon-url")}var HO=["name","description","body"];function FT(t,e,n){let r=document.createElement("form");r.className="skill-form",r.setAttribute("part","skill-form"),r.noValidate=!0,r.addEventListener("submit",y=>{y.preventDefault(),n()});let o=document.createElement("div");o.className="skill-form-error",o.setAttribute("role","alert"),o.hidden=!0;let i=document.createElement("input");i.type="text",i.spellcheck=!1,i.autocomplete="off",i.value=t.name;let s=document.createElement("textarea");s.rows=3,s.value=t.description;let a=document.createElement("textarea");a.className="skill-form-body",a.spellcheck=!1,a.value=t.body;let c=new Map,l=(y,E,k,b)=>{let _=document.createElement("div");_.className="skill-field",_.dataset.field=y;let A=document.createElement("label");A.className="skill-field-label",A.textContent=E;let N=`skill-field-${y}`;k.id=N,A.htmlFor=N;let D=document.createElement("div");D.className="skill-field-error",D.setAttribute("role","alert"),D.hidden=!0;let U=document.createElement("div");U.className="skill-field-hint",U.textContent=b;let V=k;if(y==="name"){V=document.createElement("div"),V.className="skill-field-slash";let ne=document.createElement("span");ne.textContent="/",V.append(ne,k)}return _.append(A,V,D,U),c.set(y,{wrap:_,error:D}),_},d=l("name",e.skillName,i,e.skillNameHint),u=l("description",e.skillDescription,s,e.skillDescriptionHint),p=document.createElement("fieldset");p.className="skill-field skill-reach";let f=document.createElement("legend");f.className="skill-field-label",f.textContent=e.skillReach;let g=document.createElement("div");g.className="skill-notice",g.textContent=e.skillUnreachable;let m=(y,E,k)=>{let b=document.createElement("label");b.className="skill-switch";let _=document.createElement("span"),A=document.createElement("b");A.textContent=y;let N=document.createElement("small");N.textContent=E,_.append(A,N);let D=document.createElement("input");return D.type="checkbox",D.checked=k,D.addEventListener("change",w),b.append(_,D),p.append(b),D};p.append(f);let v=m(e.skillInMenu,e.skillInMenuHint,t.userInvocable),T=m(e.skillAgentMayLoad,e.skillAgentMayLoadHint,t.modelInvocable);p.append(g);function w(){g.hidden=v.checked||T.checked}w();let P=l("body",e.skillBody,a,e.skillBodyHint);r.append(o,d,u,p,P);let F={name:i,description:s,body:a};return{form:r,read:()=>({name:i.value,description:s.value,body:a.value,userInvocable:v.checked,modelInvocable:T.checked}),showError:(y,E)=>{o.hidden=!0;for(let[A,{wrap:N,error:D}]of c)D.hidden=!0,N.classList.remove("skill-field--bad"),F[A].removeAttribute("aria-invalid");let k=HO.find(A=>A===E);if(k===void 0){o.textContent=y,o.hidden=!1;return}let{wrap:b,error:_}=c.get(k);_.textContent=y,_.hidden=!1,b.classList.add("skill-field--bad"),F[k].setAttribute("aria-invalid","true"),F[k].focus()}}}function FO(t,e){let{scope:n}=t,r=n===void 0?void 0:e[`skillScope:${n}`];if(n===void 0||typeof r!="string")return[];let o=document.createElement("span");return o.className="skill-row-scope",o.setAttribute("part","skill-scope"),o.dataset.scope=n,o.textContent=r,[o]}var GO={name:"",description:"",body:"",userInvocable:!0,modelInvocable:!0},lc=class{#e;#t=[];#n="closed";#r=0;#o=null;constructor(e){this.#e=e}get isOpen(){return this.#n!=="closed"}get atRoot(){return this.#n!=="edit"}open(e){this.#o=e,this.#r+=1,this.#n="list",this.#i()}back(){if(this.#n==="edit"){this.#n="list",this.#a();return}this.#e.onClose()}refresh(){this.#n==="list"&&(this.#r+=1,this.#i())}reset(){this.#r+=1,this.#t=[],this.#o=null,this.#n="closed"}async#i(){let e=this.#r,n=await this.#o.list();if(e===this.#r){if(!n.ok){this.#s();return}this.#t=n.value,this.#a()}}#s(){let e=this.#e.strings(),n=document.createElement("p");n.className="skill-editor-unavailable",n.setAttribute("role","alert"),n.textContent=e.skillsUnavailable,this.#e.view.show({title:e.skills,body:[n]})}#a(){let e=this.#e.strings(),n=Ze("new-skill",e.newSkill,Rr);if(n.addEventListener("click",()=>this.#p(null)),this.#t.length===0){this.#e.view.show({title:e.skills,actions:[n],body:[this.#c()]});return}let r=document.createElement("div");r.className="skill-rows",r.setAttribute("part","skill-rows");for(let o of this.#t)r.append(this.#l(o));this.#e.view.show({title:e.skills,sub:String(this.#t.length),actions:[n],body:[r],footer:this.#d("skill-editor-btn skill-editor-btn--block")})}#l(e){let n=this.#e.strings(),r=document.createElement("div");r.className=e.enabled?"skill-row":"skill-row skill-row--off",r.setAttribute("part","skill-row");let o=document.createElement("button");o.type="button",o.className="skill-row-open";let i=document.createElement("span");i.className="skill-row-name",i.textContent=`/${e.name}`;let s=document.createElement("span");s.className="skill-row-desc",s.textContent=e.description;let a=document.createElement("span");a.className="skill-row-line",a.append(i,...FO(e,n));let c=document.createElement("span");c.className="skill-row-meta";let l=[e.enabled?null:n.skillOff,e.userInvocable?n.skillInMenu:null,e.modelInvocable?n.skillAgentMayLoad:null];for(let d of l)if(d!==null){let u=document.createElement("span");u.textContent=d,c.append(u)}if(o.append(a,s,c),o.addEventListener("click",()=>this.#p(e)),r.append(o),!e.enabled){let d=document.createElement("button");d.type="button",d.className="skill-editor-btn skill-editor-btn--ghost",d.textContent=n.turnOn,d.addEventListener("click",()=>{this.#g(e,!0)}),r.append(d)}return r}#c(){let e=this.#e.strings(),n=document.createElement("div");n.className="skill-empty",n.setAttribute("part","skill-empty");let r=document.createElement("h3");r.textContent=e.noSkills;let o=document.createElement("p"),i=e.noSkillsBody,s=i.indexOf("{example}");if(s<0)o.textContent=i;else{let c=document.createElement("code");c.textContent="/weekly-report",o.append(i.slice(0,s),c,i.slice(s+9))}let a=document.createElement("button");return a.type="button",a.className="skill-editor-btn skill-editor-btn--ghost",a.textContent=e.writeSkill,a.addEventListener("click",()=>this.#p(null)),n.append(r,o,...this.#d("skill-editor-btn skill-editor-btn--primary"),a),n}#d(e){let n=this.#e.onDraft;if(n===null)return[];let r=document.createElement("button");return r.type="button",r.className=e,r.textContent=this.#e.strings().draftSkill,r.addEventListener("click",()=>n()),[r]}#p(e){let n=this.#e.strings();this.#n="edit";let r=document.createElement("button"),o=FT(e??GO,n,()=>r.click()),i=document.createElement("button");i.type="button",i.className="skill-editor-btn skill-editor-btn--ghost",i.textContent=n.cancel,i.addEventListener("click",()=>this.back()),r.type="button",r.className="skill-editor-btn skill-editor-btn--primary",r.textContent=e===null?n.create:n.save,r.addEventListener("click",()=>{this.#h(e,o.read(),c=>{o.showError(c.message??n.skillSaveFailed,c.field)})});let s=document.createElement("span");s.className="skill-editor-grow";let a=[];if(e?.enabled===!0){let c=document.createElement("button");c.type="button",c.className="skill-editor-btn skill-editor-btn--danger",c.textContent=n.turnOff,c.addEventListener("click",()=>{this.#g(e,!1)}),a.push(c)}a.push(s,i,r),this.#e.view.show({title:e===null?n.newSkillTitle:n.editSkillTitle,...e===null?{}:{sub:`/${e.name}`},body:[o.form],footer:a})}async#h(e,n,r){let o=this.#o,i=this.#r,s=e===null?await o.create(n):await o.update(e.id,n);if(i===this.#r){if(!s.ok){r(s);return}this.#u(s.value,this.#e.strings().skillSaved)}}async#g(e,n){let r=this.#o,o=this.#r,i=await r.setEnabled(e.id,n);if(o!==this.#r)return;let s=this.#e.strings();if(!i.ok){this.#n="list",this.#a(),this.#e.view.announce(i.message??s.skillSaveFailed);return}this.#u(i.value,n?s.skillTurnedOn:s.skillTurnedOff)}#u(e,n){let r=this.#t.some(o=>o.id===e.id);this.#t=r?this.#t.map(o=>o.id===e.id?e:o):[e,...this.#t],this.#n="list",this.#a(),this.#e.view.announce(G(n,{name:e.name})),this.#e.onChanged()}};var BO=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DIV","DL","DT","FIGCAPTION","FIGURE","FOOTER","H1","H2","H3","H4","H5","H6","HEADER","HR","MAIN","NAV","OL","P","SECTION","UL"]);function cc(t){let e=t.cloneNode(!0);for(let n of Array.from(e.querySelectorAll("button")))n.remove();for(let n of Array.from(e.querySelectorAll(":scope > .citations, :scope > .answered-by-model")))n.remove();return{text:ZO(GT(e)),html:e.innerHTML}}function GT(t){if(t.nodeType===Node.TEXT_NODE)return t.nodeValue.replace(/\s+/g," ");if(t.nodeType!==Node.ELEMENT_NODE)return"";let e=t,n=e.tagName;if(n==="BR")return`
`;if(n==="PRE")return`

${VT(e)}

`;if(n==="TABLE")return`

${jO(e)}

`;if(n==="UL"||n==="OL")return`

${VO(e,n==="OL")}

`;let r=BT(e);return BO.has(n)?`

${r}

`:r}function BT(t){let e="";for(let n of Array.from(t.childNodes))e+=GT(n);return e}function VO(t,e){return Array.from(t.children).map((n,r)=>`${e?`${r+1}. `:"- "}${BT(n).trim()}`).join(`
`)}function jO(t){return Array.from(t.querySelectorAll("tr")).map(e=>Array.from(e.children).map(n=>VT(n).replace(/\s+/g," ").trim()).join("	")).join(`
`)}function VT(t){return t.textContent}function ZO(t){return t.replace(/[^\S\n]+\n/g,`
`).replace(/\n{3,}/g,`

`).trim()}var WO=1500;function Kp(t,e){if(ZT(t)!==null)return;let n=dc(t,e.strings),r=e.text;r!==void 0&&n.appendChild(qO(e.strings,r,e.html)),e.onFeedback!==void 0&&n.append(jT("up",e.strings.feedbackUp,e.onFeedback),jT("down",e.strings.feedbackDown,e.onFeedback))}function dc(t,e){let n=ZT(t);if(n!==null)return n;let r=document.createElement("div");return r.className="message-actions",r.setAttribute("part","message-actions"),r.setAttribute("role","group"),r.setAttribute("aria-label",e.messageActions),t.after(r),r}function ZT(t){let e=t.nextElementSibling;return e?.classList.contains("message-actions")===!0?e:null}function uc(t,e,n){let r=document.createElement("button");r.type="button",r.className=`message-action message-action--${t}`,r.setAttribute("part",`message-action message-action-${t}`),Yp(r,e);let o=document.createElement("span");return o.className="message-action-icon",o.setAttribute("part",`message-action-icon message-action-icon-${t}`),o.setAttribute("aria-hidden","true"),o.innerHTML=n,r.appendChild(o),r}function Yp(t,e){t.title=e,t.setAttribute("aria-label",e),t.dataset.tooltip=e}function qO(t,e,n){let r=uc("copy",t.copyMessage,Um);return r.addEventListener("click",()=>{YO(e(),n?.()).then(o=>{KO(r,o?t.copied:t.copyFailed,t.copyMessage)})}),r}async function YO(t,e){let n=navigator.clipboard;if(n===void 0)return!1;if(e!==void 0&&typeof ClipboardItem=="function")try{return await n.write([new ClipboardItem({"text/plain":new Blob([t],{type:"text/plain"}),"text/html":new Blob([e],{type:"text/html"})})]),!0}catch{}try{return await n.writeText(t),!0}catch{return!1}}function jT(t,e,n){let r=uc(t,e,t==="up"?Hm:Fm);return r.addEventListener("click",()=>{let o=r.getAttribute("aria-pressed")==="true";r.setAttribute("aria-pressed",o?"false":"true"),n(t)}),r.setAttribute("aria-pressed","false"),r}function KO(t,e,n){Yp(t,e),t.classList.add("message-action--confirmed"),setTimeout(()=>{Yp(t,n),t.classList.remove("message-action--confirmed")},WO)}var hc=class{#e;#t=null;constructor(e){this.#e=e}forget(){this.#t=null}attach(e,n){let r=this.#r(),o=r.has(Un.COPY),i="messageId"in n?n:null,s=i!==null&&r.has(Un.FEEDBACK),a=this.#e.threadId();(o||s)&&Kp(e,{strings:this.#e.strings(),...o?{text:()=>cc(e).text,html:()=>cc(e).html}:{},...s?{onFeedback:c=>{this.#e.element.dispatchEvent(new CustomEvent(_d,{detail:{content:cc(e).text,rating:c,messageId:i.messageId,threadId:a,...i.runId===void 0?{}:{runId:i.runId}},bubbles:!0,composed:!0}))}}:{}}),r.has(Un.RETRY)&&this.#e.retryable()&&this.#n(dc(e,this.#e.strings())),this.#e.follow()}withdrawRetry(){this.#t?.querySelector(".message-action--retry")?.remove(),this.#t=null}#n(e){this.withdrawRetry();let n=uc("retry",this.#e.strings().retryMessage,$m);n.addEventListener("click",()=>{this.#e.retry()}),e.prepend(n),this.#t=e}#r(){let e=this.#e.element.getAttribute("data-message-actions");return e===null?new Set([Un.COPY,Un.RETRY]):new Set(eo(e))}};function XO(t,e){this.v=t,this.k=e}function WT(t,e){(e==null||e>t.length)&&(e=t.length);for(var n=0,r=Array(e);n<e;n++)r[n]=t[n];return r}function JO(t){if(Array.isArray(t))return t}function QO(t,e){var n=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(n!=null){var r,o,i,s,a=[],c=!0,l=!1;try{if(i=(n=n.call(t)).next,e===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=i.call(n)).done)&&(a.push(r.value),a.length!==e);c=!0);}catch(d){l=!0,o=d}finally{try{if(!c&&n.return!=null&&(s=n.return(),Object(s)!==s))return}finally{if(l)throw o}}return a}}function eM(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function tM(t,e){return JO(t)||QO(t,e)||nM(t,e)||eM()}function nM(t,e){if(t){if(typeof t=="string")return WT(t,e);var n={}.toString.call(t).slice(8,-1);return n==="Object"&&t.constructor&&(n=t.constructor.name),n==="Map"||n==="Set"?Array.from(t):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?WT(t,e):void 0}}function pc(t){var e,n;function r(i,s){try{var a=t[i](s),c=a.value,l=c instanceof XO;Promise.resolve(l?c.v:c).then(function(d){if(l){var u=i==="return"&&c.k?i:"next";if(!c.k||d.done)return r(u,d);d=t[u](d).value}o(!!a.done,d)},function(d){r("throw",d)})}catch(d){o(2,d)}}function o(i,s){i===2?e.reject(s):e.resolve({value:s,done:i}),(e=e.next)?r(e.key,e.arg):n=null}this._invoke=function(i,s){return new Promise(function(a,c){var l={key:i,arg:s,resolve:a,reject:c,next:null};n?n=n.next=l:(e=n=l,r(i,s))})},typeof t.return!="function"&&(this.return=void 0)}pc.prototype[typeof Symbol=="function"&&Symbol.asyncIterator||"@@asyncIterator"]=function(){return this},pc.prototype.next=function(t){return this._invoke("next",t)},pc.prototype.throw=function(t){return this._invoke("throw",t)},pc.prototype.return=function(t){return this._invoke("return",t)};var d_=Object.entries,rM=Object.keys,qT=Object.setPrototypeOf,oM=Object.isFrozen,u_=Object.getPrototypeOf,h_=Object.getOwnPropertyDescriptor,Ye=Object.freeze,Ue=Object.seal,kn=Object.create,p_=typeof Reflect<"u"&&Reflect,mc=p_.apply,lf=p_.construct;Ye||(Ye=function(e){return e});Ue||(Ue=function(e){return e});mc||(mc=function(e,n){for(var r=arguments.length,o=new Array(r>2?r-2:0),i=2;i<r;i++)o[i-2]=arguments[i];return e.apply(n,o)});lf||(lf=function(e){for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];return new e(...r)});var Ct=Ae(Array.prototype.forEach),iM=Ae(Array.prototype.lastIndexOf),YT=Ae(Array.prototype.pop),xi=Ae(Array.prototype.push),KT=Ae(Array.prototype.slice),sM=Ae(Array.prototype.splice),io=Array.isArray,Xp=cf(Set),Jp=Ae(Set.prototype.add),Ei=Ae(Set.prototype.has),aM=Ae(Set.prototype.delete),lM=cf(Map),XT=Ae(Map.prototype.get),JT=Ae(Map.prototype.set),un=Ae(String.prototype.toLowerCase),Qp=Ae(String.prototype.toString),cM=Ae(String.prototype.match),Ti=Ae(String.prototype.replace),ef=Ae(String.prototype.indexOf),dM=Ae(String.prototype.trim),uM=Ae(Number.prototype.toString),hM=Ae(Boolean.prototype.toString),QT=typeof BigInt>"u"?null:Ae(BigInt.prototype.toString),e_=typeof Symbol>"u"?null:Ae(Symbol.prototype.toString),ct=Ae(Object.prototype.hasOwnProperty),_i=Ae(Object.prototype.toString),pM=RegExp.prototype.test,je=function(e,n){return e instanceof RegExp&&(e.lastIndex=0),mc(pM,e,[n])},qt=cf(TypeError);function Ae(t){return function(e){for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];return mc(t,e,r)}}function cf(t){return function(){for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];return lf(t,n)}}function pe(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:un;if(qT&&qT(t,null),!io(e))return t;let r=e.length;for(;r--;){let o=e[r];if(typeof o=="string"){let i=n(o);i!==o&&(oM(e)||(e[r]=i),o=i)}t[o]=!0}return t}function fM(t){for(let e=0;e<t.length;e++)ct(t,e)||(t[e]=null);return t}function gc(t){let e=kn(null);for(let r of d_(t)){var n=tM(r,2);let o=n[0],i=n[1];ct(t,o)&&(io(i)?e[o]=fM(i):i&&typeof i=="object"&&i.constructor===Object?e[o]=gc(i):e[o]=i)}return e}function Si(t){let e=kn(null),n=rM(t),r=n.length;for(;r--;)e[n[r]]=t[n[r]];return e}function mM(t){switch(typeof t){case"string":return t;case"number":return uM(t);case"boolean":return hM(t);case"bigint":return QT?QT(t):"0";case"symbol":return e_?e_(t):"Symbol()";case"undefined":return _i(t);case"function":case"object":{if(t===null)return _i(t);let e=t,n=xt(e,"toString");if(typeof n=="function"){let r=n(e);return typeof r=="string"?r:_i(r)}return _i(t)}default:return _i(t)}}function xt(t,e){for(;t!==null;){let r=h_(t,e);if(r){if(r.get)return Ae(r.get);if(typeof r.value=="function")return Ae(r.value)}t=u_(t)}function n(){return null}return n}function gM(t,e){for(;t!==null;){let n=h_(t,e);if(n)return n.get?Ae(n.get):null;t=u_(t)}return null}function vM(t){if(!t)return!1;try{return je(t,""),!0}catch{return!1}}var t_=Ye(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),tf=Ye(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),nf=Ye(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),bM=Ye(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),rf=Ye(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),yM=Ye(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),n_=Ye(["#text"]),r_=Ye(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),of=Ye(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),o_=Ye(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),fc=Ye(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),wM=Ue(/{{[\w\W]*|^[\w\W]*}}/g),xM=Ue(/<%[\w\W]*|^[\w\W]*%>/g),EM=Ue(/\${[\w\W]*/g),i_=Ue(/{{|}}|\${|<%|%>/),TM=Ue(/[^\t\n\f\r ]/),s_=Ue(/\u0000/g),_M=Ue(/^data-[\-\w.\u00B7-\uFFFF]+$/),SM=Ue(/^aria-[\-\w]+$/),a_=Ue(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),kM=Ue(/^(?:\w+script|data):/i),AM=Ue(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),RM=Ue(/^html$/i),IM=Ue(/^[a-z][.\w]*(-[.\w]+)+$/i),sf=Ue(/<[/\w!]/g),CM=Ue(/<[/\w]/g),NM=Ue(/<[/\w]|^-?>|--!?>|<!-$/g),OM=Ue(/<\/no(script|embed|frames)/i),l_=Ue(/\/>/i),MM=Ue(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),PM=Ue(/^[\r\n\t ]+/),Ie={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},LM=Ye(pe({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),zM=Ye(pe({},["textarea","title"])),DM=Ye(pe({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),UM=function(){return typeof window>"u"?null:window},$M=function(e,n){if(typeof e!="object"||typeof e.createPolicy!="function")return null;let r=null,o="data-tt-policy-suffix";n&&n.hasAttribute(o)&&(r=n.getAttribute(o));let i="dompurify"+(r?"#"+r:"");try{return e.createPolicy(i,{createHTML(s){return s},createScriptURL(s){return s}})}catch{return console.warn("TrustedTypes policy "+i+" could not be created."),null}},c_=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},Sn=function(e,n,r,o){return ct(e,n)&&io(e[n])?pe(o.base?Si(o.base):{},e[n],o.transform):r},af=function(e,n,r){let o=ct(e,n)?e[n]:void 0;return o&&typeof o=="object"?gc(o):r};function f_(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:UM(),e=z=>f_(z);if(e.version="3.5.0",e.removed=[],!t||!t.document||t.document.nodeType!==Ie.document||!t.Element)return e.isSupported=!1,e;let n=t.document,r=n,o=r.currentScript,i=t.HTMLTemplateElement,s=t.Node,a=t.Element,c=t.NodeFilter,l=t.DOMParser,d=t.trustedTypes,u=a.prototype,p=xt(u,"cloneNode"),f=xt(u,"remove"),g=xt(u,"removeChild"),m=xt(u,"removeAttributeNode"),v=xt(u,"nextSibling"),T=xt(u,"childNodes"),w=xt(u,"parentNode"),P=xt(u,"shadowRoot"),F=xt(u,"attributes"),y=s&&s.prototype?xt(s.prototype,"nodeType"):null,E=s&&s.prototype?xt(s.prototype,"nodeName"):null,k=s&&s.prototype?xt(s.prototype,"ownerDocument"):null,b=function(h){return y?y(h):h.nodeType},_=function(h){return E?E(h):h.nodeName},A=gM(u,"namespaceURI"),N=function(h){return A?A(h):h.namespaceURI},D=function(h){return b(h)===Ie.element?F(h):null};if(typeof i=="function"){let z=n.createElement("template");z.content&&z.content.ownerDocument&&(n=z.content.ownerDocument)}let U,V="",ne,Z=!1,ve=0,Fe=function(){if(ve>0)throw qt('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},ft=function(h){Fe(),ve++;try{return U.createHTML(h)}finally{ve--}},ue=function(h){return U&&Yc?ft(h):h},se=function(h){Fe(),ve++;try{return U.createScriptURL(h)}finally{ve--}},De=function(){return Z||(ne=$M(d,o),Z=!0),ne},mt=n,go=mt.implementation,Nn=mt.createNodeIterator,wr=mt.createDocumentFragment,vo=mt.getElementsByTagName,CS=r.importNode,Ge=c_();e.isSupported=typeof d_=="function"&&typeof w=="function"&&go&&go.createHTMLDocument!==void 0;let NS=wM,OS=xM,MS=EM,PS=_M,LS=SM,zS=kM,DS=AM,US=IM,Df=a_,Ce=null,Vc=pe({},[...t_,...tf,...nf,...rf,...n_]),Ne=null,jc=pe({},[...r_,...of,...o_,...fc]),Pt=null,bo=null,Uf=null,pn=Object.seal(kn(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),$f=!0,Zc=!0,Hf=!1,Wc=!0,Xt=!1,On=!0,Mn=!1,zi=!1,Di=null,Ui=null,qc=!1,xr=!1,$i=!1,Yc=!1,Ff=!0,Gf=!1,Bf="user-content-",Kc=!0,Xc=!1,Jt=null,Pn=null,Er=!1,Ln=null,Vf=pe({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]),jf=null,Zf=pe({},["audio","video","img","source","image","track"]),Wf=null,qf=pe({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Hi="http://www.w3.org/1998/Math/MathML",Fi="http://www.w3.org/2000/svg",Lt="http://www.w3.org/1999/xhtml",Tr=Lt,Jc=!1,Yf=null,$S=pe({},[Hi,Fi,Lt],Qp),HS=Ye(pe({},["mi","mo","mn","ms","mtext"])),Qc=null,FS=Ye(pe({},["annotation-xml"])),ed=null,GS=Ye(kn(null)),BS=pe({},["title","style","font","a","script"]),_r=null,VS=["application/xhtml+xml","text/html"],jS="text/html",Be=null,yo=null,Gi=null,ZS=n.createElement("form"),Kf=function(h){return h instanceof RegExp||h instanceof Function},Bi=function(){let h=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!h||typeof h!="object")&&(h={}),h=gc(h),_r=VS.indexOf(h.PARSER_MEDIA_TYPE)===-1?jS:h.PARSER_MEDIA_TYPE,Be=_r==="application/xhtml+xml"?Qp:un,Ce=Sn(h,"ALLOWED_TAGS",Vc,{transform:Be}),Ne=Sn(h,"ALLOWED_ATTR",jc,{transform:Be}),Yf=Sn(h,"ALLOWED_NAMESPACES",$S,{transform:Qp}),Wf=Sn(h,"ADD_URI_SAFE_ATTR",qf,{transform:Be,base:qf}),jf=Sn(h,"ADD_DATA_URI_TAGS",Zf,{transform:Be,base:Zf}),Ln=Sn(h,"FORBID_CONTENTS",Vf,{transform:Be}),bo=Sn(h,"FORBID_TAGS",kn(null),{transform:Be}),Uf=Sn(h,"FORBID_ATTR",kn(null),{transform:Be}),Er=ct(h,"USE_PROFILES")?h.USE_PROFILES&&typeof h.USE_PROFILES=="object"?gc(h.USE_PROFILES):h.USE_PROFILES:!1,$f=h.ALLOW_ARIA_ATTR!==!1,Zc=h.ALLOW_DATA_ATTR!==!1,Hf=h.ALLOW_UNKNOWN_PROTOCOLS||!1,Wc=h.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Xt=h.SAFE_FOR_TEMPLATES||!1,On=h.SAFE_FOR_XML!==!1,Mn=h.WHOLE_DOCUMENT||!1,xr=h.RETURN_DOM||!1,$i=h.RETURN_DOM_FRAGMENT||!1,Yc=h.RETURN_TRUSTED_TYPE||!1,qc=h.FORCE_BODY||!1,Ff=h.SANITIZE_DOM!==!1,Gf=h.SANITIZE_NAMED_PROPS||!1,Kc=h.KEEP_CONTENT!==!1,Xc=h.IN_PLACE||!1,Df=vM(h.ALLOWED_URI_REGEXP)?h.ALLOWED_URI_REGEXP:a_,Tr=typeof h.NAMESPACE=="string"?h.NAMESPACE:Lt,Qc=af(h,"MATHML_TEXT_INTEGRATION_POINTS",HS),ed=af(h,"HTML_INTEGRATION_POINTS",FS);let S=af(h,"CUSTOM_ELEMENT_HANDLING",GS);if(Pt=kn(null),ct(S,"tagNameCheck")&&Kf(S.tagNameCheck)&&(Pt.tagNameCheck=S.tagNameCheck),ct(S,"attributeNameCheck")&&Kf(S.attributeNameCheck)&&(Pt.attributeNameCheck=S.attributeNameCheck),ct(S,"allowCustomizedBuiltInElements")&&typeof S.allowCustomizedBuiltInElements=="boolean"&&(Pt.allowCustomizedBuiltInElements=S.allowCustomizedBuiltInElements),Ue(Pt),Xt&&(Zc=!1),$i&&(xr=!0),Er&&((ct(h,"ALLOWED_TAGS")||ct(h,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),Ce=pe({},n_),Ne=kn(null),Er.html===!0&&(pe(Ce,t_),pe(Ne,r_)),Er.svg===!0&&(pe(Ce,tf),pe(Ne,of),pe(Ne,fc)),Er.svgFilters===!0&&(pe(Ce,nf),pe(Ne,of),pe(Ne,fc)),Er.mathMl===!0&&(pe(Ce,rf),pe(Ne,o_),pe(Ne,fc))),pn.tagCheck=null,pn.attributeCheck=null,ct(h,"ADD_TAGS")&&(typeof h.ADD_TAGS=="function"?pn.tagCheck=h.ADD_TAGS:io(h.ADD_TAGS)&&(Ce===Vc&&(Ce=Si(Ce)),pe(Ce,h.ADD_TAGS,Be))),ct(h,"ADD_ATTR")&&(typeof h.ADD_ATTR=="function"?pn.attributeCheck=h.ADD_ATTR:io(h.ADD_ATTR)&&(Ne===jc&&(Ne=Si(Ne)),pe(Ne,h.ADD_ATTR,Be))),ct(h,"ADD_FORBID_CONTENTS")&&io(h.ADD_FORBID_CONTENTS)&&(Ln===Vf&&(Ln=Si(Ln)),pe(Ln,h.ADD_FORBID_CONTENTS,Be)),Kc&&(Ce["#text"]=!0),Mn&&pe(Ce,["html","head","body"]),Ce.table&&(Ce.tbody=!0,delete bo.tbody),h.TRUSTED_TYPES_POLICY){if(typeof h.TRUSTED_TYPES_POLICY.createHTML!="function")throw qt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof h.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw qt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');let R=U;U=h.TRUSTED_TYPES_POLICY;try{V=ft("")}catch(O){throw U=R,O}}else h.TRUSTED_TYPES_POLICY===null?(U=void 0,V=""):(U===void 0&&(U=De()),U&&typeof V=="string"&&(V=ft("")));yo=Ye(h)},Xf=pe({},[...tf,...nf,...bM]),Jf=pe({},[...rf,...yM]),WS=function(h,S,R){return S===Lt?h==="svg":S===Hi?h==="svg"&&(R==="annotation-xml"||Qc[R]):!!Xf[h]},qS=function(h,S,R){return S===Lt?h==="math":S===Fi?h==="math"&&ed[R]:!!Jf[h]},YS=function(h,S,R){return S===Fi&&!ed[R]||S===Hi&&!Qc[R]?!1:!Jf[h]&&(BS[h]||!Xf[h])},KS=function(h){let S=N(h),R=un(_(h)),O=w(h),j=Tr,Y="template";return O&&b(O)===Ie.element&&(j=N(O),Y=un(_(O))),Yf[S]?S===Fi?WS(R,j,Y):S===Hi?qS(R,j,Y):S===Lt?YS(R,j,Y):_r==="application/xhtml+xml":!1},fn=function(h){xi(e.removed,{element:h}),nm(h);try{w(h).removeChild(h)}catch{if(f(h),!w(h))throw qt("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},Qf=function(h,S,R){try{m(h,S)}catch{try{h.removeAttribute(R)}catch{}}},XS=function(h){rd(h);let S=T(h);S&&Ct(KT(S),R=>{try{g(h,R)}catch{}}),b(h)===Ie.element&&td(h,!1)},Sr=function(h,S,R){if(!R)try{R=S.getAttributeNode(h)}catch{R=null}if(xi(e.removed,{attribute:R||null,from:S}),R)Qf(S,R,h);else try{S.removeAttribute(h)}catch{}if(h==="is")if(xr||$i)try{fn(S)}catch{}else try{S.setAttribute(h,"")}catch{}},td=function(h,S){let R=F(h);if(R)for(let O=R.length-1;O>=0;--O){let j=R[O],Y=j&&j.name;typeof Y=="string"&&!(S&&Ne[Be(Y)])&&Qf(h,j,Y)}},nd=function(h,S){let R=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,O=[h];for(;O.length>0;){let j=O.pop();if(S(j)===!1)continue;if(R&&b(j)===Ie.element){let K=P(j);kr(K)&&O.push(K)}let Y=T(j);if(Y)for(let K=Y.length-1;K>=0;--K)O.push(Y[K])}},rd=function(h){nd(h,S=>{b(S)===Ie.element&&td(S,!0)})},od=function(h){let S=[];return nd(h,R=>{S.push(R)},!0),S},JS=function(h,S){let R=Xp();Ct(od(h),O=>{b(O)===Ie.element&&Jp(R,O)}),Ct(S,O=>{b(O)===Ie.element&&!Ei(R,O)&&td(O,!0)})},em=function(h,S){let R=!1;return Ct(e.removed,O=>{O.element&&(R=R||O.element===h,rd(O.element))}),JS(h,S),R},id=function(h,S){XS(h),em(h,S)},tm=8,QS=function(h,S){let R=Jt,O=null,j=()=>(O||(O=Xp(),Ct(S,Y=>{Jp(O,Y)})),O);for(let Y=0;;Y++){let K=od(h),Ee=[h],Qt=!1;if(Ct(K,Dt=>{b(Dt)===Ie.documentFragment?xi(Ee,Dt):!Qt&&!Ei(R,Dt)&&(Qt=Ei(j(),Dt))}),!Qt)return;if(Y>=tm)throw qt("the tree kept changing during in-place sanitization; refusing to return it");Ct(Ee,(Dt,Ut)=>{ek(Dt,Ut>0,h,j())})}},ek=function(h,S,R,O){let j=Vi(h),Y;for(;Y=j.nextNode();)!Ei(O,Y)||Ei(Jt,Y)||(S&&zt(Ge.uponSanitizeShadowNode,Y,null),ld(Y,R))},tk=function(h){if(!Jt)return;Jp(Jt,h);let S=XT(Pn,h);if(S!==void 0){if(S>=tm)throw qt("the tree kept changing during in-place sanitization; refusing to return it");JT(Pn,h,S+1)}},nm=function(h){Jt&&(aM(Jt,h),XT(Pn,h)===void 0&&JT(Pn,h,0))},rm=function(h,S){return On?h==="patchsrc"?!0:h==="for"&&S!=="label"&&S!=="output":!1},nk=function(h){On&&nd(h,S=>{let R=b(S);if(R===Ie.processingInstruction||R===Ie.comment&&je(CM,S.data)){try{f(S)}catch{}return!1}if(R===Ie.element){let O=S,j=Be(_(S));try{O.hasAttribute&&O.hasAttribute("patchsrc")&&O.removeAttribute("patchsrc"),O.hasAttribute&&O.hasAttribute("for")&&rm("for",j)&&O.removeAttribute("for")}catch{}}return!0})},om=function(h){let S=null,R=null;if(qc)h="<remove></remove>"+h;else{let Y=cM(h,PM);R=Y&&Y[0]}_r==="application/xhtml+xml"&&Tr===Lt&&(h='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+h+"</body></html>");let O=U?ft(h):h;if(Tr===Lt)try{S=new l().parseFromString(O,_r)}catch{}if(!S||!S.documentElement){S=go.createDocument(Tr,"template",null);try{S.documentElement.innerHTML=Jc?V:O}catch{}}let j=S.body||S.documentElement;return h&&R&&j.insertBefore(n.createTextNode(R),j.childNodes[0]||null),Tr===Lt?vo.call(S,Mn?"html":"body")[0]:Mn?S.documentElement:j},Vi=function(h){let S=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,R=k?k(h):h.ownerDocument;return Nn.call(R||h,h,(S?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},ji=function(h){return h=Ti(h,NS," "),h=Ti(h,OS," "),h=Ti(h,MS," "),h},sd=function(h){var S;ad(h);let R=(S=h.querySelectorAll)===null||S===void 0?void 0:S.call(h,"template");R&&Ct(R,O=>{kr(O.content)&&sd(O.content)})},rk="table,tbody,thead,tfoot,tr,colgroup",ok=pe({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),ik=function(h){var S;if(_r==="application/xhtml+xml")return;let R=(S=h.querySelectorAll)===null||S===void 0?void 0:S.call(h,rk);!R||R.length===0||Ct(R,O=>{Ct(KT(T(O)),j=>{let Y=b(j);if(!(Y===Ie.text?je(TM,j.data):Y===Ie.element&&!ok[un(_(j))]))return;let K=O;for(;K&&un(_(K))!=="table";)K=K===h?null:w(K);let Ee=K&&K!==h?w(K):null;if(Ee)try{Ee.insertBefore(j,K)}catch{}})})},ad=function(h){ik(h),h.normalize();let S=Vi(h,!0),R=null,O=S.nextNode();for(;O;){let j=O.data;if(je(s_,j)&&(j=Ti(j,s_,""),O.data=j),je(i_,j)&&(j=ji(j),O.data=j),j&&b(O)===Ie.text){if(R){let Y=R.data,K=Y[Y.length-1]+j[0];je(i_,K)&&(R.data=ji(Y+j[0]))}R=O}O=S.nextNode()}},Zi=function(h){let S=E?E(h):null;return typeof S!="string"||Be(S)!=="form"?!1:typeof h.nodeName!="string"||typeof h.textContent!="string"||typeof h.removeChild!="function"||h.attributes!==F(h)||typeof h.removeAttribute!="function"||typeof h.removeAttributeNode!="function"||typeof h.getAttributeNode!="function"||typeof h.setAttribute!="function"||typeof h.namespaceURI!="string"||typeof h.insertBefore!="function"||typeof h.hasChildNodes!="function"||h.nodeType!==y(h)||h.childNodes!==T(h)},im=function(h){if(!y||typeof h!="object"||h===null)return null;try{let S=y(h);return typeof S=="number"?S:null}catch{return null}},kr=function(h){return im(h)===Ie.documentFragment},wo=function(h){return im(h)!==null};function zt(z,h,S){z.length!==0&&Ct(z,R=>{R.call(e,h,S,yo)})}let sk=function(h,S){let R=!!DM[S],O=!!LM[S];return!R&&!O&&!zM[S]||N(h)!==Lt?!1:R?h.hasChildNodes():wo(h.firstElementChild)?!0:O&&typeof h.textContent=="string"&&je(sf,h.textContent)},ak=function(h,S,R){return!!(On&&R===Ie.element&&h.hasChildNodes()&&!wo(h.firstElementChild)&&je(sf,h.textContent)&&je(sf,h.innerHTML)||On&&R===Ie.element&&sk(h,S)||R===Ie.processingInstruction||On&&R===Ie.comment&&je(NM,h.data))},Wi=function(h,S){if(h instanceof RegExp)return je(h,S);if(h instanceof Function){for(var R=arguments.length,O=new Array(R>2?R-2:0),j=2;j<R;j++)O[j-2]=arguments[j];return!!h(S,...O)}return!1},lk=function(h,S,R){if(!bo[S]&&lm(S)&&Wi(Pt.tagNameCheck,S))return!1;if(Kc&&!Ln[S]&&!Ln[un(S)]){let O=w(h),j=T(h);if(j&&O){let Y=j.length;for(let K=Y-1;K>=0;--K){let Ee=h===R?p(j[K],!0):j[K];O.insertBefore(Ee,v(h))}}}return fn(h),!0},sm=function(h,S,R,O){return h.length===0?S:S===R||S===O?Si(S):S},xo=function(h,S){return h===S||w(h)!==null?!1:(Xc&&rd(h),nm(h),!0)},ck=function(h,S){if(tk(h),zt(Ge.beforeSanitizeElements,h,null),xo(h,S))return!0;if(Zi(h))return fn(h),!0;let R=Be(_(h)),O=b(h);if(Ce=sm(Ge.uponSanitizeElement,Ce,Vc,Di),zt(Ge.uponSanitizeElement,h,{tagName:R,allowedTags:Ce}),xo(h,S))return!0;if(ak(h,R,O))return fn(h),!0;if((bo[R]||!(pn.tagCheck instanceof Function&&pn.tagCheck(R))&&!Ce[R])&&lk(h,R,S))return!0;if(O===Ie.element&&!KS(h)||(R==="noscript"||R==="noembed"||R==="noframes")&&je(OM,h.innerHTML))return fn(h),!0;if(Xt&&O===Ie.text){let j=h.textContent,Y=ji(j);j!==Y&&(xi(e.removed,{element:h.cloneNode()}),h.textContent=Y)}return zt(Ge.afterSanitizeElements,h,null),xo(h,S)},am=function(h,S,R){if(Uf[S]||rm(S,h)||Ff&&(S==="id"||S==="name")&&(R in n||R in ZS))return!1;let O=Ne[S]||pn.attributeCheck instanceof Function&&pn.attributeCheck(S,h);if(Zc&&je(PS,S)||$f&&je(LS,S))return!0;if(!O)return lm(h)&&Wi(Pt.tagNameCheck,h)&&Wi(Pt.attributeNameCheck,S,h)||S==="is"&&Pt.allowCustomizedBuiltInElements&&Wi(Pt.tagNameCheck,R);if(Wf[S])return!0;let j=Ti(R,DS,"");return je(Df,j)||(S==="src"||S==="xlink:href"||S==="href")&&h!=="script"&&ef(R,"data:")===0&&jf[h]||Hf&&!je(zS,j)?!0:!R},dk=pe({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),lm=function(h){return!dk[un(h)]&&je(US,h)},uk=function(h,S,R,O){if(U&&typeof d=="object"&&typeof d.getAttributeType=="function"&&!R)switch(d.getAttributeType(h,S)){case"TrustedHTML":return ft(O);case"TrustedScriptURL":return se(O)}return O},hk=function(h,S,R,O){try{return R?h.setAttributeNS(R,S,O):h.setAttribute(S,O),Zi(h)?(fn(h),!1):!0}catch{return Sr(S,h),!1}},cm=function(h,S){return On&&je(MM,S)?!0:un(h)==="attributename"&&ef(S,"href")!==-1},pk=function(h,S){if(zt(Ge.beforeSanitizeAttributes,h,null),xo(h,S))return;let R=D(h);if(!R||Zi(h))return;Ne=sm(Ge.uponSanitizeAttribute,Ne,jc,Ui);let O={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:Ne,forceKeepAttr:void 0},j=R.length,Y=Be(_(h));for(;j--;){let K=R[j];if(!K)continue;let Ee=K.name,Qt=K.namespaceURI,Dt=K.value,Ut=Be(Ee),zn=Dt,Ve=Ee==="value"?zn:dM(zn),Eo=!1;if(O.attrName=Ut,O.attrValue=Ve,O.keepAttr=!0,O.forceKeepAttr=void 0,zt(Ge.uponSanitizeAttribute,h,O),Ve=O.attrValue,Gf&&(Ut==="id"||Ut==="name")&&ef(Ve,Bf)!==0&&(Sr(Ee,h,K),Ve=Bf+Ve,Eo=!0),cm(Ee,Ve)){Sr(Ee,h,K);continue}if(!O.forceKeepAttr){if(!O.keepAttr){Sr(Ee,h,K);continue}if(!Wc&&je(l_,Ve)){Sr(Ee,h,K);continue}if(Xt&&(Ve=ji(Ve)),!am(Y,Ut,Ve)){Sr(Ee,h,K);continue}Ve=uk(Y,Ut,Qt,Ve),Ve!==zn&&hk(h,Ee,Qt,Ve)&&Eo&&YT(e.removed)}}zt(Ge.afterSanitizeAttributes,h,null),xo(h,S)},ld=function(h,S){ck(h,S),pk(h,S),kr(h.content)&&cd(h.content)},cd=function(h){let S=null,R=Vi(h);for(zt(Ge.beforeSanitizeShadowDOM,h,null);S=R.nextNode();)if(zt(Ge.uponSanitizeShadowNode,S,null),ld(S,h),b(S)===Ie.element){let O=P(S);kr(O)&&(dd(O),cd(O))}Xt&&ad(h),zt(Ge.afterSanitizeShadowDOM,h,null)},dd=function(h){let S=[{node:h,shadow:null}];for(;S.length>0;){let R=S.pop();if(R.shadow){cd(R.shadow);continue}let O=R.node,j=b(O)===Ie.element,Y=T(O);if(Y)for(let K=Y.length-1;K>=0;--K)S.push({node:Y[K],shadow:null});if(j){let K=E?E(O):null;if(typeof K=="string"&&Be(K)==="template"){let Ee=O.content;kr(Ee)&&S.push({node:Ee,shadow:null})}}if(j){let K=P(O);kr(K)&&S.push({node:null,shadow:K},{node:K,shadow:null})}}},fk=function(h){let S=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},R=null,O=null,j=null,Y=null;if(Jc=!h,Jc&&(h="<!-->"),typeof h!="string"&&!wo(h)&&(h=mM(h),typeof h!="string"))throw qt("dirty is not a string, aborting");if(!e.isSupported)return h;zi?(Ce=Di,Ne=Ui):Bi(S),Gi=yo,e.removed=[];let K=Xc&&typeof h!="string"&&wo(h),Ee=[],Qt=Jt,Dt=Pn;if(K){nk(h),Ee=od(h);let Ve=_(h);if(typeof Ve=="string"){let Eo=Be(Ve);if(!Ce[Eo]||bo[Eo])throw id(h,Ee),qt("root node is forbidden and cannot be sanitized in-place")}if(Zi(h))throw id(h,Ee),qt("root node is clobbered and cannot be sanitized in-place");Jt=Xp(),Pn=lM()}else if(wo(h))R=om("<!---->"),O=R.ownerDocument.importNode(h,!0),O.nodeType===Ie.element&&O.nodeName==="BODY"||O.nodeName==="HTML"?R=O:R.appendChild(O),dd(R);else{if(!xr&&!Xt&&!Mn&&h.indexOf("<")===-1)return ue(h);if(R=om(h),!R)return xr?null:Yc?V:""}R&&qc&&fn(R.firstChild);let Ut=K?h:R;try{K&&dd(h);let Ve=Vi(Ut);for(;j=Ve.nextNode();)ld(j,Ut);K&&QS(h,Ee)}catch(Ve){throw K&&id(h,Ee),Ve}finally{Jt=Qt,Pn=Dt}if(K){if(em(h,Ee))throw qt("a node selected for removal could not be safely returned; refusing to sanitize in place");return Xt&&sd(h),h}if(xr){if(Xt&&sd(R),$i)for(Y=wr.call(R.ownerDocument);R.firstChild;)Y.appendChild(R.firstChild);else Y=R;return(Ne.shadowroot||Ne.shadowrootmode)&&(Y=CS.call(r,Y,!0)),Y}Xt&&ad(R);let zn=Mn?R.outerHTML:R.innerHTML;return Mn&&Ce["!doctype"]&&R.ownerDocument&&R.ownerDocument.doctype&&R.ownerDocument.doctype.name&&je(RM,R.ownerDocument.doctype.name)&&(zn="<!DOCTYPE "+R.ownerDocument.doctype.name+`>
`+zn),ue(zn)};return e.sanitize=function(z){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},S=Gi,R=Ce,O=Ne,j=e.removed;Gi=null;try{return fk(z,h)}finally{Gi=S,S&&(zi||Bi(S),Ce=R,Ne=O,e.removed=j)}},e.setConfig=function(){let z=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Bi(z),zi=!0,Di=Ce,Ui=Ne},e.clearConfig=function(){yo=null,zi=!1,Di=null,Ui=null,U=ne,V=""},e.isValidAttribute=function(z,h,S){yo||Bi({});let R=Be(z),O=Be(h);return typeof S=="string"&&(cm(h,S)||!Wc&&je(l_,S))?!1:am(R,O,S)},e.addHook=function(z,h){typeof h=="function"&&ct(Ge,z)&&xi(Ge[z],h)},e.removeHook=function(z,h){if(ct(Ge,z)){if(h!==void 0){let S=iM(Ge[z],h);return S===-1?void 0:sM(Ge[z],S,1)[0]}return YT(Ge[z])}},e.removeHooks=function(z){ct(Ge,z)&&(Ge[z]=[])},e.removeAllHooks=function(){Ge=c_()},e}var m_=f_();function ff(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var gr=ff();function k_(t){gr=t}var pr={exec:()=>null};function hr(t){let e=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),o=e[r];return o||(o=t(r),e[r]=o),o}}function J(t,e=""){let n=typeof t=="string"?t:t.source,r={replace:(o,i)=>{let s=typeof i=="string"?i:i.source;return s=s.replace($e.caret,"$1"),n=n.replace(o,s),r},getRegex:()=>new RegExp(n,e)};return r}var A_=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),R_="^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)",$e={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:new RegExp(R_+"(?:\\n|$)"),tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:hr(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:hr(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:hr(t=>new RegExp(`^ {0,${t}}(?:\`\`\`|~~~)`)),headingBeginRegex:hr(t=>new RegExp(`^ {0,${t}}#{1,6}(?:\\s|$)`)),pedanticHeadingBeginRegex:hr(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:hr(t=>new RegExp(`^ {0,${t}}(?:</?(?:${gf})(?:[ \\t]+|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:hr(t=>new RegExp(`^ {0,${t}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/},HM=/^(?:[ \t]*(?:\n|$))+/,FM=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,GM=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,Ri=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,BM=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,mf=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,gf="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Ii=J(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",gf).getRegex(),I_=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,C_=J(I_).replace(/bull/g,mf).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,"").replace(/html/g,Ii).getRegex(),VM=J(I_).replace(/bull/g,mf).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,Ii).getRegex(),vf=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,jM=/^[^\n]+/,bf=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,ZM=J(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",bf).replace("title",/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),WM=J(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,mf).getRegex(),yf=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,qM=J("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",yf).replace("tag",gf).replace("attribute",/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),N_=t=>J(vf).replace("hr",Ri).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html",Ii).getRegex(),YM=N_(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),KM=N_(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),g_=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,XM=J(/^(first)(?:next)*/).replace("first",J(g_).replace("blank",/[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next",J(g_).replace("blank",/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,KM).getRegex(),wf={blockquote:XM,code:FM,def:ZM,fences:GM,heading:BM,hr:Ri,html:qM,lheading:C_,list:WM,newline:HM,paragraph:YM,table:pr,text:jM},JM=J(R_+"(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Ri).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html",Ii).getRegex(),QM={...wf,lheading:VM,table:JM,paragraph:J(vf).replace("hr",Ri).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",$e.tableHeader).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html",Ii).getRegex()},e1={...wf,html:J(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",yf).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:pr,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:J(vf).replace("hr",Ri).replace("heading",` *#{1,6} *[^
]`).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").replace("lheading",C_).getRegex()},t1=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,n1=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,O_=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,r1=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Yt=/[\p{P}\p{S}]/u,ao=/[\s\p{P}\p{S}]/u,Ci=/[^\s\p{P}\p{S}]/u,o1=J(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,ao).getRegex(),i1=/[\p{Pi}\p{Ps}"']/u,M_=/(?!~)[\p{P}\p{S}]/u,s1=/(?!~)[\s\p{P}\p{S}]/u,a1=/(?:[^\s\p{P}\p{S}]|~)/u,l1=J(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",A_?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),P_=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,c1=J(P_,"u").replace(/punct/g,Yt).getRegex(),d1=J(P_,"u").replace(/punct/g,M_).getRegex(),u1=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,h1=J(u1,"u").replace(/openQuote/g,i1).replace(/punct/g,Yt).getRegex(),L_="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",p1=J(L_,"gu").replace(/notPunctSpace/g,Ci).replace(/punctSpace/g,ao).replace(/punct/g,Yt).getRegex(),f1=J(L_,"gu").replace(/notPunctSpace/g,a1).replace(/punctSpace/g,s1).replace(/punct/g,M_).getRegex(),m1="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",g1=J(m1,"gu").replace(/notPunctSpace/g,Ci).replace(/punctSpace/g,ao).replace(/punct/g,Yt).getRegex(),v1=J("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,Ci).replace(/punctSpace/g,ao).replace(/punct/g,Yt).getRegex(),b1="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",y1=J(b1,"gu").replace(/notPunctSpace/g,Ci).replace(/punctSpace/g,ao).replace(/punct/g,Yt).getRegex(),w1=J(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,Yt).getRegex(),x1="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",E1=J(x1,"gu").replace(/notPunctSpace/g,Ci).replace(/punctSpace/g,ao).replace(/punct/g,Yt).getRegex(),T1=J(/\\(punct)/,"gu").replace(/punct/g,Yt).getRegex(),_1=J(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,Yt).getRegex(),S1=J(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),k1=J(yf).replace("(?:-->|$)","-->").getRegex(),A1=J("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",k1).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),z_=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,yc=J(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",z_).getRegex(),Ec=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,R1=J(/\((?:char)*\)/).replace("char",Ec).getRegex(),I1=J(/\((?:char|p1)*\)/).replace("char",Ec).replace("p1",R1).getRegex(),C1=J(/\((?:char|p2)*\)/).replace("char",Ec).replace("p2",I1).getRegex(),N1=J(/(?!<)(?:char|p3)+/).replace("char",Ec).replace("p3",C1).getRegex(),O1=J(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",yc).replace("href",J(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref",N1).getRegex()).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(),M1=J(/^!?\[(label)\]\[(ref)\]/).replace("label",yc).replace("ref",bf).getRegex(),P1=J(/^!?\[(ref)\](?:\[\])?/).replace("ref",bf).getRegex(),v_=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,L1=J(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",z_).getRegex(),z1=J("reflink|nolink(?!\\()","g").replace("reflink",J(/^!?\[(label)\]\[(ref)\]/).replace("label",L1).replace("ref",v_).getRegex()).replace("nolink",J(/^!?\[(ref)\](?:\[\])?/).replace("ref",v_).getRegex()).getRegex(),b_=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,D1=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,U1=J(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,D1).getRegex(),xf={_backpedal:pr,anyPunctuation:T1,anyPunctuationOutsideCode:_1,autolink:S1,blockSkip:l1,br:O_,code:n1,del:pr,delLDelim:pr,delRDelim:pr,emStrongLDelim:c1,emStrongRDelimAst:p1,emStrongRDelimUnd:v1,escape:t1,link:O1,nolink:P1,punctuation:o1,reflink:M1,reflinkSearch:z1,tag:A1,text:r1,url:pr},$1={...xf,emStrongLDelim:h1,emStrongRDelimAst:g1,emStrongRDelimUnd:y1,link:J(/^!?\[(label)\]\((.*?)\)/).replace("label",yc).getRegex(),reflink:J(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",yc).getRegex()},uf={...xf,emStrongRDelimAst:f1,emStrongLDelim:d1,delLDelim:w1,delRDelim:E1,url:J(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",U1).replace("protocol",b_).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:J(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol",b_).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",A_?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()},H1={...uf,br:J(O_).replace("{2,}","*").getRegex(),text:J(uf.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},vc={normal:wf,gfm:QM,pedantic:e1},ki={normal:xf,gfm:uf,breaks:H1,pedantic:$1},F1={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},y_=t=>F1[t];function pt(t,e){if(e){if($e.escapeTest.test(t))return t.replace($e.escapeReplace,y_)}else if($e.escapeTestNoEncode.test(t))return t.replace($e.escapeReplaceNoEncode,y_);return t}function G1(t){return $e.numericCharacterReference.test(t)?t.replace($e.numericCharacterReferenceOrAmpersand,(e,n,r)=>{if(n===void 0&&r===void 0)return"&amp;";let o=n===void 0?Number.parseInt(r,16):Number.parseInt(n,10);return o===0||o>1114111||o>=55296&&o<=57343?"\uFFFD":o===38?"&amp;":String.fromCodePoint(o)}):t}function w_(t){try{t=encodeURI(t).replace($e.percentDecode,"%")}catch{return null}return t}function df(t,e){let n=t.replace($e.findPipe,(i,s,a)=>{let c=!1,l=s;for(;--l>=0&&a[l]==="\\";)c=!c;return c?"|":" |"}),r=n.split($e.splitPipe),o=0;if(r[0].trim()||r.shift(),r.length>0&&!r.at(-1)?.trim()&&r.pop(),e)if(r.length>e)r.splice(e);else for(;r.length<e;)r.push("");for(;o<r.length;o++)r[o]=r[o].trim().replace($e.slashPipe,"|");return r}function hn(t,e,n){let r=t.length;if(r===0)return"";let o=0;for(;o<r;){let i=t.charAt(r-o-1);if(i===e&&!n)o++;else if(i!==e&&n)o++;else break}return t.slice(0,r-o)}function x_(t){let e=t.split(`
`),n=e.length-1;for(;n>=0&&$e.blankLine.test(e[n]);)n--;return e.length-n<=2?t:e.slice(0,n+1).join(`
`)}function wc(t){return t.trim().replace($e.multipleSpaceGlobal," ").toLowerCase().toUpperCase().toLowerCase()}function E_(t,e){if(t.indexOf(e[0])===-1&&t.indexOf(e[1])===-1)return-1;let n=0;for(let r=0;r<t.length;r++)if(t[r]==="\\")r++;else if(t[r]===e[0])n++;else if(t[r]===e[1]&&(n--,n<0))return r;return n>0?-2:-1}var so=new WeakMap;function Ef(t){let e={"*":-1,_:-1},n=-1,r=t.length;for(let o=0;o<r;o++){let i=t[o];if(i!=="*"&&i!=="_"&&i!=="~")continue;let s=o===0?`
`:t[o-1],a=o+1;for(;a<r&&t[a]===i;)a++;s!==" "&&s!=="	"&&s!==`
`&&s!=="\r"&&s!=="\f"&&(i==="~"?n=o:e[i]=o),o=a-1}return{maskedSrc:t,lastPossibleEmStrongCloserIndex:e,lastPossibleDelCloserIndex:n}}function B1(t,e){let n=Ef(e),r=so.get(t);r?r.push(n):so.set(t,[n])}function V1(t){let e=so.get(t);e&&(e.pop(),e.length===0&&so.delete(t))}function D_(t,e,n){let r=so.get(t)?.at(-1);return r&&r.maskedSrc===e?r.lastPossibleEmStrongCloserIndex[n]:Ef(e).lastPossibleEmStrongCloserIndex[n]}function U_(t,e){let n=so.get(t)?.at(-1);return n&&n.maskedSrc===e?n.lastPossibleDelCloserIndex:Ef(e).lastPossibleDelCloserIndex}function bc(t,e=0){let n=e,r="";for(let o of t)if(o==="	"){let i=4-n%4;r+=" ".repeat(i),n+=i}else r+=o,n++;return r}function j1(t){let e,n=!1;return t.map(r=>{if(n)return r;let{depth:o,expanded:i,keptIndent:s,content:a}=Z1(r,e?.depth??1/0);if(e?.depth!==o&&(e=void 0),e){let l=$e.blockquoteFenceClose.exec(a)?.[1];return!l||l[0]!==e.marker[0]||l.length<e.marker.length?s:(e=void 0,i)}if(n=$e.blockquoteListItemStart.test(a),n)return r;let c=$e.blockquoteFenceOpen.exec(a)?.[1];return c&&(e={marker:c,depth:o}),i}).join(`
`)}function Z1(t,e){let n=0,r=0,o=0,i=0,s="";for(;o<e;){let d=n,u=r;for(;t[d]===" "||t[d]==="	";)u+=T_(t[d],u),d++;if(t[d]!==">"||u-i>3)break;s+=" ".repeat(u-r)+">",o++,n=d+1,r=u+1,i=t[n]===" "||t[n]==="	"?r+1:r}if(o===0)return{depth:o,expanded:t,keptIndent:t,content:t};let a="",c="";for(;(t[n]===" "||t[n]==="	")&&r<i+4;){let d=T_(t[n],r);a+=" ".repeat(d),c+=r<i&&d>1?" ".repeat(d):t[n],r+=d,n++}let l=t.slice(n);return{depth:o,expanded:s+a+l,keptIndent:s+c+l,content:" ".repeat(Math.max(0,r-i))+l}}function T_(t,e){return t==="	"?4-e%4:1}function W1(t,e){let n="";for(let r=0;r<t.length;r++){if(t[r]==="`"){let o=e.inline.code.exec(t.slice(r));if(o){n+=o[0],r+=o[0].length-1;continue}}if(t[r]==="\\"&&(t[r+1]==="["||t[r+1]==="]")){n+=t[r+1],r++;continue}n+=t[r]}return n}function __(t,e,n,r,o){let i=e.href,s=e.title||null,a=W1(t[1],o),c=t[0].charAt(0)==="!",l=r.state.inLink,d=r.state.linkEmitted,u=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let p=r.inlineTokens(a),f=r.state.linkEmitted;if(r.state.linkEmitted=d,r.state.inLink=l,!c){if(f){r.state.inRawBlock=u;return}r.state.linkEmitted=!0}return{type:c?"image":"link",raw:n,href:i,title:s,text:a,tokens:p}}function q1(t,e,n){let r=t.match(n.other.indentCodeCompensation);if(r===null)return e;let o=r[1];return e.split(`
`).map(i=>{let s=i.match(n.other.beginningSpace);if(s===null)return i;let[a]=s;return i.slice(Math.min(a.length,o.length))}).join(`
`)}function S_(t,e,n,r){if(!e.includes("<"))return!1;for(let o=0;o<e.length;o++){if(e[o]==="\\"){o++;continue}if(e[o]==="`"){let a=r.inline.code.exec(e.slice(o));if(a){o+=a[0].length-1;continue}}if(e[o]!=="<")continue;let i=t.slice(n+o),s=r.inline.tag.exec(i)||r.inline.autolink.exec(i);if(s){if(s[0].length>e.length-o)return!0;o+=s[0].length-1}}return!1}var fr=class{options;rules;lexer;constructor(t){this.options=t||gr}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){let e=this.rules.block.code.exec(t);if(e){let n=this.options.pedantic?e[0]:x_(e[0]),r=n.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:n,codeBlockStyle:"indented",text:r}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let n=e[0],r=q1(n,e[3]||"",this.rules);return e[3]!==void 0&&(r===""||r.endsWith(`
`))&&(r+=`
`),{type:"code",raw:n,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:r}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let n=e[2].trim();if(this.rules.other.endingHash.test(n)){let r=hn(n,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceTabChar.test(r))&&(n=r.trim())}return{type:"heading",raw:hn(e[0],`
`),depth:e[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:hn(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let n=hn(e[0],`
`).split(`
`),r="",o="",i=[];for(;n.length>0;){let s=!1,a=[],c;for(c=0;c<n.length;c++)if(this.rules.other.blockquoteStart.test(n[c]))a.push(n[c]),s=!0;else if(!s)a.push(n[c]);else break;n=n.slice(c);let l=a.join(`
`),d=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&l.includes("	")?j1(a):l).replace(this.rules.other.blockquoteMarkerWhitespace,(g,m,v)=>v.startsWith(" ")?m+" "+v.slice(1):m+bc(v,m.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${l}`:l,o=o?`${o}
${d}`:d;let u=this.lexer.state.top,p=this.lexer.state.inBlockquote;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(d,i,!0),this.lexer.state.top=u,this.lexer.state.inBlockquote=p,n.length===0)break;let f=i.at(-1);if(f?.type==="code"||f?.type==="heading"||f?.type==="hr"||f?.type==="html"||f?.type==="table")break;if(f?.type==="blockquote"){let g=f,m=n.join(`
`),v=g.raw+`
`+m.replace(this.rules.other.blockquoteSetextReplace2,"");this.lexer.state.inBlockquote=!0;let T=this.blockquote(v);this.lexer.state.inBlockquote=p,i[i.length-1]=T;let w=v.substring(T.raw.length).replace(/^\n/,""),P=w?w.split(`
`).length:0,F=P?n.slice(0,-P):n;if(F.length>0&&(r=`${r}
${F.join(`
`)}`),o=o.substring(0,o.length-g.text.length)+T.text,n=n.slice(F.length),n.length>0&&this.rules.other.blockquoteStart.test(n[0]))continue;break}else if(f?.type==="list"){let g=f,m=g.raw+`
`+n.join(`
`),v=this.list(m);i[i.length-1]=v;let T=v.raw.length>g.raw.length?m.slice(g.raw.length+1,v.raw.length).split(`
`).length:0;if(T>0){let w=n.slice(0,T).join(`
`);r=`${r}
${w}`,o=`${o}
${w}`}if(n=n.slice(T),n.length>0&&!this.rules.other.blockquoteStart.test(n[0]))break;continue}}return{type:"blockquote",raw:r,tokens:i,text:o}}}list(t){let e=this.rules.block.list.exec(t);if(e){if(!this.options.pedantic&&this.lexer.state.lastToken?.type==="text"&&!this.rules.other.listInterruptsParagraph.test(t))return;let n=t,r=()=>n.length-t.length,o=e[1].trim(),i=o.length>1,s={type:"list",raw:"",ordered:i,start:i?+o.slice(0,-1):"",loose:!1,items:[]};o=i?`\\d{1,9}\\${o.slice(-1)}`:`\\${o}`,this.options.pedantic&&(o=i?o:"[*+-]");let a=this.rules.other.listItemRegex(o),c=!1;for(;t;){let u=!1,p="";if(!(e=a.exec(t))||this.rules.block.hr.test(t))break;let f=r();t=t.substring(e[0].length);let g=e[2].split(`
`,1)[0],m=e[1].length,v=this.options.pedantic?bc(g,m):g.replace(this.rules.other.leadingSpaceTab,y=>bc(y,m)),T=t.split(`
`,1)[0],w=!v.trim(),P=0;if(this.options.pedantic?(P=2,p=v.trimStart()):w?P=m+1:(P=v.search(this.rules.other.nonSpaceChar),P=P>4?1:P,p=v.slice(P),P+=m),w&&this.rules.other.blankLine.test(T)&&(t=t.substring(T.length+1),u=!0),!u){let y=this.rules.other.nextBulletRegex(P),E=this.rules.other.hrRegex(P),k=this.rules.other.fencesBeginRegex(P),b=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(P):this.rules.other.headingBeginRegex(P),_=this.rules.other.htmlBeginRegex(P),A=this.rules.other.blockquoteBeginRegex(P),N=!1;for(;t;){let D=t.split(`
`,1)[0],U;if(T=D,this.options.pedantic?(T=T.replace(this.rules.other.listReplaceNesting,"  "),U=T):U=T.replace(this.rules.other.leadingSpaceTab,V=>bc(V)),k.test(T)||b.test(T)||_.test(T)||A.test(T)||y.test(T)||E.test(T))break;if(U.search(this.rules.other.nonSpaceChar)>=P||!T.trim())p+=`
`+U.slice(P),N=!1;else{if(w)break;let V=v;if(!this.options.pedantic&&!p.includes(`
`)&&!v.includes("	")){let Z;for(;!E.test(V)&&(Z=this.rules.other.nestedBlockMarker.exec(V));)V=V.slice(Z[0].length);if(!V.trim())break}if(V.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||k.test(V)||b.test(V)||_.test(V)||E.test(V))break;if(!this.options.pedantic&&!N){let Z=v.replace(this.rules.other.nestedContainerMarkers,"");if(this.rules.block.fences.test(Z)||this.rules.block.heading.test(Z)||this.rules.block.hr.test(Z))break}let ne=!this.options.pedantic&&/^ {0,3}(?:=+|-+) *$/.test(T)&&this.rules.block.lheading.test(`${v}
${T}`)?`    ${U.replace(/^ {0,3}/,"")}`:T;p+=`
`+ne,N=!0}w=!T.trim(),t=t.substring(D.length+1),v=U.slice(P)}}let F=n.slice(f,r());s.loose||(c?s.loose=!0:this.rules.other.doubleBlankLine.test(F)&&(c=!0)),s.items.push({type:"list_item",raw:F,task:!!this.options.gfm&&this.rules.other.listIsTask.test(p),loose:!1,text:p,tokens:[]})}let l=s.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;s.raw=n.slice(0,r()).trimEnd();let d=[];for(let u of s.items)if(this.lexer.state.top=!1,d.push(this.lexer.inlineQueue.length),u.tokens=this.lexer.blockTokens(u.text,[]),!s.loose){let p=u.tokens.filter(g=>g.type==="space"),f=p.length>0&&p.some(g=>this.rules.other.anyLine.test(g.raw));s.loose=f}for(let u=0;u<s.items.length;u++){let p=s.items[u],f=p.tokens[0];if(p.task&&(f?.type==="text"||f?.type==="paragraph")){p.text=p.text.replace(this.rules.other.listReplaceTask,""),f.raw=f.raw.replace(this.rules.other.listReplaceTask,""),f.text=f.text.replace(this.rules.other.listReplaceTask,"");let g=this.lexer.inlineQueue;for(let v=d[u];v<g.length;v++)if(g[v].tokens===f.tokens){g[v].src=g[v].src.replace(this.rules.other.listReplaceTask,"");break}let m=this.rules.other.listTaskCheckbox.exec(p.raw);if(m){let v={type:"checkbox",raw:m[0]+" ",checked:m[0]!=="[ ]"};p.checked=v.checked,s.loose?p.tokens[0]&&["paragraph","text"].includes(p.tokens[0].type)&&"tokens"in p.tokens[0]&&p.tokens[0].tokens?(p.tokens[0].raw=v.raw+p.tokens[0].raw,p.tokens[0].text=v.raw+p.tokens[0].text,p.tokens[0].tokens.unshift(v)):p.tokens.unshift({type:"paragraph",raw:v.raw,text:v.raw,tokens:[v]}):p.tokens.unshift(v)}}else p.task&&(p.task=!1)}if(s.loose)for(let u of s.items){u.loose=!0;for(let p of u.tokens)p.type==="text"&&(p.type="paragraph")}return s}}html(t){let e=this.rules.block.html.exec(t);if(e){if(this.lexer.state.lastToken?.type==="paragraph"&&!this.rules.other.htmlBeginRegex(4).test(t))return;let n=x_(e[0]);return{type:"html",block:!0,raw:n,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:n}}}def(t){let e=this.rules.block.def.exec(t);if(e){if(!this.rules.other.startAngleBracket.test(e[2])&&E_(e[2],"()")!==-1)return;let n=wc(e[1]),r=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",o=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:n,raw:hn(e[0],`
`),href:r,title:o}}}table(t){let e,n;if(this.options.gfm&&!this.options.pedantic){let s=this.rules.other.tableHeader.exec(t);if(!s||!this.rules.other.tableDelimiter.test(s[2])||(e=df(s[1]),n=s[2].replace(this.rules.other.tableAlignChars,"").split("|"),e.length!==n.length))return}let r=this.rules.block.table.exec(t);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;e??=df(r[1]),n??=r[2].replace(this.rules.other.tableAlignChars,"").split("|");let o=r[3]?.trim()?r[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],i={type:"table",raw:hn(r[0],`
`),header:[],align:[],rows:[]};if(e.length===n.length){for(let s of n)this.rules.other.tableAlignRight.test(s)?i.align.push("right"):this.rules.other.tableAlignCenter.test(s)?i.align.push("center"):this.rules.other.tableAlignLeft.test(s)?i.align.push("left"):i.align.push(null);for(let s=0;s<e.length;s++)i.header.push({text:e[s],tokens:this.lexer.inline(e[s]),header:!0,align:i.align[s]});for(let s of o)i.rows.push(df(s,i.header.length).map((a,c)=>({text:a,tokens:this.lexer.inline(a),header:!1,align:i.align[c]})));return i}}lheading(t){let e=this.rules.block.lheading.exec(t);if(e){let n=e[1].trim();return{type:"heading",raw:hn(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:n,tokens:this.lexer.inline(n)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let n=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:n,tokens:this.lexer.inline(n)}}}text(t){let e=this.rules.block.text.exec(t);if(e){let n=e[0],r=e[0],o=this.rules.other.textIndentedContinuation.exec(t.slice(n.length));return o&&(n+=o[0],r+=o[0].replace(this.rules.other.codeRemoveIndent,"")),{type:"text",raw:n,text:r,tokens:this.lexer.inline(r)}}}escape(t){if(t.charCodeAt(0)!==92)return;let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let e=t.charCodeAt(0);if(e!==91&&e!==33)return;let n=this.rules.inline.link.exec(t);if(n){let r=n[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&S_(t,n[1],r,this.rules))return;let o=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(o)){if(!this.rules.other.endAngleBracket.test(o))return;let c=hn(o.slice(0,-1),"\\");if((o.length-c.length)%2===0)return}else{let c=E_(n[2],"()");if(c===-2)return;if(c>-1){let l=(n[0].indexOf("!")===0?5:4)+n[1].length+c;n[2]=n[2].substring(0,c),n[0]=n[0].substring(0,l).trim(),n[3]=""}}let i=hn(n[0].slice(0,-1),"\\");if((n[0].length-i.length)%2===0)return;let s=n[2],a="";if(this.options.pedantic){let c=this.rules.other.pedanticHrefTitle.exec(s);c&&(s=c[1],a=c[3])}else a=n[3]?n[3].slice(1,-1):"";return s=s.trim(),this.rules.other.startAngleBracket.test(s)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(o)?s=s.slice(1):s=s.slice(1,-1)),__(n,{href:s&&s.replace(this.rules.inline.anyPunctuation,"$1"),title:a&&a.replace(this.rules.inline.anyPunctuation,"$1")},n[0],this.lexer,this.rules)}}reflink(t,e){let n=t.charCodeAt(0);if(n!==91&&n!==33)return;let r;if((r=this.rules.inline.reflink.exec(t))||(r=this.rules.inline.nolink.exec(t))){let o=r[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&S_(t,r[1],o,this.rules))return;let i=e[wc(r[2]||r[1])];if(!i){let s=r[0].charAt(0);return{type:"text",raw:s,text:s}}return __(r,i,r[0],this.lexer,this.rules)}}emStrong(t,e,n=""){let r=this.rules.inline.emStrongLDelim.exec(t);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let o=r[0][0],i=n===o,s=e.length-t.length,a=s;for(;!this.options.pedantic&&a>0&&e[a-1]===o;)a--;let c=[...e.slice(Math.max(0,a-2),a)].at(-1)??"",l=c==="*"||c==="_"||!!this.rules.inline.punctuation.exec(c);a<s&&(n=c);let d=a<s?l:n==="*"||n==="_"||!!this.rules.inline.punctuation.exec(n);if(r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let u=r[1]||r[3]||"";if(!u||!n||d){let p=[...r[0]].length-1,f,g,m=p,v=0,T=s-a+p,w=!this.options.pedantic&&!!c.trim()&&(!!u||o==="*"&&!l);if(o!=="*"&&o!=="_")return;let P=o==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,F=D_(this,e,o),y=e.length-t.length+p;if(F<y)return;e=e.slice(-1*t.length+p);let E=F-y;for(P.lastIndex=0;(r=P.exec(e))!==null&&!(r.index>E);){if(f=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!f)continue;if(g=[...f].length,r[3]||r[4]){m+=g;continue}else if((r[5]||r[6]||w)&&T%3&&!((T+g)%3)){if(i&&(r[5]||r[6]))break;v+=g;continue}if(m-=g,m>0)continue;g=Math.min(g,g+m+v);let k=[...r[0]][0].length,b=t.slice(0,p+r.index+k+g);if(Math.min(p,g)%2){let A=b.slice(1,-1);return{type:"em",raw:b,text:A,tokens:this.lexer.inlineTokens(A)}}let _=b.slice(2,-2);return{type:"strong",raw:b,text:_,tokens:this.lexer.inlineTokens(_)}}}}codespan(t){if(t.charCodeAt(0)!==96)return;let e=this.rules.inline.code.exec(t);if(e){let n=e[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(n),o=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return r&&o&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:e[0],text:n}}}br(t){let e=t.charCodeAt(0);if(e!==32&&e!==92&&e!==10)return;let n=this.rules.inline.br.exec(t);if(n)return{type:"br",raw:n[0]}}del(t,e,n=""){if(t.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(t);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let o=[...r[0]].length-1,i,s,a=o,c=this.rules.inline.delRDelim,l=U_(this,e),d=e.length-t.length+o;if(l<d)return;e=e.slice(-1*t.length+o);let u=l-d;for(c.lastIndex=0;(r=c.exec(e))!==null&&!(r.index>u);){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(s=[...i].length,s!==o))continue;if(r[3]||r[4]){a+=s;continue}if(a-=s,a>0)continue;s=Math.min(s,s+a);let p=[...r[0]][0].length,f=t.slice(0,o+r.index+p+s),g=f.slice(o,-o);return{type:"del",raw:f,text:g,tokens:this.lexer.inlineTokens(g)}}}}autolink(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.autolink.exec(t);if(e){let n,r;return e[2]==="@"?(n=e[1],r="mailto:"+n):(n=e[1],r=n),{type:"link",raw:e[0],text:n,href:r,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}url(t){let e;if(e=this.rules.inline.url.exec(t)){let n,r;if(e[2]==="@")n=e[0],r="mailto:"+n;else{let o;do o=e[0],e[0]=this.rules.inline._backpedal.exec(e[0])?.[0]??"";while(o!==e[0]);n=e[0],e[1]==="www."?r="http://"+e[0]:r=e[0]}return{type:"link",raw:e[0],text:n,href:r,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let n=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:n?e[0]:G1(e[0]),escaped:n}}}},Nt=class hf{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||gr,this.options.tokenizer=this.options.tokenizer||new fr,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let n={other:$e,block:vc.normal,inline:ki.normal};this.options.pedantic?(n.block=vc.pedantic,n.inline=ki.pedantic):this.options.gfm&&(n.block=vc.gfm,this.options.breaks?n.inline=ki.breaks:n.inline=ki.gfm),this.tokenizer.rules=n}static get rules(){return{block:vc,inline:ki}}static lex(e,n){return new hf(n).lex(e)}static lexInline(e,n){return new hf(n).inlineTokens(e)}lex(e){e=e.replace($e.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let n=0;n<this.inlineQueue.length;n++){let r=this.inlineQueue[n];this.state.inRawBlock=!1,this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,n=[],r=!1){this.tokenizer.lexer=this;let o=this.state.lastToken;this.options.pedantic&&(e=e.replace($e.tabCharGlobal,"    ").replace($e.spaceLine,""));let i=1/0,s,a=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===fr.prototype.paragraph;for(;e;){if(e.length<i)i=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=n.at(-1);let c;if(this.options.extensions?.block?.some(d=>(c=d.call({lexer:this},e,n))?(e=e.substring(c.raw.length),n.push(c),!0):!1))continue;if(c=this.tokenizer.space(e)){e=e.substring(c.raw.length);let d=n.at(-1);c.raw.length===1&&d!==void 0?d.raw+=`
`:n.push(c);continue}if(c=this.tokenizer.code(e)){e=e.substring(c.raw.length);let d=n.at(-1);d?.type==="paragraph"||d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.at(-1).src=d.text):n.push(c);continue}if(c=this.tokenizer.fences(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.heading(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.hr(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.blockquote(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.list(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.html(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.def(e)){e=e.substring(c.raw.length);let d=n.at(-1);d?.type==="paragraph"||d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.raw,this.inlineQueue.at(-1).src=d.text):(this.tokens.links[c.tag]||(this.tokens.links[c.tag]={href:c.href,title:c.title}),n.push(c));continue}if(c=this.tokenizer.table(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.lheading(e)){e=e.substring(c.raw.length),n.push(c);continue}let l=e;if(this.options.extensions?.startBlock){let d=1/0,u=e.slice(1),p;this.options.extensions.startBlock.forEach(f=>{p=f.call({lexer:this},u),typeof p=="number"&&p>=0&&(d=Math.min(d,p))}),d<1/0&&d>=0&&(l=e.substring(0,d+1))}if(this.state.top&&(c=this.tokenizer.paragraph(l))){let d=n.at(-1);(r||d===s&&a)&&d?.type==="paragraph"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=d.text,s=d):(n.push(c),s=c),r=l.length!==e.length,e=e.substring(c.raw.length);continue}if(c=this.tokenizer.text(e)){e=e.substring(c.raw.length);let d=n.at(-1);d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=d.text):n.push(c);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=o,n}inline(e,n=[]){return this.inlineQueue.push({src:e,tokens:n}),n}linkInText(e){if(!e.includes("["))return!1;let n=this.tokenizer.rules.inline.link;for(let r of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(n.test(r[0])&&e.charAt(r.index-1)!=="!")return!0;for(let r of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let o=r[0],i=o.lastIndexOf("[");if(!(o.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,wc(o.slice(i+1,-1))))&&!(i>1&&this.linkInText(o.slice(1,i-1))))return!0}return!1}inlineTokens(e,n=[]){this.tokenizer.lexer=this;let r=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(")");try{return this.#e(e,n)}finally{this.state.linkParenPossible=r}}#e(e,n){let r=e.includes("*")||e.includes("_")||e.includes("~"),o=r||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==fr.prototype.emStrong||this.tokenizer.del!==fr.prototype.del?this.#r(e):e;if(!r)return this.#t(e,o,n);B1(this.tokenizer,o);try{return this.#t(e,o,n)}finally{V1(this.tokenizer)}}#t(e,n,r){let o=!1,i="",s=1/0;for(;e;){if(e.length<s)s=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}o||(i=""),o=!1;let a;if(this.options.extensions?.inline?.some(d=>(a=d.call({lexer:this},e,r))?(e=e.substring(a.raw.length),r.push(a),!0):!1))continue;if(a=this.tokenizer.escape(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.tag(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.link(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(a.raw.length);let d=r.at(-1);a.type==="text"&&d?.type==="text"?(d.raw+=a.raw,d.text+=a.text):r.push(a);continue}let c=e[0];if(c==="*"||c==="_"){let d=n.length-e.length;if(D_(this.tokenizer,n,c)<=d){let u=1;for(;u<e.length&&e.charCodeAt(u)===c.charCodeAt(0);)u++;let p=e.substring(0,u),f=r.at(-1);f?.type==="text"&&!f.escaped?(f.raw+=p,f.text+=p):r.push({type:"text",raw:p,text:p,escaped:!1}),e=e.substring(u),i=c,o=!0;continue}}else if(c==="~"){let d=n.length-e.length;if(U_(this.tokenizer,n)<=d){let u=1;for(;u<e.length&&e.charCodeAt(u)===126;)u++;let p=e.substring(0,u),f=r.at(-1);f?.type==="text"&&!f.escaped?(f.raw+=p,f.text+=p):r.push({type:"text",raw:p,text:p,escaped:!1}),e=e.substring(u),i=c,o=!0;continue}}if(a=this.tokenizer.emStrong(e,n,i)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.codespan(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.br(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.del(e,n,i)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.autolink(e)){e=e.substring(a.raw.length),r.push(a);continue}if(!this.state.inLink&&(a=this.tokenizer.url(e))){e=e.substring(a.raw.length),r.push(a);continue}let l=e;if(this.options.extensions?.startInline){let d=1/0,u=e.slice(1),p;this.options.extensions.startInline.forEach(f=>{p=f.call({lexer:this},u),typeof p=="number"&&p>=0&&(d=Math.min(d,p))}),d<1/0&&d>=0&&(l=e.substring(0,d+1))}if(a=this.tokenizer.inlineText(l)){e=e.substring(a.raw.length),a.raw.slice(-1)!=="_"&&(i=a.raw.slice(-1)),o=!0;let d=r.at(-1);d?.type==="text"?(d.raw+=a.raw,d.text+=a.text):r.push(a);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return r}#n(e){let{blockSkip:n,tag:r,autolink:o}=this.tokenizer.rules.inline,i="",s=0,a;for(n.lastIndex=0;a=n.exec(e);){let c=a.index+(a[2]?a[2].length:0),l=a.index+a[0].length;if(e.charAt(c)==="<"){let d=e.slice(c),u=r.exec(d)||o.exec(d);if(!u){n.lastIndex=c+1;continue}l=c+u[0].length,n.lastIndex=l}i+=e.slice(s,c)+"["+"a".repeat(l-c-2)+"]",s=l}return i+e.slice(s)}#r(e){let n=e;if(this.tokens.links&&e.includes("[")){let r=this.tokenizer.rules.inline.reflinkSearch,o=i=>{let s=i.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,wc(i.slice(s+1,-1))))return i;if(s>1&&i.charAt(0)!=="!"){let a=i.slice(1,s-1);if(this.linkInText(a))return"["+a.replace(r,o)+"]["+"a".repeat(i.length-s-2)+"]"}return"["+"a".repeat(i.length-2)+"]"};n=n.replace(r,o)}return n=n.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(r,o,i)=>i?"+".repeat(r.length):o?o+r.slice(o.length,-o.length).replace(/`/g,"+")+o:r),n=this.#n(n),n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n,n}infiniteLoopError(e){let n="Infinite loop on byte: "+e;if(this.options.silent)console.error(n);else throw new Error(n)}};function $_(t){return t.map(e=>e.type==="codespan"||e.type==="escape"?{...e,text:pt(e.text,!0)}:"tokens"in e&&e.tokens?{...e,tokens:$_(e.tokens)}:e)}var xc=class{options;parser;constructor(t){this.options=t||gr}space(t){return""}code({text:t,lang:e,escaped:n}){let r=(e||"").match($e.notSpaceStart)?.[0],o=t?t.replace($e.endingNewline,"")+`
`:"";return r?'<pre><code class="language-'+pt(r)+'">'+(n?o:pt(o,!0))+`</code></pre>
`:"<pre><code>"+(n?o:pt(o,!0))+`</code></pre>
`}blockquote({tokens:t}){return`<blockquote>
${this.parser.parse(t)}</blockquote>
`}html({text:t}){return t}def(t){return""}heading({tokens:t,depth:e}){return`<h${e}>${this.parser.parseInline(t)}</h${e}>
`}hr(t){return`<hr>
`}list(t){let e=t.ordered,n=t.start,r="";for(let s=0;s<t.items.length;s++){let a=t.items[s];r+=this.listitem(a)}let o=e?"ol":"ul",i=e&&n!==1?' start="'+n+'"':"";return"<"+o+i+`>
`+r+"</"+o+`>
`}listitem(t){return`<li>${this.parser.parse(t.tokens)}</li>
`}checkbox({checked:t}){return"<input "+(t?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:t}){return`<p>${this.parser.parseInline(t)}</p>
`}table(t){let e="",n="";for(let o=0;o<t.header.length;o++)n+=this.tablecell(t.header[o]);e+=this.tablerow({text:n});let r="";for(let o=0;o<t.rows.length;o++){let i=t.rows[o];n="";for(let s=0;s<i.length;s++)n+=this.tablecell(i[s]);r+=this.tablerow({text:n})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+r+`</table>
`}tablerow({text:t}){return`<tr>
${t}</tr>
`}tablecell(t){let e=this.parser.parseInline(t.tokens),n=t.header?"th":"td";return(t.align?`<${n} align="${t.align}">`:`<${n}>`)+e+`</${n}>
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${pt(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,text:n,tokens:r,autolink:o}){let i=o?pt(n,!0):this.parser.parseInline(r),s=w_(t);if(s===null)return i;t=pt(s,o);let a='<a href="'+t+'"';return e&&(a+=' title="'+pt(e)+'"'),a+=">"+i+"</a>",a}image({href:t,title:e,text:n,tokens:r}){r&&(n=this.parser.parseInline($_(r),this.parser.textRenderer));let o=w_(t);if(o===null)return pt(n);t=o;let i=`<img src="${pt(t)}" alt="${pt(n)}"`;return e&&(i+=` title="${pt(e)}"`),i+=">",i}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:pt(t.text)}},Tf=class{parser;strong({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}em({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}codespan({text:t}){return t}del({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}html({text:t}){return t}text({text:t}){return t}link({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}image({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}br(){return`
`}checkbox({raw:t}){return t}},Ot=class pf{options;renderer;textRenderer;constructor(e){this.options=e||gr,this.options.renderer=this.options.renderer||new xc,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Tf,this.textRenderer.parser=this}static parse(e,n){return new pf(n).parse(e)}static parseInline(e,n){return new pf(n).parseInline(e)}parse(e){this.renderer.parser=this;let n="";for(let r=0;r<e.length;r++){let o=e[r],i=this.options.extensions?.renderers;if(i&&Object.hasOwn(i,o.type)&&i[o.type]){let a=o,c=i[a.type].call({parser:this},a);if(c!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(a.type)){n+=c===!1?"":c??"";continue}}let s=o;switch(s.type){case"space":{n+=this.renderer.space(s);break}case"hr":{n+=this.renderer.hr(s);break}case"heading":{n+=this.renderer.heading(s);break}case"code":{n+=this.renderer.code(s);break}case"table":{n+=this.renderer.table(s);break}case"blockquote":{n+=this.renderer.blockquote(s);break}case"list":{n+=this.renderer.list(s);break}case"checkbox":{n+=this.renderer.checkbox(s);break}case"html":{n+=this.renderer.html(s);break}case"def":{n+=this.renderer.def(s);break}case"paragraph":{n+=this.renderer.paragraph(s);break}case"text":{n+=this.renderer.text(s);break}default:{let a='Token with "'+s.type+'" type was not found.';if(this.options.silent)return console.error(a),"";throw new Error(a)}}}return n}parseInline(e,n=this.renderer){this.renderer.parser=this;let r="";for(let o=0;o<e.length;o++){let i=e[o],s=this.options.extensions?.renderers;if(s&&Object.hasOwn(s,i.type)&&s[i.type]){let c=s[i.type].call({parser:this},i);if(c!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(i.type)){r+=c===!1?"":c??"";continue}}let a=i;switch(a.type){case"escape":{r+=n.text(a);break}case"html":{r+=n.html(a);break}case"link":{r+=n.link(a);break}case"image":{r+=n.image(a);break}case"checkbox":{r+=n.checkbox(a);break}case"strong":{r+=n.strong(a);break}case"em":{r+=n.em(a);break}case"codespan":{r+=n.codespan(a);break}case"br":{r+=n.br(a);break}case"del":{r+=n.del(a);break}case"text":{r+=n.text(a);break}default:{let c='Token with "'+a.type+'" type was not found.';if(this.options.silent)return console.error(c),"";throw new Error(c)}}}return r}},Ai=class{options;block;constructor(t){this.options=t||gr}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?Nt.lex:Nt.lexInline}provideParser(t=this.block){return t?Ot.parse:Ot.parseInline}};function An(t,e){if(Array.isArray(e))for(let n=0;n<e.length;n++)t.push(e[n]);else t.push(e)}var _f=class{defaults=ff();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=Ot;Renderer=xc;TextRenderer=Tf;Lexer=Nt;Tokenizer=fr;Hooks=Ai;constructor(...t){this.use(...t)}walkTokens(t,e){let n=[];for(let r of t)switch(An(n,e.call(this,r)),r.type){case"table":{let o=r;for(let i of o.header)An(n,this.walkTokens(i.tokens,e));for(let i of o.rows)for(let s of i)An(n,this.walkTokens(s.tokens,e));break}case"list":{let o=r;An(n,this.walkTokens(o.items,e));break}default:{let o=r;this.defaults.extensions?.childTokens?.[o.type]?this.defaults.extensions.childTokens[o.type].forEach(i=>{if(o[i]){let s=o[i].flat(1/0);An(n,this.walkTokens(s,e))}}):o.tokens&&An(n,this.walkTokens(o.tokens,e))}}return n}use(...t){let e=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return t.forEach(n=>{let r={...n};if(r.async=this.defaults.async||r.async||!1,n.extensions&&(n.extensions.forEach(o=>{if(!o.name)throw new Error("extension name required");if("renderer"in o){let i=e.renderers[o.name];i?e.renderers[o.name]=function(...s){let a=o.renderer.apply(this,s);return a===!1&&(a=i.apply(this,s)),a}:e.renderers[o.name]=o.renderer}if("tokenizer"in o){if(!o.level||o.level!=="block"&&o.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let i=e[o.level];i?i.unshift(o.tokenizer):e[o.level]=[o.tokenizer],o.start&&(o.level==="block"?e.startBlock?e.startBlock.push(o.start):e.startBlock=[o.start]:o.level==="inline"&&(e.startInline?e.startInline.push(o.start):e.startInline=[o.start]))}"childTokens"in o&&o.childTokens&&(e.childTokens[o.name]=o.childTokens)}),r.extensions=e),n.renderer){let o=this.defaults.renderer||new xc(this.defaults);for(let i in n.renderer){if(!(i in o))throw new Error(`renderer '${i}' does not exist`);if(["options","parser"].includes(i))continue;let s=i,a=n.renderer[s],c=o[s];o[s]=(...l)=>{let d=a.apply(o,l);return d===!1&&(d=c.apply(o,l)),d===!1?"":d??""}}r.renderer=o}if(n.tokenizer){let o=this.defaults.tokenizer||new fr(this.defaults);for(let i in n.tokenizer){if(!(i in o))throw new Error(`tokenizer '${i}' does not exist`);if(["options","rules","lexer"].includes(i))continue;let s=i,a=n.tokenizer[s],c=o[s];o[s]=(...l)=>{let d=a.apply(o,l);return d===!1&&(d=c.apply(o,l)),d}}r.tokenizer=o}if(n.hooks){let o=this.defaults.hooks||new Ai;for(let i in n.hooks){if(!(i in o))throw new Error(`hook '${i}' does not exist`);if(["options","block"].includes(i))continue;let s=i,a=n.hooks[s],c=o[s];Ai.passThroughHooks.has(i)?o[s]=l=>{if(o.options.async&&Ai.passThroughHooksRespectAsync.has(i))return(async()=>{let u=await a.call(o,l);return c.call(o,u)})();let d=a.call(o,l);return c.call(o,d)}:o[s]=(...l)=>{if(o.options.async)return(async()=>{let u=await a.apply(o,l);return u===!1&&(u=await c.apply(o,l)),u})();let d=a.apply(o,l);return d===!1&&(d=c.apply(o,l)),d}}r.hooks=o}if(n.walkTokens){let o=this.defaults.walkTokens,i=n.walkTokens;r.walkTokens=function(s){let a=[];return An(a,i.call(this,s)),o&&An(a,o.call(this,s)),a}}this.defaults={...this.defaults,...r}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return Nt.lex(t,e??this.defaults)}parser(t,e){return Ot.parse(t,e??this.defaults)}parseMarkdown(t){return(e,n)=>{let r={...n},o={...this.defaults,...r},i=this.onError(!!o.silent,!!o.async);if(this.defaults.async===!0&&r.async===!1)return i(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return i(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return i(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(o.hooks&&(o.hooks.options=o,o.hooks.block=t),o.async)return(async()=>{let s=o.hooks?await o.hooks.preprocess(e):e,a=await(o.hooks?await o.hooks.provideLexer(t):t?Nt.lex:Nt.lexInline)(s,o),c=o.hooks?await o.hooks.processAllTokens(a):a;o.walkTokens&&await Promise.all(this.walkTokens(c,o.walkTokens));let l=await(o.hooks?await o.hooks.provideParser(t):t?Ot.parse:Ot.parseInline)(c,o);return o.hooks?await o.hooks.postprocess(l):l})().catch(i);try{o.hooks&&(e=o.hooks.preprocess(e));let s=(o.hooks?o.hooks.provideLexer(t):t?Nt.lex:Nt.lexInline)(e,o);o.hooks&&(s=o.hooks.processAllTokens(s)),o.walkTokens&&this.walkTokens(s,o.walkTokens);let a=(o.hooks?o.hooks.provideParser(t):t?Ot.parse:Ot.parseInline)(s,o);return o.hooks&&(a=o.hooks.postprocess(a)),a}catch(s){return i(s)}}}onError(t,e){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,t){let r="<p>An error occurred:</p><pre>"+pt(n.message+"",!0)+"</pre>";return e?Promise.resolve(r):r}if(e)return Promise.reject(n);throw n}}},mr=new _f;function _e(t,e){return mr.parse(t,e)}_e.options=_e.setOptions=function(t){return mr.setOptions(t),_e.defaults=mr.defaults,k_(_e.defaults),_e};_e.getDefaults=ff;_e.defaults=gr;function Y1(...t){return mr.use(...t),_e.defaults=mr.defaults,k_(_e.defaults),_e}_e.use=Y1;_e.walkTokens=function(t,e){return mr.walkTokens(t,e)};_e.parseInline=mr.parseInline;_e.Parser=Ot;_e.parser=Ot.parse;_e.Renderer=xc;_e.TextRenderer=Tf;_e.Lexer=Nt;_e.lexer=Nt.lex;_e.Tokenizer=fr;_e.Hooks=Ai;_e.parse=_e;var wV=_e.options,xV=_e.setOptions,EV=_e.walkTokens,TV=_e.parseInline;var _V=Ot.parse,SV=Nt.lex;var K1=new _f({gfm:!0,breaks:!0}),H_=["a","p","br","strong","em","b","i","u","s","del","code","pre","ul","ol","li","blockquote","h1","h2","h3","h4","h5","h6","hr","span","table","thead","tbody","tr","th","td"],F_=["href","title","class","target","rel"],G_={ALLOWED_TAGS:H_,ALLOWED_ATTR:F_,ALLOW_DATA_ATTR:!1,ALLOW_ARIA_ATTR:!1},X1={...G_,ALLOWED_TAGS:[...H_,"img"],ALLOWED_ATTR:[...F_,"src","alt","width","height"]},J1=/^language-[A-Za-z0-9_+#.-]+$/,Q1=new Set(["CODE","PRE"]);function eP(t){t.nodeName==="A"&&t.hasAttribute("href")?(t.setAttribute("target","_blank"),t.setAttribute("rel","noopener noreferrer")):(t.removeAttribute("target"),t.removeAttribute("rel"));let e=t.getAttribute("class");if(e===null)return;let n=Q1.has(t.nodeName)?e.split(/\s+/).filter(r=>J1.test(r)):[];if(n.length===0){t.removeAttribute("class");return}t.setAttribute("class",n.join(" "))}var Sf;function tP(){if(Sf===void 0){let t=m_();t.addHook("afterSanitizeAttributes",eP),Sf=t}return Sf}function Ni(t,e){let n=e?.allowImages===!0,r=K1.parse(t,{async:!1});return tP().sanitize(r,n?X1:G_).trim()}var Tc=class{#e;#t=null;#n=0;#r="";#o=null;constructor(e){this.#e=e}get deltas(){return this.#n}countDelta(){this.#n+=1}queue(e){this.#r=e,this.#i(),this.#o===null&&(this.#o=requestAnimationFrame(()=>{this.#o=null,this.into(this.#r)}))}into(e){this.#o!==null&&(cancelAnimationFrame(this.#o),this.#o=null),this.#r=e;let n=this.#i();return n.innerHTML=Ni(e,{allowImages:this.#e.allowImages()}),this.#e.follow(),n}end(){this.#o!==null&&this.into(this.#r),this.#t=null}#i(){return this.#t===null&&(this.#t=this.#e.openBubble(),this.#n=0),this.#t}};function B_(t){let{messages:e,jumpButton:n,emptyWrap:r,strings:o}=t;e.className="messages",e.setAttribute("part","messages"),e.setAttribute("role","log"),e.setAttribute("aria-live","off"),e.setAttribute("aria-label",o.conversation),n.className="jump-latest",n.type="button",n.setAttribute("part","jump-latest"),n.textContent=o.jumpToLatest,r.className="empty",r.setAttribute("part","empty");let i=document.createElement("div");i.className="greeting",i.setAttribute("part","greeting");let s=document.createElement("slot");s.name="greeting",s.append(t.greetingText),i.append(s);let a=document.createElement("slot");a.name="empty",t.starters!==null&&a.append(t.starters),r.replaceChildren(i,a)}var nP=4,rP=120;function V_(t){if(typeof t!="object"||t===null)return null;let e=t.prompts;if(!Array.isArray(e))return null;let n=e.filter(r=>typeof r=="string").map(r=>r.trim()).filter(r=>r!==""&&r.length<=120).slice(0,4);return n.length===0?null:n}function Oi(t,e,n){let r=V_(t);if(r===null)return null;let o=document.createElement("div");o.className="suggestions",o.setAttribute("part","suggestions"),o.setAttribute("role","group"),o.setAttribute("aria-label",e.suggestions);for(let i of r){let s=document.createElement("button");s.type="button",s.className="suggestion-chip",s.setAttribute("part","suggestion-chip"),s.textContent=i,s.addEventListener("click",()=>n(i)),o.appendChild(s)}return o}function j_(t,e,n){let r=t.getAttribute("data-starters");if(r===null)return null;let o;try{o=JSON.parse(r)}catch{return console.warn(`<ag-ui-chat>: data-starters is not valid JSON, so no starters are shown. It takes an array of strings, e.g. data-starters='["Summarise this page"]'.`),null}return Oi({prompts:o},e,n)}function _c(t,e){for(let n of Array.from(t.querySelectorAll("pre"))){let r=n.querySelector("code");r===null||n.querySelector(".code-copy")!==null||(n.classList.add("has-copy"),n.append(oP(r,e)))}}function oP(t,e){let n=t.textContent,r=document.createElement("button");return r.type="button",r.className="code-copy",r.setAttribute("part","code-copy"),r.textContent=e.copyCode,r.title=e.copyCode,r.setAttribute("aria-label",e.copyCode),r.addEventListener("click",()=>{iP(n).then(o=>{sP(r,o?e.copied:e.copyFailed,e)})}),r}async function iP(t){let e=navigator.clipboard;if(e===void 0)return!1;try{return await e.writeText(t),!0}catch{return!1}}function sP(t,e,n){t.textContent=e,t.dataset.state=e===n.copied?"copied":"failed",setTimeout(()=>{t.textContent=n.copyCode,delete t.dataset.state},1500)}var Z_=/\{([^{}]*)\}/g;function W_(t,e,n){let r=!1,o=t.replace(Z_,(i,s)=>{let a=Object.hasOwn(e,s)?e[s]:void 0,c=aP(a);if(c===null)return r=!0,"";let l=vl(n?.get(s),a);return l===void 0||l.trim()===""?c:l});return r||/[{}]/.test(t.replace(Z_,""))?null:o}function aP(t){return typeof t=="string"?t.trim()===""?null:t:typeof t=="number"?Number.isFinite(t)?String(t):null:typeof t=="boolean"?String(t):null}var q_=1e3,Sc=class{element;#e;#t;#n;#r;#o;#i;#s=0;#a=!1;#l=!1;constructor(e=xe,n=()=>performance.now()){this.#r=e,this.#o=n,this.#i=n(),this.element=document.createElement("div"),this.element.className="thoughts",this.element.setAttribute("part","thoughts"),this.element.setAttribute("data-streaming",""),this.#n=document.createElement("button"),this.#n.type="button",this.#n.className="thoughts-toggle",this.#n.setAttribute("part","thoughts-toggle"),this.#n.setAttribute("aria-expanded","true"),this.#e=document.createElement("span"),this.#e.className="thoughts-label",this.#e.setAttribute("part","thoughts-label"),this.#e.textContent=e.thinking,this.#t=document.createElement("pre"),this.#t.className="thoughts-body",this.#t.setAttribute("part","thoughts-body"),this.#t.hidden=!0,this.#n.addEventListener("click",()=>{this.#d(!this.#a)}),this.element.append(this.#e,this.#t)}begin(){this.#i===null&&(this.#i=this.#o(),this.element.setAttribute("data-streaming",""),this.#e.textContent=this.#r.thinking)}stream(e){this.#t.textContent=e,this.#c(e.trim()!=="")}settle(){this.#i!==null&&(this.#s+=this.#o()-this.#i,this.#i=null,this.element.removeAttribute("data-streaming"),this.#e.textContent=this.#s<q_?this.#r.thoughts:G(this.#r.thoughtFor,{seconds:Math.round(this.#s/q_)}))}collapse(){this.settle(),!this.#a&&this.#d(!0)}#c(e){e!==this.#l&&(this.#l=e,e?(this.#n.append(this.#e),this.element.prepend(this.#n)):(this.#n.remove(),this.element.prepend(this.#e)),this.#d(this.#a))}#d(e){this.#a=e,this.#t.hidden=e||!this.#l,this.#n.setAttribute("aria-expanded",String(!e))}};var lP=new Set([ie.PENDING,ie.DEFERRED]),cP=`.tool-call-subagent > .subagent:is(${[Oe.STARTED,Oe.TOOL_CALL,Oe.TOOL_RESULT].map(t=>`[data-phase="${t}"]`).join(", ")})`,dP=["data-status","data-asking","data-has-result","data-decision","data-answered-by","data-phase","data-agent","data-answerable"];function uP(t,e){let n=e===nn.MINIMAL;return!n&&e!==nn.INLINE&&t.hasAttribute("data-has-args")||!n&&t.hasAttribute("data-has-result")||t.getAttribute("data-status")===ie.DEFERRED||t.hasAttribute("data-decision")||t.hasAttribute("data-answered-by")||t.querySelector(".tool-call-subagent > *")!==null}var kc=class{element;#e;#t;#n;#r;#o;#i;#s=[];#a=!1;#l=new Set;constructor(e,n){this.#e=e,this.#t=n,this.element=document.createElement("div"),this.element.className="tool-group",this.element.setAttribute("part","tool-group"),this.element.setAttribute("data-open","false"),this.#r=document.createElement("button"),this.#r.type="button",this.#r.className="tool-group-head",this.#r.setAttribute("part","tool-group-head"),this.#r.setAttribute("aria-expanded","false");let r=document.createElement("span");r.className="tool-group-icon",r.setAttribute("part","tool-group-icon"),r.setAttribute("aria-hidden","true"),this.#o=document.createElement("span"),this.#o.className="tool-group-label",this.#o.setAttribute("part","tool-group-label"),this.#i=document.createElement("span"),this.#i.className="tool-group-meta",this.#i.setAttribute("part","tool-group-meta");let o=document.createElement("span");o.className="tool-group-chevron",o.setAttribute("aria-hidden","true"),this.#r.append(r,this.#o,this.#i,o),this.#r.addEventListener("click",()=>{this.setOpen(this.element.getAttribute("data-open")!=="true")}),this.#n=document.createElement("div"),this.#n.className="tool-group-list",this.#n.setAttribute("part","tool-group-list"),this.element.append(this.#r,this.#n),new MutationObserver(()=>{this.refresh()}).observe(this.#n,{attributes:!0,attributeFilter:[...dP],subtree:!0})}add(e,n){let r=this.#s.filter(i=>i.name===n).length+1,o=n;if(r>1){let i=document.createElement("span");i.className="tool-call-repeat",i.setAttribute("part","tool-card-repeat"),i.textContent=G(this.#e.toolStepRepeat,{n:r}),e.querySelector(".tool-call-name")?.after(i),o=`${n} ${i.textContent}`}this.#s.push({element:e,name:n,label:o}),this.#n.append(e),this.refresh()}setOpen(e){this.element.setAttribute("data-open",String(e)),this.#r.setAttribute("aria-expanded",String(e))}#c(e){if(this.#r.disabled=!e,e){this.#r.setAttribute("aria-expanded",this.element.getAttribute("data-open"));return}this.element.setAttribute("data-open","false"),this.#r.removeAttribute("aria-expanded")}reveal(){this.#a=!0,this.setOpen(!0)}#d(){for(let{element:e}of this.#s){let n=e.getAttribute("data-status")===ie.PENDING?e.querySelector(cP):null;if(n!==null){let r=n.getAttribute("data-agent");return r===null?this.#e.subAgentWorking:G(this.#e.subAgentDelegatedTo,{agent:r})}}return null}#p(){let e=new Set;for(let{element:n}of this.#s){let r=n.querySelector(".tool-call-subagent > .subagent[data-answerable]");r!==null&&e.add(`${r.getAttribute("data-task-id")}/${r.getAttribute("data-answerable")}`)}return e}#h(e){let n=document.createElement("span");return n.className="tool-group-note",n.textContent=e,n}refresh(){let e=this.#e,n=this.#s,r=n.map(y=>y.element.getAttribute("data-status")??""),o=n.filter((y,E)=>lP.has(r[E])),i=y=>r.filter(E=>E===y).length,s=i(ie.ERROR),a=i(ie.DECLINED),c=i(ie.DEFERRED),l=n.filter(y=>y.element.hasAttribute("data-asking")).length,d=c+l,u=n.length;c>0&&!this.#a?(this.#a=!0,this.setOpen(!0)):c===0&&(this.#a=!1);let p=this.#p(),f=[...p].some(y=>!this.#l.has(y));this.#l=p,f&&this.setOpen(!0);let g="done";d>0?g="waiting":o.length>0?g="running":s>0&&(g="error"),this.element.setAttribute("data-state",g),this.element.setAttribute("part",`tool-group tool-group-${g}`),this.element.setAttribute("data-count",String(u));let m=u===1?n[0]:void 0;if(this.#c(m===void 0||uP(m.element,this.#t())),m!==void 0)this.#o.textContent=m.label;else{let y=g==="waiting"?e.toolGroupSteps:g==="running"?e.toolGroupWorking:e.toolGroupWorked;this.#o.textContent=G(y,{count:u})}let v=[],T=this.#d(),w=o[0];d>0?v.push(G(e.toolGroupWaiting,{count:d})):T!==null?v.push(T):w!==void 0&&u>1&&v.push(w.label),s>0&&v.push(G(e.toolGroupFailed,{count:s})),a>0&&v.push(G(e.toolGroupDeclined,{count:a}));let P=v.map(y=>this.#h(y)),F=n.filter(y=>y.element.hasAttribute("data-answered-by")).length;if(F>0){let y=this.#h(G(e.toolGroupPreApproved,{count:F}));y.classList.add("tool-group-note--pre-approved"),P.push(y)}this.#i.replaceChildren(...P),this.#i.hidden=P.length===0}};function Y_(t){return t===tn.GROUPED}function Ac(t,e){try{return t()}catch(n){return console.warn(`ag-ui-chat: render failed for ${e}`,n),null}}function K_(t,e){for(let n of Array.from(t.childNodes))n.nodeType===Node.TEXT_NODE?e.push({node:n,parent:t}):K_(n,e)}function X_(t){let e=[];K_(t,e);let n=0;for(let{node:r,parent:o}of e){let i=document.createDocumentFragment();for(let s of r.data.split(/(\s+)/)){if(s==="")continue;if(/\s/.test(s)){i.appendChild(document.createTextNode(s));continue}let a=document.createElement("span");a.className="word",a.style.setProperty("--ag-ui-word-index",String(n)),a.textContent=s,i.appendChild(a),n+=1}o.replaceChild(i,r)}}function J_({viewport:t,onMissedContent:e}){let n=!0,r=!1,o=()=>t.scrollHeight-t.scrollTop-t.clientHeight<=4,i=d=>{d!==r&&(r=d,e(r))},s=()=>{t.scrollTop=t.scrollHeight},a=()=>{n=o(),n&&i(!1)},c=()=>{if(n){s();return}i(!0)};t.addEventListener("scroll",a,{passive:!0});let l=new ResizeObserver(()=>{n&&s()});return l.observe(t),{follow:c,jump:()=>{n=!0,i(!1),s()},following:()=>n,dispose:()=>{t.removeEventListener("scroll",a),l.disconnect()}}}var Rc=class{#e;#t=new Map;#n=new Map;#r=new Map;#o=new Set;#i;#s=null;#a=null;#l=null;#c=new WeakMap;#d=new WeakMap;#p=new WeakMap;constructor(e){this.#e=e}mountScroller(e,n){e.addEventListener("click",()=>{this.jump()},{signal:n}),this.#i=J_({viewport:this.#e.messages,onMissedContent:r=>{e.dataset.missed=String(r)}})}disposeScroller(){this.#i.dispose()}follow(){this.#i.follow()}jump(){this.#i.jump()}isEmpty(){return!this.#e.emptyWrap.hidden}card(e){return this.#t.get(e)}cards(){return this.#t.values()}forgetCard(e){this.#t.delete(e)}setCardElement(e,n){this.#n.set(e,n)}markServerSettled(e){this.#o.add(e)}isServerSettled(e){return this.#o.has(e)}collapseThoughts(){this.#l?.collapse()}settleThoughts(){this.#l?.settle()}closeGroup(){this.#a!==null&&this.#a.childElementCount===0&&(this.#a.remove(),this.updateEmptyState()),this.settleThoughts(),this.#a=null,this.#l=null}releaseTurn(){this.#a=null,this.#l=null,this.hidePending(),this.#t.clear()}forgetCards(){this.#o.clear(),this.#n.clear(),this.#r.clear()}holdRunning(e,n){this.#r.set(e,n)}setAsking(e,n){this.#r.get(e)?.setAsking(n)}empty(){this.#e.messages.replaceChildren(this.#e.emptyWrap),this.updateEmptyState()}append(e,n){let r=document.createElement("div");return r.className=`message message--${e}`,r.setAttribute("part",`message message-${e}`),e===dt.ASSISTANT?(r.innerHTML=Ni(n,{allowImages:this.#e.allowImages()}),_c(r,this.#e.strings()),this.ensureGroup().appendChild(r)):(this.#a=null,r.textContent=n,this.#e.messages.appendChild(r)),this.updateEmptyState(),e===dt.USER?this.jump():this.follow(),r}ensureGroup(){if(this.#a===null){let e=document.createElement("div");e.className="answer",e.setAttribute("part","answer"),this.#a=e,this.#e.messages.appendChild(e),this.updateEmptyState()}return this.#a}revealWords(e){this.#e.element.getAttribute("data-text-animation")==="word"&&X_(e)}updateEmptyState(){this.#e.emptyWrap.hidden=this.#e.messages.childElementCount>1,this.#e.element.toggleAttribute("data-empty",!this.#e.emptyWrap.hidden),this.#e.changed()}appendStoppedNote(){let e=document.createElement("div");e.className="stopped-note",e.setAttribute("part","stopped"),e.setAttribute("role","status"),e.textContent=this.#e.strings().stopped,this.ensureGroup().appendChild(e),this.updateEmptyState(),this.follow()}appendUsageLine(e){let n=document.createElement("div");n.className="usage-line",n.setAttribute("part","usage-line"),n.textContent=e,this.ensureGroup().appendChild(n),this.follow()}showPending(){if(this.#s!==null)return;let e=document.createElement("div");e.className="pending",e.setAttribute("part","pending"),e.setAttribute("role","status"),e.setAttribute("aria-label",this.#e.strings().thinking);for(let n=0;n<3;n+=1){let r=document.createElement("span");r.className="pending-dot",e.appendChild(r)}this.#s=e,this.ensureGroup().appendChild(e),this.updateEmptyState(),this.follow()}hidePending(){this.#s?.remove(),this.#s=null}showThoughts(){if(this.#l===null){this.#l=new Sc(this.#e.strings());let e=this.ensureGroup();e.insertBefore(this.#l.element,e.firstChild),this.updateEmptyState(),this.follow()}return this.#l}noticeIfSkillLoad(e){let n=ml(e);return n===null?!1:(this.appendNotice("\u2728",G(this.#e.strings().usingSkill,{name:n}),"skill"),!0)}appendNotice(e,n,r,o){this.ensureGroup().appendChild(ro(e,n,r,o)),this.updateEmptyState(),this.follow()}renderToolOutput(e,n){let r=Ac(()=>e(n.args),`tool ${n.name}`);if(r===null)return;let o=this.#n.get(n.id),i=o?.closest(".tool-group");if(i==null)o?.after(r);else{let s=this.#d.get(i);s===void 0&&(s=document.createComment(""),i.after(s),this.#d.set(i,s));let a=r instanceof DocumentFragment?[...r.children]:[r];s.before(r);for(let c of a)this.#p.set(c,i)}this.afterGrew()}afterGrew(){this.updateEmptyState(),this.follow()}cardFor(e){let n=this.#t.get(e.id);if(n!==void 0)return n;let r=this.#h(e),o=this.#e.argumentDisplays(e.name),i=new yi(e.name,e.args,r,this.#e.strings(),{...o===void 0?{}:{display:{arguments:o}},formatPayload:s=>this.#e.formatToolPayload(s),metadata:e.metadata});return this.#t.set(e.id,i),Y_(this.#e.toolDisplay())?this.#g().add(i.element,r):this.ensureGroup().appendChild(i.element),this.updateEmptyState(),this.follow(),i}#h(e){let n=this.#e.resolveTool(e.name)?.parameters,r=n?.[Ad],o=typeof r=="string"?r:this.#e.serverSummaryTemplate(e.name),i=o===void 0?null:W_(o,e.args,this.#e.argumentDisplays(e.name));if(i!==null)return i;let s=n?.[Ke];return typeof s=="string"?s:this.#e.toolSummaries()[e.name]??this.#e.serverSummary(e.name)??cn(e.name)}refreshStepGroups(){for(let e of this.#e.messages.querySelectorAll(".tool-group"))this.#c.get(e)?.refresh()}revealStep(e){let n=e.element.closest(".tool-group");(n===null?void 0:this.#c.get(n))?.reveal()}#g(){let e=this.ensureGroup(),n=e.lastElementChild,r=n===null?void 0:this.#c.get(this.#p.get(n)??n);if(r!==void 0)return r;let o=new kc(this.#e.strings(),this.#e.toolGroupDisplay);return this.#c.set(o.element,o),n===null?e.prepend(o.element):n.after(o.element),o}};function Ic(t,e){let n=t?.resourceUri;return ro("\u{1F5BC}",G(e,{uri:typeof n=="string"?n:""}),"mcp-app")}var Q_="connector-",Cc=class{#e;#t=new Map;#n=new Set;#r=new Map;#o={type:$t.MCP_APPS,render:e=>Ic(e,this.#e.strings().connectorViewWithheld)};constructor(e){this.#e=e}register(e){this.#t.set(e.type,e),this.#n.delete(e.type)}has(e){return this.#t.has(e)}unhandledTypes(){return[...this.#n]}clearBlocks(){this.#r.clear()}draw(e,n,r,o){let i=this.#t.get(n),s=pP(n,r)&&!(i?.connectorViews===!0&&fP(r))?this.#o:i;if(s===void 0){this.#n.add(n);return}let a=this.#r.get(e)??null,c=Ac(()=>s.render(r,{messageId:e,previous:a,live:o}),`activity ${n}`);if(c===null){this.#i(e,n,s.removedNotice,r);return}if(mP(c)){this.#r.get(e)?.remove(),this.#r.delete(e);return}let l=c.nodeType===Node.DOCUMENT_FRAGMENT_NODE?hP(c):c;if(l===a){this.#e.afterTranscriptGrew();return}a===null?this.#e.ensureGroup().appendChild(l):a.replaceWith(l),this.#r.set(e,l),this.#e.afterTranscriptGrew()}#i(e,n,r,o){let i=this.#r.has(e);this.#r.get(e)?.remove(),this.#r.delete(e),console.warn(`ag-ui-chat: activity ${e} (${n}) was not drawable and has been removed. A chart's points must each be a finite JSON number; a numeric column serialised as a string (a Decimal, typically) is rejected rather than coerced.`,o),i&&r!==void 0&&this.#e.appendNotice("\u{1F4C9}",r,"chart-undrawable")}};function hP(t){let e=document.createElement("div");return e.style.display="contents",e.append(t),e}function pP(t,e){let n=e?.serverId;return t===$t.MCP_APPS&&typeof n=="string"&&n.startsWith(Q_)}function fP(t){let{serverId:e,connector:n,connectDomains:r}=t;if(typeof n!="object"||n===null||!Array.isArray(r))return!1;let{id:o,name:i,host:s}=n;return typeof o=="string"&&typeof i=="string"&&typeof s=="string"&&e===`${Q_}${o}`}function mP(t){return t.nodeType===Node.DOCUMENT_FRAGMENT_NODE&&!t.hasChildNodes()}function eS(t,e,n){let r=gP(t);if(r.length===0)return document.createDocumentFragment();let o=document.createElement("div");o.className="enqueued-messages",o.setAttribute("part","enqueued-messages");let i=0;for(let s of r){if(typeof s!="string"){o.append(Ll(s,n));continue}let a=document.createElement("div");a.className="message message--user",a.setAttribute("part","message message-user"),a.textContent=s,o.append(a),i+=1}if(i>0){let s=document.createElement("div");s.className="enqueued-messages-note",s.setAttribute("part","enqueued-messages-note"),s.textContent=e,o.append(s)}return o}function gP(t){let e=kf(t)?.messages;if(!Array.isArray(e))return[];let n=[];for(let r of e){let o=kf(r);if(o?.role!=="user")continue;let i=Pl(o.metadata),s=vP(o.content);i!==null?n.push(i):s.trim()!==""&&n.push(s)}return n}function vP(t){if(typeof t=="string")return t;if(!Array.isArray(t))return"";let e=[];for(let n of t){let r=kf(n),o=r?.text;r?.type==="text"&&typeof o=="string"&&e.push(o)}return e.join(`
`)}function kf(t){return typeof t=="object"&&t!==null?t:null}function tS(t){let e=()=>document.createDocumentFragment();return[{type:$t.ENQUEUED_MESSAGES,render:n=>eS(n,t().enqueuedMessages,t())},{type:$t.MCP_APPS,render:n=>Ic(n,t().mcpAppUnsupported)},{type:$t.COMPACTION,render:e},{type:$t.TOOL_AVAILABILITY_DELTA,render:e},{type:$t.MODEL_SETTINGS_DELTA,render:e},{type:$t.CAPABILITY_LOAD_DELTA,render:e}]}var lo=class extends qx{runLog;followed=!1;constructor(e){super(e);let n=e.eventsUrl;this.runLog=typeof n=="function"?n:()=>n;let r=this.fetch,o=this;this.fetch=function(i,s){return bP(this??o,r,i,s)}}get eventsUrl(){return this.runLog()}connectAgent(e,n){return this.abortController=new AbortController,super.connectAgent(e,n)}connect(e){let n=this.eventsUrl;return n===void 0?super.connect(e):fp(pp(()=>nS(this,(r,o)=>this.fetch(r,o),n)),this.debugLogger)}clone(){let e=super.clone();return e.runLog=this.runLog,e.followed=!1,e}};function nS(t,e,n){return e(`${n}?after=0`,{method:"GET",headers:{...t.headers,Accept:"text/event-stream"},signal:t.abortController.signal})}async function bP(t,e,n,r){if(r.method!=="POST")return e(n,r);t.followed=!1;let o=await e(n,r),i=o.headers.get("Content-Type")??"";if(!o.ok||!i.includes("application/json"))return o;let s=await o.json(),a=t.eventsUrl;if(a===void 0||s.thread_id!==t.threadId)throw new Error(`The server queued the run on thread "${String(s.thread_id)}" for a worker, and this agent has no run log of that thread to follow it in: data-threads-url is unset, or the answer names another thread.`);return t.followed=!0,nS(t,e,a)}var yP=250,Nc=class extends Error{constructor(e){super(e),this.name="ConnectionLostError"}},Mi=class{#e;#t;#n;#r;#o;#i;#s;#a=new Set;#l;#c;#d;#p;#h;#g=null;#u=!1;constructor(e){this.#e=e.agent,this.#t=e.handlers,this.#n=e.getTools??(()=>[]),this.#r=e.getContext??(()=>[]),this.#o=e.executeTool??null,this.#i=e.resolveInterrupts??null,this.#s=e.onPersist??(()=>{}),this.#l=e.connectionLostMessage??"Connection lost",this.#c=e.unfinishedMessage??"Not finished: the run ended or moved on before this tool call returned a result.",this.#d=e.declinedMessage??"User declined the action.",this.#h=e.detach??(()=>!1);let n=e.maxToolRounds??Ar;this.#p=n>=1?Math.floor(n):Ar,this.#x();let r=e.onStateChanged;r!==void 0&&this.#e.subscribe({onStateChanged:({state:o})=>{r(o)}})}get state(){return this.#e.state}setState(e){this.#e.setState({...e})}get running(){return this.#e.isRunning}get canReattach(){return Reflect.get(this.#e,"connect")!==Reflect.get(bp.prototype,"connect")}get messages(){return this.#e.messages}async send(e,n=[]){this.#u=!1;let r={id:ze(),role:"user",content:e,...n.length>0?{metadata:{attachments:n}}:{}};this.#e.addMessage(r),this.#_(),await this.#m(void 0,{id:r.id,content:e,attachments:n})}async reattach(){this.#u=!1,await this.#m(void 0,null,!0)}async run(e,n){this.#u=!1,await this.#m({request:e,onStarted:n},null)}truncateToLastUser(){let e=[...this.#e.messages],n=-1;for(let[o,i]of e.entries())i.role==="user"&&(n=o);if(n===-1)return null;let r=e.slice(0,n+1);return this.#s(r),this.#e.setMessages(r),r}async resume(){this.#u=!1,await this.#m(void 0,null)}async answerParked(e){this.#u=!1;let n=this.#i,r;await this.#m({onStarted:void 0,parked:{interrupts:e,answers:()=>(r??=n===null?Promise.resolve(null):n(e),r)}},null)}addToolResult(e,n){this.#e.addMessage({id:ze(),role:"tool",content:n,toolCallId:e}),this.#_()}cancel(){this.#u=!0,this.#e.abortRun()}async#m(e,n,r=!1){try{try{await this.#R(e,r)}catch(o){if(!r&&this.#b(o))await new Promise(i=>setTimeout(i,yP)),this.#u||await this.#R(e,!1);else{if(r||!this.#v(o,n))throw o;await this.#R(void 0,!0)}}this.#u&&this.#y()}catch(o){if(this.#u||xP(o))this.#y();else{let i=o instanceof Error?o.message:String(o),s=wP(o);s===null?this.#t.onError(i):this.#t.onError(s.message??i,{code:s.code})}}finally{this.#t.onSettled()}}#v(e,n){let r=this.#E(e);return r===null||r===this.#g||!this.#h()?!1:(this.#g=r,n!==null&&(this.#e.setMessages(this.#e.messages.filter(o=>o.id!==n.id)),this.#_(),this.#t.onTurnRefused?.(n.content,n.attachments)),!0)}#b(e){return this.#g!==null&&this.#E(e)===this.#g}#E(e){if(!(e instanceof Error)||Reflect.get(e,"status")!==409)return null;let n=Reflect.get(e,"payload");if(typeof n!="object"||n===null||!this.canReattach)return null;let r=Reflect.get(n,"run_id"),o=Reflect.get(n,"thread_id");return typeof r=="string"&&o===this.#e.threadId?r:null}#y(){this.#_(),this.#t.onCancelled()}#x(){let e=this.#e.messages,n=e.map(EP);n.some((r,o)=>r!==e[o])&&this.#e.setMessages(n)}#k(e){let n=this.#e.messages,r=ul(n,o=>({id:ze(),role:"tool",content:this.#c,toolCallId:o,metadata:{outcome:ut.INTERRUPTED}}),e);r!==n&&(this.#e.setMessages([...r]),this.#_())}#f(e,n){for(let r of e){let o=r.toolCallId;o!==void 0&&n[r.id]?.status==="cancelled"&&this.#e.addMessage({id:ze(),role:"tool",content:this.#d,toolCallId:o,metadata:{outcome:ut.DENIED}})}this.#_()}#_(){this.#s(this.#e.messages)}async#R(e,n=!1){let r,o=new Set,i=e?.parked;if(i!==void 0){let s=await i.answers();if(s===null||this.#u)return;r=vp([...i.interrupts],s),o=new Set(i.interrupts.flatMap(({toolCallId:a})=>a??[]))}for(let s=0;s<this.#p;s+=1){if(this.#u)return;let a=[],c={terminal:!1,errored:!1,cancelled:!1,interrupts:[]},l={tools:this.#n(),context:this.#r()};r!==void 0&&(l.resume=r);let d=s===0?e?.request:void 0,u=this.#h()?{detach:!0}:null;if((d!==void 0||u!==null)&&(l.forwardedProps={...d?.forwardedProps,...u}),d?.runId!==void 0&&(l.runId=d.runId),this.#k(o),this.#u)return;let p=d?.message,f=p===void 0?void 0:{id:p.id,role:"user",content:p.content},g=s===0?e?.onStarted:void 0,m=n&&s===0,v=this.#D(a,c,f,g,m);if(await(m?this.#e.connectAgent(l,v):this.#e.runAgent(l,v)),r=void 0,o=new Set,this.#_(),this.#u)return;if(!c.terminal)throw new Nc(this.#l);if(c.errored)return;if(c.cancelled){this.#u=!0;return}if(c.interrupts.length>0){if(this.#i===null)return;let w=await this.#i(c.interrupts);if(this.#u){this.#f(c.interrupts,w);return}r=vp(c.interrupts,w),o=new Set(c.interrupts.flatMap(({toolCallId:P})=>P??[]));continue}if(this.#o===null||a.length===0)return;let T=!1;for(let w of a){if(this.#u)return;let P=await this.#o(w);if(P!==null){if(P.halt===!0)return;this.#e.addMessage({id:ze(),role:"tool",content:P.content,toolCallId:w.id,...P.outcome===void 0?{}:{metadata:{outcome:P.outcome}}}),this.#_(),T=!0}}if(!T)return}}#D(e,n,r,o,i){let s=this.#t,a=this.#a,c=()=>this.#u,l=new Set,d=new Map,u,p=!i,f=i,g=this.#e;return{onRunInitialized(){s.onRunStart()},onRunStartedEvent({event:m,messages:v}){return u=m.runId,o?.(),r===void 0?void 0:{messages:[...v,r]}},onTextMessageStartEvent({event:m}){!i&&a.has(m.messageId)&&console.warn(`<ag-ui-chat>: the server reused message id "${m.messageId}", which was already closed. Its content will be appended to that earlier message rather than starting a new one, and the merged result is what gets persisted. Issue a fresh id per message.`)},onTextMessageContentEvent({textMessageBuffer:m}){s.onTextDelta(m)},onTextMessageEndEvent({event:m,textMessageBuffer:v}){a.add(m.messageId),s.onTextEnd(v,{messageId:m.messageId,...u===void 0?{}:{runId:u}},m.metadata?.citations,m.metadata)},onToolCallStartEvent({event:m}){m.metadata!==void 0&&d.set(m.toolCallId,m.metadata)},onToolCallEndEvent({event:m,toolCallName:v,toolCallArgs:T}){if(m.subagentRunId!==void 0)return;let w=d.get(m.toolCallId),P={id:m.toolCallId,name:v,args:T,...w===void 0?{}:{metadata:w}};e.push(P),s.onToolCall(P)},onToolCallResultEvent({event:m}){let v=m.metadata?.outcome;s.onToolResult(m.toolCallId,Mr(m.content),v,m.metadata?.answered_by)},onActivitySnapshotEvent({event:m,messages:v}){if(v.some(w=>w.id===m.messageId&&w.role==="activity")){s.onActivityChanged(m.messageId,m.activityType,m.content);return}s.onActivity(m.activityType,m.content,m.messageId)},onActivityDeltaEvent({event:m}){l.add(m.messageId)},onCustomEvent({event:m}){s.onCustomEvent(m.name,m.value)},onSubagentStartedEvent({event:m}){s.onSubAgentStarted(m.subagentRunId,m.name,m.parentToolCallId??null)},onSubagentFinishedEvent({event:m}){s.onSubAgentFinished(m.subagentRunId)},onSubagentErrorEvent({event:m}){s.onSubAgentError(m.subagentRunId,m.message,m.code??null)},onMessagesSnapshotEvent({event:m}){let v=!f&&g instanceof lo&&g.followed;if(f=!0,v)return{stopPropagation:!0};s.onMessagesSnapshot(m.messages,!p),p=!0},onMessagesChanged({messages:m}){for(let v of l){let T=m.find(w=>w.id===v);T!==void 0&&T.role==="activity"&&s.onActivityChanged(v,T.activityType,T.content)}l.clear()},onReasoningStartEvent(){s.onReasoningStart()},onReasoningMessageContentEvent({reasoningMessageBuffer:m}){s.onReasoningDelta(m)},onReasoningMessageEndEvent({reasoningMessageBuffer:m}){s.onReasoningDelta(m)},onReasoningEndEvent(){s.onReasoningEnd()},onRunFinishedEvent(m){n.terminal=!0;let v=m.event.usage;v!==void 0&&s.onUsage?.(v),m.outcome==="interrupt"&&(n.interrupts=m.interrupts),m.outcome==="cancelled"&&(n.cancelled=!0)},onRunErrorEvent({event:m}){n.terminal=!0,n.errored=!0,!c()&&s.onError(m.message,m.code===void 0?{}:{code:m.code})},onRunFinalized(){n.terminal=!0,s.onRunEnd()}}}};function wP(t){let e=t instanceof Error?Reflect.get(t,"payload"):void 0;if(typeof e!="object"||e===null)return null;let n=Reflect.get(e,"code");if(typeof n!="string")return null;let r=Reflect.get(e,"error");return typeof r=="string"?{code:n,message:r}:{code:n}}function xP(t){return t instanceof Error?t.name==="AbortError"||t instanceof TypeError&&/abort/i.test(t.message):!1}function EP(t){let{outcome:e,attachments:n,...r}=t;if(e===void 0&&n===void 0)return t;let o=r.metadata;return{...r,metadata:{...e===void 0?{}:{outcome:e},...n===void 0?{}:{attachments:n},...typeof o=="object"?o:{}}}}var co="thread",Af="threads",Pi="messages:",Mc="checkpoint:",Li="minted:",TP=60,_P=100,SP="New conversation",kP=/^\/([A-Za-z0-9][\w.-]*)$/;function Rn(t,e,n={reported:!1}){try{sessionStorage.setItem(t,e)}catch{if(n.reported)return;n.reported=!0,console.warn("<ag-ui-chat>: the browser refused a sessionStorage write \u2014 the quota is full, or storage is disabled for this context. The conversation continues, but it will not survive a page reload. Deleting a long conversation from the history drawer frees the quota.")}}function Oc(t){return t===""?_t:`${_t}@${t}`}var et=class{#e;#t={reported:!1};constructor(e=""){this.#e=Oc(e)}static adopt(e,n){let r=`${Oc(e)}:`,o=`${Oc(n)}:`,i={reported:!1};for(let[s,a]of rS(r)){let c=sessionStorage.getItem(s),l=o+a;c!==null&&sessionStorage.getItem(l)===null&&Rn(l,c,i),sessionStorage.removeItem(s)}}static purge(e){for(let[n]of rS(`${Oc(e)}:`))sessionStorage.removeItem(n)}threadId(){return sessionStorage.getItem(this.#s(co))??this.newThread()}newThread(){let e=ze();return this.#i(this.#s(co),e),this.#i(this.#s(Li+e),"1"),e}isUnsent(e){return sessionStorage.getItem(this.#s(Li+e))!==null&&sessionStorage.getItem(this.#s(Pi+e))===null}loadMessages(e){return Promise.resolve(this.#a(this.#s(Pi+e)))}saveMessages(e,n){this.#i(this.#s(Pi+e),JSON.stringify(n)),sessionStorage.removeItem(this.#s(Li+e)),this.#n(e,n)}loadCheckpoint(e){return this.#a(this.#s(Mc+e))}saveCheckpoint(e,n){let r=this.#s(Mc+e);if(n===null){sessionStorage.removeItem(r);return}this.#i(r,JSON.stringify(n))}clear(e){sessionStorage.removeItem(this.#s(Pi+e)),sessionStorage.removeItem(this.#s(Mc+e)),sessionStorage.removeItem(this.#s(Li+e)),this.#o(this.#r().filter(n=>n.threadId!==e)),sessionStorage.getItem(this.#s(co))===e&&sessionStorage.removeItem(this.#s(co))}listThreads(){let e=this.#r().sort((n,r)=>r.updatedAt-n.updatedAt).map(({threadId:n,title:r,updatedAt:o,preview:i})=>({threadId:n,title:r,updatedAt:o,preview:i}));return Promise.resolve(e)}setActiveThread(e){this.#i(this.#s(co),e)}renameThread(e,n){let r=this.#r(),o=r.find(i=>i.threadId===e);o!==void 0&&(o.title=n,o.titleCustom=!0,this.#o(r))}#n(e,n){let r=this.#r(),o=r.find(a=>a.threadId===e),i=RP(n),s=Date.now();o===void 0?r.push({threadId:e,title:oS(n),titleCustom:!1,preview:i,updatedAt:s}):(o.preview=i,o.updatedAt=s,o.titleCustom||(o.title=oS(n))),this.#o(r)}#r(){return this.#a(this.#s(Af))??[]}#o(e){let n=this.#s(Af);if(e.length===0){sessionStorage.removeItem(n);return}this.#i(n,JSON.stringify(e))}#i(e,n){Rn(e,n,this.#t)}#s(e){return`${this.#e}:${e}`}#a(e){let n=sessionStorage.getItem(e);if(n===null)return null;try{return JSON.parse(n)}catch{return null}}};function rS(t){let e=[];for(let n=0;n<sessionStorage.length;n+=1){let r=sessionStorage.key(n);if(r===null||!r.startsWith(t))continue;let o=r.slice(t.length);AP(o)&&e.push([r,o])}return e}function AP(t){return t===co||t===Af||t.startsWith(Pi)||t.startsWith(Mc)||t.startsWith(Li)}function oS(t){let e=uo(t);return e===""?SP:e}function uo(t,e=()=>{}){for(let n of t)if(n.role==="user"){let r=iS(n.content);if(r!==""){let o=kP.exec(r)?.[1],i=o===void 0?r:e(o)??cn(o);return sS(i,TP)}}return""}function RP(t){for(let e of[...t].reverse()){let n=iS(e.content);if(n!=="")return sS(n,_P)}return""}function iS(t){return typeof t=="string"?t.replace(/\s+/g," ").trim():""}function sS(t,e){return t.length<=e?t:`${t.slice(0,e-1).trimEnd()}\u2026`}function Rf(t){let e=t.headers??{},n=new Set;return new lo({url:t.endpoint,headers:e,initialState:{...t.initialState??{}},fetch:(r,o)=>lt(t.getHeaders?.(),()=>t.getHeaders?.(),i=>{let s=[...new Set([...Object.keys(e),...Object.keys(i??{})])].sort();if(dl(r,s,t.trustedOrigins??[],n),i===void 0)return fetch(r,Je(o,t.credentials));let a=new Headers(o?.headers);for(let[c,l]of Object.entries(i))a.set(c,l);return fetch(r,Je({...o,headers:a},t.credentials))},Qr(o)&&t.retryUnauthorized?.()===!0),...t.threadId!==void 0?{threadId:t.threadId}:{},...t.getEventsUrl!==void 0?{eventsUrl:t.getEventsUrl}:t.eventsUrl!==void 0?{eventsUrl:t.eventsUrl}:{},...t.initialMessages!==void 0?{initialMessages:[...t.initialMessages]}:{}})}var Pc=class{#e;#t;#n;#r;constructor(e,n,r,o=()=>!1){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n,this.#n=r,this.#r=o}eventsUrl(e){return`${this.#e}${encodeURIComponent(e)}/events/`}async probe(e){let n=`${this.eventsUrl(e)}?after=0&limit=1`;try{let r=await lt(this.#t(n),()=>this.#t(n),i=>fetch(n,Je({method:"GET",headers:{...i,Accept:"application/json"}},this.#n())),this.#r());if(!r.ok)return null;let o=await r.json();return{runId:String(o.run_id),status:String(o.status)}}catch{return null}}async cancel(e){let n=`${this.#e}${encodeURIComponent(e)}/cancel/`;try{await at(this.#t(n),r=>fetch(n,Je({method:"POST",headers:r},this.#n())))}catch{}}};function vr(t,e){let n=t.getAttribute(e);return n!==null&&n!=="false"}function If(t,e){let n=t.getAttribute(e);if(n===null)return null;try{return JSON.parse(n)}catch{return console.warn(`<ag-ui-chat>: ${e} is not valid JSON, so it was ignored entirely and the built-in default is being used. Check the quoting -- JSON inside an HTML attribute needs single quotes around the attribute value, or its own double quotes escaped.`),null}}function aS(t){let e=t.getAttribute("data-max-tool-rounds");return e===null?Ar:Number.parseInt(e,10)}var lS=5e3,cS="text/event-stream",ho=class{#e;#t=new AbortController;#n;#r=null;constructor(e){this.#e=e,this.#n=e.transport}start(){return this.#o(0),()=>{this.#t.abort(),this.#r!==null&&clearTimeout(this.#r)}}#o(e){this.#r=setTimeout(()=>{this.#r=null,this.#n==="stream"?this.#s():this.#i()},e)}async#i(){let e=await this.#e.poll();this.#t.signal.aborted||(e!=null&&this.#e.changed(e),this.#o(lS))}async#s(){let e=this.#e.etag(),n=this.#e.headers();try{let r=await lt(n,this.#e.headers,o=>{let i={...o,Accept:cS,...e===null?{}:{"Last-Event-ID":e}};return fetch(this.#e.url,Je({headers:i,signal:this.#t.signal},this.#e.credentials()))},this.#e.retryUnauthorized?.()===!0);r.ok&&r.body!==null&&await this.#a(r)}catch{}this.#t.signal.aborted||this.#o(lS)}async#a(e){if(!(e.headers.get("content-type")??"").startsWith(cS)){this.#n="poll";let i=await e.json();this.#c(e.headers.get("ETag"),i.threads??[]);return}let n=e.body.getReader(),r=new TextDecoder,o="";for(;;){let{value:i,done:s}=await n.read();if(s)return;o+=r.decode(i,{stream:!0});let a=o.indexOf(`

`);for(;a!==-1;)this.#l(o.slice(0,a)),o=o.slice(a+2),a=o.indexOf(`

`)}}#l(e){let n=null,r=[];for(let i of e.split(`
`))i.startsWith("id:")?n=i.slice(3).trim():i.startsWith("data:")&&r.push(i.slice(5).trimStart());if(r.length===0)return;let o=JSON.parse(r.join(`
`));this.#c(n,o.threads??[])}#c(e,n){this.#e.seen(e,n),this.#e.changed(n)}};var IP="New conversation",br=class{#e;#t;#n;#r;#o;#i;#s=new Set;#a=new Map;#l=new Map;#c=null;#d=null;#p=!1;#h=new Map;#g=new Set;constructor(e,n=()=>({}),r=new et,o=()=>{},i=!0,s=()=>!1){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n,this.#n=r,this.#r=o,this.#o=i,this.#i=s}get local(){return this.#n}threadId(){return this.#c=this.#n.threadId(),this.#c}setActiveThread(e){this.#n.setActiveThread(e),this.#c=e}newThread(){return this.#c=cl(this.#n),this.#c}isUnsent(e){return this.#n.isUnsent?.(e)===!0}saveMessages(e,n){this.#n.saveMessages(e,this.#o?n:[]),this.#l.set(e,{threadId:e,title:uo(n)||IP,updatedAt:Date.now(),preview:""})}loadCheckpoint(e){return this.#n.loadCheckpoint(e)}saveCheckpoint(e,n){this.#n.saveCheckpoint(e,n)}renameThread(e,n){this.#n.renameThread(e,n),this.#a.set(e,n),this.#R(e,"PATCH",{title:n})}clear(e){this.#n.clear(e),this.#s.add(e),this.#l.delete(e),this.#g.delete(e),this.#R(e,"DELETE")}async listThreads(){let e=await this.#y();return e===null?this.#n.listThreads():this.#b(e)}markRead(e){this.#v(e,this.#d?.rows),this.#p?this.#R(e,"POST",void 0,"read/"):this.#g.add(e)}watchThreads(e,n){let r;return new ho({url:this.#e,transport:n,headers:this.#t,credentials:this.#r,retryUnauthorized:this.#i,poll:async()=>{let i=await this.#y(),s=this.#d;if(i===null)return null;if(s===null)return r=null,i;if(s.etag!==r)return r=s.etag,s.rows},seen:(i,s)=>{this.#u(i,s),r=i},changed:i=>e(this.#b(i)),etag:()=>r??null}).start()}async waitingInterrupts(e){return this.#d!==null&&!this.#p?[]:(await this.#y())?.find(r=>r.thread_id===e)?.interrupts??[]}#u(e,n){this.#p=n.some(r=>r.status!==void 0),this.#d=e===null?null:{etag:e,rows:n},this.#p&&this.#m(n)}#m(e){for(let n of this.#g)this.#v(n,e),this.#R(n,"POST",void 0,"read/");this.#g.clear()}#v(e,n){let r=n?.find(o=>o.thread_id===e);r!==void 0&&this.#h.set(e,dS(r))}#b(e){let n=e.filter(o=>!this.#s.has(o.thread_id)).map(o=>this.#k(o)),r=this.#E(e);return r===null?n:[r,...n]}#E(e){for(let r of e)this.#l.delete(r.thread_id);let n=this.#c===null?void 0:this.#l.get(this.#c);return n===void 0?null:{...n,title:this.#a.get(n.threadId)??n.title}}async loadMessages(e){if(this.#n.isUnsent?.(e)===!0)return null;let n=await this.#_(`${this.#e}${encodeURIComponent(e)}/`);if(n===null||!n.ok)return this.#n.loadMessages(e);let r=await this.#x(n);return r===null?this.#n.loadMessages(e):r.messages??null}async#y(){let e=this.#d,n=await this.#_(this.#e,e===null?{}:{"If-None-Match":e.etag});if(n!==null&&n.status===304&&e!==null)return e.rows;if(n===null||!n.ok)return null;let r=await this.#x(n);if(r===null)return null;let o=r.threads??[];return this.#u(n.headers.get("ETag"),o),o}async#x(e){try{return await e.json()}catch{return null}}#k(e){let n=dS(e),r={threadId:e.thread_id,title:this.#a.get(e.thread_id)??e.title,updatedAt:n,preview:e.preview,...CP(e),...NP(e)};return e.status===void 0?r:{...r,status:e.status,unread:this.#f(e,n),...e.status==="failed"&&typeof e.reason=="string"?{reason:e.reason}:{},...e.status==="waiting"&&e.interrupts!==void 0?{interrupts:e.interrupts}:{}}}#f(e,n){let r=e.last_read_at;if(e.status==="running"||r===void 0)return!1;let o=this.#h.get(e.thread_id);return o!==void 0&&!(n>o)?!1:r===null||n>Date.parse(r)}async#_(e,n={}){try{return await lt(this.#t(),this.#t,r=>fetch(e,Je({headers:{...r,...n}},this.#r())),this.#i())}catch{return null}}async#R(e,n,r,o=""){let i=this.#t(),s=a=>fetch(`${this.#e}${encodeURIComponent(e)}/${o}`,Je({method:n,headers:r===void 0?a:{...a,"content-type":"application/json"},body:r===void 0?null:JSON.stringify(r)},this.#r()));try{await lt(i,this.#t,s,this.#i())}catch{}}};function dS(t){return t.updated_at===null?Number.NaN:Date.parse(t.updated_at)}function CP(t){let e=t.parent;if(typeof e!="object"||e===null)return{};let{thread_id:n,scope:r}=e;return typeof n!="string"||n===""?{}:{parent:{threadId:n,scope:typeof r=="string"?r:null}}}function NP(t){let e=t.routine;if(typeof e!="object"||e===null)return{};let{id:n,name:r}=e;return typeof n!="string"||typeof r!="string"?{}:{routine:{id:n,name:r}}}var Lc=class{#e;#t=null;#n=null;#r=Promise.resolve();constructor(e){this.#e=e}listed(e){let n=this.#e.threadId(),r=e.find(o=>o.threadId===n);r===void 0||!uS(r.status)||(this.#e.idle()?this.#o(()=>this.#i(r.threadId)):this.#n=r.threadId)}ran(e,n){this.#t={threadId:e,runId:n}}idled(){let e=this.#n;this.#n=null,e!==null&&this.#o(()=>this.#i(e))}start(){let e,n=()=>{e=setTimeout(()=>{let r=this.#e.threadId();r!==null&&this.#e.idle()&&this.#o(()=>this.#i(r)),n()},5e3)};return n(),()=>clearTimeout(e)}#o(e){this.#r=this.#r.then(e)}async#i(e){let n=this.#e.runs();if(n===null)return;let r=await n.probe(e),o=r?.status;if(r===null||!uS(o))return;let i=this.#t;if(!(i!==null&&i.threadId===e&&i.runId===r.runId)&&this.#e.threadId()===e){if(!this.#e.idle()){this.#n=e;return}this.#t={threadId:e,runId:r.runId},this.#e.join(o)}}};function uS(t){return t==="running"||t==="waiting"}function hS(t,e){let{input:n,output:r}=e;return n!==null&&r!==null?G(t.usageBoth,{input:zc(n),output:zc(r)}):n!==null?G(t.usageInput,{input:zc(n)}):r!==null?G(t.usageOutput,{output:zc(r)}):null}function zc(t){return String(t).replace(/\B(?=(\d{3})+(?!\d))/g,",")}var pS="identifier_too_long";function fS(){return{tools:[],serverSettled:new Set,invalidated:new Set,announcedOutcome:!1,outcome:"completed",usage:{input:null,output:null}}}function mS(t,e){return e===void 0?t:(t??0)+e}function gS(t,e){let n={};for(let[r,o]of Object.entries(t))n[r]=(...i)=>{e()&&o(...i)};return n}var Dc=class{#e;#t=fS();constructor(e){this.#e=e}detach(){this.#t=fS()}forClient(e){let n=this.#t,r=()=>n===this.#t,{onSettled:o,onError:i,onCancelled:s,...a}=this.#n(n,e),c=gS({onError:i,onCancelled:s},r);return{...gS(a,r),onError:(l,d)=>{n.outcome="failed",c.onError(l,d)},onCancelled:()=>{n.outcome="stopped",c.onCancelled()},onSettled:()=>{r()&&o(),n.usage={input:null,output:null},this.#e.runSettled(e),this.#i(n,e)}}}#n(e,n){return{onRunStart:()=>{this.#e.running()||(e.announcedOutcome=!1,this.#e.announcer.announce(this.#e.strings().announceResponding)),this.#e.setRunning(!0),this.#e.transcript.ensureGroup(),this.#e.transcript.showPending()},onReasoningStart:()=>{this.#e.transcript.hidePending(),this.#e.transcript.showThoughts().begin()},onReasoningDelta:r=>{this.#e.transcript.showThoughts().stream(r)},onReasoningEnd:()=>{this.#e.transcript.settleThoughts()},onTextDelta:r=>{this.#e.transcript.hidePending(),this.#e.transcript.collapseThoughts(),this.#e.stream.queue(r),this.#e.stream.countDelta()},onTextEnd:(r,o,i,s)=>{if(r===""){this.#e.stream.end();return}let a=this.#e.stream.into(r);this.#e.stream.deltas<=1&&this.#e.transcript.revealWords(a),_c(a,this.#e.strings());let c=zl(s,this.#e.strings());c!==null&&a.append(c);let l=Dl(i,r,this.#e.strings());l!==null&&a.append(l),this.#e.actions.attach(a,o),this.#e.stream.end(),this.#e.noteUnread(n)},onToolCall:r=>{this.#e.transcript.hidePending(),this.#e.transcript.settleThoughts(),!this.#e.transcript.noticeIfSkillLoad(r)&&(e.tools.push({id:r.id,name:r.name}),this.#e.transcript.cardFor(r))},onActivity:(r,o,i)=>{this.#e.activities.draw(i,r,o,!0)},onCustomEvent:(r,o)=>{if(r===kd){this.#s(e,o);return}if(r===hm){this.#e.subagents.report(o);return}r===um&&this.#e.skillsChanged(),this.#e.element.dispatchEvent(new CustomEvent(To,{detail:{name:r,value:o},bubbles:!0,composed:!0}))},onSubAgentStarted:(r,o,i)=>{this.#e.subagents.start(r,o,i)},onSubAgentFinished:r=>{this.#e.subagents.finish(r)},onSubAgentError:(r,o,i)=>{this.#e.subagents.fail(r,o,i)},onMessagesSnapshot:(r,o)=>{if(o){this.#e.redraw(r);return}this.#e.transcript.appendNotice("\u{1F504}",this.#e.strings().historyReplaced,"history-replaced")},onToolResult:(r,o,i,s)=>{let a=this.#e.transcript.card(r);a!==void 0&&(a.settle(mi(i),o,s),this.#e.childSessions.attach(a,o),this.#e.transcript.markServerSettled(r),e.serverSettled.add(r),this.#e.transcript.showPending())},onTurnRefused:(r,o)=>{this.#e.park(r,o)},onActivityChanged:(r,o,i)=>{this.#e.activities.draw(r,o,i,!0)},onRunEnd:()=>{this.#e.transcript.hidePending(),this.#e.stream.end()},onUsage:r=>{e.usage=OP(e.usage,r)},onError:(r,o)=>{e.announcedOutcome=!0,this.#e.announcer.announce(this.#e.strings().announceFailed),this.#e.transcript.hidePending();let i=this.#r(r,o),s=this.#e.appendMessage(dt.ASSISTANT,`\u26A0\uFE0F ${i}`);s.classList.add("message--failed"),this.#e.actions.attach(s,{rateable:!1}),o?.code===pS&&this.#o(s),this.#e.transcript.revealWords(s),this.#e.stream.end()},onCancelled:()=>{e.announcedOutcome=!0,this.#e.announcer.announce(this.#e.strings().announceStopped),this.#e.transcript.hidePending(),this.#e.transcript.appendStoppedNote(),this.#e.stream.end()},onSettled:()=>{e.announcedOutcome||this.#e.announcer.announce(this.#e.strings().announceAnswerReady);let r=hS(this.#e.strings(),e.usage);r!==null&&e.outcome==="completed"&&this.#e.showUsage()&&this.#e.transcript.appendUsageLine(r),this.#e.transcript.hidePending(),this.#e.setRunning(!1),this.#e.stream.end();for(let o of this.#e.transcript.cards())o.settled||o.settle(ie.INTERRUPTED,this.#e.strings().callNotFinished);this.#e.transcript.closeGroup()}}}#r(e,n){let r=n?.code;if(r===void 0||r===pS)return e;let o=this.#e.strings();switch(r){case"timed_out":return o.runErrorTimedOut;case"interrupted":return o.runErrorInterrupted;default:return o.runErrorFailed}}#o(e){let n=document.createElement("button");n.type="button",n.className="suggestion-chip run-error-offer",n.setAttribute("part","run-error-offer"),n.textContent=this.#e.strings().runErrorNewChat,n.addEventListener("click",()=>{this.#e.newChat()});let r=e.nextElementSibling;(r?.classList.contains("message-actions")===!0?r:e).after(n),this.#e.transcript.follow()}#i(e,n){let r=e.tools.map(({id:s,name:a})=>({name:a,side:e.serverSettled.has(s)?"server":"client"})),o=[...e.invalidated];e.tools.length=0,e.serverSettled.clear(),e.invalidated.clear();let i=e.outcome;e.outcome="completed",this.#e.element.dispatchEvent(new CustomEvent(wd,{detail:{threadId:n,tools:r,invalidated:o,outcome:i},bubbles:!0,composed:!0}))}#s(e,n){let r=n??{},o=Array.isArray(r.keys)?r.keys.filter(i=>typeof i=="string"):[];if(o.length!==0){for(let i of o)e.invalidated.add(i);this.#e.element.dispatchEvent(new CustomEvent(Td,{detail:{keys:o,reason:typeof r.reason=="string"?r.reason:null},bubbles:!0,composed:!0}))}}};function OP(t,e){let{input:n,output:r}=t;for(let o of e)n=mS(n,o.inputTokens),r=mS(r,o.outputTokens);return{input:n,output:r}}var MP="agent:",Kt=class t extends et{agentId;constructor(e,n=t.namespaceOf(e)){super(n),this.agentId=e}static namespaceOf(e){return`${MP}${e}`}};var Cf=new Set,Uc=class{#e=null;#t="";#n="";take(e,n){return this.give(),this.#t===e?this.#n:Cf.has(e)?(this.#t=e,this.#n=`${e}~${ze()}`,n(e),this.#n):(Cf.add(e),this.#e=e,e)}give(){this.#e!==null&&(Cf.delete(this.#e),this.#e=null)}},$c=class{#e;#t="";#n=new Uc;#r=null;#o={reported:!1};#i=null;#s=new Uc;#a="";constructor(e){this.#e=e}claim(){this.#t=this.#l()}release(){this.#n.give(),this.#s.give()}conversationNamespace(e){let n=this.#i===null?this.#t:this.#a;return e===""?n:`${n}#${e}`}scopeStore(e,n){if(this.#i=e instanceof Kt?e.agentId:null,this.#i===null?this.#s.give():this.#a=this.#s.take(Kt.namespaceOf(this.#i),PP),!(e instanceof et))return e;let r=this.conversationNamespace(n);return this.#i!==null?(this.#r=new Kt(this.#i,r),this.#r):(this.#r=r===""?e:new et(r),this.#r)}rescopeStore(e,n){return e!==this.#r?null:(this.#r=this.#i===null?new et(n):new Kt(this.#i,n),this.#r)}key(e){return this.#t===""?e:`${e}:${this.#t}`}readScopedItem(e){return sessionStorage.getItem(this.key(e))}readPreference(e){try{let n=localStorage.getItem(this.key(e));if(n!==null)return n}catch{}return this.readScopedItem(e)}writePreference(e,n){let r=this.key(e);try{localStorage.setItem(r,n)}catch{}Rn(r,n,this.#o)}writeSession(e,n){Rn(this.key(e),n,this.#o)}clearPreference(e){let n=this.key(e);try{localStorage.removeItem(n)}catch{}try{sessionStorage.removeItem(n)}catch{}}#l(){let e=this.#e.id(),n=e!==""?e:this.#e.endpoint();return n===""?"":this.#n.take(n,r=>console.warn(`<ag-ui-chat>: another element on this page already stores its conversation under "${r}", so this one has been given a throwaway namespace of its own \u2014 the two would otherwise share a thread pointer, a history drawer and every message. Give each <ag-ui-chat> its own id to keep them apart and let this one restore its conversation across reloads.`))}};function PP(t){console.warn(`<ag-ui-chat>: another chat on this page already stores its conversation under "${t}", the same directory entry, so this one has been given a throwaway namespace of its own \u2014 the two would otherwise share a thread pointer, a history drawer and every message. Mount each entry in one <ag-ui-agents> to let its conversation restore across reloads.`)}var Hc=class t{#e;#t;#n;constructor(e,n,r){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n,this.#n=r}static from(e,n,r){return e===null?null:new t(e,n,r)}async send(e,n,r){let o=`${this.#e}${encodeURIComponent(e)}/tasks/${encodeURIComponent(n)}/${r.kind}/`;try{let i=await at(this.#t(o),s=>fetch(o,Je({method:"POST",headers:{...s,"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(LP(r))},this.#n())));return i.ok?{ok:!0}:{ok:!1,status:i.status,reason:await zP(i)}}catch{return{ok:!1,status:0,reason:null}}}};function LP(t){return t.kind==="steer"?{message:t.message}:t.kind==="answer"?{question_id:t.questionId,answer:t.answer}:{force:t.force}}async function zP(t){try{let n=(await t.json())?.reason;return typeof n=="string"?n:null}catch{return null}}var Gc=class{#e;#t=Object.freeze([]);constructor(e){this.#e=e}get tabs(){return this.#t}load(){this.#t=Object.freeze(DP(this.#e.read()))}has(e){return this.#t.some(n=>n.threadId===e)}open(e,n){return this.has(e)?!1:(this.#n([...this.#t,Fc(e,n)]),!0)}close(e){return this.has(e)?(this.#n(this.#t.filter(n=>n.threadId!==e)),!0):!1}retitle(e,n){return this.#t.some(r=>r.threadId===e&&r.title!==n)?(this.#n(this.#t.map(r=>r.threadId===e?Fc(e,n):r)),!0):!1}replace(e,n,r){return this.has(e)?(this.#n(this.#t.map(o=>o.threadId===e?Fc(n,r):o)),!0):!1}neighbour(e){let n=this.#t.findIndex(r=>r.threadId===e);return n===-1?null:(this.#t[n+1]??this.#t[n-1])?.threadId??null}untitled(e){return this.#t.filter(n=>n.title===""&&n.threadId!==e).map(n=>n.threadId)}#n(e){this.#t=Object.freeze(e),this.#e.write(JSON.stringify(e))}};function Fc(t,e){return Object.freeze({threadId:t,title:e})}function DP(t){let e;try{e=JSON.parse(t??"[]")}catch{return[]}if(!Array.isArray(e))return[];let n=[];for(let r of e){if(typeof r!="object"||r===null)continue;let{threadId:o,title:i}=r;typeof o=="string"&&o!==""&&typeof i=="string"&&!n.some(s=>s.threadId===o)&&n.push(Fc(o,i))}return n}var UP=["data-attachments-url","data-attachment-accept","data-attachment-max-bytes","data-transcribe-url","data-threads-url","data-threads-cache","data-tools-url","data-skills-url","data-skill-editor-url","data-skill-editor-button","data-routines-url","data-connectors-url","data-connectors-button","data-skills","data-prompt-chips","data-slash-commands","data-theme-toggle","data-strings","data-icon-url"],Mf=["omit","same-origin","include"],$P="New conversation";function vS(t){for(let e of t){let n=typeof e.content=="string"?e.content.split(/\s+/).join(" ").trim():"";if(e.role==="user"&&n!==""){let r=Array.from(n);return r.length<=60?n:`${r.slice(0,59).join("").trimEnd()}\u2026`}}return""}function Nf(t){return Mf.includes(t)}var HP="auto",Of="(max-width: 600px)",FP=320,yr=8,bS=`${_t}:collapsed`,yS=`${_t}:theme`,ES=["light","dark","auto"];function GP(t){return t.split(/\s+/).filter(e=>ES.includes(e)).at(-1)}function wS(t,e){return[...t.split(/\s+/).filter(r=>r!==""&&!ES.includes(r)),e].join(" ")}function BP(t,e){try{return(t instanceof ShadowRoot?t:document).querySelector(e)??document.querySelector(e)}catch{return null}}var po=class extends HTMLElement{agentFactory=Rf;headers={};getHeaders=null;trustedOrigins=[];allowImages=!1;formatRelativeTime=null;autoConfirm=!1;askUser=!1;askUserRenderer=null;approvalRenderer=null;approveWithEdits=!1;confirmPredicate=null;getTools=()=>this.#Z.defaultTools();getContext=()=>[...uu(this.getPageMap,this.autoInjectPageMap)];routeMap=[];navigate=null;getPageMap=null;autoInjectPageMap=!0;getPlace=null;conversationStore=new et;uploadHandler=null;transcribeHandler=null;navigationResult=()=>({navigated:!0,url:window.location.href});skillContext=()=>({});toolSummaries={};formatToolPayload=null;strings={};get uiStrings(){return this.#t}get colorScheme(){return this.#bt()}get locale(){let e=this;for(;e!==null;){let n=e.closest("[lang]");if(n!==null)return n.lang||navigator.language;let r=e.getRootNode();e=r instanceof ShadowRoot?r.host:null}return navigator.language}tokenValues(e){let n=getComputedStyle(this),r=document.createElement("span");this.#a.append(r);let o={};for(let i of e){let s=n.getPropertyValue(i).trim();s!==""&&(CSS.supports("color",s)?(r.style.color=`var(${i})`,o[i]=getComputedStyle(r).color):o[i]=s)}return r.remove(),o}resolvePageTarget=e=>pu(e);#e=new Set;#t=xe;#n=new ec({card:e=>this.#w.card(e),strings:()=>this.#t,follow:()=>this.#w.follow(),controls:()=>Hc.from(this.getAttribute("data-threads-url"),e=>this.#ye(e),()=>this.#Le()),threadId:()=>this.#f.threadId});#r=new Kl({element:this,transcript:()=>this.#g,strings:()=>this.#t,activeThread:()=>this.#f.threadId,open:e=>this.#f.switchThread(e).catch(()=>{})});#o=[];#i=new Cc({ensureGroup:()=>this.#w.ensureGroup(),afterTranscriptGrew:()=>this.#w.afterGrew(),appendNotice:(e,n,r)=>this.#w.appendNotice(e,n,r),strings:()=>this.#t});#s=new hc({element:this,strings:()=>this.#t,retry:()=>{this.retryLastTurn()},retryable:()=>this.#se===null||this.#se.request!==null,threadId:()=>this.#f.threadId,follow:()=>this.#w.follow()});#a;#l=null;#c=[];#d=new Xl;#p=document.createElement("button");#h;#g=document.createElement("div");#u;#m;#v;#b;#E;#y;#x;#k;#f;#_;#R;#D;#G;#U;#O;#A;#I=document.createElement("span");#M=document.createElement("div");#Ae=document.createElement("button");#K=document.createElement("div");#V=null;#X=0;#J=0;#L="right";#$=null;#pe=!1;#H=new Map;#fe=new Set;#xe;#w;#S;#C;#re=document.createElement("span");#j;#T;#Q=!1;#He=!1;#Fe=null;#me=null;#qe=null;#ae=[];#ee=[];#ge=document.createElement("div");#oe=null;#Ge="";#le=()=>{this.#Be()&&this.#T.restoreLauncherPosition()};#Re=()=>{this.#Be()&&this.#T.settleLauncherPosition()};#Be(){return this.#T.publishVisualViewport(),this.#ne(),!this.#T.dragging()&&this.#Ee()}#Ee(){return this.getClientRects().length>0}#Ye(){this.#Ee()&&this.#T.restoreLauncherPosition()}#Ie;#ce;#P=!1;#Ce=null;#Te=null;#ve=new Lc({threadId:()=>{let e=this.#f.threadId;return this.conversationStore.isUnsent?.(e)===!0?null:e},runs:()=>this.#nt(),idle:()=>!this.#rt()&&this.#be===null,join:e=>this.#bn(e)});#it=!1;#de=new AbortController;#st=!1;#at=null;#Ne={};#Ot={};#lt=null;#ue=null;#_e={};#ie=!1;#N=null;#se=null;#Ke=null;#be=null;#Xe=null;#Oe=[];#ct=new Map;#te={threadId:"",title:""};#dt=new Hl;#Se=new Gl;#Z=new fl({element:this,routeMap:()=>this.routeMap,navigate:()=>this.navigate,getPageMap:()=>this.getPageMap,pageWithheld:()=>this.#Se.withheld,resolvePageTarget:e=>this.resolvePageTarget(e),getTools:()=>this.getTools(),askUser:()=>this.askUser,askUserRenderer:()=>this.askUserRenderer,decision:this.#dt,setAsking:(e,n)=>this.#w.setAsking(e,n),ensureGroup:()=>this.#w.ensureGroup(),strings:()=>this.#t,hidePending:()=>this.#w.hidePending(),updateEmptyState:()=>this.#w.updateEmptyState(),follow:()=>this.#w.follow(),request:e=>this.request(e)});#Mt=new Tc({openBubble:()=>this.appendMessage(dt.ASSISTANT,""),allowImages:()=>this.allowImages,follow:()=>this.#w.follow()});#Pt=new Cr(this);#z=new $c({id:()=>this.id,endpoint:()=>this.endpoint});#F=new Gc({read:()=>sessionStorage.getItem(this.#De(this.userKey)),write:e=>Rn(this.#De(this.userKey),e,this.#Lt)});#Lt={reported:!1};#ut=null;#Ve=!1;#W;#Me;#Pe;#ke;#he;constructor(){super(),this.#a=this.attachShadow({mode:"open"}),this.#u=document.createElement("div"),this.#m=document.createElement("div"),this.#v=document.createElement("textarea"),this.#b=document.createElement("button"),this.#E=document.createElement("span"),this.#_=document.createElement("div"),this.#R=document.createElement("button"),this.#D=document.createElement("input"),this.#G=document.createElement("div"),this.#Ie=document.createElement("span"),this.#U=document.createElement("button"),this.#O=document.createElement("button"),this.#A=document.createElement("span"),this.#xe=document.createElement("div"),this.#w=new Rc({element:this,messages:this.#m,emptyWrap:this.#xe,changed:()=>this.#mt(),strings:()=>this.#t,allowImages:()=>this.allowImages,resolveTool:e=>this.#Z.resolve(e),toolSummaries:()=>this.toolSummaries,serverSummary:e=>this.#Z.summary(e),serverSummaryTemplate:e=>this.#Z.summaryTemplate(e),argumentDisplays:e=>this.#Z.argumentDisplays(e),toolDisplay:()=>this.toolDisplay,toolGroupDisplay:()=>this.toolGroupDisplay,formatToolPayload:e=>this.formatToolPayload?.(e)??null}),this.#S=new xl({element:this,transcript:this.#w,tools:this.#Z,decision:this.#dt,strings:()=>this.#t,announce:e=>this.#d.announce(e),autoConfirm:()=>this.autoConfirm,confirmPredicate:()=>this.confirmPredicate,navigate:()=>this.navigate,approveWithEdits:()=>this.approveWithEdits,approvalRenderer:()=>this.approvalRenderer,alwaysAllow:()=>{let e=this.#ft();return e===null?null:(n,r)=>this.#he.alwaysAllow(e,n,r)},getContext:()=>this.#yn(),conversationStore:()=>this.conversationStore,threadId:()=>this.#f.threadId,tenure:()=>this.#Ne,conversation:()=>this.#Ot}),this.#C=new Dc({element:this,transcript:this.#w,stream:this.#Mt,actions:this.#s,activities:this.#i,subagents:this.#n,childSessions:this.#r,announcer:this.#d,strings:()=>this.#t,running:()=>this.#ie,setRunning:e=>this.#we(e),appendMessage:(e,n)=>this.appendMessage(e,n),noteUnread:e=>this.#kn(e),runSettled:e=>{this.#fe.delete(e)&&this.conversationStore.markRead?.(e)},newChat:()=>this.newChat(),showUsage:()=>vr(this,"show-usage"),skillsChanged:()=>{this.#W.fetch(),this.#Pe.refresh()},redraw:e=>{this.#tt();for(let n of e)this.#f.replay(n);this.#w.ensureGroup(),this.#w.showPending()},park:(e,n)=>{this.#ee.push({content:e,attachments:n}),this.#We()}}),this.#T=new Wl({element:this,launcher:this.#O,root:this.#a,connected:()=>this.#P,collapsed:()=>this.collapsed,collapsible:()=>this.#B().collapseTo!==null,strings:()=>this.#t,readPreference:e=>this.#z.readPreference(e),writePreference:(e,n)=>this.#z.writePreference(e,n),clearPreference:e=>this.#z.clearPreference(e),announceSurfaceChange:(e,n)=>this.#fn(e,n)}),this.#h=new Ol({element:this,root:this.#a,messages:this.#m,messagesWrap:this.#g,input:this.#v,strings:()=>this.#t,autoGrow:()=>_n(this.#v),quote:e=>this.quote(e)}),this.#j=new Al({element:this,chat:this.#u,slot:this.#G,fileInput:this.#D,button:this.#R,strings:()=>this.#t,uploadHandler:()=>this.uploadHandler,headersFor:e=>this.#ye(e),credentialsOption:()=>this.#pt()}),this.#ce=new Il({element:this,slot:this.#Ie,input:this.#v,strings:()=>this.#t,transcribeHandler:()=>this.transcribeHandler,headersFor:e=>this.#ye(e),credentialsOption:()=>this.#pt(),onInput:()=>this.#_t()}),this.registerActivityRenderer({type:Nd,render:e=>{let n=VP(e);return n===null?null:ro("\u{1F5DC}",G(this.#t.historyCompacted,{count:n}),"compaction")}}),this.registerActivityRenderer({type:Sd,render:e=>Oi(e,this.#t,n=>{this.sendMessage(n)})});for(let e of tS(()=>this.#t))this.registerActivityRenderer(e);this.#y=new Cl(e=>this.#W.apply(e)),this.#W=new rs({element:this,menu:this.#y,input:this.#v,hint:this.#_,strings:()=>this.#t,context:()=>this.skillContext(),flag:e=>vr(this,e),readJsonAttribute:e=>If(this,e),request:e=>this.request(e),send:e=>{this.sendMessage(e)},submit:()=>{this.#Nt()},autoGrow:()=>_n(this.#v)}),this.#Me=new ac(()=>this.#t.backToConversation,()=>{this.#ke.isOpen?this.#ke.back():this.#he.isOpen?this.#he.back():this.#Pe.back()}),this.#Pe=new lc({view:this.#Me,strings:()=>this.#t,onDraft:()=>{this.closeSkillEditor(),this.sendMessage("/create-skill")},onChanged:()=>{this.#W.fetch()},onClose:()=>this.closeSkillEditor()}),this.#ke=new oc({view:this.#Me,element:this,strings:()=>this.#t,fromConversation:()=>this.routineSeed(),onOpenThread:e=>{this.closeRoutines(),this.switchThread(e).catch(()=>{})},onClose:()=>this.closeRoutines()}),this.#he=new ts({view:this.#Me,strings:()=>this.#t,request:(e,n)=>this.request(e,n),presets:()=>this.getAttribute("data-connector-presets"),onClose:()=>this.closeConnectors()}),this.addEventListener(To,e=>{e.detail.name===Ym&&this.#he.refresh()}),this.#x=new $l({onSelect:e=>{this.#f.switchThread(e).catch(()=>{})},onNew:()=>{this.newChat(),this.#f.refreshDrawer()},onRename:(e,n)=>{this.#an(e,n),this.#ct.set(e,n),this.#Rt(),this.#f.renameThread(e,n)},onDelete:e=>{this.#sn(e)}}),this.#k=new pi((e,n)=>{this.#f.continueRun(e,n).catch(r=>{console.warn("<ag-ui-chat>: continuing a run failed",r)})}),this.#f=new Ul({element:this,drawer:this.#x,checkpoints:this.#k,transcript:this.#w,actions:this.#s,activities:this.#i,tools:this.#Z,childSessions:this.#r,input:this.#v,hint:this.#_,strings:()=>this.#t,conversationStore:()=>this.conversationStore,formatRelativeTime:()=>this.formatRelativeTime,navigationResult:()=>this.navigationResult,headersFor:e=>this.#ye(e),requestCredentials:()=>this.#Le(),retryUnauthorized:()=>this.retryUnauthorized,appendMessage:(e,n)=>this.appendMessage(e,n),announceTurn:e=>this.#hn(e,[]),recordTurn:e=>this.#dn(e),autoGrow:()=>_n(this.#v),continuationEnded:()=>this.#Ct(),client:()=>this.#ue,ensureClient:()=>this.#$e(),buildClient:e=>(this.#se=null,this.#pn(e)),releaseClient:()=>{this.#ue=null},running:()=>this.#ie||this.#N!==null,holdRun:e=>{let n={};return this.#N=n,this.#Ke=e===null?null:{hold:n,restored:e},{release:()=>this.#It(n)}},cancelRun:()=>this.#ze(),stopRun:()=>this.#St(),runningOnServer:e=>this.#nt()?.probe(e)?.then(r=>(r?.status==="waiting"&&this.#ve.ran(e,r.runId),r?.status==="running"))??null,reattach:()=>{let e=this.#$e();if(e.canReattach){let n=this.#N!==this.#Ke?.hold;this.#we(!0);let r=e.reattach();this.#be=n?r:null}},answerParked:e=>{let n=this.#N!==this.#Ke?.hold;this.#we(!0);let r=this.#$e().answerParked(e);this.#be=n?r:null},resetState:()=>this.#et(),setRunning:e=>this.#we(e),threadChanged:(e,n)=>this.#en(e,n),threadsListed:e=>{this.#Nn(e),this.#Qt(e),this.#r.listed(e)},listedStatus:e=>this.#r.status(e),threadDeleted:e=>{this.#Jt([e]),this.#r.deleted(e)}})}static get observedAttributes(){return["title-text","placement","collapse-to","anchor","anchor-side","maximized","data-side","data-small-viewport","data-threads-search","data-thread-status","data-poll-runs","credentials","user-key","user-name","data-tool-group-display","data-collapse-icon","theme",...UP]}attributeChangedCallback(e,n,r){if(e==="credentials"){r!==null&&!Nf(r)&&console.error(`<ag-ui-chat>: credentials="${r}" is not a fetch credentials mode (${Mf.join(" / ")}) \u2014 it is being ignored, so requests use the browser default and cross-origin cookies will not be sent.`);return}if(e==="data-tool-group-display"){this.#w.refreshStepGroups();return}if(e==="data-thread-status"||e==="data-poll-runs"){this.#$t();return}if(e==="data-threads-search"){let o=this.getAttribute("data-threads-search");this.#x.setSearchMode(o==="always"||o==="never"?o:"auto");return}if(e==="anchor"){this.#pe=!1,this.#ne();return}if(e==="maximized"){this.#Tn(r!==null);return}if(e==="data-collapse-icon"){this.#Qe();return}if(e==="theme"){this.#U.isConnected&&this.#yt(),this.#q(vd,{scheme:this.colorScheme});return}if(e==="anchor-side"||e==="data-side"||e==="data-small-viewport"){this.#Qe(),this.#ne();return}if(e==="placement"||e==="collapse-to"){this.#vt(),this.#T.releaseOwnedAxes(),e==="placement"&&this.#T.switchPlacement(n),this.#T.releaseLauncherPosition(),this.#B().collapseTo===null&&this.collapsed&&this.setCollapsed(!1),this.#Bt(),this.#Qe(),e==="collapse-to"&&(this.#Et(),this.#wt(this.#B().collapseTo==="bar"?this.#M:null)),this.#ne(),requestAnimationFrame(()=>this.#T.syncResizeAnchor());return}if(e==="title-text"){this.#nn();return}if(e==="user-name"){this.#Dt();return}if(e==="user-key"){this.#P&&(n??"")!==(r??"")&&this.#qt(n??"",r??"");return}if(e==="data-threads-url"){this.#P&&n!==r&&console.warn('<ag-ui-chat>: "data-threads-url" was changed after the element connected. The next run replay and cancel go to the new URL, but the thread list and its store keep the one read while connecting. To move them too, remove and re-insert the element.');return}n===r||!this.#P||console.warn(`<ag-ui-chat>: "${e}" was changed after the element connected, and is read only while connecting \u2014 this assignment has no effect. Set it before the element enters the DOM (in the markup, or on the element before appending it); frameworks that patch attributes after mount should bind it at creation. To apply a new value now, remove and re-insert the element.`)}registerTool(e){this.#Z.register(e)}get sharedState(){return this.#zt()?.state??this.#_e}set sharedState(e){this.#_e={...e},this.#zt()?.setState(this.#_e)}#zt(){return this.#f.continuation??this.#ue}registerPageState(e){this.#Z.registerPageState(e)}registerContext(e){let n={read:e};return this.#o=[...this.#o,n],()=>{this.#o=this.#o.filter(r=>r!==n)}}get endpoint(){return this.getAttribute("endpoint")??""}set endpoint(e){this.setAttribute("endpoint",e)}get userKey(){return this.getAttribute("user-key")??""}set userKey(e){this.setAttribute("user-key",e)}get userName(){return this.getAttribute("user-name")??""}set userName(e){this.setAttribute("user-name",e)}#Dt(){let e=this.userName.trim();this.#re.textContent=e===""?this.#t.greetingNoName:G(this.#t.greeting,{name:e})}get credentials(){let e=this.getAttribute("credentials");return e!==null&&Nf(e)?e:null}set credentials(e){if(e===null){this.removeAttribute("credentials");return}if(!Nf(e))throw new TypeError(`<ag-ui-chat>: credentials must be one of ${Mf.map(n=>`"${n}"`).join(", ")} (got ${JSON.stringify(e)}).`);this.setAttribute("credentials",e)}#ht(){return at(this.getHeaders?.(),e=>({...this.headers,...e}))}#ye(e){return at(this.#ht(),n=>(dl(e,Object.keys(n),this.trustedOrigins,this.#e),n))}#mn(){let e=this.#ht();return e instanceof Promise?(e.catch(()=>{}),{...this.headers}):e}#Le(){return this.credentials??void 0}#pt(){let e=this.#Le();return e===void 0?{}:{credentials:e}}request(e,n={}){return lt(this.#ye(e),()=>this.#ye(e),r=>{let o=new Headers(r);new Headers(n.headers).forEach((s,a)=>{o.set(a,s)});let i=n.credentials??this.#Le();return fetch(e,{...n,headers:o,...i===void 0?{}:{credentials:i}})},Qr(n)&&this.retryUnauthorized)}get toolDisplay(){let e=this.getAttribute("data-tool-display");return e===tn.INLINE||e===tn.MINIMAL||e===tn.COMPACT||e===tn.FULL?e:tn.GROUPED}set toolDisplay(e){this.setAttribute("data-tool-display",e)}get toolGroupDisplay(){let e=this.getAttribute("data-tool-group-display");return e===nn.INLINE||e===nn.MINIMAL||e===nn.FULL?e:nn.COMPACT}set toolGroupDisplay(e){this.setAttribute("data-tool-group-display",e)}get extraStyles(){return this.#c}set extraStyles(e){this.#c=[...e],this.#l!==null&&(this.#a.adoptedStyleSheets=[this.#l,...this.#c])}connectedCallback(){this.#de=new AbortController,this.#st&&this.#xt();let e=this.#st?this.#z.conversationNamespace(""):null;if(this.#st=!0,this.#z.claim(),this.#Pt.join(),this.#T.restoreSize(),requestAnimationFrame(()=>{this.#Ye(),this.#T.syncResizeAnchor()}),this.#t=yp({...this.#vn(),...this.strings}),this.getAttribute("data-theme-toggle")!==null){let a=this.#z.readPreference(yS),c=a===null?void 0:GP(a);c!==void 0&&this.setAttribute("theme",wS(this.getAttribute("theme")??"",c))}this.#Sn(),this.#x.setStrings(this.#t),this.#r.relocalize(),this.#k.setStrings(this.#t),this.#B().collapseTo!==null&&this.#En()&&this.setAttribute("collapsed",""),this.#Et(),this.#Bt();let n=new ResizeObserver(()=>this.#ne());n.observe(this.#M),this.#de.signal.addEventListener("abort",()=>n.disconnect());let r=new ResizeObserver(this.#Re);r.observe(this.#m),this.#de.signal.addEventListener("abort",()=>r.disconnect()),this.#T.probe.addEventListener("transitionrun",this.#Re,{signal:this.#de.signal});let o=()=>{requestAnimationFrame(()=>this.#ne())};window.addEventListener("pointerup",o,{signal:this.#de.signal}),window.addEventListener("keyup",o,{signal:this.#de.signal}),this.#ne(),this.collapsed&&this.setMaximized(!1),this.#B().collapseTo==="none"&&this.#q(qi,{collapsed:this.collapsed}),this.#W.init(),this.#y.setManage(this.#gt()===null?null:this.#t.manageSkills,()=>this.#je("skills",!1,()=>this.openSkillEditor()));let i=this.#at,s=i!==null&&i!==this.userKey;s&&this.#qt(i,this.userKey),this.#at=this.userKey,this.conversationStore=this.#z.scopeStore(this.#Ft(),this.userKey),e!==null&&e!==this.#z.conversationNamespace("")&&(this.#Ne={}),this.#At(),window.addEventListener("resize",this.#le),window.visualViewport?.addEventListener("resize",this.#le),window.visualViewport?.addEventListener("scroll",this.#le),this.#T.publishVisualViewport(),this.#Ut(),this.#j.wire(this.#de.signal),this.#ce.wire(),this.#f.adoptActiveThread(),queueMicrotask(()=>this.#gn()),this.#f.rehydrate(s&&i!==""?"rescope":"restore"),s&&this.#f.refreshDrawer(),this.#P=!0,this.#Zt(),this.#it&&(this.#it=!1,this.newChat())}#gn(){this.#P&&(this.#Z.fetchCatalog(),this.#W.fetch())}async reload(){this.#ze(),this.#et(),this.#we(!1),await Promise.all([this.#Z.fetchCatalog(),this.#W.fetch(),this.#f.rehydrate("restore")])}disconnectedCallback(){this.#P=!1,this.#de.abort(),window.removeEventListener("resize",this.#le),window.visualViewport?.removeEventListener("resize",this.#le),window.visualViewport?.removeEventListener("scroll",this.#le),this.#z.release(),this.#Pt.leave(),this.#Ht(),this.#ze(),this.#h.detachPageOffer(),this.#j.tray?.dispose(),this.#ce.dispose(),this.#w.disposeScroller(),this.#d.dispose(),this.#he.isOpen&&this.#Y()}#vn(){let e=If(this,"data-strings");return typeof e=="object"&&e!==null?e:{}}quote(e){this.#h.insert(e)}offerQuoteInPage(e=document.body){return this.#h.offerInPage(e)}#Ut(){this.#lt=null;let e=this.getAttribute("data-threads-url");if(e!==null){let n=this.conversationStore,r=new br(e,()=>this.#ye(e),n,()=>this.#Le(),this.getAttribute("data-threads-cache")!=="false",()=>this.retryUnauthorized);this.#lt={remote:r,inner:n},this.conversationStore=r}this.#$t()}#$t(){if(this.#Ht(),!this.isConnected)return;this.hasAttribute("data-poll-runs")&&(this.#Te=this.#ve.start());let e=this.getAttribute("data-thread-status"),n=this.conversationStore;e!=="poll"&&e!=="stream"||(this.#Ce=n.watchThreads?.(r=>{this.#Qt(r),this.#r.listed(r),this.#cn(r),this.#ve.listed(r),this.#q(Pd,{threads:r})},e)??null)}#Ht(){this.#Ce?.(),this.#Ce=null,this.#Te?.(),this.#Te=null}#bn(e){if(e==="waiting"){this.#xt(),this.#f.rehydrate(null);return}let n=this.#$e();n.canReattach&&(this.#we(!0),n.reattach())}#Ft(){let e=this.#lt;return e!==null&&this.conversationStore===e.remote?e.inner:this.conversationStore}setSkills(e){this.#W.setClientSkills(e)}openSkillEditor(){let e=this.#gt();e!==null&&(this.#y.close(),this.#Y(),this.#u.toggleAttribute("data-panel-view",!0),this.#Pe.open(new os(e,(n,r)=>this.request(n,r))))}refreshSkills(){return this.#W.fetch()}#je(e,n,r){if(this.getAttribute("data-editors")!=="external"){r();return}this.#y.close(),this.dispatchEvent(new CustomEvent(Hd,{detail:{editor:e,fromConversation:n},bubbles:!0,composed:!0,cancelable:!0}))}closeSkillEditor(){this.#Pe.isOpen&&(this.#Y(),this.#v.focus())}#Y(){this.#Pe.reset(),this.#ke.reset(),this.#he.reset(),this.#Me.close(),this.#u.toggleAttribute("data-panel-view",!1)}openRoutines(){this.#Gt(!1)}makeRoutine(){this.#Gt(!0)}closeRoutines(){this.#ke.isOpen&&(this.#Y(),this.#v.focus())}#Gt(e){let n=this.#Je();if(n===null)return;this.#y.close(),this.#Y(),this.#u.toggleAttribute("data-panel-view",!0);let r=new nc(n,(o,i)=>this.request(o,i));e?this.#ke.openFromConversation(r):this.#ke.open(r)}openConnectors(){let e=this.#ft();e!==null&&(this.#y.close(),this.#Y(),this.#u.toggleAttribute("data-panel-view",!0),this.#he.open(e))}closeConnectors(){this.#he.isOpen&&(this.#Y(),this.#v.focus())}#ft(){let e=this.getAttribute("data-connectors-url");return e===null||e===""?null:e}#Je(){let e=this.getAttribute("data-routines-url");return e===null||e===""?null:e}#mt(){this.#Je()!==null&&this.#Fe?.offer(this.routineSeed()!==null)}routineSeed(){let e=this.#ue?.messages??this.#f.restored,n=e.flatMap(r=>r.role==="user"&&typeof r.content=="string"&&r.content.trim()?[r.content.trim()]:[]);return n.length===0?null:{prompt:n.join(`

`),name:vS(e)}}#gt(){let e=this.getAttribute("data-skill-editor-url");return e===null||e===""?null:e}get collapsed(){return this.hasAttribute("collapsed")}set collapsed(e){this.setCollapsed(e)}refreshPlace(){this.isConnected&&this.#Se.update(this.getPlace===null?gE(this.routeMap,window.location.pathname):this.getPlace())}#yn(){let e=[...this.getContext(),...this.#o.flatMap(r=>r.read())];return[...this.#Se.withheld?e.filter(r=>r.description!==Yi):e,...this.#Se.context()]}setCollapsed(e,n={}){e&&this.#B().collapseTo===null||(e&&this.setMaximized(!1),n.announce===!0&&e&&!this.collapsed&&this.#fn(this.#t.chatMinimised,null),e||(this.refreshPlace(),this.#Ye()),e?this.setAttribute("collapsed",""):(this.#wt(),this.removeAttribute("collapsed")),this.#ne(),this.#z.writeSession(bS,e?"1":"0"),this.#Ze(this.#Xt()),this.#q(qi,{collapsed:e}))}get unread(){let e=0;for(let n of this.#H.values())e+=n;return e}get threadId(){let e=this.#f.threadId;return e===""?null:e}get threadTitle(){return this.#te.title}get running(){return this.#ie}get detachRuns(){return vr(this,"data-detach-runs")}set detachRuns(e){this.toggleAttribute("data-detach-runs",e)}get retryUnauthorized(){return vr(this,"data-retry-unauthorized")}set retryUnauthorized(e){this.toggleAttribute("data-retry-unauthorized",e)}get barHeight(){return this.#X}get dockWidth(){return this.#J}get anchor(){return this.#$}set anchor(e){this.#$=e,this.#pe=!1,this.#ne()}#B(){return vi(this.getAttribute("placement"),this.getAttribute("collapse-to"))}#Bt(){let e=this.#B().collapseTo;e===null?this.removeAttribute("data-collapsed-to"):this.setAttribute("data-collapsed-to",e)}#wn(){let e=this.getAttribute("placement");return e!=="sidebar"&&e!=="side"||!this.#Ee()||getComputedStyle(this).position==="static"?0:this.collapsed?this.#B().collapseTo==="rail"?this.#O.offsetWidth:0:this.getAttribute("data-small-viewport")!=="off"&&window.matchMedia(Of).matches?0:this.#u.offsetWidth}#xn(){if(this.#T.dragging())return;let e=this.#wn(),n=this.getAttribute("data-side")==="left"?"left":"right";e===this.#J&&(e===0||n===this.#L)||(this.#J=e,this.#L=n,this.#q(md,{width:e,side:n}))}#ne(){if(!this.isConnected)return;let e=this.#Ee()?this.#T.syncDock(this.#M,this.#Vt()):0;this.#xn(),e!==this.#X&&(this.#X=e,this.#q(fd,{height:e}))}#Vt(){if(this.#B().collapseTo!=="none")return null;let e=this.getAttribute("anchor")??"";if(this.#$===null&&e==="")return null;let n=this.#$??BP(this.getRootNode(),e);return n?.isConnected===!0?n:(this.#pe||(this.#pe=!0,console.warn(`<ag-ui-chat>: the anchor ${this.#$===null?`"${e}"`:"element"} is not in the document, so the panel opens from its placement's own corner.`)),null)}#En(){let e=this.#z.readScopedItem(bS);return e!==null?e==="1":this.#B().startsCollapsed&&!this.hasAttribute("data-start-open")}describeSurface(){return this.#T.describeSurface()}moveTo(e,n={}){return this.#T.moveTo(e,n)}resetSize(){this.#T.resetSize(),this.#ne()}get maximized(){return this.#Q}set maximized(e){this.setMaximized(e)}setMaximized(e){e?this.setAttribute("maximized",""):this.removeAttribute("maximized")}toggleMaximized(){this.setMaximized(!this.#Q)}#jt(){return this.#B().maximizes!==null&&!window.matchMedia(Of).matches}#Tn(e){let n=e&&this.#jt()&&!this.collapsed;if(e&&!n){this.removeAttribute("maximized");return}n!==this.#Q&&(this.#Q=n,this.#P&&(n?this.#T.enterMaximized():this.#T.leaveMaximized(),this.#ne()),this.#Wt(),this.#Zt())}#Zt(){!this.#P||this.#Q===this.#He||(this.#He=this.#Q,this.#q(pd,{maximized:this.#Q}))}#vt(){let e=this.#jt();e||this.setMaximized(!1);let n=this.#me;n!==null&&(e?n.button.isConnected||n.before.before(n.button):n.button.remove(),this.#Fe?.fit())}#Wt(){let e=this.#me?.button;if(e===void 0)return;let n=this.#Q?this.#t.restore:this.#t.maximize;e.title=n,e.setAttribute("aria-label",n),xS(e,this.#Q?Sm:Xi)}#Qe(){let e=this.#qe;if(e===null)return;let n=UT(this.getAttribute("data-collapse-icon"),this.getAttribute("placement"),this.getAttribute("data-side"));xS(e,n)}toggleCollapsed(){this.setCollapsed(!this.collapsed)}toggleTheme(){let e=this.getAttribute("theme")??"",n=this.#bt()==="dark"?"light":"dark";this.setAttribute("theme",wS(e,n)),this.#z.writePreference(yS,n)}#qt(e,n){this.#at=n;let r=this.#P,o=this.#z.conversationNamespace(e),i=this.#z.conversationNamespace(n);if(e===""){et.adopt(o,i),this.#In(e,n),r&&(this.#Yt(i),this.#W.fetch());return}this.#Ne={},et.purge(o),sessionStorage.removeItem(this.#De(e)),this.#At(),r&&this.#Yt(i),this.#S.forgetWaivers(),this.#ze(),this.#et(),this.#_e={},this.#v.value="",this.#_t(),this.#we(!1),this.#Jt([...this.#H.keys()],!0),this.#W.forget(),this.#Y(),r&&(this.#ce.dispose(),this.#ce.wire(),this.#f.adoptActiveThread(),this.#f.rehydrate("rescope"),this.#f.refreshDrawer(),this.#W.fetch())}#Yt(e){let n=this.#z.rescopeStore(this.#Ft(),e);n!==null&&(this.conversationStore=n,this.#Ut())}#bt(){let e=(this.getAttribute("theme")??"").split(/\s+/);if(e.includes("dark"))return"dark";if(e.includes("light"))return"light";let n=getComputedStyle(this).colorScheme.split(/\s+/),r=n.includes("dark");return r!==n.includes("light")?r?"dark":"light":(r||e.includes("auto"))&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}#yt(){let e=this.#bt()==="dark";this.#U.replaceChildren(oo("theme","theme-icon",e?_m:Tm,null))}openThreads(e={}){this.#Y();let n=this.#B().collapseTo,r=e.anchor??this.#Vt(),o=this.getAttribute("placement")!=="embedded";this.collapsed&&n==="bar"?this.#M.append(this.#x.element):this.collapsed&&n==="none"&&r!==null&&o?(this.#V=r,this.#K.append(this.#x.element),this.#Kt()):(this.collapsed&&n==="none"&&console.warn(o?'<ag-ui-chat>: openThreads() under collapse-to="none" needs an anchor to open beside; pass openThreads({ anchor }) or set the anchor attribute.':'<ag-ui-chat>: openThreads() under placement="embedded" and collapse-to="none" has no popover: the collapsed chat is not drawn. Expand it first.'),this.#wt()),this.#f.openThreads()}#Kt(){let e=this.#V;if(e===null||this.#x.element.parentNode!==this.#K)return;let n=e.getBoundingClientRect(),r=document.documentElement.clientWidth,o=document.documentElement.clientHeight,i=n.top+n.height/2<o/2,s=Math.min(FP,r-2*yr),a=Math.min(Math.max(yr,r-n.right),r-yr-s),c=(i?o-n.bottom:n.top)-2*yr;this.style.setProperty("--_threads-top",i?`${n.bottom+yr}px`:"auto"),this.style.setProperty("--_threads-bottom",i?"auto":`${o-n.top+yr}px`),this.style.setProperty("--_threads-right",`${Math.max(yr,a)}px`),this.style.setProperty("--_threads-room",`${Math.max(0,c)}px`)}#wt(e=null){let n=this.#x.element.parentNode;if(n!==e&&(n===this.#M||n===this.#K)){this.#x.close(),this.#u.insertBefore(this.#x.element,this.#k.element),this.#V=null;for(let r of["top","bottom","right","room"])this.style.removeProperty(`--_threads-${r}`)}}openCheckpoints(){this.#Y(),this.#f.openCheckpoints()}closeThreads(){this.#x.close()}closeCheckpoints(){this.#k.close()}switchThread(e){return this.#P?this.#f.switchThread(e):Promise.resolve()}deleteThread(e){this.#P&&this.#sn(e)}get tabs(){return this.#F.tabs}openTab(e,n){if(!this.#P)return;let r=n??this.#in(e),o=!1;if(!this.#Ve){this.#Ve=!0;let i=this.#f.threadId;o=this.#F.open(i,this.#in(i))}o=this.#F.open(e,r)||o,o&&(this.#Ue("open"),r===""&&this.#ln())}closeTab(e){if(!this.#P)return;let n=this.#F.neighbour(e);if(this.#F.close(e)&&(this.#Ue("close"),e===this.#f.threadId)){if(n===null){this.newChat();return}this.switchThread(n).catch(()=>{})}}toggleCheckpoints(){if(this.#k.open_){this.#k.close();return}this.openCheckpoints()}newChat(){if(!this.#P){this.#it=!0;return}this.#ze(),this.#Y();let e=this.#f.threadId;this.#ut=this.conversationStore.isUnsent?.(e)===!0?e:null,this.#f.reapUnsent(),this.#et(),this.#f.startThread(),this.#we(!1),this.#en(this.#f.threadId,"new"),this.collapsed||this.#v.focus({preventScroll:!0})}#et(){this.#xt(),this.#ae.length=0,this.#oe=null}#xt(){this.#ue=null,this.#se=null,this.#C.detach(),this.#Ot={},this.#tt(),this.#f.forgetRestored()}#tt(){this.#Mt.end(),this.#w.releaseTurn(),this.#n.clear(),this.#w.forgetCards(),this.#i.clearBlocks(),this.#s.forget(),this.#j.tray?.clear(),this.removeAttribute("data-composer-settling"),this.removeAttribute("data-restoring"),this.#w.empty()}async retryLastTurn(){if(this.#rt())return!1;let e={};this.#N=e;try{let n=this.#$e(),r=this.#se;if(r!==null)return await this.#_n(n,r.request,e);let o=n.truncateToLastUser();if(o===null||this.#N!==e)return!1;this.#tt();for(let i of o)if(this.#f.replay(i),this.#N!==e)return!1;return await n.resume(),!0}finally{this.#It(e)}}async#_n(e,n,r){if(n===null)return!1;let{message:o}=n,i=o===void 0?[]:[{id:o.id,role:"user",content:o.content}];this.#tt();for(let s of[...e.messages,...i])if(this.#f.replay(s),this.#N!==r)return!1;return await this.#un(e,n),!0}appendMessage(e,n){return this.#w.append(e,n)}#Sn(){let{signal:e}=this.#de;this.#u.className="chat",this.#u.setAttribute("part","panel");let n=this.#tn(),r=this.getAttribute("data-theme-toggle")!==null,{header:o,checkpoints:i,maximize:s,collapse:a,overflow:c}=zT({host:this,title:this.#E,titleText:n,iconUrl:this.getAttribute("data-icon-url"),strings:this.#t,withCheckpoints:this.#f.runs()!==null,themeToggle:r?this.#U:null,signal:e,onSkills:this.#gt()===null||!this.hasAttribute("data-skill-editor-button")?null:()=>this.#je("skills",!1,()=>this.openSkillEditor()),onRoutines:this.#Je()===null?null:()=>this.#je("routines",!1,()=>this.openRoutines()),onMakeRoutine:this.#Je()===null?null:()=>this.#je("routines",!0,()=>this.makeRoutine()),onConnectors:this.#ft()===null?null:()=>this.#je("connectors",!1,()=>this.openConnectors()),connectorsButton:this.hasAttribute("data-connectors-button"),onHistory:()=>this.openThreads(),onCheckpoints:()=>this.toggleCheckpoints(),onNewChat:()=>this.newChat(),onCollapse:()=>this.toggleCollapsed(),onMaximize:()=>this.toggleMaximized(),onToggleTheme:()=>this.toggleTheme()});r&&(this.#yt(),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>this.#yt(),{signal:e})),this.#T.enablePanelDrag(o),this.#Fe=c,this.#mt(),this.#me={button:s,before:a},this.#qe=a,this.#Qe(),this.#vt(),this.#Wt(),window.matchMedia(Of).addEventListener("change",()=>this.#vt(),{signal:e}),B_({messages:this.#m,jumpButton:this.#p,emptyWrap:this.#xe,greetingText:this.#re,starters:j_(this,this.#t,f=>{this.sendMessage(f)}),strings:this.#t}),this.#Dt(),this.#h.mount(e),this.#w.mountScroller(this.#p,e),this.#d.mount(),this.#m.append(this.#xe),this.#w.updateEmptyState();let l=lE({input:this.#v,send:this.#b,attachButton:this.#R,fileInput:this.#D,voiceSlot:this.#Ie,place:this.#Se.element,hint:this.#_,queuedRow:this.#ge,attachSlot:this.#G,strings:this.#t,signal:e,onKeydown:f=>this.#An(f),onInput:()=>this.#_t(),onSend:()=>{if(this.#ie){this.#St();return}this.#Nt()},onFilesPicked:()=>this.#j.onFilesPicked()});this.#Se.mount(e,this.#t),this.#v.addEventListener("focus",()=>this.refreshPlace(),{signal:e}),window.addEventListener("popstate",()=>this.refreshPlace(),{signal:e}),window.addEventListener("hashchange",()=>this.refreshPlace(),{signal:e}),window.navigation?.addEventListener("currententrychange",()=>this.refreshPlace(),{signal:e}),this.refreshPlace();let d=document.createElement("slot");d.name="above-composer";let u=document.createElement("slot");u.name="footer",this.#g.className="messages-wrap",this.#g.replaceChildren(this.#m,this.#p,this.#h.button),this.#Y(),this.#u.replaceChildren(o,c.menu,this.#r.breadcrumb,this.#Me.element,this.#g,this.#y.palette,this.#y.chips,this.#_,this.#ge,this.#G,d,l,u,this.#x.element,this.#k.element),this.#u.addEventListener("pointerdown",f=>{if(!this.#k.open_)return;let g=f.composedPath();g.includes(this.#k.element)||g.includes(i)||this.#k.close()},{signal:e}),DT({launcher:this.#O,badge:this.#A,railLabel:this.#I,bar:this.#M,barHistory:this.#Ae,barPlace:this.#Se.barElement,titleText:n,iconUrl:HT(this),strings:this.#t,signal:e,onOpen:()=>this.setCollapsed(this.#B().collapseTo==="bar"&&!this.collapsed),onHistory:()=>{this.#x.isOpen()?this.#x.close():this.openThreads()}}),document.addEventListener("pointerdown",f=>{let g=this.#x.element.parentNode;if(!this.#x.isOpen()||g!==this.#M&&g!==this.#K)return;let m=f.composedPath(),v=g===this.#M?[g]:[g,this.#V];m.some(T=>v.includes(T))||this.#x.close()},{signal:e}),window.addEventListener("resize",()=>this.#Kt(),{signal:e}),this.#T.enableLauncherDrag(e),this.#T.mountResizeGrips(this.#u),this.#l=PT(this.#a,this.#c,dm);let p=this.#T.probe;p.className="viewport-probe",p.setAttribute("aria-hidden","true"),p.style.borderRadius="var(--_viewport-inset-top) var(--_viewport-inset-right) var(--_viewport-inset-bottom) var(--_viewport-inset-left)",p.style.transition="border-radius 1ms",this.#K.className="threads-popover",this.#a.replaceChildren(p,this.#d.region,this.#u,this.#M,this.#K)}#Et(){this.#O.setAttribute("aria-expanded",String(!this.collapsed));let e=this.unread;this.#A.textContent=e>9?"9+":String(e),this.#A.hidden=e===0||!this.collapsed||!$T(this);let n=!this.collapsed&&this.#B().collapseTo==="bar"?this.#t.collapse:this.#A.hidden?this.#t.expand:G(this.#t.expandUnread,{count:e});this.#O.setAttribute("aria-label",n),this.#O.title=n}#q(e,n){this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}#Ze(e){this.#Et(),this.#q(gd,{unread:this.unread,threadIds:e})}#kn(e){if(this.#Tt(e)){this.#fe.add(e);return}this.#H.set(e,(this.#H.get(e)??0)+1),this.#Ze([e])}#Tt(e){return!this.collapsed&&e===this.#Xe&&e===this.#f.threadId}#Xt(){let e=this.#Xe;return e===null||!this.#Tt(e)||!this.#H.delete(e)?[]:(this.conversationStore.markRead?.(e),[e])}#Jt(e,n=!1){let r=e.filter(o=>this.#H.delete(o));(r.length>0||n)&&this.#Ze(r)}#Qt(e){let n=[];for(let{threadId:r,unread:o}of e)o!==!0||this.#H.has(r)||(this.#Tt(r)?this.conversationStore.markRead?.(r):(this.#H.set(r,1),n.push(r)));n.length>0&&this.#Ze(n)}#_t(){this.#y.onInput(this.#v.value),this.#_.hidden=!0,_n(this.#v),this.#oe=null}#An(e){if(this.#y.onKeydown(e)){e.preventDefault();return}if(e.key==="Escape"&&this.#ie){e.preventDefault(),this.#St();return}if(e.key==="Enter"&&!e.shiftKey){e.preventDefault(),this.#Nt();return}this.#Rn(e)}#Rn(e){let n=e.key==="ArrowUp";if(!n&&e.key!=="ArrowDown"||this.#y.isOpen())return;let r=this.#ae;if(r.length===0||(this.#v.value!==this.#Ge&&(this.#oe=null),this.#oe===null&&(!n||this.#v.value!=="")))return;let o=this.#oe===null?0:this.#oe+(n?1:-1);o>=r.length||(e.preventDefault(),this.#oe=o<0?null:o,this.#v.value=o<0?"":r[o],this.#Ge=this.#v.value,this.#v.setSelectionRange(this.#v.value.length,this.#v.value.length),_n(this.#v))}#ze(){this.#ee.length=0,this.#We(),this.#dt.abort(),this.#ue?.cancel(),this.#se!==null&&(this.#se.request=null,this.#s.withdrawRetry()),this.#N=null,this.#be=null,this.#f.stopContinuation()}#St(){let e=this.#nt();e!==null&&this.#ie&&e.cancel(this.#f.threadId),this.#ze()}#nt(){return this.detachRuns?this.#kt():null}#kt(){let e=this.getAttribute("data-threads-url");return e===null?null:new Pc(e,n=>this.#ye(n),()=>this.#Le(),()=>this.retryUnauthorized)}#en(e,n){let r={threadId:e,previousThreadId:this.#Xe,reason:n};this.#Xe=e,this.#r.shown();let o=this.#Xt();o.length>0&&this.#Ze(o),this.refreshPlace(),this.#Oe=this.#f.restored;let i=this.#rn(),s=this.#Cn(e,n);this.#q(xd,r),s!==null&&this.#Ue(s),i&&this.#on(),(n==="switch"||n==="restore"&&this.conversationStore instanceof et)&&this.#f.refreshDrawer()}#tn(){let e=this.getAttribute("title-text");return e!==HP?e??this.#t.title:this.#te.title===""?this.#t.title:this.#te.title}#nn(){this.#E.textContent=this.#tn(),this.#I.textContent=this.#E.textContent}#rn(){let e=this.#f.threadId,n=this.#ct.get(e)??uo(this.#Oe,o=>this.#W.title(o)),r=this.#te;return n===r.title&&(e===r.threadId||n==="")?!1:(this.#te={threadId:e,title:n},this.#nn(),!0)}#on(){this.#q(Ed,{...this.#te}),this.#an(this.#te.threadId,this.#te.title)}#De(e){let n=this.#z.conversationNamespace(e);return n===""?$d:`${$d}@${n}`}#In(e,n){let r=sessionStorage.getItem(this.#De(e));r!==null&&(Rn(this.#De(n),r,this.#Lt),sessionStorage.removeItem(this.#De(e)))}#in(e){return e===this.#te.threadId?this.#te.title:""}#At(){this.#F.load(),this.#Ve||=this.#F.tabs.length>0}#Ue(e){this.#q(Ud,{tabs:this.#F.tabs,reason:e})}#sn(e){this.#F.close(e)&&this.#Ue("delete"),this.#f.deleteThread(e)}#Cn(e,n){let r=this.#te.title,o=n==="new"?this.#ut:null;return this.#ut=null,n==="restore"||n==="rescope"?(this.#At(),this.#Ve?(this.#F.open(e,r),this.#ln(),n):null):this.#Ve&&(o!==null&&this.#F.replace(o,e,r)||this.#F.open(e,r))?"open":null}#an(e,n){this.#F.retitle(e,n)&&this.#Ue("title")}async#ln(){if(this.#F.untitled(this.#f.threadId).length!==0)try{this.#cn(await this.conversationStore.listThreads())}catch{}}#cn(e){let n=this.#f.threadId,r=!1;for(let{threadId:o,title:i}of e)o!==n&&this.#F.retitle(o,i)&&(r=!0);r&&this.#Ue("title")}#Rt(){this.#rn()&&this.#on()}#Nn(e){let n=this.#f.threadId,r=e.find(i=>i.threadId===n);r===void 0||this.#Oe.length===0||[uo(this.#Oe),vS(this.#Oe),$P].includes(r.title)||(this.#ct.set(n,r.title),this.#Rt())}#we(e){let n=this.#ie&&!e;this.#ie=e,this.#mt(),e&&(this.#N=null);let r=e?this.#t.stop:this.#t.send;this.#b.title=r,this.#b.setAttribute("aria-label",r),this.#b.dataset.state=e?"running":"idle",this.toggleAttribute("data-running",e),n&&this.#Ct()}#It(e){this.#N===e&&(this.#N=null,this.#Ct())}#rt(){return this.#ie||this.#N!==null||this.#f.continuation!==null}#Ct(){if(this.#ie||this.#be!==null||this.#f.continuation!==null)return;this.#ve.idled();let e=this.#ee.shift();this.#We(),e!==void 0&&this.sendMessage(e.content,e.attachments)}#We(){this.#ge.replaceChildren(),this.#ge.hidden=this.#ee.length===0;for(let[e,n]of this.#ee.entries()){let r=n.content||n.attachments.map(i=>i.name).join(", "),o=document.createElement("button");o.type="button",o.className="queued-chip",o.setAttribute("part","queued-chip"),o.textContent=r,o.title=G(this.#t.removeQueued,{text:r}),o.setAttribute("aria-label",o.title),o.addEventListener("click",()=>{this.#ee.splice(e,1),this.#We()}),this.#ge.appendChild(o)}}#dn(e){e!==""&&this.#ae[0]!==e&&this.#ae.unshift(e),this.#oe=null}async#Nt(){let e=this.#v.value.trim(),n=this.#j.tray?.readyRefs()??[];if(!(e===""&&n.length===0)){if(this.#dn(e),this.#rt()){e!==""&&(this.#ee.push({content:e,attachments:[]}),this.#We(),this.#v.value="",_n(this.#v));return}this.#v.value="",_n(this.#v),this.#j.tray?.hasPending()===!0&&this.#w.appendNotice("\u{1F4CE}",G(this.#t.attachmentsStillUploading,{n:this.#j.tray.pendingCount()}),"attachment-pending"),this.#j.tray?.clearReady(),await this.sendMessage(e,n)}}async sendMessage(e,n=[]){return this.#ot({content:e,attachments:n},r=>(this.#se=null,r.send(e,n)))}run(e){let{message:n}=e;return this.#ot(n===void 0?null:{content:n.content,attachments:[]},r=>this.#un(r,e))}#un(e,n){let r={request:n};return this.#se=r,e.run(n,()=>{this.#se===r&&(r.request=null,this.#s.withdrawRetry())})}async#ot(e,n){if(e!==null&&e.content===""&&e.attachments.length===0)return!1;let r=this.#Ke;if(r!==null&&this.#N===r.hold){let i={};this.#N=i,await r.restored;let s=this.#be;return s!==null?(await Promise.allSettled([s]),this.#be!==s?!1:(this.#be=null,this.#ot(e,n))):this.#N!==i?!1:(this.#N=null,this.#ot(e,n))}if(this.#rt())return!1;let o={};this.#N=o;try{if(e!==null&&(this.#w.isEmpty()&&this.setAttribute("data-composer-settling",""),this.#hn(e.content,e.attachments)),this.#N!==o)return!1;let i=this.endpoint!=="";return await this.#On(n),i}finally{this.#It(o)}}#hn(e,n){let r=this.appendMessage(dt.USER,e);n.length>0&&r.appendChild(_l(n)),this.#q(hd,{content:e,attachments:n})}attachFile(e){return this.#j.attach(e)}async#On(e){if(this.endpoint===""){console.error('<ag-ui-chat>: no endpoint is set, so nothing was sent and no request was made. Point the element at your AG-UI mount with the endpoint attribute (endpoint="/agent/"), or assign chat.endpoint before sending.'),this.#w.appendNotice("\u26A0",this.#t.notConnected,"not-connected");return}await e(this.#$e())}#$e(){return this.#ue===null&&(this.#ue=this.#pn({endpoint:this.endpoint,initialMessages:this.#f.restored,follows:[]})),this.#ue}#pn(e){let n=this.#f.threadId,r=this.#Ne,o=this.#kt(),i=this.agentFactory({endpoint:e.endpoint,headers:this.#mn(),getHeaders:()=>this.#ht(),retryUnauthorized:()=>this.retryUnauthorized,trustedOrigins:this.trustedOrigins,...this.#pt(),threadId:n,initialMessages:e.initialMessages,initialState:this.#_e,...o===null?{}:{eventsUrl:o.eventsUrl(n)},getEventsUrl:()=>this.#kt()?.eventsUrl(n)});return i.subscribe({onRunStartedEvent:({event:s})=>{this.#ve.ran(n,s.runId)}}),new Mi({agent:i,handlers:this.#C.forClient(n),getTools:()=>(this.refreshPlace(),this.#Z.advertise()),getContext:()=>this.#S.buildContext(),executeTool:s=>this.#S.execute(s),resolveInterrupts:s=>this.#S.resolveInterrupts(s),onPersist:s=>{if(r!==this.#Ne)return;let a=[...e.follows,...s];this.conversationStore.saveMessages(n,a),n===this.#f.threadId&&(this.#Oe=a,this.#Rt()),e.onSaved?.(a)},onStateChanged:s=>{r===this.#Ne&&this.#Mn(s)},connectionLostMessage:this.#t.connectionLost,unfinishedMessage:this.#t.callNotFinished,declinedMessage:this.#t.declinedAction,maxToolRounds:aS(this),detach:()=>this.#nt()!==null})}#Mn(e){this.#_e={...e},this.#q(bd,{state:this.#_e})}#fn(e,n){this.#w.appendNotice("\u2922",e,"surface",n===null?void 0:{label:this.#t.undo,onActivate:n})}enableCharts(e=["tool","activity"]){let n=!this.#i.has(Ji)&&!this.#Z.has(El);e.includes("activity")&&this.registerActivityRenderer({type:Ji,render:r=>{let o=to(r);return o===null?null:di(o)},removedNotice:this.#t.chartUndrawable}),e.includes("tool")&&this.registerTool(aE()),n&&this.isConnected&&this.reload()}registerActivityRenderer(e){this.#i.register(e)}get unhandledActivityTypes(){return this.#i.unhandledTypes()}};function xS(t,e){for(let n of t.querySelectorAll("slot"))n.innerHTML=e}function VP(t){let e=t?.removed;return typeof e=="number"?e:null}function jP(){let t=customElements.get(Dn);if(t===void 0)customElements.define(Dn,po);else if(t!==po)throw new Error(`<${Dn}> is already defined by another class: a second copy of this package, or another package, is on the page`)}var TS=[["endpoint","endpoint"],["tools_url","data-tools-url"],["threads_url","data-threads-url"],["runs_url","data-runs-url"],["skills_url","data-skills-url"],["skill_editor_url","data-skill-editor-url"],["routines_url","data-routines-url"],["attachments_url","data-attachments-url"],["transcribe_url","data-transcribe-url"]],ZP=["omit","same-origin","include"],fo=class extends HTMLElement{static observedAttributes=["agent","data-agents-url","data-inbox-url","data-inbox-transport"];headers={};getHeaders=null;#e=[];#t=[];#n=null;#r=null;#o=null;#i=null;#s=null;#a=0;#l=null;#c=null;get agents(){return this.#e}get inbox(){return this.#t}get agent(){return this.#r?.id??null}set agent(e){this.setAttribute("agent",e)}get chat(){return this.#n??this.querySelector(Dn)}set chat(e){this.#n=e,this.#h()}get retryUnauthorized(){return vr(this,"data-retry-unauthorized")}set retryUnauthorized(e){this.toggleAttribute("data-retry-unauthorized",e)}get credentials(){let e=this.getAttribute("credentials");return e!==null&&ZP.includes(e)?e:null}connectedCallback(){this.#d(),this.refresh(),this.#u()}disconnectedCallback(){this.#a+=1,this.#m(),this.#d()}attributeChangedCallback(e){e==="agent"?this.#h():e==="data-agents-url"?(this.#i=null,this.isConnected&&this.refresh()):this.#u()}async refresh(){let e=this.getAttribute("data-agents-url");if(e===null||e==="")return;this.#a+=1;let n=this.#a,r=await this.#b(e,this.#i),o=null;if(r?.ok===!0)try{o=(await r.json()).agents??[]}catch{o=null}o===null||n!==this.#a||(this.#i=r.headers.get("ETag"),this.#e=o,this.#y(Ld,{agents:o}),this.#h())}async openThread(e,n){this.agent=e,this.agent===e&&await this.chat?.switchThread(n)}request(e,n={}){return lt(this.#E(),()=>this.#E(),r=>{let o=new Headers(r);new Headers(n.headers).forEach((s,a)=>{o.set(a,s)});let i=n.credentials??this.credentials??void 0;return fetch(e,{...n,headers:o,...i===void 0?{}:{credentials:i}})},Qr(n)&&this.retryUnauthorized)}async getCapabilities(){return this.#r?.capabilities}#d(){let e=this.isConnected?this.chat:null;e!==this.#c&&(this.#c?.removeEventListener(Ir,this.#p),e?.addEventListener(Ir,this.#p),this.#c=e)}#p=e=>{let{agentId:n,threadId:r}=e.detail,o=this.#e.find(i=>i.id===n);!e.defaultPrevented&&o!==void 0&&o.id!==this.#r?.id&&(e.preventDefault(),this.openThread(o.id,r))};#h(){this.#d();let e=this.getAttribute("agent"),n=e===null?this.#e[0]:this.#e.find(i=>i.id===e);if(n===void 0){e!==null&&this.#e.length>0&&console.warn(`<ag-ui-agents>: agent="${e}" is not in the directory.`);return}let r=this.chat,o=!WP(n,this.#r)||r!==this.#o;this.#r=n,o&&(this.#o=r,r!==null&&this.#g(r,n),this.#y(Dd,{agent:n}))}#g(e,n){let r=e.parentNode,o=e.nextSibling;e.remove();for(let[i,s]of TS){let a=n[i];a==null?e.removeAttribute(s):e.setAttribute(s,a)}qP(e.conversationStore)&&(e.conversationStore=new Kt(n.id)),r?.insertBefore(e,o)}#u(){this.#m();let e=this.getAttribute("data-inbox-url");if(!this.isConnected||e===null||e==="")return;let n=this.getAttribute("data-inbox-transport")==="stream"?"stream":"poll";this.#l=new ho({url:e,transport:n,headers:()=>this.#E(),credentials:()=>this.credentials??void 0,retryUnauthorized:()=>this.retryUnauthorized,poll:()=>this.#v(e),seen:r=>{this.#s=r},changed:r=>{this.#t=r.map(YP),this.#y(zd,{threads:this.#t})},etag:()=>this.#s}).start()}#m(){this.#l?.(),this.#l=null}async#v(e){let n=await this.#b(e,this.#s);if(n?.status!==304){if(n?.ok!==!0)return null;try{let r=await n.json();return this.#s=n.headers.get("ETag"),r.threads??[]}catch{return null}}}async#b(e,n){let r=this.#E();try{return await lt(r,()=>this.#E(),o=>{let i={...o,...n===null?{}:{"If-None-Match":n}};return fetch(e,Je({headers:i},this.credentials??void 0))},this.retryUnauthorized)}catch{return null}}#E(){return at(this.getHeaders?.(),e=>({...this.headers,...e}))}#y(e,n){this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}};function WP(t,e){return e!==null&&t.id===e.id&&TS.every(([n])=>t[n]===e[n])}function qP(t){return t instanceof et||t instanceof br&&t.local instanceof Kt}function YP(t){let e=t.updated_at===null?Number.NaN:Date.parse(t.updated_at),n={threadId:t.thread_id,agentId:t.agent_id,title:t.title,updatedAt:e,preview:t.preview};if(t.status===void 0)return n;let r=t.last_read_at,o=t.status!=="running"&&r!==void 0&&(r===null||e>Date.parse(r));return{...n,status:t.status,unread:o,...t.status==="failed"&&typeof t.reason=="string"?{reason:t.reason}:{},...t.status==="waiting"&&t.interrupts!==void 0?{interrupts:t.interrupts}:{},...t.status==="waiting"&&typeof t.run_id=="string"?{runId:t.run_id}:{}}}function KP(){let t=customElements.get(Co);if(t===void 0)customElements.define(Co,fo);else if(t!==fo)throw new Error(`<${Co}> is already defined by another class: a second copy of this package, or another package, is on the page`)}async function XP(t,e,n={}){await on(t),await su(t,{...n,flashMs:n.flashMs??0}),await ou(t,e,n)}async function JP(t,e={}){await on(t),await iu(t,e)}async function QP(t,e={}){await on(t),await au(t,e)}async function eL(t,e,n={}){await on(t),await lu(t,e,n)}async function tL(t,e,n={}){await on(t),await cu(t,e,n)}function nL(t,e){t instanceof HTMLInputElement&&t.type==="checkbox"?Lo(t,!!e):$n(t,String(e)),zo(t)}var rL=new Set(["banner","complementary","contentinfo","form","main","navigation","region","search"]),oL=new Set(["checkbox","combobox","listbox","radio","searchbox","slider","spinbutton","switch","textbox"]),zf={button:"",image:"",reset:"Reset",submit:"Submit"},iL=new Set(["hidden","password"]),sL=new Set(["input","noscript","output","script","select","style","template","textarea"]),_S=/^\d+$/,aL="http://www.w3.org/1999/xlink",SS="article, aside, main, nav, section",kS=Symbol.for("agents-web-components.page-map.next-handle");function lL(t=document,e={}){let n={...Rd,...e.limits},r=[],o={},i={},s=l=>{let d=i[l.kind]??0;i[l.kind]=d+1,d<n[l.kind]?r.push(l):o[l.kind]=(o[l.kind]??0)+1},a=t instanceof Element?[t]:Array.from(t.children);for(let l of a)Lf(l,s);let c={};for(let{item:l,handle:d}of yL(r)){let u=c[l.kind]??[];u.push({handle:d,...l.fields}),c[l.kind]=u}return Object.keys(o).length===0?c:{...c,truncated:o}}function Lf(t,e){if(!(!(t instanceof HTMLElement||t instanceof SVGElement)||t.localName.startsWith(Ro)||t.hasAttribute(Ki)||t instanceof HTMLElement&&t.inert||t.getAttribute("aria-hidden")==="true")){if(RS(t)){if(t.checkVisibility({visibilityProperty:!0})){let n=t instanceof HTMLElement?cL(t):dL(t);if(n!==null&&(e(n),n.kind==="fields"))return}}else if(getComputedStyle(t).display!=="contents")return;for(let n of t.shadowRoot?.children??[])Lf(n,e);for(let n of t.children)Lf(n,e)}}function cL(t){let e=AS(t),n=t.localName,r=(s,a)=>({kind:s,element:t,fields:a}),o=hL(t,e);if(o!==null){let s=t.getAttribute("name");return r("fields",{...s===null?{}:{name:s},type:o,...Mt("label",mL(t)),...Pf(t)})}if(e==="heading"||e===null&&/^h[1-6]$/.test(n)){let s=Number(t.getAttribute("aria-level")??(e===null?n.slice(1):"2"));return r("headings",{level:s,...Mt("text",mo(t))})}if(e==="tab")return r("tabs",{...Mt("name",Bc(t)),selected:t.getAttribute("aria-selected")==="true",...Pf(t)});if(e==="dialog"||e==="alertdialog"||e===null&&n==="dialog"){let s=t.matches(":modal")||t.getAttribute("aria-modal")==="true";return r("dialogs",{...Mt("name",In(t)),modal:s})}let i=uL(t,e);if(i!==null)return r("landmarks",{role:i,...Mt("name",In(t))});if(e==="table"||e==="grid"||e===null&&n==="table")return r("tables",{...Mt("name",In(t)),headers:gL(t)});if(e==="button"||e===null&&pL(t))return r("buttons",{...Mt("name",fL(t)),...Pf(t)});if(e==="link"||e===null&&n==="a"&&t.hasAttribute("href")){let s=t instanceof HTMLAnchorElement&&t.hasAttribute("href")?IS(t.href):"";return r("links",{...Mt("name",Bc(t)),...Mt("href",s)})}return null}function dL(t){let e=t.getAttribute("href")??t.getAttributeNS(aL,"href"),n=AS(t);if(t.localName!=="a"||(n===null?e===null:n!=="link"))return null;let r=e!==null&&URL.canParse(e,t.baseURI)?IS(new URL(e,t.baseURI).href):"",o={...Mt("name",Bc(t)),...Mt("href",r)};return{kind:"links",element:t,fields:o}}function AS(t){let[e]=(t.getAttribute("role")??"").trim().split(/\s+/);return e||null}function uL(t,e){if(e!==null)return rL.has(e)?e:null;switch(t.localName){case"main":return"main";case"nav":return"navigation";case"aside":return"complementary";case"search":return"search";case"header":return t.parentElement?.closest(SS)?null:"banner";case"footer":return t.parentElement?.closest(SS)?null:"contentinfo";case"form":return In(t)===""?null:"form";case"section":return In(t)===""?null:"region";default:return null}}function hL(t,e){return t instanceof HTMLInputElement?iL.has(t.type)||t.type in zf?null:t.type:t instanceof HTMLTextAreaElement?"textarea":t instanceof HTMLSelectElement?t.multiple?"select-multiple":"select":e!==null&&oL.has(e)?e:t.isContentEditable?"contenteditable":null}function pL(t){return t instanceof HTMLButtonElement||t instanceof HTMLInputElement&&t.type in zf}function Pf(t){let e=t.matches(":required")||t.getAttribute("aria-required")==="true",n=t.matches(":disabled")||t.getAttribute("aria-disabled")==="true";return{...e?{required:e}:{},...n?{disabled:n}:{}}}function Mt(t,e){return e===""?{}:{[t]:e}}function In(t){let e=t.getAttribute("aria-labelledby");if(e!==null){let o=t.getRootNode(),i=e.split(/\s+/).map(s=>o.getElementById(s)).map(s=>s===null?"":mo(s)).join(" ");if(i.trim()!=="")return Cn(i)}let n=t.getAttribute("aria-label")?.trim()??"";if(n!=="")return Cn(n);let r=t instanceof HTMLTableElement?t.caption:null;return Cn(r===null?t.getAttribute("title")??"":mo(r))}function Bc(t){return In(t)||mo(t)}function fL(t){if(t instanceof HTMLInputElement){let e=In(t);if(e!=="")return e;let n=t.type==="image"?t.getAttribute("alt")??"":zf[t.type];return Cn(t.getAttribute("value")??n)}return Bc(t)}function mL(t){let e=In(t);if(e!=="")return e;let n="labels"in t?t.labels:null;return Cn(Array.from(n??[],o=>mo(o)).join(" "))||Cn(t.getAttribute("placeholder")??"")}function gL(t){let e=t.querySelectorAll(":scope > thead th, [role=columnheader]");return(e.length>0?Array.from(e):Array.from(t.querySelector(":scope > tbody > tr, :scope > tr")?.children??[]).filter(r=>r.localName==="th")).map(r=>mo(r)).filter(r=>r!=="").slice(0,fm)}function mo(t){let e=[],n=r=>{if(r.nodeType===Node.TEXT_NODE){e.push(r.nodeValue);return}if(!(r instanceof Element)||vL(r))return;if(r.localName==="img"){e.push(` ${r.getAttribute("alt")??""} `);return}let o=r instanceof HTMLSlotElement?r.assignedNodes({flatten:!0}):bL(r);for(let i of o)n(i)};return n(t),Cn(e.join(""))}function vL(t){return sL.has(t.localName)||t.localName.startsWith(Ro)||t.hasAttribute(Ki)||t.getAttribute("aria-hidden")==="true"||t instanceof HTMLElement&&t.isContentEditable||!(t.checkVisibility({visibilityProperty:!0})&&RS(t))&&getComputedStyle(t).display!=="contents"}function RS(t){return t.checkVisibility()&&(!(t instanceof SVGElement)||t.getClientRects().length>0)}function bL(t){return(t instanceof Element&&t.shadowRoot!==null?t.shadowRoot:t).childNodes}function Cn(t){let e=t.replace(/\s+/g," ").trim();return e.length>Id?`${e.slice(0,Id-1)}\u2026`:e}function IS(t){let e=new URL(t,location.href);return e.protocol!=="http:"&&e.protocol!=="https:"?e.protocol:Cn(e.origin===location.origin?e.pathname:`${e.origin}${e.pathname}`)}function yL(t){let e=o=>`[${en}="${o}"]`,n=Reflect.get(document,kS)??0;for(let o of[...document.querySelectorAll(`[${en}]`),...t.map(({element:i})=>i)]){let i=o.getAttribute(en)??"";_S.test(i)&&(n=Math.max(n,Number(i)+1))}let r=t.map(o=>{let{element:i}=o,s=i.getAttribute(en)??"",a=i.getRootNode(),l=_S.test(s)&&a.querySelector(e(s))===i&&(a===document||document.querySelector(e(s))===null)?s:String(n++);return i.setAttribute(en,l),{item:o,handle:e(l)}});return Reflect.set(document,kS,n),r}var wL="0.24.0";export{Ld as AGENTS_CHANGE_EVENT,Co as AGENTS_TAG,Dd as AGENT_CHANGE_EVENT,yd as ATTACHMENT_EVENT,fo as AgUiAgents,po as AgUiChat,Mi as AgUiClient,fd as BAR_HEIGHT_EVENT,Ji as CHART_ACTIVITY_TYPE,El as CHART_TOOL_NAME,is as CHAT_CORNERS,Nd as COMPACTION_ACTIVITY_TYPE,To as CUSTOM_AGENT_EVENT,pi as CheckpointMenu,Mo as ClientToolRegistry,Nc as ConnectionLostError,xe as DEFAULT_UI_STRINGS,md as DOCK_WIDTH_EVENT,Dn as ELEMENT_TAG,_d as FEEDBACK_EVENT,zd as INBOX_CHANGE_EVENT,kd as INVALIDATE_CUSTOM_NAME,Td as INVALIDATE_EVENT,Od as LOAD_CAPABILITY_TOOL,pd as MAXIMIZE_EVENT,zN as MAX_QUOTE_CHARS,nP as MAX_SUGGESTIONS,rP as MAX_SUGGESTION_CHARS,Ar as MAX_TOOL_ROUNDS,Un as MESSAGE_ACTIONS,dt as MESSAGE_ROLE,Hd as OPEN_EDITOR_EVENT,Ir as OPEN_THREAD_EVENT,Uo as PAGE_ACTIONS,en as PAGE_MAP_HANDLE_ATTRIBUTE,Ki as PAGE_MAP_IGNORE_ATTRIBUTE,Rd as PAGE_MAP_LIMITS,wd as RUN_FINISHED_EVENT,br as RemoteConversationStore,fi as RunIndex,bd as STATE_EVENT,hd as SUBMIT_EVENT,Sd as SUGGESTIONS_ACTIVITY_TYPE,et as SessionStorageStore,Ud as TABS_EVENT,vd as THEME_EVENT,Pd as THREADS_CHANGE_EVENT,xd as THREAD_EVENT,Ed as THREAD_TITLE_EVENT,qi as TOGGLE_EVENT,ie as TOOL_CALL_STATUS,tn as TOOL_DISPLAY,nn as TOOL_GROUP_DISPLAY,ut as TOOL_OUTCOME,yi as ToolCallCard,gd as UNREAD_EVENT,wL as VERSION,So as X_CONFIRM_KEY,_o as X_DESTRUCTIVE_KEY,ko as X_NAVIGATES_KEY,Ke as X_SUMMARY_KEY,Ad as X_SUMMARY_TEMPLATE_KEY,Op as asQuote,Kp as attachMessageActions,Mp as attachQuoteOffer,to as chartSpecFrom,JP as clickElement,Yd as createChatSurfaceTools,Rf as createHttpAgent,du as createPageActionTools,uu as createPageMapContext,hu as createPageStateTools,fu as createRouteTools,KP as defineAgents,jP as defineChat,XP as fillField,Fk as flash,su as focusWithFlash,iu as highlightThenClick,rg as isChatCorner,Ap as isDestructive,wl as isNavigates,yp as mergeUiStrings,dc as messageActionBar,Pp as messageAttachments,lL as pageMapFrom,Ep as parseToolCatalog,ls as prefersReducedMotion,QP as pressButton,au as pressThenClick,cn as prettifyToolName,ui as quotableSelection,hi as relativeTime,di as renderChart,Ni as renderMarkdown,Oi as renderSuggestionChips,_p as requestApproval,kp as requestConfirmation,wp as requestQuestion,pu as resolvePageMapHandle,on as scrollIntoCenterView,eL as selectControl,lu as selectOption,nL as setControlValue,Lo as setNativeChecked,$n as setNativeValue,nu as showHighlightOverlay,V_ as suggestionPrompts,tL as toggleCheckbox,cu as toggleControl,mi as toolStatusFromOutcome,Np as transcribeAudio,ou as typeInto,Ip as uploadAttachment};
/*! Bundled license information:

fast-json-patch/module/helpers.mjs:
  (*!
   * https://github.com/Starcounter-Jack/JSON-Patch
   * (c) 2017-2022 Joachim Wester
   * MIT licensed
   *)

fast-json-patch/module/duplex.mjs:
  (*!
   * https://github.com/Starcounter-Jack/JSON-Patch
   * (c) 2017-2021 Joachim Wester
   * MIT license
   *)

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
