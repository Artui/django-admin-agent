var ZS=Object.defineProperty;var sd=(t,e)=>{for(var n in e)ZS(t,n,{get:e[n],enumerable:!0})};var tm=`
.connector-status,
.connector-state {
  font-weight: 500;
}

.skill-row[data-status="auth"] .connector-status,
.skill-row[data-status="changed"] .connector-status,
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
`;var _t="agents-web-components",Ln="ag-ui-chat",ad="ag-ui-submit",$i="ag-ui-toggle",ld="ag-ui-maximize",cd="ag-ui-bar-height",dd="ag-ui-dock-width",ud="ag-ui-unread",hd="ag-ui-theme",pd="ag-ui-state",fd="ag-ui-attachments",md="ag-ui-run-finished",gd="ag-ui-thread",vd="ag-ui-thread-title",bo="ag-ui-custom",bd="ag-ui-invalidate",yd="ag-ui-feedback",wd="suggestions",Ed="ag_ui.invalidate",nm="ag_ui.skills_changed",rm="ag_ui.subagent",Ie={STARTED:"started",TOOL_CALL:"tool_call",TOOL_RESULT:"tool_result",FINISHED:"finished",FAILED:"failed",BACKGROUNDED:"backgrounded",STEERED:"steered",QUESTION:"question",ANSWERED:"answered",CANCEL_REQUESTED:"cancel_requested",RETRIED:"retried",CANCELLED:"cancelled",UNFINISHED:"unfinished"},om=new Map([["cancelled",Ie.CANCELLED],["unfinished",Ie.UNFINISHED]]),ct={USER:"user",ASSISTANT:"assistant"},yo="x-destructive",wo="x-confirm",Ze="x-summary",xd="x-summary-template",Eo="x-navigates",xo="read_page",Ui="page_map",Jt="data-agent-handle",Hi="data-agent-ignore",To="ag-ui-",Td={headings:30,landmarks:20,tabs:30,fields:50,buttons:50,links:50,tables:10,dialogs:5},_d=80,im=20,sm="place",kr=10,zn={COPY:"copy",RETRY:"retry",FEEDBACK:"feedback"},ie={PENDING:"pending",DEFERRED:"deferred",DONE:"done",ERROR:"error",DECLINED:"declined",INTERRUPTED:"interrupted"},dt={SUCCESS:"success",FAILED:"failed",DENIED:"denied",INTERRUPTED:"interrupted"},ft={UPLOADING:"uploading",READY:"ready",ERROR:"error"},Sd=10*1024*1024,Qt={GROUPED:"grouped",INLINE:"inline",MINIMAL:"minimal",COMPACT:"compact",FULL:"full"},en={INLINE:"inline",MINIMAL:"minimal",COMPACT:"compact",FULL:"full"},kd="compaction",Ad="load_capability",am='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19.5V5m-6.5 6.5L12 5l6.5 6.5"/></svg>',lm='<svg class="glyph glyph--solid" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5"/></svg>',cm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 8.5V15a5 5 0 0 1-10 0V7a3 3 0 0 1 6 0v7.5a1 1 0 0 1-2 0V8.5"/></svg>',dm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3z"/><path d="M5 11v1a7 7 0 0 0 14 0v-1"/><path d="M12 19v3"/></svg>',um='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',hm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>',pm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5c2 0 3.7.7 5.1 1.7M21.5 12s-3.5 6.5-9.5 6.5c-2 0-3.7-.7-5.1-1.7"/><path d="M4 20 20 4"/></svg>',fm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',mm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',Fi='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 10l6-6M15 4h5v5M10 14l-6 6M4 15v5h5"/></svg>',gm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4l-6 6M14 5v5h5M4 20l6-6M5 14h5v5"/></svg>',vm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M15 4v16"/><path d="M8 9.5l2.5 2.5L8 14.5"/></svg>',bm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16"/><path d="M16 9.5L13.5 12l2.5 2.5"/></svg>',_o='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>',ym='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14.5l6-6 6 6"/></svg>',wm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>',Em='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>',xm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V13"/><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-3.5 1 1-3.5z"/></svg>',Tm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12A8.5 8.5 0 1 0 6 6L3.5 8.5"/><path d="M3.5 4v4.5H8"/><path d="M12 7.5V12l3 2"/></svg>',_m='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h10l4 4v12H5z"/><path d="M9 12h6M9 16h4"/></svg>',Sm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3v5M15 3v5"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v4"/></svg>',Rd='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2.5M9 3h6"/></svg>',km='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',Ar='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',Am='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',Rm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-5 4z"/></svg>',Im='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>',Cm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 4v4h-4"/></svg>',Nm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v10H4V10z"/><path d="M7 10l4.5-7a2 2 0 0 1 3.4 2L13.5 9H19a2 2 0 0 1 2 2.3l-1.1 6.4A2 2 0 0 1 17.9 20H7"/></svg>',Om='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 14V4h3v10z"/><path d="M17 14l-4.5 7a2 2 0 0 1-3.4-2l1.4-4H5a2 2 0 0 1-2-2.3l1.1-6.4A2 2 0 0 1 6.1 4H17"/></svg>',Mm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',Pm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="M4.5 17.5 9 13.5l3.5 3 3-2.5 4.5 4"/></svg>',Lm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><rect class="glyph--solid" x="7.5" y="13.5" width="9" height="4.5" rx="1"/></svg>',zm='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M8.5 13.5h7M8.5 17h4.5"/></svg>',Gi="chart",Dt={ENQUEUED_MESSAGES:"pydantic_ai_enqueued_messages",COMPACTION:"pydantic_ai_compaction",TOOL_AVAILABILITY_DELTA:"pydantic_ai_tool_availability_delta",MODEL_SETTINGS_DELTA:"pydantic_ai_model_settings_delta",CAPABILITY_LOAD_DELTA:"pydantic_ai_capability_load_delta",MCP_APPS:"mcp-apps"},tn=24,Dm=150,$m=2147483001,Bi=5e3,mt=8;var Id="ag-ui-threads-change";var Rr="ag-ui-open-thread",So="ag-ui-agents",Cd="ag-ui-agents-change",Nd="ag-ui-inbox-change",Od="ag-ui-agent-change",Md="ag-ui-tabs",Pd=`${_t}.open-threads`;var Um='<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>';var Ld="ag-ui-open-editor";var Hm="ag_ui.connectors_changed",Fm="ag_ui.connector_authorized";function Fe(t,e,n){let r=document.createElement("button");r.type="button",r.className=`header-btn header-btn--${t}`,r.setAttribute("part",`header-button ${t}-button`),r.title=e,r.setAttribute("aria-label",e);let o=document.createElement("slot");return o.name=`icon-${t}`,o.innerHTML=n,r.append(o),r}var zd="ag-ui-connector",Dd="popup,width=520,height=680",WS=500,Vi=class{#e;#t=null;#n=null;#r=0;#o=new Map;#i=new Map;#s=null;#a=null;#l=Promise.resolve();constructor(e){this.#e=e}get isOpen(){return this.#t!==null}get atRoot(){return this.#n==="list"}open(e){this.reset(),this.#t=new Zi(e,(n,r)=>this.#e.request(n,r)),this.#m()}alwaysAllow(e,n,r){let o=new Zi(e,(s,a)=>this.#e.request(s,a)),i=this.#l.then(()=>o.alwaysAllow(n,r));return this.#l=i.catch(()=>{}),i.then(s=>(s.kind==="saved"&&this.refresh(),s))}reset(){this.#p(null),this.#t=null,this.#o.clear()}back(){this.#n==="list"?this.#e.onClose():this.#m()}refresh(){this.#n==="list"&&this.#m()}get#c(){return this.#e.strings()}get#d(){return this.#t}#p(e){this.#r+=1,this.#n=e,this.#s!==null&&(window.removeEventListener("message",this.#R),this.#q(this.#s),this.#s=null)}#h(e,n){let r=this.#r;e.then(o=>{r===this.#r&&n(o)})}#g(e){return e.error??this.#c.connectorSaveFailed}#u(e){return this.#d.test(e.id).then(n=>(this.#o.set(e.id,n),n))}#m(e=""){this.#p("list"),this.#h(this.#d.available(),n=>{let r=this.#c;if(!n.ok){let s=B("p","skill-editor-unavailable",r.connectorsUnavailable);s.setAttribute("role","alert"),this.#e.view.show({title:r.connectors,body:[s]});return}let o=Fe("new-connector",r.connectorAdd,Ar);o.addEventListener("click",()=>this.#$()),this.#i.clear();let i=B("div","skill-rows");i.setAttribute("part","connector-rows");for(let s of n.value){let a=$d(s)?this.#E(s):this.#y(s);this.#i.set(s.id,a),i.append(a)}this.#e.view.show(n.value.length===0?{title:r.connectors,actions:[o],body:[this.#b()]}:{title:r.connectors,sub:String(n.value.length),actions:[o],body:[i],footer:[this.#v("skill-editor-btn skill-editor-btn--block")]}),this.#e.view.announce(e);for(let s of n.value)$d(s)||s.enabled&&s.authorized&&!this.#o.has(s.id)&&this.#h(this.#u(s),()=>{let a=this.#y(s);this.#i.get(s.id).replaceWith(a),this.#i.set(s.id,a)})})}#v(e){let n=Ye(e,this.#c.connectorAdd);return n.addEventListener("click",()=>this.#$()),n}#b(){let e=this.#c,n=B("div","skill-empty");return n.setAttribute("part","connector-empty"),n.append(B("h3","",e.connectorNone),B("p","",e.connectorNoneBody),this.#v("skill-editor-btn skill-editor-btn--primary")),n}#x(e){let n=this.#c,r=this.#o.get(e.id);if(!e.enabled)return["off",n.connectorOff];if(!e.authorized)return["auth",n.connectorNeedsAuth];if(r?.kind==="refused")return["refused",n.connectorRefused,r.reason];if(r?.kind==="unreachable")return["unreachable",n.connectorUnreachable];if(r!==void 0&&Gm(e,r))return["changed",n.connectorChanged];let o=r===void 0?e.approvedTools.length:r.tools.length;return["connected",ht(n.connectorConnected,{on:e.allowedTools.length,count:o})]}#y(e){let n=this.#c,[r,o,i]=this.#x(e),s=B("div",r==="off"?"skill-row skill-row--off":"skill-row");s.setAttribute("part","connector-row"),s.dataset.status=r;let a=Ye("skill-row-open",""),c=B("span","skill-row-line");c.append(B("span","skill-row-name",e.name));let l=B("span","skill-row-meta"),d=B("span","connector-status",o);d.setAttribute("part","connector-status"),l.append(d),a.append(c,B("span","skill-row-desc",e.host),l),i!==void 0&&a.append(B("span","connector-reason",i)),a.addEventListener("click",()=>this.#H(e)),s.append(a);let h={auth:[n.connectorConnect,()=>this.#C(e)],changed:[n.connectorReview,()=>this.#H(e)],off:[n.connectorTurnOn,()=>this.#z(e,!0)]}[r];if(h!==void 0){let m=Ye("skill-editor-btn skill-editor-btn--ghost",h[0]);m.setAttribute("part","connector-action"),m.addEventListener("click",h[1]),s.append(m)}return s}#E(e){let[n,r,o]=this.#f(e),i=B("div",e.enabled?"skill-row":"skill-row skill-row--off");i.setAttribute("part","connector-row"),i.dataset.status=n,i.dataset.readOnly="",i.dataset.enabled=String(e.enabled);let s=Ye("skill-row-open",""),a=B("span","skill-row-line");a.append(B("span","skill-row-name",e.name));let c=this.#k("span","skill-row-meta",e,r);if(s.append(a,B("span","skill-row-desc",e.host),c),s.addEventListener("click",()=>this.#A(e)),i.append(s),o!==void 0){let l=Ye("skill-editor-btn skill-editor-btn--ghost",o[0]);l.setAttribute("part","connector-action"),l.addEventListener("click",o[1]),i.append(l)}return i}#k(e,n,r,o){let i=this.#c,s=B(e,n),a=B("span","connector-state",r.enabled?i.connectorOn:i.connectorOff);a.setAttribute("part","connector-state");let c=B("span","connector-status",o);return c.setAttribute("part","connector-status"),s.append(a,c),s}#f(e){let n=this.#c;return e.sharedCredential?e.authorized?["team",n.connectorTeamConnected]:["team-missing",n.connectorTeamNotConnected]:e.authorized?["connected",n.connectorMemberConnected,[n.connectorSignOut,()=>this.#_(e)]]:["auth",n.connectorNeedsAuth,[n.connectorConnect,()=>this.#C(e)]]}#_(e){this.#h(this.#d.signOut(e.id),n=>{n.ok?this.#m(ht(this.#c.connectorSignedOut,e)):this.#e.view.announce(this.#g(n))})}#A(e,n=""){this.#p("detail");let r=this.#c,[o,i,s]=this.#f(e),a=this.#k("p","connector-detail-status",e,i);a.setAttribute("part","connector-detail-status"),a.dataset.status=o;let c=[B("p","connector-url",e.host),a];if(e.tools.length===0)c.push($t(r.connectorReadOnlyNoTools));else{c.push($t(r.connectorReadOnlyNotice));let d=B("div","connector-tools-head");d.append(B("span","connector-count",r.connectorReadOnlyTools)),c.push(d);let u=B("div","connector-tools");u.setAttribute("part","connector-tools");for(let h of e.tools){let m=B("div","connector-tool");m.setAttribute("part","connector-tool"),m.append(B("code","connector-tool-name",h)),u.append(m)}c.push(u)}let l=[];if(s!==void 0){let d=Ye("skill-editor-btn skill-editor-btn--primary",s[0]);d.setAttribute("part","connector-action"),d.addEventListener("click",s[1]),l.push(B("span","skill-editor-grow"),d)}this.#e.view.show({title:e.name,body:c,footer:l}),this.#e.view.announce(n)}#z(e,n){let r=this.#c;this.#h(this.#d.setEnabled(e.id,n),o=>{o.ok?this.#m(n?"":ht(r.connectorIsOff,e)):this.#e.view.announce(this.#g(o))})}#$(){this.#p("add");let e=this.#c,n=qS(this.#e.presets()),r=B("form","skill-form connector-form");r.setAttribute("part","connector-form"),r.noValidate=!0;let o=ko("text"),i=ko("url");i.spellcheck=!1,i.placeholder=e.connectorUrlPlaceholder;let s=ko("password");s.autocomplete="off";let a=ji("name",e.connectorName,o,e.connectorNameHint),c=ji("url",e.connectorUrl,i,e.connectorUrlHint),l=ji("token",e.connectorToken,s,e.connectorTokenHint);l.wrap.hidden=!0;let d=ko("checkbox");d.id="connector-field-shared";let u=B("label","skill-switch connector-shared");u.setAttribute("part","connector-shared"),u.htmlFor=d.id;let h=B("span","");h.append(B("b","",e.connectorShared),B("small","",e.connectorSharedHint)),u.append(h,d);let m=B("div","skill-form-error");m.setAttribute("role","alert"),m.hidden=!0;let f=Ye("skill-editor-btn skill-editor-btn--primary",e.connectorSaveConnect);f.addEventListener("click",()=>r.requestSubmit());let p;if(n.length>0){let x=document.createElement("select");for(let[P,H]of[["",e.connectorCustom],...n.map((y,E)=>[String(E),y.name])]){let y=B("option","",H);y.value=P,x.append(y)}x.addEventListener("change",()=>{p=x.value===""?void 0:n[Number(x.value)],o.value=p?.name??"",i.value=p?.url??"",i.readOnly=p!==void 0,c.hint.textContent=p===void 0?e.connectorUrlHint:e.connectorUrlLocked,l.wrap.hidden=p?.token!==!0,f.textContent=p?.token===!0?e.connectorSaveTest:e.connectorSaveConnect}),r.append(ji("preset",e.connectorStartFrom,x,e.connectorPresetHint).wrap)}let v=$t(e.connectorAddNotice);r.append(a.wrap,c.wrap,l.wrap,u,v,m),r.addEventListener("submit",x=>{x.preventDefault();let P=[a,c,...p?.token===!0?[l]:[]].filter(E=>E.control.value.trim()==="");for(let E of[a,c,l])E.say(P.includes(E)?e.connectorRequired:null);if(m.hidden=!0,P.length>0)return;let H=p?.token===!0?s.value.trim():null,y=H===null?window.open("",zd,Dd):null;this.#h(this.#d.create(o.value.trim(),i.value.trim(),d.checked),E=>{if(!E.ok){y?.close();let S=new Map([["name",a],["url",c]]).get(E.field??""),b=this.#g(E);S===void 0?(m.textContent=b,m.hidden=!1):S.say(b);return}H===null?this.#I(E.value,y,!0):this.#U(E.value,H)})});let A=Ye("skill-editor-btn skill-editor-btn--ghost",e.connectorCancel);A.addEventListener("click",()=>this.#m()),this.#e.view.show({title:e.connectorAdd,body:[r],footer:[B("span","skill-editor-grow"),A,f]})}#U(e,n){this.#h(this.#d.authorize(e.id,n),r=>{r.ok?this.#H({...e,authorized:!0}):this.#H(e,this.#g(r))})}#C(e){this.#I(e,window.open(this.#d.authorizeUrl(e.id),zd,Dd))}#I(e,n,r=!1){this.#p("waiting");let o=this.#c;r&&n!==null&&(n.location.href=this.#d.authorizeUrl(e.id)),this.#s={entry:e,popup:n,timer:void 0},window.addEventListener("message",this.#R),this.#ke();let i=B("div","connector-wait");i.setAttribute("part","connector-wait");let s=B("div","connector-spinner");s.setAttribute("role","progressbar"),s.setAttribute("aria-label",ht(o.connectorWaiting,e));let a=$t(o.connectorBlocked);a.setAttribute("role","alert"),a.hidden=n!==null;let c=Ye("skill-editor-btn",o.connectorOpenAgain);c.addEventListener("click",()=>{let u=this.#s;u.popup=window.open(this.#d.authorizeUrl(e.id),zd,Dd),a.textContent=o.connectorBlocked,a.hidden=u.popup!==null,this.#ke()});let l=Ye("skill-editor-btn skill-editor-btn--ghost",o.connectorCancel);l.addEventListener("click",()=>this.#m());let d=B("div","connector-wait-actions");d.append(c,l),i.append(s,B("h3","",ht(o.connectorWaiting,e)),B("p","",o.connectorWaitingBody),B("p","connector-url",e.host),a,d),this.#a=a,this.#e.view.show({title:ht(o.connectorConnectTitle,e),body:[i]})}#R=e=>{let n=this.#s,r=typeof e.data=="object"&&e.data!==null?e.data:{};if(e.origin!==this.#d.origin||e.source!==n.popup||n.popup===null||r.type!==Fm||r.id!==n.entry.id)return;if(r.ok===!0){this.#M({...n.entry,authorized:!0});return}let o=this.#a;o.textContent=ht(this.#c.connectorNotConnected,n.entry),o.hidden=!1};#M(e){if($d(e)){this.#A(e,ht(this.#c.connectorMemberSignedIn,e));return}this.#o.delete(e.id),this.#H(e,ht(this.#c.connectorSignedIn,e))}#ke(){let e=this.#s;this.#q(e);let n=e.popup;n!==null&&(e.timer=setInterval(()=>{n.closed&&(this.#q(e),window.addEventListener("focus",this.#B),this.#B())},WS))}#q(e){clearInterval(e.timer),window.removeEventListener("focus",this.#B)}#B=()=>{let{id:e}=this.#s.entry;this.#h(this.#d.available(),n=>{let r=n.ok?n.value.find(o=>o.id===e):void 0;r?.authorized===!0&&this.#M(r)})};#H(e,n=""){this.#p("detail");let r=this.#o.get(e.id);this.#Y(e,r),this.#e.view.announce(n),r===void 0&&e.enabled&&e.authorized&&this.#h(this.#u(e),o=>{this.#Y(e,o),this.#e.view.announce(n)})}#Y(e,n){let r=this.#c,o=[B("p","connector-url",e.url)],i=[],s=Ye("skill-editor-btn skill-editor-btn--danger",r.connectorRemove);s.addEventListener("click",()=>{this.#h(this.#d.remove(e.id),c=>{c.ok?(this.#o.delete(e.id),this.#m(ht(r.connectorRemoved,e))):this.#e.view.announce(this.#g(c))})});let a=Ye("skill-editor-btn skill-editor-btn--ghost",e.enabled?r.connectorTurnOff:r.connectorTurnOn);if(a.addEventListener("click",()=>this.#z(e,!e.enabled)),i.push(s,a),e.authorized){if(e.enabled){let c=Ye("skill-editor-btn skill-editor-btn--ghost",r.connectorTestAgain);c.addEventListener("click",()=>{this.#o.delete(e.id),this.#H(e)}),i.push(c,B("span","skill-editor-grow")),n===void 0?o.push($t(r.connectorTesting)):n.kind==="refused"?o.push($t(n.reason,"connector-notice connector-reason")):n.kind==="unreachable"?o.push($t(r.connectorUnreachableBody)):i.push(this.#ye(e,n,o))}}else{let c=Ye("skill-editor-btn skill-editor-btn--primary",r.connectorConnect);c.addEventListener("click",()=>this.#C(e)),o.push($t(ht(r.connectorNeedsAuthBody,e))),i.push(B("span","skill-editor-grow"),c)}this.#e.view.show({title:e.name,body:o,footer:i})}#ye(e,n,r){let o=this.#c,i=new Map;for(let f of n.tools){let p=f.status!=="new"&&e.allowedTools.includes(f.name),v=p&&e.alwaysAllowedTools.includes(f.name)&&f.canAlwaysAllow;i.set(f.name,{on:p,always:v})}let s=B("span","connector-count"),a=()=>{let f=[...i.values()].filter(p=>p.on).length;s.textContent=ht(o.connectorToolsOn,{on:f,count:n.tools.length})},c=Gm(e,n);c&&r.push($t(o.connectorChangedNotice));let l=n.tools.some(f=>!f.canAlwaysAllow);r.push($t(l?o.connectorAlwaysForbidden:o.connectorAskNotice));let d=B("div","connector-tools");d.setAttribute("part","connector-tools");let u=[];for(let f of n.tools){let[p,v]=this.#F(f,i.get(f.name),a);d.append(p),u.push(v)}for(let f of n.removed){let p=B("div","connector-tool connector-tool--removed");p.setAttribute("part","connector-tool"),p.append(B("code","connector-tool-name",f),Bm(o.connectorToolRemoved),B("span","connector-tool-desc",o.connectorToolRemovedBody)),d.append(p)}let h=B("div","connector-tools-head");if(n.tools.length>0){let f=Ye("skill-editor-btn skill-editor-btn--ghost",o.connectorTurnAllOn);f.addEventListener("click",()=>{for(let p of u)p()}),h.append(s,f)}else h.append(B("span","connector-count",o.connectorNoTools));a(),r.push(h,d);let m=Ye("skill-editor-btn skill-editor-btn--primary",c?o.connectorApproveChanges:o.connectorSave);return m.addEventListener("click",()=>{let f=n.tools.map(p=>{let v=i.get(p.name);return{name:p.name,schemaHash:p.schemaHash,allowed:v.on,alwaysAllowed:v.on&&v.always}});this.#h(this.#d.update(e.id,{name:e.name,tools:f}),p=>{p.ok?(this.#o.delete(e.id),this.#m(ht(o.connectorSaved,e))):this.#e.view.announce(this.#g(p))})}),m}#F(e,n,r){let o=this.#c,i=B("div","connector-tool");i.setAttribute("part","connector-tool"),i.dataset.status=e.status;let s=B("label","skill-switch"),a=B("span","");a.append(B("b","connector-tool-name",e.name)),a.append(B("small","",e.description));let c=ko("checkbox");if(c.checked=n.on,c.setAttribute("aria-label",ht(o.connectorToolInRun,e)),s.append(a,c),i.append(s),e.status!=="approved"){let u=e.status==="new"?o.connectorToolNew:o.connectorToolChanged;i.append(Bm(u))}let l=B("div","connector-ask");if(l.append(B("span","",o.connectorOnEachCall)),e.canAlwaysAllow){let u=B("span","connector-seg");u.setAttribute("part","connector-seg"),u.setAttribute("role","group"),u.setAttribute("aria-label",o.connectorOnEachCall);let h=Ye("connector-seg-btn",o.connectorAsk),m=Ye("connector-seg-btn",o.connectorAlwaysAllow),f=()=>{h.setAttribute("aria-pressed",String(!n.always)),m.setAttribute("aria-pressed",String(n.always))};for(let[p,v]of[[h,!1],[m,!0]])p.addEventListener("click",()=>{n.always=v,f()});f(),u.append(h,m),l.append(u)}else l.append(B("span","connector-locked",o.connectorAsksEveryTime));i.append(l);let d=()=>{n.on=c.checked,l.hidden=!n.on,i.classList.toggle("connector-tool--off",!n.on),r()};return c.addEventListener("change",d),l.hidden=!n.on,i.classList.toggle("connector-tool--off",!n.on),[i,()=>{c.checked=!0,d()}]}};function $d(t){return t.editable===!1}function Gm(t,e){return t.approvedTools.length>0&&(e.removed.length>0||e.tools.some(n=>n.status!=="approved"))}function ht(t,e){let n=e;return t.replace(/\{(\w+)\}/g,(r,o)=>o in n?String(n[o]):r)}function B(t,e,n=""){let r=document.createElement(t);return e!==""&&(r.className=e),r.textContent=n,r}function $t(t,e="connector-notice"){let n=B("p",e,t);return n.setAttribute("part","connector-notice"),n}function Bm(t){let e=B("span","connector-tag",t);return e.setAttribute("part","connector-tag"),e}function Ye(t,e){let n=B("button",t,e);return n.type="button",n}function ko(t){let e=document.createElement("input");return e.type=t,e}function ji(t,e,n,r){let o=B("div","skill-field");o.dataset.field=t;let i=B("label","skill-field-label",e);n.id=`connector-field-${t}`,i.htmlFor=n.id;let s=B("div","skill-field-error");s.setAttribute("role","alert"),s.hidden=!0;let a=B("div","skill-field-hint",r);return o.append(i,n,s,a),{wrap:o,control:n,hint:a,say(c){s.textContent=c??"",s.hidden=c===null,o.classList.toggle("skill-field--bad",c!==null)}}}function qS(t){let e;try{e=JSON.parse(t??"[]")}catch{return[]}return(Array.isArray(e)?e:[]).flatMap(n=>{let{name:r,url:o,token:i}=n??{};return typeof r=="string"&&typeof o=="string"?[{name:r,url:o,token:i===!0}]:[]})}var YS={"Content-Type":"application/json"},Zi=class{#e;#t;origin;constructor(e,n){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n,this.origin=new URL(this.#e,document.baseURI).origin}authorizeUrl(e){return`${this.#n(e)}authorize/`}list(){return this.#o(this.#e,{method:"GET"},e=>jm(e,Hd))}available(){return this.#o(`${this.#e}available/`,{method:"GET"},e=>jm(e,KS))}create(e,n,r){let o=r?{name:e,url:n,sharedCredential:r}:{name:e,url:n};return this.#r(this.#e,"POST",o,Ud)}signOut(e){return this.#o(this.authorizeUrl(e),{method:"DELETE"},()=>null,!0)}update(e,n){return this.#r(this.#n(e),"PUT",n,Ud)}async alwaysAllow(e,n){let r=await this.list(),o=r.ok?r.value.find(a=>a.id===e):void 0;if(o===void 0||!o.allowedTools.includes(n)||!o.approvedTools.some(a=>a.name===n))return{kind:"failed"};let i=o.approvedTools.map(({name:a,schemaHash:c})=>({name:a,schemaHash:c,allowed:o.allowedTools.includes(a),alwaysAllowed:a===n||o.alwaysAllowedTools.includes(a)})),s=await this.update(e,{name:o.name,tools:i});return s.ok?{kind:"saved"}:s.status===403&&s.error!==null?{kind:"forbidden",rule:s.error}:{kind:"failed"}}setEnabled(e,n){return this.#r(this.#n(e),"PATCH",{enabled:n},Ud)}remove(e){return this.#o(this.#n(e),{method:"DELETE"},()=>null,!0)}authorize(e,n){return this.#r(this.authorizeUrl(e),"POST",{token:n},()=>null,!0)}async test(e){let n=await this.#r(`${this.#n(e)}test/`,"POST",{},XS);return n.ok?n.value:n.status===422?{kind:"refused",reason:n.error??""}:{kind:"unreachable"}}#n(e){return`${this.#e}${encodeURIComponent(e)}/`}#r(e,n,r,o,i=!1){let s={method:n,headers:YS,body:JSON.stringify(r)};return this.#o(e,s,o,i)}async#o(e,n,r,o=!1){let i;try{i=await this.#t(e,n)}catch{return{ok:!1,status:0,error:null,field:null}}let s=await i.json().catch(()=>null);if(!i.ok){let{error:c,field:l}=s??{};return{ok:!1,status:i.status,error:typeof c=="string"?c:null,field:typeof l=="string"?l:null}}let a=r(s);return a===null&&!o?{ok:!1,status:i.status,error:null,field:null}:{ok:!0,value:a}}};function Wi(t){return Array.isArray(t)?t.filter(e=>typeof e=="string"):[]}function jm(t,e){let n=t?.connectors;return Array.isArray(n)?n.flatMap(e):null}function KS(t){let e=t??{};if(e.editable!==!1)return Hd(t);let{id:n,name:r}=e;return typeof n!="string"||typeof r!="string"?[]:[{id:n,name:r,host:typeof e.host=="string"?e.host:"",enabled:e.enabled!==!1,editable:!1,sharedCredential:e.sharedCredential===!0,authorized:e.authorized===!0,tools:Wi(e.tools)}]}function Hd(t){let e=t??{},{id:n,name:r,url:o}=e;if(typeof n!="string"||typeof r!="string"||typeof o!="string")return[];let i=Array.isArray(e.approvedTools)?e.approvedTools:[];return[{id:n,name:r,url:o,host:typeof e.host=="string"?e.host:"",enabled:e.enabled!==!1,authorized:e.authorized===!0,sharedCredential:e.sharedCredential===!0,allowedTools:Wi(e.allowedTools),approvedTools:i.flatMap(s=>{let{name:a,schemaHash:c}=s??{};return typeof a=="string"&&typeof c=="string"?[{name:a,schemaHash:c}]:[]}),alwaysAllowedTools:Wi(e.alwaysAllowedTools)}]}function Ud(t){return Hd(t)[0]??null}function XS(t){let{tools:e,removed:n}=t??{};return Array.isArray(e)?{kind:"tools",tools:e.flatMap(r=>{let o=r??{},{name:i,schemaHash:s,status:a}=o;return typeof i!="string"||typeof s!="string"?[]:[{name:i,schemaHash:s,description:typeof o.description=="string"?o.description:"",status:a==="approved"||a==="changed"?a:"new",allowed:o.allowed===!0,alwaysAllowed:o.alwaysAllowed===!0,canAlwaysAllow:o.canAlwaysAllow===!0}]}),removed:Wi(n)}:null}var JS=/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;function F(t,e){return t.replace(JS,(n,r)=>Object.hasOwn(e,r)?String(e[r]):n)}var QS=/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;function Vm(t,e){let n=[];return{text:t.replace(QS,(o,i)=>{let s=e[i];return s==null||s===""?(n.includes(i)||n.push(i),o):String(s)}),missing:n}}function ek(t){if(typeof t!="object"||t===null)return!1;let e=t;return typeof e.name=="string"&&typeof e.title=="string"&&(e.prompt===void 0||typeof e.prompt=="string")}function Fd(t){return Array.isArray(t)?t.filter(ek):[]}var qi=class{#e;#t=[];#n=[];#r=[];#o=new Map;#i=0;constructor(e){this.#e=e}setClientSkills(e){this.#r=e,this.#a()}init(){this.#e.menu.enableChips(this.#e.flag("data-prompt-chips")),this.#e.menu.enableSlash(this.#e.flag("data-slash-commands")),this.#n=this.#s(),this.#a()}async fetch(){let e=this.#e.element.getAttribute("data-skills-url");if(e===null)return;this.#i+=1;let n=this.#i;try{let r=await this.#e.request(e),o=Fd(await r.json());n===this.#i&&(this.#t=o,this.#a())}catch{}}forget(){this.#i+=1,this.#t=[],this.#a()}apply(e){let{input:n,hint:r}=this.#e;if(e.prompt===void 0){r.hidden=!0,n.value.startsWith("/")&&(n.value="",this.#e.autoGrow()),this.#e.send(`/${e.name}`);return}let{text:o,missing:i}=Vm(e.prompt,this.#e.context());if(i.length>0){r.textContent=F(this.#e.strings().skillNeeds,{title:e.title,fields:i.join(", ")}),r.hidden=!1,n.value=o,this.#e.autoGrow(),n.focus(),this.#l(o);return}if(r.hidden=!0,n.value=o,this.#e.autoGrow(),e.sendImmediately===!1){n.focus();return}this.#e.submit()}#s(){return Fd(this.#e.readJsonAttribute("data-skills"))}title(e){return this.#o.get(e)?.title}#a(){this.#o.clear();for(let e of[...this.#t,...this.#n,...this.#r])this.#o.set(e.name,e);this.#e.menu.setSkills([...this.#o.values()])}#l(e){let n=e.indexOf("{");this.#e.input.setSelectionRange(n,e.indexOf("}",n)+1)}};function Gd(t){if(typeof t!="object"||t===null)return null;let e=t,{id:n,name:r,description:o,body:i,userInvocable:s,modelInvocable:a,enabled:c}=e;if(typeof n!="string"||typeof r!="string"||typeof o!="string"||typeof i!="string"||typeof s!="boolean"||typeof a!="boolean"||typeof c!="boolean")return null;let{scope:l}=e;return{id:n,name:r,description:o,body:i,userInvocable:s,modelInvocable:a,enabled:c,...typeof l=="string"&&l!==""?{scope:l}:{}}}var Yi=class{#e;#t;constructor(e,n){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n}list(){return this.#o(this.#e,{method:"GET"},e=>{let n=e?.skills;return Array.isArray(n)?n.map(Gd).filter(r=>r!==null):null})}create(e){return this.#r(this.#e,"POST",e)}update(e,n){return this.#r(this.#n(e),"PUT",n)}setEnabled(e,n){return this.#r(this.#n(e),"PATCH",{enabled:n})}#n(e){return`${this.#e}${encodeURIComponent(e)}/`}#r(e,n,r){let o={method:n,headers:{"Content-Type":"application/json"},body:JSON.stringify(r)};return this.#o(e,o,Gd)}async#o(e,n,r){let o;try{o=await this.#t(e,n)}catch{return{ok:!1,status:0,message:null,field:null}}let i=await o.json().catch(()=>null);if(o.ok){let l=r(i);if(l!==null)return{ok:!0,value:l}}let s=typeof i=="object"&&i!==null?i:{},{error:a,field:c}=s;return{ok:!1,status:o.status,message:typeof a=="string"?a:null,field:typeof c=="string"?c:null}}};var Ki=["top-left","top-right","bottom-left","bottom-right"];function Zm(t){return Ki.includes(t)}function Bd(t){return[{name:"read_chat_surface",description:"Describe the chat panel you are speaking from: its placement, whether it is collapsed, whether it can be moved, and the box it occupies. Read this before moving or minimising yourself, since a full-screen panel has nowhere to move to. Read-only.",parameters:{type:"object",properties:{},required:[],[Ze]:"Read the chat's own position"},handler:()=>t.describeSurface()},{name:"move_chat",description:"Move your own panel to a corner, to uncover something the user needs to see. `corner` is top-left, top-right, bottom-left or bottom-right. Answers `moved: false` with a reason when the placement owns its position or the panel fills the screen; check `read_chat_surface` first, and prefer minimise_chat when there is nowhere to move to.",parameters:{type:"object",properties:{corner:{type:"string",enum:[...Ki]}},required:["corner"],[Ze]:"Move the chat out of the way"},handler:e=>{let n=String(e.corner??""),r=t.describeSurface();return Zm(n)?r.movable?{moved:t.moveTo(n,{announce:!0}),corner:n}:{moved:!1,reason:r.fullBleed?"the panel fills the screen, so there is nowhere to move it to":r.draggable===!1?"this page has turned off moving the panel":`the "${r.placement??""}" placement owns the panel's position`,suggestion:r.collapsible?"minimise_chat":null}:{moved:!1,reason:`"${n}" is not a corner; use one of ${Ki.join(", ")}`}}},{name:"minimise_chat",description:"Collapse your own panel, so the user can see the whole page. The user reopens it from where it collapsed to (a launcher, a rail, a bottom bar or the page's own control). Answers `minimised: false` when the placement has no collapsed state, which is the case for a full-page chat.",parameters:{type:"object",properties:{},required:[],[Ze]:"Minimise the chat"},handler:()=>t.describeSurface().collapsible?(t.setCollapsed(!0,{announce:!0}),{minimised:!0}):{minimised:!1,reason:"this placement has no collapsed state, so there is nothing to minimise to"}},{name:"restore_chat",description:"Open your own panel again after minimising it.",parameters:{type:"object",properties:{},required:[],[Ze]:"Restore the chat"},handler:()=>(t.setCollapsed(!1),{restored:!0})}]}var Ao=class{#e=new Map;register(e){this.#e.set(e.name,e)}has(e){return this.#e.has(e)}get(e){let n=this.#e.get(e);if(n===void 0)throw new Error(`tool "${e}" is not registered`);return n}tools(){return[...this.#e.values()].map(e=>({name:e.name,description:e.description,parameters:e.parameters}))}};var jd=new Set,Ir=class{#e;constructor(e){this.#e=e}join(){jd.add(this.#e)}leave(){jd.delete(this.#e)}static latest(){let e=null;for(let n of jd)e=n;return e}};var Wm="--ag-ui-highlight-ring-color",tk="--ag-ui-accent",Zd="--_accent",qm="#4f46e5";function Cr(t,e){let n=Yd(t,Wm);if(n!=="")return n;let r=e??Ir.latest(),o=r===null?"":Xi(r,Wm);if(o!=="")return o;let i=Yd(t,tk);if(i!=="")return i;if(r===null)return qm;let s=Xi(r,Zd);return s===""?qm:rk(r,s,t)}var nk=3,Ym=.1;function rk(t,e,n){let r=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});if(r===null)return e;let o=A=>{r.clearRect(0,0,1,1),r.fillStyle="rgb(0 0 0 / 0)",r.fillStyle=A,r.fillRect(0,0,1,1);let[x=0,P=0,H=0,y=0]=r.getImageData(0,0,1,1).data;return[x,P,H,y/255]},i=ok(n,o),s=A=>Vd(Wd(A,i),i)>=nk,c=[e,Xi(t,Zd,"light"),Xi(t,Zd,"dark")].find(A=>s(o(A)));if(c!==void 0)return c;let l=Wd(o(e),i),d=[0,0,0,1],u=[255,255,255,1],h=Vd(d,i)>Vd(u,i)?d:u,m=1;for(;!s(qd(l,h,m*Ym));)m+=1;let[f,p,v]=qd(l,h,m*Ym);return`rgb(${f}, ${p}, ${v})`}function ok(t,e){let n=[];for(let i=Km(t);i!==null;i=Km(i)){let s=e(window.getComputedStyle(i).backgroundColor);if(n.push(s),s[3]===1)break}let r=document.createElement("span");r.hidden=!0,r.style.color="Canvas",document.documentElement.appendChild(r);let o=e(window.getComputedStyle(r).color);r.remove();for(let i of n.reverse())o=Wd(i,o);return o}function Km(t){if(t.parentElement!==null)return t.parentElement;let e=t.getRootNode();return e instanceof ShadowRoot?e.host:null}function Wd(t,e){return qd(e,t,t[3])}function qd(t,e,n){let r=o=>Math.round(t[o]+(e[o]-t[o])*n);return[r(0),r(1),r(2),1]}function Xm([t,e,n]){let r=o=>{let i=o/255;return i<=.04045?i/12.92:((i+.055)/1.055)**2.4};return .2126*r(t)+.7152*r(e)+.0722*r(n)}function Vd(t,e){let[n,r]=[Xm(t),Xm(e)];return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)}function Yd(t,e){return window.getComputedStyle(t).getPropertyValue(e).trim()}function Xi(t,e,n){let r=Yd(t,e),o=t.shadowRoot;if(r===""||o===null)return r;let i=document.createElement("span");if(i.hidden=!0,n!==void 0&&(i.style.colorScheme=n),i.style.color=r,i.style.color==="")return"";o.appendChild(i);let s=window.getComputedStyle(i).color;return i.remove(),s}function Ro(t,e,n){let r=window.getComputedStyle(t).getPropertyValue(e).trim();return r===""?n:r}var ik=4;function Kd(t,e={}){let n=document.createElement("div");n.setAttribute("data-ag-ui-highlight",""),n.setAttribute("aria-hidden","true"),n.style.cssText=["position: fixed","inset: 0","pointer-events: none",`z-index: ${Ro(t,"--ag-ui-highlight-z-index",String($m))}`].join(";");let r=document.createElement("div"),o=document.createElement("div");n.className="ag-ui-highlight",r.className="ag-ui-highlight-scrim",o.className="ag-ui-highlight-ring",e.scrim===!0&&n.append(r),n.append(o);let i=e.ringWidth??Number.parseFloat(Ro(t,"--ag-ui-highlight-ring-width","3")),s=e.flowMs??Number.parseFloat(Ro(t,"--ag-ui-highlight-flow-ms","2400")),a=()=>{let d=t.getBoundingClientRect(),u=e.padding??ik,h=e.radius??Number.parseFloat(getComputedStyle(t).borderRadius),m=d.left-u,f=d.top-u,p=d.width+u*2,v=d.height+u*2;e.scrim===!0&&(r.style.cssText=["position: absolute","inset: 0",`background: ${Ro(t,"--ag-ui-highlight-scrim","rgba(15, 15, 25, 0.45)")}`,`clip-path: path(evenodd, '${lk(m,f,p,v,h+u)}')`].join(";")),o.style.cssText=["position: absolute",`left: ${m}px`,`top: ${f}px`,`width: ${p}px`,`height: ${v}px`,`border-radius: ${h+u}px`,`border: ${i}px solid transparent`,"box-sizing: border-box",ak(t,e)].join(";")};a();let c=null;e.gradient===!0&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(c=o.animate([{backgroundPosition:"100% 0"},{backgroundPosition:"-100% 0"}],{duration:s,iterations:Number.POSITIVE_INFINITY,easing:"linear"}));let l={capture:!0,passive:!0};return window.addEventListener("scroll",a,l),window.addEventListener("resize",a,l),document.body.appendChild(n),()=>{window.removeEventListener("scroll",a,l),window.removeEventListener("resize",a,l),c?.cancel(),n.remove()}}function sk(t){return t===void 0?null:CSS.supports("color",t)?t:null}function ak(t,e){let n=sk(e.color)??Cr(t,e.chat);if(e.gradient!==!0)return`border-color: ${n}`;let r=Ro(t,"--ag-ui-highlight-gradient",`linear-gradient(115deg, transparent 20%, ${n} 50%, transparent 80%)`),o="linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)";return[`background-image: ${r}`,"background-origin: border-box","background-size: 300% 100%",`-webkit-mask: ${o}`,`mask: ${o}`,"-webkit-mask-composite: xor","mask-composite: exclude","background-position: 50% 0"].join(";")}function lk(t,e,n,r,o){let i=Math.max(0,Math.min(o,n/2,r/2)),s=t+n,a=e+r,c=`M 0 0 H ${window.innerWidth} V ${window.innerHeight} H 0 Z`,l=[`M ${t+i} ${e}`,`H ${s-i}`,`A ${i} ${i} 0 0 1 ${s} ${e+i}`,`V ${a-i}`,`A ${i} ${i} 0 0 1 ${s-i} ${a}`,`H ${t+i}`,`A ${i} ${i} 0 0 1 ${t} ${a-i}`,`V ${e+i}`,`A ${i} ${i} 0 0 1 ${t+i} ${e}`,"Z"].join(" ");return`${c} ${l}`}function Ji(t,e){return Object.getOwnPropertyDescriptor(t,e).set}var ck=Ji(HTMLInputElement.prototype,"value"),dk=Ji(HTMLTextAreaElement.prototype,"value"),uk=Ji(HTMLSelectElement.prototype,"value"),hk=Ji(HTMLInputElement.prototype,"checked");function Dn(t,e){t instanceof HTMLTextAreaElement?dk.call(t,e):t instanceof HTMLSelectElement?uk.call(t,e):ck.call(t,e)}function Io(t,e){hk.call(t,e)}function Co(t){t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}))}function Nr(t){return new Promise(e=>{setTimeout(e,t)})}function Qi(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Xd(t){return t<=0||Qi()?Promise.resolve():Nr(t)}function Jm(t,e){return`0 0 0 3px color-mix(in srgb, ${Cr(t,e)} 40%, transparent)`}function Qm(t,e){let n=t.style.outline,r=t.style.outlineOffset;return t.style.outline=`2px solid ${Cr(t,e)}`,t.style.outlineOffset="2px",()=>{t.style.outline=n,t.style.outlineOffset=r}}async function Jd(t,e,n={}){let r=n.charDelayMs??35;Dn(t,""),t.dispatchEvent(new Event("input",{bubbles:!0}));for(let o of e)Dn(t,t.value+o),t.dispatchEvent(new Event("input",{bubbles:!0})),r>0&&await Nr(r);t.dispatchEvent(new Event("change",{bubbles:!0}))}function eg(t){if(typeof t.click=="function"){t.click();return}t.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0}))}async function Qd(t,e={}){let n=Qm(t,e.chat);await Nr(e.highlightMs??280),n(),eg(t)}var pk=600,fk=100;function nn(t,e={}){let n=Qi();return t.scrollIntoView({block:"center",inline:"nearest",behavior:n?"auto":"smooth"}),n?Promise.resolve():new Promise(r=>{let o,i=()=>{clearTimeout(o),document.removeEventListener("scroll",s,!0),document.removeEventListener("scrollend",i,!0),r()},s=()=>{document.removeEventListener("scroll",s,!0),clearTimeout(o),o=setTimeout(i,e.settleMs??pk)};o=setTimeout(i,fk),document.addEventListener("scroll",s,!0),document.addEventListener("scrollend",i,!0)})}var mk=1200,gk=1/3;async function tg(t,e,n){(e.focus??n)&&t.focus({preventScroll:!0});let r=e.flashMs??mk;if(r<=0)return;if(e.scrim===!0||e.gradient===!0){let l=Kd(t,{scrim:e.scrim===!0,gradient:e.gradient===!0,...e.color===void 0?{}:{color:e.color},...e.ringPadding===void 0?{}:{padding:e.ringPadding},...e.chat===void 0?{}:{chat:e.chat}});await Nr(r),l();return}let o=t.style.outline,i=t.style.outlineOffset,s=t.style.transition,a=e.color??Cr(t,e.chat);t.style.outline=`3px solid ${a}`,t.style.outlineOffset="2px";let c=Qi()?0:Math.round(r*gk);await Nr(r-c),c>0&&(t.style.transition=`outline-color ${c}ms ease-out`,t.style.outline="3px solid transparent",await Nr(c)),t.style.outline=o,t.style.outlineOffset=i,t.style.transition=s}function vk(t,e={}){return tg(t,e,!1)}function eu(t,e={}){return tg(t,e,!0)}async function tu(t,e={}){let n=e.pressMs??140,r=t.style.transform,o=t.style.transition,i=t.style.boxShadow;t.style.transition="transform 80ms ease",t.style.transform="scale(0.96)",t.style.boxShadow=Jm(t,e.chat),await Xd(n),t.style.transform=r,t.style.transition=o,t.style.boxShadow=i,eg(t)}function bk(t,e){for(let n of Array.from(t.options))if(n.value===e||n.text===e)return n;return null}async function nu(t,e,n={}){let r=bk(t,e);if(r===null)throw new Error(`no <option> matching "${e}"`);let o=Qm(t,n.chat);await Xd(n.highlightMs??220),Dn(t,r.value),Co(t),o()}async function ru(t,e,n={}){let r=n.flashMs??200,o=t.style.boxShadow;t.style.boxShadow=Jm(t,n.chat),await Xd(r),Io(t,e),Co(t),t.style.boxShadow=o}var Oo={SCROLL:"scroll",DRAG:"drag",CHAT:"chat"};function ou(t,e){let n=[];return t.has(Oo.SCROLL)&&n.push(yk(e)),t.has(Oo.DRAG)&&n.push(wk(e)),n}function yk(t){return{name:"scroll_to",description:"Scroll a target into view. `target` is `top`, `bottom`, or a CSS selector / page-map element id. Read-only: it changes nothing on the page.",parameters:{type:"object",properties:{target:{type:"string"}},required:["target"],[Ze]:"Scroll into view"},handler:e=>{let n=String(e.target??"");if(n==="top"||n==="bottom"){let o=n==="top"?0:document.body.scrollHeight;return window.scrollTo({top:o,behavior:"smooth"}),{scrolled:!0,target:n}}let r=t(n);if(r===null)throw new Error(`no element matching "${n}"`);return nn(r),{scrolled:!0,target:n}}}}function wk(t){return{name:"drag_and_drop",description:"Drag the `from` element onto the `to` element (CSS selectors or page-map element ids), firing the page's native drag-and-drop. Use for reordering sortable lists. The page decides what the drop commits.",parameters:{type:"object",properties:{from:{type:"string"},to:{type:"string"}},required:["from","to"],[Ze]:"Drag and drop"},handler:e=>{let n=String(e.from??""),r=String(e.to??""),o=t(n);if(o===null)throw new Error(`no element matching "${n}"`);let i=t(r);if(i===null)throw new Error(`no element matching "${r}"`);return Ek(o,i),{dragged:!0,from:n,to:r}}}}function Ek(t,e){let n=new DataTransfer;No(t,"dragstart",n),No(e,"dragenter",n),No(e,"dragover",n),No(e,"drop",n),No(t,"dragend",n)}function No(t,e,n){let r=new Event(e,{bubbles:!0,cancelable:!0});r.dataTransfer=n,t.dispatchEvent(r)}function iu(t,e){return!e||t===null?[]:[{description:Ui,value:JSON.stringify(t())}]}function su(t){let e=[{name:`read_${t.name}`,description:`Read the "${t.name}" state.`,parameters:{type:"object",properties:{},required:[],[Ze]:`Read ${t.name}`},handler:()=>t.read()}],n=t.write;return n!==void 0&&e.push({name:`set_${t.name}`,description:`Update the "${t.name}" state.`,parameters:{...t.schema??{type:"object"},[yo]:!0,[Ze]:`Update ${t.name}`},handler:r=>n(r)}),e}var xk=new RegExp(`^\\[${Jt}="\\d+"\\]$`);function au(t){let e=document.querySelector(t);return e===null&&xk.test(t)?ng(document,t):e}function ng(t,e){for(let n of t.querySelectorAll("*"))if(n.shadowRoot!==null&&!n.localName.startsWith(To)){let r=n.shadowRoot.querySelector(e)??ng(n.shadowRoot,e);if(r!==null)return r}return null}var rg=/:([A-Za-z_][A-Za-z0-9_]*)/g;function Tk(t){return[...t.matchAll(rg)].map(e=>e[0].slice(1))}function _k(t,e,n){let r={...n};return{path:e.replace(rg,(i,s)=>{let a=n[s];if(a==null||String(a)==="")throw new Error(`route "${t}" requires path param "${s}"`);return delete r[s],encodeURIComponent(String(a))}),leftover:r}}function Sk(t,e){let n=new URLSearchParams;for(let[o,i]of Object.entries(e))n.set(o,String(i));let r=n.toString();return r===""?t:`${t}?${r}`}function lu(t,e){return[{name:"list_routes",description:"List the routes the app can navigate to. Each route's `pathParams` names the dynamic segments to pass as `params` to `navigate_to_route`.",parameters:{type:"object",properties:{},required:[],[Ze]:"List pages"},handler:()=>t().map(n=>({...n,pathParams:Tk(n.path)}))},{name:"navigate_to_route",description:"Navigate to one of the app's routes by its id, filling any dynamic `:name` path segments (and extra query params) from `params`.",parameters:{type:"object",properties:{route_id:{type:"string"},params:{type:"object"}},required:["route_id"],[Eo]:!0,[Ze]:"Navigate"},handler:n=>{let r=n.route_id,o=t().find(d=>d.id===r);if(o===void 0)throw new Error(`unknown route "${String(r)}"`);let i=n.params??{},{path:s,leftover:a}=_k(o.id,o.path,i),c=Sk(s,a),l=e();return l!==null?l(c):window.location.assign(c),{navigated:!0,path:c}}}]}var tt=[];for(let t=0;t<256;++t)tt.push((t+256).toString(16).slice(1));function og(t,e=0){return(tt[t[e+0]]+tt[t[e+1]]+tt[t[e+2]]+tt[t[e+3]]+"-"+tt[t[e+4]]+tt[t[e+5]]+"-"+tt[t[e+6]]+tt[t[e+7]]+"-"+tt[t[e+8]]+tt[t[e+9]]+"-"+tt[t[e+10]]+tt[t[e+11]]+tt[t[e+12]]+tt[t[e+13]]+tt[t[e+14]]+tt[t[e+15]]).toLowerCase()}var cu,kk=new Uint8Array(16);function du(){if(!cu){if(typeof crypto>"u"||!crypto.getRandomValues)throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");cu=crypto.getRandomValues.bind(crypto)}return cu(kk)}var Ak=typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto),uu={randomUUID:Ak};function Rk(t,e,n){if(uu.randomUUID&&!e&&!t)return uu.randomUUID();t=t||{};let r=t.random??t.rng?.()??du();if(r.length<16)throw new Error("Random bytes length must be >= 16");if(r[6]=r[6]&15|64,r[8]=r[8]&63|128,e){if(n=n||0,n<0||n+16>e.length)throw new RangeError(`UUID byte range ${n}:${n+15} is out of buffer bounds`);for(let o=0;o<16;++o)e[n+o]=r[o];return e}return og(r)}var fn=Rk;var w=(function(t){return t.TEXT_MESSAGE_START="TEXT_MESSAGE_START",t.TEXT_MESSAGE_CONTENT="TEXT_MESSAGE_CONTENT",t.TEXT_MESSAGE_END="TEXT_MESSAGE_END",t.TEXT_MESSAGE_CHUNK="TEXT_MESSAGE_CHUNK",t.TOOL_CALL_START="TOOL_CALL_START",t.TOOL_CALL_ARGS="TOOL_CALL_ARGS",t.TOOL_CALL_END="TOOL_CALL_END",t.TOOL_CALL_CHUNK="TOOL_CALL_CHUNK",t.TOOL_CALL_RESULT="TOOL_CALL_RESULT",t.STATE_SNAPSHOT="STATE_SNAPSHOT",t.STATE_DELTA="STATE_DELTA",t.MESSAGES_SNAPSHOT="MESSAGES_SNAPSHOT",t.ACTIVITY_SNAPSHOT="ACTIVITY_SNAPSHOT",t.ACTIVITY_DELTA="ACTIVITY_DELTA",t.RAW="RAW",t.CUSTOM="CUSTOM",t.RUN_STARTED="RUN_STARTED",t.RUN_FINISHED="RUN_FINISHED",t.RUN_ERROR="RUN_ERROR",t.STEP_STARTED="STEP_STARTED",t.STEP_FINISHED="STEP_FINISHED",t.REASONING_START="REASONING_START",t.REASONING_MESSAGE_START="REASONING_MESSAGE_START",t.REASONING_MESSAGE_CONTENT="REASONING_MESSAGE_CONTENT",t.REASONING_MESSAGE_END="REASONING_MESSAGE_END",t.REASONING_MESSAGE_CHUNK="REASONING_MESSAGE_CHUNK",t.REASONING_END="REASONING_END",t.REASONING_ENCRYPTED_VALUE="REASONING_ENCRYPTED_VALUE",t.SUBAGENT_STARTED="SUBAGENT_STARTED",t.SUBAGENT_FINISHED="SUBAGENT_FINISHED",t.SUBAGENT_ERROR="SUBAGENT_ERROR",t})({}),$n="1.0";var Ik={TextMessageStartEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","role","name"],fields:{}},TextMessageContentEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},TextMessageEndEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},TextMessageChunkEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","messageId","role","delta","name"],fields:{}},ToolCallStartEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","parentMessageId"],fields:{}},ToolCallArgsEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ToolCallEndEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ToolCallChunkEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","toolCallId","toolCallName","parentMessageId","delta"],fields:{}},TextPart:{optional:["id","metadata"],fields:{}},DataSource:{optional:[],fields:{}},UrlSource:{optional:["mimeType"],fields:{}},FileSource:{optional:["provider","mimeType"],fields:{}},PartSource:{discriminator:"type",variants:{data:"DataSource",url:"UrlSource",file:"FileSource"}},ImagePart:{optional:["id","metadata"],fields:{source:"PartSource"}},AudioPart:{optional:["id","metadata"],fields:{source:"PartSource"}},VideoPart:{optional:["id","metadata"],fields:{source:"PartSource"}},DocumentPart:{optional:["id","metadata"],fields:{source:"PartSource"}},ContentPart:{discriminator:"type",variants:{text:"TextPart",image:"ImagePart",audio:"AudioPart",video:"VideoPart",document:"DocumentPart"}},ToolCallResultEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","role"],fields:{content:{array:"ContentPart"}}},StateSnapshotEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},AddOperation:{optional:[],fields:{}},RemoveOperation:{optional:[],fields:{}},ReplaceOperation:{optional:[],fields:{}},MoveOperation:{optional:[],fields:{}},CopyOperation:{optional:[],fields:{}},TestOperation:{optional:[],fields:{}},JsonPatchOperation:{discriminator:"op",variants:{add:"AddOperation",remove:"RemoveOperation",replace:"ReplaceOperation",move:"MoveOperation",copy:"CopyOperation",test:"TestOperation"}},StateDeltaEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{delta:{array:"JsonPatchOperation"}}},DeveloperMessage:{optional:["subagentRunId","name","encryptedValue","metadata"],fields:{}},SystemMessage:{optional:["subagentRunId","name","encryptedValue","metadata"],fields:{}},FunctionCall:{optional:[],fields:{}},ToolCall:{optional:["encryptedValue","metadata"],fields:{function:"FunctionCall"}},AssistantMessage:{optional:["subagentRunId","name","encryptedValue","metadata","content","toolCalls"],fields:{toolCalls:{array:"ToolCall"}}},UserMessage:{optional:["subagentRunId","name","encryptedValue","metadata"],fields:{content:{array:"ContentPart"}}},ToolMessage:{optional:["subagentRunId","error","encryptedValue","metadata"],fields:{content:{array:"ContentPart"}}},ActivityMessage:{optional:["subagentRunId","metadata"],fields:{}},ReasoningMessage:{optional:["subagentRunId","encryptedValue","metadata"],fields:{}},Message:{discriminator:"role",variants:{developer:"DeveloperMessage",system:"SystemMessage",assistant:"AssistantMessage",user:"UserMessage",tool:"ToolMessage",activity:"ActivityMessage",reasoning:"ReasoningMessage"}},MessagesSnapshotEvent:{optional:["timestamp","rawEvent","metadata"],fields:{messages:{array:"Message"}}},ActivitySnapshotEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","replace"],fields:{}},ActivityDeltaEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{patch:{array:"JsonPatchOperation"}}},RawEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","source"],fields:{}},CustomEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},Tool:{optional:["parameters","metadata"],fields:{}},Context:{optional:[],fields:{}},ResumeEntry:{optional:["payload","metadata"],fields:{}},RunAgentInput:{optional:["protocolVersion","parentRunId","state","tools","context","forwardedProps","resume"],fields:{messages:{array:"Message"},tools:{array:"Tool"},context:{array:"Context"},resume:{array:"ResumeEntry"}}},RunStartedEvent:{optional:["timestamp","rawEvent","metadata","protocolVersion","parentRunId","input"],fields:{input:"RunAgentInput"}},RunFinishedSuccessOutcome:{optional:["pendingToolCallIds"],fields:{}},Interrupt:{optional:["subagentRunId","message","toolCallId","responseSchema","expiresAt","metadata"],fields:{}},RunFinishedInterruptOutcome:{optional:[],fields:{interrupts:{array:"Interrupt"}}},RunFinishedCancelledOutcome:{optional:[],fields:{}},RunFinishedOutcome:{discriminator:"type",variants:{success:"RunFinishedSuccessOutcome",interrupt:"RunFinishedInterruptOutcome",cancelled:"RunFinishedCancelledOutcome"}},TokenUsage:{optional:["provider","model","inputTokens","outputTokens","totalTokens","reasoningTokens","cachedInputTokens","cacheWriteInputTokens"],fields:{}},RunFinishedEvent:{optional:["timestamp","rawEvent","metadata","result","outcome","usage"],fields:{outcome:"RunFinishedOutcome",usage:{array:"TokenUsage"}}},RunErrorEvent:{optional:["timestamp","rawEvent","metadata","code","usage"],fields:{usage:{array:"TokenUsage"}}},StepStartedEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},StepFinishedEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningStartEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningMessageStartEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningMessageContentEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningMessageEndEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningMessageChunkEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId","messageId","delta"],fields:{}},ReasoningEndEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},ReasoningEncryptedValueEvent:{optional:["timestamp","rawEvent","metadata","subagentRunId"],fields:{}},SubagentStartedEvent:{optional:["timestamp","rawEvent","metadata","description","parentSubagentRunId","parentToolCallId","parentMessageId"],fields:{}},SubagentFinishedSuccessOutcome:{optional:[],fields:{}},SubagentFinishedSuspendedOutcome:{optional:["interruptIds"],fields:{}},SubagentFinishedOutcome:{discriminator:"type",variants:{success:"SubagentFinishedSuccessOutcome",suspended:"SubagentFinishedSuspendedOutcome"}},SubagentFinishedEvent:{optional:["timestamp","rawEvent","metadata","result","outcome"],fields:{outcome:"SubagentFinishedOutcome"}},SubagentErrorEvent:{optional:["timestamp","rawEvent","metadata","code"],fields:{}},Event:{discriminator:"type",variants:{TEXT_MESSAGE_START:"TextMessageStartEvent",TEXT_MESSAGE_CONTENT:"TextMessageContentEvent",TEXT_MESSAGE_END:"TextMessageEndEvent",TEXT_MESSAGE_CHUNK:"TextMessageChunkEvent",TOOL_CALL_START:"ToolCallStartEvent",TOOL_CALL_ARGS:"ToolCallArgsEvent",TOOL_CALL_END:"ToolCallEndEvent",TOOL_CALL_CHUNK:"ToolCallChunkEvent",TOOL_CALL_RESULT:"ToolCallResultEvent",STATE_SNAPSHOT:"StateSnapshotEvent",STATE_DELTA:"StateDeltaEvent",MESSAGES_SNAPSHOT:"MessagesSnapshotEvent",ACTIVITY_SNAPSHOT:"ActivitySnapshotEvent",ACTIVITY_DELTA:"ActivityDeltaEvent",RAW:"RawEvent",CUSTOM:"CustomEvent",RUN_STARTED:"RunStartedEvent",RUN_FINISHED:"RunFinishedEvent",RUN_ERROR:"RunErrorEvent",STEP_STARTED:"StepStartedEvent",STEP_FINISHED:"StepFinishedEvent",REASONING_START:"ReasoningStartEvent",REASONING_MESSAGE_START:"ReasoningMessageStartEvent",REASONING_MESSAGE_CONTENT:"ReasoningMessageContentEvent",REASONING_MESSAGE_END:"ReasoningMessageEndEvent",REASONING_MESSAGE_CHUNK:"ReasoningMessageChunkEvent",REASONING_END:"ReasoningEndEvent",REASONING_ENCRYPTED_VALUE:"ReasoningEncryptedValueEvent",SUBAGENT_STARTED:"SubagentStartedEvent",SUBAGENT_FINISHED:"SubagentFinishedEvent",SUBAGENT_ERROR:"SubagentErrorEvent"}},SubagentInfo:{optional:["description"],fields:{}},IdentityCapabilities:{optional:["name","type","description","version","provider","documentationUrl","metadata"],fields:{}},TransportCapabilities:{optional:["streaming","websocket","httpBinary","pushNotifications","resumable"],fields:{}},ToolsCapabilities:{optional:["supported","items","parallelCalls","clientProvided"],fields:{items:{array:"Tool"}}},OutputCapabilities:{optional:["structuredOutput","supportedMimeTypes"],fields:{}},StateCapabilities:{optional:["snapshots","deltas","memory","persistentState"],fields:{}},MultiAgentCapabilities:{optional:["supported","delegation","handoffs","subagents"],fields:{subagents:{array:"SubagentInfo"}}},ReasoningCapabilities:{optional:["supported","streaming","encrypted"],fields:{}},MultimodalInputCapabilities:{optional:["image","audio","video","pdf","file"],fields:{}},MultimodalOutputCapabilities:{optional:["image","audio"],fields:{}},MultimodalCapabilities:{optional:["input","output"],fields:{input:"MultimodalInputCapabilities",output:"MultimodalOutputCapabilities"}},ExecutionCapabilities:{optional:["codeExecution","sandboxed","maxIterations","maxExecutionTime"],fields:{}},HumanInTheLoopCapabilities:{optional:["supported","approvals","interventions","feedback","interrupts","approveWithEdits"],fields:{}},AgentCapabilities:{optional:["identity","transport","tools","output","state","multiAgent","reasoning","multimodal","execution","humanInTheLoop","custom"],fields:{identity:"IdentityCapabilities",transport:"TransportCapabilities",tools:"ToolsCapabilities",output:"OutputCapabilities",state:"StateCapabilities",multiAgent:"MultiAgentCapabilities",reasoning:"ReasoningCapabilities",multimodal:"MultimodalCapabilities",execution:"ExecutionCapabilities",humanInTheLoop:"HumanInTheLoopCapabilities"}}};function Mo(t,e){if(typeof e=="string")return Mo(t,Ik[e]);if("array"in e){if(!Array.isArray(t))return t;let o=t.map(i=>Mo(i,e.array));return o.every((i,s)=>i===t[s])?t:o}if(typeof t!="object"||t===null||Array.isArray(t))return t;let n=t;if("discriminator"in e){let o=n[e.discriminator];return typeof o=="string"&&Object.prototype.hasOwnProperty.call(e.variants,o)?Mo(t,e.variants[o]):t}let r=n;for(let o of e.optional)Object.prototype.hasOwnProperty.call(n,o)&&n[o]===null&&(r===n&&(r={...n}),delete r[o]);for(let[o,i]of Object.entries(e.fields)){if(!Object.prototype.hasOwnProperty.call(r,o))continue;let s=Mo(r[o],i);s!==r[o]&&(r===n&&(r={...n}),r[o]=s)}return r}function hu(t,e){return Mo(t,e)}var te=class extends Error{constructor(t){super(t)}},pu=class extends te{constructor(){super("Connect not implemented. This method is not supported by the current agent.")}};function ig(t,e){return e===void 0?t:t===void 0?{...e}:{...t,...e}}function Or(t){return t===void 0?"":typeof t=="string"?t:t.filter(e=>e.type==="text").map(e=>e.text).join("")}function sg(t){return Array.isArray(t)&&t.some(e=>e.type!=="text")}var fu={};sd(fu,{JsonPatchError:()=>De,_areEquals:()=>zo,applyOperation:()=>Un,applyPatch:()=>ss,applyReducer:()=>Pk,deepClone:()=>Ok,getValueByPointer:()=>os,validate:()=>lg,validator:()=>is});var Ck=(function(){var t=function(e,n){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,o){r.__proto__=o}||function(r,o){for(var i in o)o.hasOwnProperty(i)&&(r[i]=o[i])},t(e,n)};return function(e,n){t(e,n);function r(){this.constructor=e}e.prototype=n===null?Object.create(n):(r.prototype=n.prototype,new r)}})(),Nk=Object.prototype.hasOwnProperty;function ts(t,e){return Nk.call(t,e)}function ns(t){if(Array.isArray(t)){for(var e=new Array(t.length),n=0;n<e.length;n++)e[n]=""+n;return e}if(Object.keys)return Object.keys(t);var r=[];for(var o in t)ts(t,o)&&r.push(o);return r}function nt(t){switch(typeof t){case"object":return JSON.parse(JSON.stringify(t));case"undefined":return null;default:return t}}function rs(t){for(var e=0,n=t.length,r;e<n;){if(r=t.charCodeAt(e),r>=48&&r<=57){e++;continue}return!1}return!0}function Ut(t){return t.indexOf("/")===-1&&t.indexOf("~")===-1?t:t.replace(/~/g,"~0").replace(/\//g,"~1")}function Po(t){return t.replace(/~1/g,"/").replace(/~0/g,"~")}function es(t){if(t===void 0)return!0;if(t){if(Array.isArray(t)){for(var e=0,n=t.length;e<n;e++)if(es(t[e]))return!0}else if(typeof t=="object"){for(var r=ns(t),o=r.length,i=0;i<o;i++)if(es(t[r[i]]))return!0}}return!1}function ag(t,e){var n=[t];for(var r in e){var o=typeof e[r]=="object"?JSON.stringify(e[r],null,2):e[r];typeof o<"u"&&n.push(r+": "+o)}return n.join(`
`)}var Lo=(function(t){Ck(e,t);function e(n,r,o,i,s){var a=this.constructor,c=t.call(this,ag(n,{name:r,index:o,operation:i,tree:s}))||this;return c.name=r,c.index=o,c.operation=i,c.tree=s,Object.setPrototypeOf(c,a.prototype),c.message=ag(n,{name:r,index:o,operation:i,tree:s}),c}return e})(Error);var De=Lo,Ok=nt,Mr={add:function(t,e,n){return t[e]=this.value,{newDocument:n}},remove:function(t,e,n){var r=t[e];return delete t[e],{newDocument:n,removed:r}},replace:function(t,e,n){var r=t[e];return t[e]=this.value,{newDocument:n,removed:r}},move:function(t,e,n){var r=os(n,this.path);r&&(r=nt(r));var o=Un(n,{op:"remove",path:this.from}).removed;return Un(n,{op:"add",path:this.path,value:o}),{newDocument:n,removed:r}},copy:function(t,e,n){var r=os(n,this.from);return Un(n,{op:"add",path:this.path,value:nt(r)}),{newDocument:n}},test:function(t,e,n){return{newDocument:n,test:zo(t[e],this.value)}},_get:function(t,e,n){return this.value=t[e],{newDocument:n}}},Mk={add:function(t,e,n){return rs(e)?t.splice(e,0,this.value):t[e]=this.value,{newDocument:n,index:e}},remove:function(t,e,n){var r=t.splice(e,1);return{newDocument:n,removed:r[0]}},replace:function(t,e,n){var r=t[e];return t[e]=this.value,{newDocument:n,removed:r}},move:Mr.move,copy:Mr.copy,test:Mr.test,_get:Mr._get};function os(t,e){if(e=="")return t;var n={op:"_get",path:e};return Un(t,n),n.value}function Un(t,e,n,r,o,i){if(n===void 0&&(n=!1),r===void 0&&(r=!0),o===void 0&&(o=!0),i===void 0&&(i=0),n&&(typeof n=="function"?n(e,0,t,e.path):is(e,0)),e.path===""){var s={newDocument:t};if(e.op==="add")return s.newDocument=e.value,s;if(e.op==="replace")return s.newDocument=e.value,s.removed=t,s;if(e.op==="move"||e.op==="copy")return s.newDocument=os(t,e.from),e.op==="move"&&(s.removed=t),s;if(e.op==="test"){if(s.test=zo(t,e.value),s.test===!1)throw new De("Test operation failed","TEST_OPERATION_FAILED",i,e,t);return s.newDocument=t,s}else{if(e.op==="remove")return s.removed=t,s.newDocument=null,s;if(e.op==="_get")return e.value=t,s;if(n)throw new De("Operation `op` property is not one of operations defined in RFC-6902","OPERATION_OP_INVALID",i,e,t);return s}}else{r||(t=nt(t));var a=e.path||"",c=a.split("/"),l=t,d=1,u=c.length,h=void 0,m=void 0,f=void 0;for(typeof n=="function"?f=n:f=is;;){if(m=c[d],m&&m.indexOf("~")!=-1&&(m=Po(m)),o&&(m=="__proto__"||m=="prototype"&&d>0&&c[d-1]=="constructor"))throw new TypeError("JSON-Patch: modifying `__proto__` or `constructor/prototype` prop is banned for security reasons, if this was on purpose, please set `banPrototypeModifications` flag false and pass it to this function. More info in fast-json-patch README");if(n&&h===void 0&&(l[m]===void 0?h=c.slice(0,d).join("/"):d==u-1&&(h=e.path),h!==void 0&&f(e,0,t,h)),d++,Array.isArray(l)){if(m==="-")m=l.length;else{if(n&&!rs(m))throw new De("Expected an unsigned base-10 integer value, making the new referenced value the array element with the zero-based index","OPERATION_PATH_ILLEGAL_ARRAY_INDEX",i,e,t);rs(m)&&(m=~~m)}if(d>=u){if(n&&e.op==="add"&&m>l.length)throw new De("The specified index MUST NOT be greater than the number of elements in the array","OPERATION_VALUE_OUT_OF_BOUNDS",i,e,t);var s=Mk[e.op].call(e,l,m,t);if(s.test===!1)throw new De("Test operation failed","TEST_OPERATION_FAILED",i,e,t);return s}}else if(d>=u){var s=Mr[e.op].call(e,l,m,t);if(s.test===!1)throw new De("Test operation failed","TEST_OPERATION_FAILED",i,e,t);return s}if(l=l[m],n&&d<u&&(!l||typeof l!="object"))throw new De("Cannot perform operation at the desired path","OPERATION_PATH_UNRESOLVABLE",i,e,t)}}}function ss(t,e,n,r,o){if(r===void 0&&(r=!0),o===void 0&&(o=!0),n&&!Array.isArray(e))throw new De("Patch sequence must be an array","SEQUENCE_NOT_AN_ARRAY");r||(t=nt(t));for(var i=new Array(e.length),s=0,a=e.length;s<a;s++)i[s]=Un(t,e[s],n,!0,o,s),t=i[s].newDocument;return i.newDocument=t,i}function Pk(t,e,n){var r=Un(t,e);if(r.test===!1)throw new De("Test operation failed","TEST_OPERATION_FAILED",n,e,t);return r.newDocument}function is(t,e,n,r){if(typeof t!="object"||t===null||Array.isArray(t))throw new De("Operation is not an object","OPERATION_NOT_AN_OBJECT",e,t,n);if(Mr[t.op]){if(typeof t.path!="string")throw new De("Operation `path` property is not a string","OPERATION_PATH_INVALID",e,t,n);if(t.path.indexOf("/")!==0&&t.path.length>0)throw new De('Operation `path` property must start with "/"',"OPERATION_PATH_INVALID",e,t,n);if((t.op==="move"||t.op==="copy")&&typeof t.from!="string")throw new De("Operation `from` property is not present (applicable in `move` and `copy` operations)","OPERATION_FROM_REQUIRED",e,t,n);if((t.op==="add"||t.op==="replace"||t.op==="test")&&t.value===void 0)throw new De("Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)","OPERATION_VALUE_REQUIRED",e,t,n);if((t.op==="add"||t.op==="replace"||t.op==="test")&&es(t.value))throw new De("Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)","OPERATION_VALUE_CANNOT_CONTAIN_UNDEFINED",e,t,n);if(n){if(t.op=="add"){var o=t.path.split("/").length,i=r.split("/").length;if(o!==i+1&&o!==i)throw new De("Cannot perform an `add` operation at the desired path","OPERATION_PATH_CANNOT_ADD",e,t,n)}else if(t.op==="replace"||t.op==="remove"||t.op==="_get"){if(t.path!==r)throw new De("Cannot perform the operation at a path that does not exist","OPERATION_PATH_UNRESOLVABLE",e,t,n)}else if(t.op==="move"||t.op==="copy"){var s={op:"_get",path:t.from,value:void 0},a=lg([s],n);if(a&&a.name==="OPERATION_PATH_UNRESOLVABLE")throw new De("Cannot perform the operation from a path that does not exist","OPERATION_FROM_UNRESOLVABLE",e,t,n)}}}else throw new De("Operation `op` property is not one of operations defined in RFC-6902","OPERATION_OP_INVALID",e,t,n)}function lg(t,e,n){try{if(!Array.isArray(t))throw new De("Patch sequence must be an array","SEQUENCE_NOT_AN_ARRAY");if(e)ss(nt(e),nt(t),n||!0);else{n=n||is;for(var r=0;r<t.length;r++)n(t[r],r,e,void 0)}}catch(o){if(o instanceof De)return o;throw o}}function zo(t,e){if(t===e)return!0;if(t&&e&&typeof t=="object"&&typeof e=="object"){var n=Array.isArray(t),r=Array.isArray(e),o,i,s;if(n&&r){if(i=t.length,i!=e.length)return!1;for(o=i;o--!==0;)if(!zo(t[o],e[o]))return!1;return!0}if(n!=r)return!1;var a=Object.keys(t);if(i=a.length,i!==Object.keys(e).length)return!1;for(o=i;o--!==0;)if(!e.hasOwnProperty(a[o]))return!1;for(o=i;o--!==0;)if(s=a[o],!zo(t[s],e[s]))return!1;return!0}return t!==t&&e!==e}var bu={};sd(bu,{compare:()=>Gk,generate:()=>mu,observe:()=>Fk,unobserve:()=>Hk});var gu=new WeakMap,Lk=(function(){function t(e){this.observers=new Map,this.obj=e}return t})(),zk=(function(){function t(e,n){this.callback=e,this.observer=n}return t})();function Dk(t){return gu.get(t)}function $k(t,e){return t.observers.get(e)}function Uk(t,e){t.observers.delete(e.callback)}function Hk(t,e){e.unobserve()}function Fk(t,e){var n=[],r,o=Dk(t);if(!o)o=new Lk(t),gu.set(t,o);else{var i=$k(o,e);r=i&&i.observer}if(r)return r;if(r={},o.value=nt(t),e){r.callback=e,r.next=null;var s=function(){mu(r)},a=function(){clearTimeout(r.next),r.next=setTimeout(s)};typeof window<"u"&&(window.addEventListener("mouseup",a),window.addEventListener("keyup",a),window.addEventListener("mousedown",a),window.addEventListener("keydown",a),window.addEventListener("change",a))}return r.patches=n,r.object=t,r.unobserve=function(){mu(r),clearTimeout(r.next),Uk(o,r),typeof window<"u"&&(window.removeEventListener("mouseup",a),window.removeEventListener("keyup",a),window.removeEventListener("mousedown",a),window.removeEventListener("keydown",a),window.removeEventListener("change",a))},o.observers.set(e,new zk(e,r)),r}function mu(t,e){e===void 0&&(e=!1);var n=gu.get(t.object);vu(n.value,t.object,t.patches,"",e),t.patches.length&&ss(n.value,t.patches);var r=t.patches;return r.length>0&&(t.patches=[],t.callback&&t.callback(r)),r}function vu(t,e,n,r,o){if(e!==t){typeof e.toJSON=="function"&&(e=e.toJSON());for(var i=ns(e),s=ns(t),a=!1,c=!1,l=s.length-1;l>=0;l--){var d=s[l],u=t[d];if(ts(e,d)&&!(e[d]===void 0&&u!==void 0&&Array.isArray(e)===!1)){var h=e[d];typeof u=="object"&&u!=null&&typeof h=="object"&&h!=null&&Array.isArray(u)===Array.isArray(h)?vu(u,h,n,r+"/"+Ut(d),o):u!==h&&(a=!0,o&&n.push({op:"test",path:r+"/"+Ut(d),value:nt(u)}),n.push({op:"replace",path:r+"/"+Ut(d),value:nt(h)}))}else Array.isArray(t)===Array.isArray(e)?(o&&n.push({op:"test",path:r+"/"+Ut(d),value:nt(u)}),n.push({op:"remove",path:r+"/"+Ut(d)}),c=!0):(o&&n.push({op:"test",path:r,value:t}),n.push({op:"replace",path:r,value:e}),a=!0)}if(!(!c&&i.length==s.length))for(var l=0;l<i.length;l++){var d=i[l];!ts(t,d)&&e[d]!==void 0&&n.push({op:"add",path:r+"/"+Ut(d),value:nt(e[d])})}}}function Gk(t,e,n){n===void 0&&(n=!1);var r=[];return vu(t,e,r,"",n),r}var as=Object.assign({},fu,bu,{JsonPatchError:Lo,deepClone:nt,escapePathComponent:Ut,unescapePathComponent:Po});var yu=function(t,e){return yu=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(n,r){n.__proto__=r}||function(n,r){for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(n[o]=r[o])},yu(t,e)};function Ht(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");yu(t,e);function n(){this.constructor=t}t.prototype=e===null?Object.create(e):(n.prototype=e.prototype,new n)}function cg(t,e,n,r){function o(i){return i instanceof n?i:new n(function(s){s(i)})}return new(n||(n=Promise))(function(i,s){function a(d){try{l(r.next(d))}catch(u){s(u)}}function c(d){try{l(r.throw(d))}catch(u){s(u)}}function l(d){d.done?i(d.value):o(d.value).then(a,c)}l((r=r.apply(t,e||[])).next())})}function ls(t,e){var n={label:0,sent:function(){if(i[0]&1)throw i[1];return i[1]},trys:[],ops:[]},r,o,i,s=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return s.next=a(0),s.throw=a(1),s.return=a(2),typeof Symbol=="function"&&(s[Symbol.iterator]=function(){return this}),s;function a(l){return function(d){return c([l,d])}}function c(l){if(r)throw new TypeError("Generator is already executing.");for(;s&&(s=0,l[0]&&(n=0)),n;)try{if(r=1,o&&(i=l[0]&2?o.return:l[0]?o.throw||((i=o.return)&&i.call(o),0):o.next)&&!(i=i.call(o,l[1])).done)return i;switch(o=0,i&&(l=[l[0]&2,i.value]),l[0]){case 0:case 1:i=l;break;case 4:return n.label++,{value:l[1],done:!1};case 5:n.label++,o=l[1],l=[0];continue;case 7:l=n.ops.pop(),n.trys.pop();continue;default:if(i=n.trys,!(i=i.length>0&&i[i.length-1])&&(l[0]===6||l[0]===2)){n=0;continue}if(l[0]===3&&(!i||l[1]>i[0]&&l[1]<i[3])){n.label=l[1];break}if(l[0]===6&&n.label<i[1]){n.label=i[1],i=l;break}if(i&&n.label<i[2]){n.label=i[2],n.ops.push(l);break}i[2]&&n.ops.pop(),n.trys.pop();continue}l=e.call(t,n)}catch(d){l=[6,d],o=0}finally{r=i=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function rn(t){var e=typeof Symbol=="function"&&Symbol.iterator,n=e&&t[e],r=0;if(n)return n.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&r>=t.length&&(t=void 0),{value:t&&t[r++],done:!t}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function Ft(t,e){var n=typeof Symbol=="function"&&t[Symbol.iterator];if(!n)return t;var r=n.call(t),o,i=[],s;try{for(;(e===void 0||e-- >0)&&!(o=r.next()).done;)i.push(o.value)}catch(a){s={error:a}}finally{try{o&&!o.done&&(n=r.return)&&n.call(r)}finally{if(s)throw s.error}}return i}function Gt(t,e,n){if(n||arguments.length===2)for(var r=0,o=e.length,i;r<o;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}function Hn(t){return this instanceof Hn?(this.v=t,this):new Hn(t)}function dg(t,e,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=n.apply(t,e||[]),o,i=[];return o=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),a("next"),a("throw"),a("return",s),o[Symbol.asyncIterator]=function(){return this},o;function s(m){return function(f){return Promise.resolve(f).then(m,u)}}function a(m,f){r[m]&&(o[m]=function(p){return new Promise(function(v,A){i.push([m,p,v,A])>1||c(m,p)})},f&&(o[m]=f(o[m])))}function c(m,f){try{l(r[m](f))}catch(p){h(i[0][3],p)}}function l(m){m.value instanceof Hn?Promise.resolve(m.value.v).then(d,u):h(i[0][2],m)}function d(m){c("next",m)}function u(m){c("throw",m)}function h(m,f){m(f),i.shift(),i.length&&c(i[0][0],i[0][1])}}function ug(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=t[Symbol.asyncIterator],n;return e?e.call(t):(t=typeof rn=="function"?rn(t):t[Symbol.iterator](),n={},r("next"),r("throw"),r("return"),n[Symbol.asyncIterator]=function(){return this},n);function r(i){n[i]=t[i]&&function(s){return new Promise(function(a,c){s=t[i](s),o(a,c,s.done,s.value)})}}function o(i,s,a,c){Promise.resolve(c).then(function(l){i({value:l,done:a})},s)}}function le(t){return typeof t=="function"}function Pr(t){var e=function(r){Error.call(r),r.stack=new Error().stack},n=t(e);return n.prototype=Object.create(Error.prototype),n.prototype.constructor=n,n}var cs=Pr(function(t){return function(n){t(this),this.message=n?n.length+` errors occurred during unsubscription:
`+n.map(function(r,o){return o+1+") "+r.toString()}).join(`
  `):"",this.name="UnsubscriptionError",this.errors=n}});function Do(t,e){if(t){var n=t.indexOf(e);0<=n&&t.splice(n,1)}}var Lr=(function(){function t(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}return t.prototype.unsubscribe=function(){var e,n,r,o,i;if(!this.closed){this.closed=!0;var s=this._parentage;if(s)if(this._parentage=null,Array.isArray(s))try{for(var a=rn(s),c=a.next();!c.done;c=a.next()){var l=c.value;l.remove(this)}}catch(p){e={error:p}}finally{try{c&&!c.done&&(n=a.return)&&n.call(a)}finally{if(e)throw e.error}}else s.remove(this);var d=this.initialTeardown;if(le(d))try{d()}catch(p){i=p instanceof cs?p.errors:[p]}var u=this._finalizers;if(u){this._finalizers=null;try{for(var h=rn(u),m=h.next();!m.done;m=h.next()){var f=m.value;try{hg(f)}catch(p){i=i??[],p instanceof cs?i=Gt(Gt([],Ft(i)),Ft(p.errors)):i.push(p)}}}catch(p){r={error:p}}finally{try{m&&!m.done&&(o=h.return)&&o.call(h)}finally{if(r)throw r.error}}}if(i)throw new cs(i)}},t.prototype.add=function(e){var n;if(e&&e!==this)if(this.closed)hg(e);else{if(e instanceof t){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(n=this._finalizers)!==null&&n!==void 0?n:[]).push(e)}},t.prototype._hasParent=function(e){var n=this._parentage;return n===e||Array.isArray(n)&&n.includes(e)},t.prototype._addParent=function(e){var n=this._parentage;this._parentage=Array.isArray(n)?(n.push(e),n):n?[n,e]:e},t.prototype._removeParent=function(e){var n=this._parentage;n===e?this._parentage=null:Array.isArray(n)&&Do(n,e)},t.prototype.remove=function(e){var n=this._finalizers;n&&Do(n,e),e instanceof t&&e._removeParent(this)},t.EMPTY=(function(){var e=new t;return e.closed=!0,e})(),t})();var wu=Lr.EMPTY;function ds(t){return t instanceof Lr||t&&"closed"in t&&le(t.remove)&&le(t.add)&&le(t.unsubscribe)}function hg(t){le(t)?t():t.unsubscribe()}var St={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var zr={setTimeout:function(t,e){for(var n=[],r=2;r<arguments.length;r++)n[r-2]=arguments[r];var o=zr.delegate;return o?.setTimeout?o.setTimeout.apply(o,Gt([t,e],Ft(n))):setTimeout.apply(void 0,Gt([t,e],Ft(n)))},clearTimeout:function(t){var e=zr.delegate;return(e?.clearTimeout||clearTimeout)(t)},delegate:void 0};function us(t){zr.setTimeout(function(){var e=St.onUnhandledError;if(e)e(t);else throw t})}function $o(){}var pg=(function(){return Eu("C",void 0,void 0)})();function fg(t){return Eu("E",void 0,t)}function mg(t){return Eu("N",t,void 0)}function Eu(t,e,n){return{kind:t,value:e,error:n}}var Fn=null;function Dr(t){if(St.useDeprecatedSynchronousErrorHandling){var e=!Fn;if(e&&(Fn={errorThrown:!1,error:null}),t(),e){var n=Fn,r=n.errorThrown,o=n.error;if(Fn=null,r)throw o}}else t()}function gg(t){St.useDeprecatedSynchronousErrorHandling&&Fn&&(Fn.errorThrown=!0,Fn.error=t)}var Uo=(function(t){Ht(e,t);function e(n){var r=t.call(this)||this;return r.isStopped=!1,n?(r.destination=n,ds(n)&&n.add(r)):r.destination=Zk,r}return e.create=function(n,r,o){return new ps(n,r,o)},e.prototype.next=function(n){this.isStopped?Tu(mg(n),this):this._next(n)},e.prototype.error=function(n){this.isStopped?Tu(fg(n),this):(this.isStopped=!0,this._error(n))},e.prototype.complete=function(){this.isStopped?Tu(pg,this):(this.isStopped=!0,this._complete())},e.prototype.unsubscribe=function(){this.closed||(this.isStopped=!0,t.prototype.unsubscribe.call(this),this.destination=null)},e.prototype._next=function(n){this.destination.next(n)},e.prototype._error=function(n){try{this.destination.error(n)}finally{this.unsubscribe()}},e.prototype._complete=function(){try{this.destination.complete()}finally{this.unsubscribe()}},e})(Lr);var Bk=Function.prototype.bind;function xu(t,e){return Bk.call(t,e)}var jk=(function(){function t(e){this.partialObserver=e}return t.prototype.next=function(e){var n=this.partialObserver;if(n.next)try{n.next(e)}catch(r){hs(r)}},t.prototype.error=function(e){var n=this.partialObserver;if(n.error)try{n.error(e)}catch(r){hs(r)}else hs(e)},t.prototype.complete=function(){var e=this.partialObserver;if(e.complete)try{e.complete()}catch(n){hs(n)}},t})(),ps=(function(t){Ht(e,t);function e(n,r,o){var i=t.call(this)||this,s;if(le(n)||!n)s={next:n??void 0,error:r??void 0,complete:o??void 0};else{var a;i&&St.useDeprecatedNextContext?(a=Object.create(n),a.unsubscribe=function(){return i.unsubscribe()},s={next:n.next&&xu(n.next,a),error:n.error&&xu(n.error,a),complete:n.complete&&xu(n.complete,a)}):s=n}return i.destination=new jk(s),i}return e})(Uo);function hs(t){St.useDeprecatedSynchronousErrorHandling?gg(t):us(t)}function Vk(t){throw t}function Tu(t,e){var n=St.onStoppedNotification;n&&zr.setTimeout(function(){return n(t,e)})}var Zk={closed:!0,next:$o,error:Vk,complete:$o};var $r=(function(){return typeof Symbol=="function"&&Symbol.observable||"@@observable"})();function Ur(t){return t}function fs(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];return _u(t)}function _u(t){return t.length===0?Ur:t.length===1?t[0]:function(n){return t.reduce(function(r,o){return o(r)},n)}}var Se=(function(){function t(e){e&&(this._subscribe=e)}return t.prototype.lift=function(e){var n=new t;return n.source=this,n.operator=e,n},t.prototype.subscribe=function(e,n,r){var o=this,i=qk(e)?e:new ps(e,n,r);return Dr(function(){var s=o,a=s.operator,c=s.source;i.add(a?a.call(i,c):c?o._subscribe(i):o._trySubscribe(i))}),i},t.prototype._trySubscribe=function(e){try{return this._subscribe(e)}catch(n){e.error(n)}},t.prototype.forEach=function(e,n){var r=this;return n=vg(n),new n(function(o,i){var s=new ps({next:function(a){try{e(a)}catch(c){i(c),s.unsubscribe()}},error:i,complete:o});r.subscribe(s)})},t.prototype._subscribe=function(e){var n;return(n=this.source)===null||n===void 0?void 0:n.subscribe(e)},t.prototype[$r]=function(){return this},t.prototype.pipe=function(){for(var e=[],n=0;n<arguments.length;n++)e[n]=arguments[n];return _u(e)(this)},t.prototype.toPromise=function(e){var n=this;return e=vg(e),new e(function(r,o){var i;n.subscribe(function(s){return i=s},function(s){return o(s)},function(){return r(i)})})},t.create=function(e){return new t(e)},t})();function vg(t){var e;return(e=t??St.Promise)!==null&&e!==void 0?e:Promise}function Wk(t){return t&&le(t.next)&&le(t.error)&&le(t.complete)}function qk(t){return t&&t instanceof Uo||Wk(t)&&ds(t)}function Yk(t){return le(t?.lift)}function Ce(t){return function(e){if(Yk(e))return e.lift(function(n){try{return t(n,this)}catch(r){this.error(r)}});throw new TypeError("Unable to lift unknown Observable type")}}function Ge(t,e,n,r,o){return new Kk(t,e,n,r,o)}var Kk=(function(t){Ht(e,t);function e(n,r,o,i,s,a){var c=t.call(this,n)||this;return c.onFinalize=s,c.shouldUnsubscribe=a,c._next=r?function(l){try{r(l)}catch(d){n.error(d)}}:t.prototype._next,c._error=i?function(l){try{i(l)}catch(d){n.error(d)}finally{this.unsubscribe()}}:t.prototype._error,c._complete=o?function(){try{o()}catch(l){n.error(l)}finally{this.unsubscribe()}}:t.prototype._complete,c}return e.prototype.unsubscribe=function(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){var r=this.closed;t.prototype.unsubscribe.call(this),!r&&((n=this.onFinalize)===null||n===void 0||n.call(this))}},e})(Uo);var bg=Pr(function(t){return function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"}});var Bt=(function(t){Ht(e,t);function e(){var n=t.call(this)||this;return n.closed=!1,n.currentObservers=null,n.observers=[],n.isStopped=!1,n.hasError=!1,n.thrownError=null,n}return e.prototype.lift=function(n){var r=new yg(this,this);return r.operator=n,r},e.prototype._throwIfClosed=function(){if(this.closed)throw new bg},e.prototype.next=function(n){var r=this;Dr(function(){var o,i;if(r._throwIfClosed(),!r.isStopped){r.currentObservers||(r.currentObservers=Array.from(r.observers));try{for(var s=rn(r.currentObservers),a=s.next();!a.done;a=s.next()){var c=a.value;c.next(n)}}catch(l){o={error:l}}finally{try{a&&!a.done&&(i=s.return)&&i.call(s)}finally{if(o)throw o.error}}}})},e.prototype.error=function(n){var r=this;Dr(function(){if(r._throwIfClosed(),!r.isStopped){r.hasError=r.isStopped=!0,r.thrownError=n;for(var o=r.observers;o.length;)o.shift().error(n)}})},e.prototype.complete=function(){var n=this;Dr(function(){if(n._throwIfClosed(),!n.isStopped){n.isStopped=!0;for(var r=n.observers;r.length;)r.shift().complete()}})},e.prototype.unsubscribe=function(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null},Object.defineProperty(e.prototype,"observed",{get:function(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0},enumerable:!1,configurable:!0}),e.prototype._trySubscribe=function(n){return this._throwIfClosed(),t.prototype._trySubscribe.call(this,n)},e.prototype._subscribe=function(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)},e.prototype._innerSubscribe=function(n){var r=this,o=this,i=o.hasError,s=o.isStopped,a=o.observers;return i||s?wu:(this.currentObservers=null,a.push(n),new Lr(function(){r.currentObservers=null,Do(a,n)}))},e.prototype._checkFinalizedStatuses=function(n){var r=this,o=r.hasError,i=r.thrownError,s=r.isStopped;o?n.error(i):s&&n.complete()},e.prototype.asObservable=function(){var n=new Se;return n.source=this,n},e.create=function(n,r){return new yg(n,r)},e})(Se);var yg=(function(t){Ht(e,t);function e(n,r){var o=t.call(this)||this;return o.destination=n,o.source=r,o}return e.prototype.next=function(n){var r,o;(o=(r=this.destination)===null||r===void 0?void 0:r.next)===null||o===void 0||o.call(r,n)},e.prototype.error=function(n){var r,o;(o=(r=this.destination)===null||r===void 0?void 0:r.error)===null||o===void 0||o.call(r,n)},e.prototype.complete=function(){var n,r;(r=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||r===void 0||r.call(n)},e.prototype._subscribe=function(n){var r,o;return(o=(r=this.source)===null||r===void 0?void 0:r.subscribe(n))!==null&&o!==void 0?o:wu},e})(Bt);var Su={now:function(){return(Su.delegate||Date).now()},delegate:void 0};var ms=(function(t){Ht(e,t);function e(n,r,o){n===void 0&&(n=1/0),r===void 0&&(r=1/0),o===void 0&&(o=Su);var i=t.call(this)||this;return i._bufferSize=n,i._windowTime=r,i._timestampProvider=o,i._buffer=[],i._infiniteTimeWindow=!0,i._infiniteTimeWindow=r===1/0,i._bufferSize=Math.max(1,n),i._windowTime=Math.max(1,r),i}return e.prototype.next=function(n){var r=this,o=r.isStopped,i=r._buffer,s=r._infiniteTimeWindow,a=r._timestampProvider,c=r._windowTime;o||(i.push(n),!s&&i.push(a.now()+c)),this._trimBuffer(),t.prototype.next.call(this,n)},e.prototype._subscribe=function(n){this._throwIfClosed(),this._trimBuffer();for(var r=this._innerSubscribe(n),o=this,i=o._infiniteTimeWindow,s=o._buffer,a=s.slice(),c=0;c<a.length&&!n.closed;c+=i?1:2)n.next(a[c]);return this._checkFinalizedStatuses(n),r},e.prototype._trimBuffer=function(){var n=this,r=n._bufferSize,o=n._timestampProvider,i=n._buffer,s=n._infiniteTimeWindow,a=(s?1:2)*r;if(r<1/0&&a<i.length&&i.splice(0,i.length-a),!s){for(var c=o.now(),l=0,d=1;d<i.length&&i[d]<=c;d+=2)l=d;l&&i.splice(0,l+1)}},e})(Bt);var mn=new Se(function(t){return t.complete()});function wg(t){return t&&le(t.schedule)}function Xk(t){return t[t.length-1]}function gs(t){return wg(Xk(t))?t.pop():void 0}var vs=(function(t){return t&&typeof t.length=="number"&&typeof t!="function"});function bs(t){return le(t?.then)}function ys(t){return le(t[$r])}function ws(t){return Symbol.asyncIterator&&le(t?.[Symbol.asyncIterator])}function Es(t){return new TypeError("You provided "+(t!==null&&typeof t=="object"?"an invalid object":"'"+t+"'")+" where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")}function Jk(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var xs=Jk();function Ts(t){return le(t?.[xs])}function _s(t){return dg(this,arguments,function(){var n,r,o,i;return ls(this,function(s){switch(s.label){case 0:n=t.getReader(),s.label=1;case 1:s.trys.push([1,,9,10]),s.label=2;case 2:return[4,Hn(n.read())];case 3:return r=s.sent(),o=r.value,i=r.done,i?[4,Hn(void 0)]:[3,5];case 4:return[2,s.sent()];case 5:return[4,Hn(o)];case 6:return[4,s.sent()];case 7:return s.sent(),[3,2];case 8:return[3,10];case 9:return n.releaseLock(),[7];case 10:return[2]}})})}function Ss(t){return le(t?.getReader)}function Ke(t){if(t instanceof Se)return t;if(t!=null){if(ys(t))return Qk(t);if(vs(t))return e0(t);if(bs(t))return t0(t);if(ws(t))return Eg(t);if(Ts(t))return n0(t);if(Ss(t))return r0(t)}throw Es(t)}function Qk(t){return new Se(function(e){var n=t[$r]();if(le(n.subscribe))return n.subscribe(e);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function e0(t){return new Se(function(e){for(var n=0;n<t.length&&!e.closed;n++)e.next(t[n]);e.complete()})}function t0(t){return new Se(function(e){t.then(function(n){e.closed||(e.next(n),e.complete())},function(n){return e.error(n)}).then(null,us)})}function n0(t){return new Se(function(e){var n,r;try{for(var o=rn(t),i=o.next();!i.done;i=o.next()){var s=i.value;if(e.next(s),e.closed)return}}catch(a){n={error:a}}finally{try{i&&!i.done&&(r=o.return)&&r.call(o)}finally{if(n)throw n.error}}e.complete()})}function Eg(t){return new Se(function(e){o0(t,e).catch(function(n){return e.error(n)})})}function r0(t){return Eg(_s(t))}function o0(t,e){var n,r,o,i;return cg(this,void 0,void 0,function(){var s,a;return ls(this,function(c){switch(c.label){case 0:c.trys.push([0,5,6,11]),n=ug(t),c.label=1;case 1:return[4,n.next()];case 2:if(r=c.sent(),!!r.done)return[3,4];if(s=r.value,e.next(s),e.closed)return[2];c.label=3;case 3:return[3,1];case 4:return[3,11];case 5:return a=c.sent(),o={error:a},[3,11];case 6:return c.trys.push([6,,9,10]),r&&!r.done&&(i=n.return)?[4,i.call(n)]:[3,8];case 7:c.sent(),c.label=8;case 8:return[3,10];case 9:if(o)throw o.error;return[7];case 10:return[7];case 11:return e.complete(),[2]}})})}function wt(t,e,n,r,o){r===void 0&&(r=0),o===void 0&&(o=!1);var i=e.schedule(function(){n(),o?t.add(this.schedule(null,r)):this.unsubscribe()},r);if(t.add(i),!o)return i}function ks(t,e){return e===void 0&&(e=0),Ce(function(n,r){n.subscribe(Ge(r,function(o){return wt(r,t,function(){return r.next(o)},e)},function(){return wt(r,t,function(){return r.complete()},e)},function(o){return wt(r,t,function(){return r.error(o)},e)}))})}function As(t,e){return e===void 0&&(e=0),Ce(function(n,r){r.add(t.schedule(function(){return n.subscribe(r)},e))})}function xg(t,e){return Ke(t).pipe(As(e),ks(e))}function Tg(t,e){return Ke(t).pipe(As(e),ks(e))}function _g(t,e){return new Se(function(n){var r=0;return e.schedule(function(){r===t.length?n.complete():(n.next(t[r++]),n.closed||this.schedule())})})}function Sg(t,e){return new Se(function(n){var r;return wt(n,e,function(){r=t[xs](),wt(n,e,function(){var o,i,s;try{o=r.next(),i=o.value,s=o.done}catch(a){n.error(a);return}s?n.complete():n.next(i)},0,!0)}),function(){return le(r?.return)&&r.return()}})}function Rs(t,e){if(!t)throw new Error("Iterable cannot be null");return new Se(function(n){wt(n,e,function(){var r=t[Symbol.asyncIterator]();wt(n,e,function(){r.next().then(function(o){o.done?n.complete():n.next(o.value)})},0,!0)})})}function kg(t,e){return Rs(_s(t),e)}function Ag(t,e){if(t!=null){if(ys(t))return xg(t,e);if(vs(t))return _g(t,e);if(bs(t))return Tg(t,e);if(ws(t))return Rs(t,e);if(Ts(t))return Sg(t,e);if(Ss(t))return kg(t,e)}throw Es(t)}function on(t,e){return e?Ag(t,e):Ke(t)}function we(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var n=gs(t);return on(t,n)}function Y(t,e){var n=le(t)?t:function(){return t},r=function(o){return o.error(n())};return new Se(e?function(o){return e.schedule(r,0,o)}:r)}var Rg=Pr(function(t){return function(){t(this),this.name="EmptyError",this.message="no elements in sequence"}});function Is(t,e){var n=typeof e=="object";return new Promise(function(r,o){var i=!1,s;t.subscribe({next:function(a){s=a,i=!0},error:o,complete:function(){i?r(s):n?r(e.defaultValue):o(new Rg)}})})}function jt(t,e){return Ce(function(n,r){var o=0;n.subscribe(Ge(r,function(i){r.next(t.call(e,i,o++))}))})}function Ig(t,e,n,r,o,i,s,a){var c=[],l=0,d=0,u=!1,h=function(){u&&!c.length&&!l&&e.complete()},m=function(p){return l<r?f(p):c.push(p)},f=function(p){i&&e.next(p),l++;var v=!1;Ke(n(p,d++)).subscribe(Ge(e,function(A){o?.(A),i?m(A):e.next(A)},function(){v=!0},void 0,function(){if(v)try{l--;for(var A=function(){var x=c.shift();s?wt(e,s,function(){return f(x)}):f(x)};c.length&&l<r;)A();h()}catch(x){e.error(x)}}))};return t.subscribe(Ge(e,m,function(){u=!0,h()})),function(){a?.()}}function ut(t,e,n){return n===void 0&&(n=1/0),le(e)?ut(function(r,o){return jt(function(i,s){return e(r,i,o,s)})(Ke(t(r,o)))},n):(typeof e=="number"&&(n=e),Ce(function(r,o){return Ig(r,o,t,n)}))}function Cg(t){return t===void 0&&(t=1/0),ut(Ur,t)}function Ng(){return Cg(1)}function Gn(t){return new Se(function(e){Ke(t()).subscribe(e)})}function ku(t,e){return Ce(function(n,r){var o=0;n.subscribe(Ge(r,function(i){return t.call(e,i,o++)&&r.next(i)}))})}function Hr(t){return Ce(function(e,n){var r=null,o=!1,i;r=e.subscribe(Ge(n,void 0,void 0,function(s){i=Ke(t(s,Hr(t)(e))),r?(r.unsubscribe(),r=null,i.subscribe(n)):o=!0})),o&&(r.unsubscribe(),r=null,i.subscribe(n))})}function Au(t,e){return le(e)?ut(t,e,1):ut(t,1)}function Og(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var n=gs(t);return Ce(function(r,o){Ng()(on(Gt([r],Ft(t)),n)).subscribe(o)})}function Ru(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];return Og.apply(void 0,Gt([],Ft(t)))}function Iu(t){return Ce(function(e,n){var r=!1;e.subscribe(Ge(n,function(o){r=!0,n.next(o)},function(){r||n.next(t),n.complete()}))})}function Bn(t){return Ce(function(e,n){try{e.subscribe(n)}finally{n.add(t)}})}function Cu(t,e){return Ce(function(n,r){var o=null,i=0,s=!1,a=function(){return s&&!o&&r.complete()};n.subscribe(Ge(r,function(c){o?.unsubscribe();var l=0,d=i++;Ke(t(c,d)).subscribe(o=Ge(r,function(u){return r.next(e?e(c,u,d,l++):u)},function(){o=null,a()}))},function(){s=!0,a()}))})}function Cs(t){return Ce(function(e,n){Ke(t).subscribe(Ge(n,function(){return n.complete()},$o)),!n.closed&&e.subscribe(n)})}function Ns(t,e,n){var r=le(t)||e||n?{next:t,error:e,complete:n}:t;return r?Ce(function(o,i){var s;(s=r.subscribe)===null||s===void 0||s.call(r);var a=!0;o.subscribe(Ge(i,function(c){var l;(l=r.next)===null||l===void 0||l.call(r,c),i.next(c)},function(){var c;a=!1,(c=r.complete)===null||c===void 0||c.call(r),i.complete()},function(c){var l;a=!1,(l=r.error)===null||l===void 0||l.call(r,c),i.error(c)},function(){var c,l;a&&((c=r.unsubscribe)===null||c===void 0||c.call(r)),(l=r.finalize)===null||l===void 0||l.call(r)}))}):Ur}function Mg(t){return` \r
	`.indexOf(t)>=0}function Os(t){for(var e=["topLevel"],n=0,r,o,i,s=function(x){return e.push(x)},a=function(x){return e[e.length-1]=x},c=function(x){r==null&&(r=n,o=e.length,i=x)},l=function(x){x===i&&(r=void 0,o=void 0,i=void 0)},d=function(){return e.pop()},u=function(){return n--},h=function(x){if("0"<=x&&x<="9"){s("number");return}switch(x){case'"':s("string");return;case"-":s("numberNeedsDigit");return;case"t":s("true");return;case"f":s("false");return;case"n":s("null");return;case"[":s("arrayNeedsValue");return;case"{":s("objectNeedsKey");return}},m=t.length;n<m;n++){var f=t[n];switch(e[e.length-1]){case"topLevel":h(f);break;case"string":switch(f){case'"':d();break;case"\\":c("stringEscape"),s("stringEscaped");break}break;case"stringEscaped":f==="u"?s("stringUnicode"):(l("stringEscape"),d());break;case"stringUnicode":n-t.lastIndexOf("u",n)===4&&(l("stringEscape"),d());break;case"number":f==="."?a("numberNeedsDigit"):f==="e"||f==="E"?a("numberNeedsExponent"):(f<"0"||f>"9")&&(u(),d());break;case"numberNeedsDigit":a("number");break;case"numberNeedsExponent":a(f==="+"||f==="-"?"numberNeedsDigit":"number");break;case"true":case"false":case"null":(f<"a"||f>"z")&&(u(),d());break;case"arrayNeedsValue":f==="]"?d():Mg(f)||(l("collectionItem"),a("arrayNeedsComma"),h(f));break;case"arrayNeedsComma":f==="]"?d():f===","&&(c("collectionItem"),a("arrayNeedsValue"));break;case"objectNeedsKey":f==="}"?d():f==='"'&&(c("collectionItem"),a("objectNeedsColon"),s("string"));break;case"objectNeedsColon":f===":"&&a("objectNeedsValue");break;case"objectNeedsValue":Mg(f)||(l("collectionItem"),a("objectNeedsComma"),h(f));break;case"objectNeedsComma":f==="}"?d():f===","&&(c("collectionItem"),a("objectNeedsKey"));break}}o!=null&&(e.length=o);for(var p=[r!=null?t.slice(0,r):t],v=function(x){return p.push(x.slice(t.length-t.lastIndexOf(x[0])))},A=e.length-1;A>=0;A--)switch(e[A]){case"string":p.push('"');break;case"numberNeedsDigit":case"numberNeedsExponent":p.push("0");break;case"true":v("true");break;case"false":v("false");break;case"null":v("null");break;case"arrayNeedsValue":case"arrayNeedsComma":p.push("]");break;case"objectNeedsKey":case"objectNeedsColon":case"objectNeedsValue":case"objectNeedsComma":p.push("}");break}return p.join("")}var i0=Object.freeze({status:"aborted"});function C(t,e,n){function r(a,c){var l;Object.defineProperty(a,"_zod",{value:a._zod??{},enumerable:!1}),(l=a._zod).traits??(l.traits=new Set),a._zod.traits.add(t),e(a,c);for(let d in s.prototype)d in a||Object.defineProperty(a,d,{value:s.prototype[d].bind(a)});a._zod.constr=s,a._zod.def=c}let o=n?.Parent??Object;class i extends o{}Object.defineProperty(i,"name",{value:t});function s(a){var c;let l=n?.Parent?new i:this;r(l,a),(c=l._zod).deferred??(c.deferred=[]);for(let d of l._zod.deferred)d();return l}return Object.defineProperty(s,"init",{value:r}),Object.defineProperty(s,Symbol.hasInstance,{value:a=>n?.Parent&&a instanceof n.Parent?!0:a?._zod?.traits?.has(t)}),Object.defineProperty(s,"name",{value:t}),s}var sn=class extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}},Ms={};function rt(t){return t&&Object.assign(Ms,t),Ms}var ye={};sd(ye,{BIGINT_FORMAT_RANGES:()=>Lg,Class:()=>Ou,NUMBER_FORMAT_RANGES:()=>Hu,aborted:()=>Vn,allowsEval:()=>Du,assert:()=>d0,assertEqual:()=>s0,assertIs:()=>l0,assertNever:()=>c0,assertNotEqual:()=>a0,assignProp:()=>zu,cached:()=>Fo,captureStackTrace:()=>Ls,cleanEnum:()=>T0,cleanRegex:()=>Bo,clone:()=>kt,createTransparentProxy:()=>g0,defineLazy:()=>ve,esc:()=>jn,escapeRegex:()=>gn,extend:()=>y0,finalizeIssue:()=>At,floatSafeRemainder:()=>Lu,getElementAtPath:()=>u0,getEnumValues:()=>Mu,getLengthableOrigin:()=>jo,getParsedType:()=>m0,getSizableOrigin:()=>zg,isObject:()=>Fr,isPlainObject:()=>Gr,issue:()=>Fu,joinValues:()=>Ps,jsonStringifyReplacer:()=>Pu,merge:()=>w0,normalizeParams:()=>K,nullish:()=>Go,numKeys:()=>f0,omit:()=>b0,optionalKeys:()=>Uu,partial:()=>E0,pick:()=>v0,prefixIssues:()=>Vt,primitiveTypes:()=>Pg,promiseAllObject:()=>h0,propertyKeyTypes:()=>$u,randomString:()=>p0,required:()=>x0,stringifyPrimitive:()=>zs,unwrapMessage:()=>Ho});function s0(t){return t}function a0(t){return t}function l0(t){}function c0(t){throw new Error}function d0(t){}function Mu(t){let e=Object.values(t).filter(r=>typeof r=="number");return Object.entries(t).filter(([r,o])=>e.indexOf(+r)===-1).map(([r,o])=>o)}function Ps(t,e="|"){return t.map(n=>zs(n)).join(e)}function Pu(t,e){return typeof e=="bigint"?e.toString():e}function Fo(t){return{get value(){{let n=t();return Object.defineProperty(this,"value",{value:n}),n}throw new Error("cached value already set")}}}function Go(t){return t==null}function Bo(t){let e=t.startsWith("^")?1:0,n=t.endsWith("$")?t.length-1:t.length;return t.slice(e,n)}function Lu(t,e){let n=(t.toString().split(".")[1]||"").length,r=(e.toString().split(".")[1]||"").length,o=n>r?n:r,i=Number.parseInt(t.toFixed(o).replace(".","")),s=Number.parseInt(e.toFixed(o).replace(".",""));return i%s/10**o}function ve(t,e,n){Object.defineProperty(t,e,{get(){{let o=n();return t[e]=o,o}throw new Error("cached value already set")},set(o){Object.defineProperty(t,e,{value:o})},configurable:!0})}function zu(t,e,n){Object.defineProperty(t,e,{value:n,writable:!0,enumerable:!0,configurable:!0})}function u0(t,e){return e?e.reduce((n,r)=>n?.[r],t):t}function h0(t){let e=Object.keys(t),n=e.map(r=>t[r]);return Promise.all(n).then(r=>{let o={};for(let i=0;i<e.length;i++)o[e[i]]=r[i];return o})}function p0(t=10){let e="abcdefghijklmnopqrstuvwxyz",n="";for(let r=0;r<t;r++)n+=e[Math.floor(Math.random()*e.length)];return n}function jn(t){return JSON.stringify(t)}var Ls=Error.captureStackTrace?Error.captureStackTrace:(...t)=>{};function Fr(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}var Du=Fo(()=>{if(typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{let t=Function;return new t(""),!0}catch{return!1}});function Gr(t){if(Fr(t)===!1)return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;return!(Fr(n)===!1||Object.prototype.hasOwnProperty.call(n,"isPrototypeOf")===!1)}function f0(t){let e=0;for(let n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}var m0=t=>{let e=typeof t;switch(e){case"undefined":return"undefined";case"string":return"string";case"number":return Number.isNaN(t)?"nan":"number";case"boolean":return"boolean";case"function":return"function";case"bigint":return"bigint";case"symbol":return"symbol";case"object":return Array.isArray(t)?"array":t===null?"null":t.then&&typeof t.then=="function"&&t.catch&&typeof t.catch=="function"?"promise":typeof Map<"u"&&t instanceof Map?"map":typeof Set<"u"&&t instanceof Set?"set":typeof Date<"u"&&t instanceof Date?"date":typeof File<"u"&&t instanceof File?"file":"object";default:throw new Error(`Unknown data type: ${e}`)}},$u=new Set(["string","number","symbol"]),Pg=new Set(["string","number","bigint","boolean","symbol","undefined"]);function gn(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function kt(t,e,n){let r=new t._zod.constr(e??t._zod.def);return(!e||n?.parent)&&(r._zod.parent=t),r}function K(t){let e=t;if(!e)return{};if(typeof e=="string")return{error:()=>e};if(e?.message!==void 0){if(e?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");e.error=e.message}return delete e.message,typeof e.error=="string"?{...e,error:()=>e.error}:e}function g0(t){let e;return new Proxy({},{get(n,r,o){return e??(e=t()),Reflect.get(e,r,o)},set(n,r,o,i){return e??(e=t()),Reflect.set(e,r,o,i)},has(n,r){return e??(e=t()),Reflect.has(e,r)},deleteProperty(n,r){return e??(e=t()),Reflect.deleteProperty(e,r)},ownKeys(n){return e??(e=t()),Reflect.ownKeys(e)},getOwnPropertyDescriptor(n,r){return e??(e=t()),Reflect.getOwnPropertyDescriptor(e,r)},defineProperty(n,r,o){return e??(e=t()),Reflect.defineProperty(e,r,o)}})}function zs(t){return typeof t=="bigint"?t.toString()+"n":typeof t=="string"?`"${t}"`:`${t}`}function Uu(t){return Object.keys(t).filter(e=>t[e]._zod.optin==="optional"&&t[e]._zod.optout==="optional")}var Hu={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},Lg={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function v0(t,e){let n={},r=t._zod.def;for(let o in e){if(!(o in r.shape))throw new Error(`Unrecognized key: "${o}"`);e[o]&&(n[o]=r.shape[o])}return kt(t,{...t._zod.def,shape:n,checks:[]})}function b0(t,e){let n={...t._zod.def.shape},r=t._zod.def;for(let o in e){if(!(o in r.shape))throw new Error(`Unrecognized key: "${o}"`);e[o]&&delete n[o]}return kt(t,{...t._zod.def,shape:n,checks:[]})}function y0(t,e){if(!Gr(e))throw new Error("Invalid input to extend: expected a plain object");let n={...t._zod.def,get shape(){let r={...t._zod.def.shape,...e};return zu(this,"shape",r),r},checks:[]};return kt(t,n)}function w0(t,e){return kt(t,{...t._zod.def,get shape(){let n={...t._zod.def.shape,...e._zod.def.shape};return zu(this,"shape",n),n},catchall:e._zod.def.catchall,checks:[]})}function E0(t,e,n){let r=e._zod.def.shape,o={...r};if(n)for(let i in n){if(!(i in r))throw new Error(`Unrecognized key: "${i}"`);n[i]&&(o[i]=t?new t({type:"optional",innerType:r[i]}):r[i])}else for(let i in r)o[i]=t?new t({type:"optional",innerType:r[i]}):r[i];return kt(e,{...e._zod.def,shape:o,checks:[]})}function x0(t,e,n){let r=e._zod.def.shape,o={...r};if(n)for(let i in n){if(!(i in o))throw new Error(`Unrecognized key: "${i}"`);n[i]&&(o[i]=new t({type:"nonoptional",innerType:r[i]}))}else for(let i in r)o[i]=new t({type:"nonoptional",innerType:r[i]});return kt(e,{...e._zod.def,shape:o,checks:[]})}function Vn(t,e=0){for(let n=e;n<t.issues.length;n++)if(t.issues[n]?.continue!==!0)return!0;return!1}function Vt(t,e){return e.map(n=>{var r;return(r=n).path??(r.path=[]),n.path.unshift(t),n})}function Ho(t){return typeof t=="string"?t:t?.message}function At(t,e,n){let r={...t,path:t.path??[]};if(!t.message){let o=Ho(t.inst?._zod.def?.error?.(t))??Ho(e?.error?.(t))??Ho(n.customError?.(t))??Ho(n.localeError?.(t))??"Invalid input";r.message=o}return delete r.inst,delete r.continue,e?.reportInput||delete r.input,r}function zg(t){return t instanceof Set?"set":t instanceof Map?"map":t instanceof File?"file":"unknown"}function jo(t){return Array.isArray(t)?"array":typeof t=="string"?"string":"unknown"}function Fu(...t){let[e,n,r]=t;return typeof e=="string"?{message:e,code:"custom",input:n,inst:r}:{...e}}function T0(t){return Object.entries(t).filter(([e,n])=>Number.isNaN(Number.parseInt(e,10))).map(e=>e[1])}var Ou=class{constructor(...e){}};var Dg=(t,e)=>{t.name="$ZodError",Object.defineProperty(t,"_zod",{value:t._zod,enumerable:!1}),Object.defineProperty(t,"issues",{value:e,enumerable:!1}),Object.defineProperty(t,"message",{get(){return JSON.stringify(e,Pu,2)},enumerable:!0}),Object.defineProperty(t,"toString",{value:()=>t.message,enumerable:!1})},Ds=C("$ZodError",Dg),Gu=C("$ZodError",Dg,{Parent:Error});function Bu(t,e=n=>n.message){let n={},r=[];for(let o of t.issues)o.path.length>0?(n[o.path[0]]=n[o.path[0]]||[],n[o.path[0]].push(e(o))):r.push(e(o));return{formErrors:r,fieldErrors:n}}function ju(t,e){let n=e||function(i){return i.message},r={_errors:[]},o=i=>{for(let s of i.issues)if(s.code==="invalid_union"&&s.errors.length)s.errors.map(a=>o({issues:a}));else if(s.code==="invalid_key")o({issues:s.issues});else if(s.code==="invalid_element")o({issues:s.issues});else if(s.path.length===0)r._errors.push(n(s));else{let a=r,c=0;for(;c<s.path.length;){let l=s.path[c];c===s.path.length-1?(a[l]=a[l]||{_errors:[]},a[l]._errors.push(n(s))):a[l]=a[l]||{_errors:[]},a=a[l],c++}}};return o(t),r}var $g=t=>(e,n,r,o)=>{let i=r?Object.assign(r,{async:!1}):{async:!1},s=e._zod.run({value:n,issues:[]},i);if(s instanceof Promise)throw new sn;if(s.issues.length){let a=new(o?.Err??t)(s.issues.map(c=>At(c,i,rt())));throw Ls(a,o?.callee),a}return s.value};var Ug=t=>async(e,n,r,o)=>{let i=r?Object.assign(r,{async:!0}):{async:!0},s=e._zod.run({value:n,issues:[]},i);if(s instanceof Promise&&(s=await s),s.issues.length){let a=new(o?.Err??t)(s.issues.map(c=>At(c,i,rt())));throw Ls(a,o?.callee),a}return s.value};var Vu=t=>(e,n,r)=>{let o=r?{...r,async:!1}:{async:!1},i=e._zod.run({value:n,issues:[]},o);if(i instanceof Promise)throw new sn;return i.issues.length?{success:!1,error:new(t??Ds)(i.issues.map(s=>At(s,o,rt())))}:{success:!0,data:i.value}},Hg=Vu(Gu),Zu=t=>async(e,n,r)=>{let o=r?Object.assign(r,{async:!0}):{async:!0},i=e._zod.run({value:n,issues:[]},o);return i instanceof Promise&&(i=await i),i.issues.length?{success:!1,error:new t(i.issues.map(s=>At(s,o,rt())))}:{success:!0,data:i.value}},Fg=Zu(Gu);var Gg=/^[cC][^\s-]{8,}$/,Bg=/^[0-9a-z]+$/,jg=/^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,Vg=/^[0-9a-vA-V]{20}$/,Zg=/^[A-Za-z0-9]{27}$/,Wg=/^[a-zA-Z0-9_-]{21}$/,qg=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;var Yg=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Wu=t=>t?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${t}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/;var Kg=/^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;var S0="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";function Xg(){return new RegExp(S0,"u")}var Jg=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Qg=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/,ev=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,tv=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,nv=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,qu=/^[A-Za-z0-9_-]*$/,rv=/^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/;var ov=/^\+(?:[0-9]){6,14}[0-9]$/,iv="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",sv=new RegExp(`^${iv}$`);function av(t){let e="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof t.precision=="number"?t.precision===-1?`${e}`:t.precision===0?`${e}:[0-5]\\d`:`${e}:[0-5]\\d\\.\\d{${t.precision}}`:`${e}(?::[0-5]\\d(?:\\.\\d+)?)?`}function lv(t){return new RegExp(`^${av(t)}$`)}function cv(t){let e=av({precision:t.precision}),n=["Z"];t.local&&n.push(""),t.offset&&n.push("([+-]\\d{2}:\\d{2})");let r=`${e}(?:${n.join("|")})`;return new RegExp(`^${iv}T(?:${r})$`)}var dv=t=>{let e=t?`[\\s\\S]{${t?.minimum??0},${t?.maximum??""}}`:"[\\s\\S]*";return new RegExp(`^${e}$`)};var uv=/^\d+$/,hv=/^-?\d+(?:\.\d+)?/i,pv=/true|false/i;var fv=/^[^A-Z]*$/,mv=/^[^a-z]*$/;var it=C("$ZodCheck",(t,e)=>{var n;t._zod??(t._zod={}),t._zod.def=e,(n=t._zod).onattach??(n.onattach=[])}),gv={number:"number",bigint:"bigint",object:"date"},Yu=C("$ZodCheckLessThan",(t,e)=>{it.init(t,e);let n=gv[typeof e.value];t._zod.onattach.push(r=>{let o=r._zod.bag,i=(e.inclusive?o.maximum:o.exclusiveMaximum)??Number.POSITIVE_INFINITY;e.value<i&&(e.inclusive?o.maximum=e.value:o.exclusiveMaximum=e.value)}),t._zod.check=r=>{(e.inclusive?r.value<=e.value:r.value<e.value)||r.issues.push({origin:n,code:"too_big",maximum:e.value,input:r.value,inclusive:e.inclusive,inst:t,continue:!e.abort})}}),Ku=C("$ZodCheckGreaterThan",(t,e)=>{it.init(t,e);let n=gv[typeof e.value];t._zod.onattach.push(r=>{let o=r._zod.bag,i=(e.inclusive?o.minimum:o.exclusiveMinimum)??Number.NEGATIVE_INFINITY;e.value>i&&(e.inclusive?o.minimum=e.value:o.exclusiveMinimum=e.value)}),t._zod.check=r=>{(e.inclusive?r.value>=e.value:r.value>e.value)||r.issues.push({origin:n,code:"too_small",minimum:e.value,input:r.value,inclusive:e.inclusive,inst:t,continue:!e.abort})}}),vv=C("$ZodCheckMultipleOf",(t,e)=>{it.init(t,e),t._zod.onattach.push(n=>{var r;(r=n._zod.bag).multipleOf??(r.multipleOf=e.value)}),t._zod.check=n=>{if(typeof n.value!=typeof e.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof n.value=="bigint"?n.value%e.value===BigInt(0):Lu(n.value,e.value)===0)||n.issues.push({origin:typeof n.value,code:"not_multiple_of",divisor:e.value,input:n.value,inst:t,continue:!e.abort})}}),bv=C("$ZodCheckNumberFormat",(t,e)=>{it.init(t,e),e.format=e.format||"float64";let n=e.format?.includes("int"),r=n?"int":"number",[o,i]=Hu[e.format];t._zod.onattach.push(s=>{let a=s._zod.bag;a.format=e.format,a.minimum=o,a.maximum=i,n&&(a.pattern=uv)}),t._zod.check=s=>{let a=s.value;if(n){if(!Number.isInteger(a)){s.issues.push({expected:r,format:e.format,code:"invalid_type",input:a,inst:t});return}if(!Number.isSafeInteger(a)){a>0?s.issues.push({input:a,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:t,origin:r,continue:!e.abort}):s.issues.push({input:a,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:t,origin:r,continue:!e.abort});return}}a<o&&s.issues.push({origin:"number",input:a,code:"too_small",minimum:o,inclusive:!0,inst:t,continue:!e.abort}),a>i&&s.issues.push({origin:"number",input:a,code:"too_big",maximum:i,inst:t})}});var yv=C("$ZodCheckMaxLength",(t,e)=>{var n;it.init(t,e),(n=t._zod.def).when??(n.when=r=>{let o=r.value;return!Go(o)&&o.length!==void 0}),t._zod.onattach.push(r=>{let o=r._zod.bag.maximum??Number.POSITIVE_INFINITY;e.maximum<o&&(r._zod.bag.maximum=e.maximum)}),t._zod.check=r=>{let o=r.value;if(o.length<=e.maximum)return;let s=jo(o);r.issues.push({origin:s,code:"too_big",maximum:e.maximum,inclusive:!0,input:o,inst:t,continue:!e.abort})}}),wv=C("$ZodCheckMinLength",(t,e)=>{var n;it.init(t,e),(n=t._zod.def).when??(n.when=r=>{let o=r.value;return!Go(o)&&o.length!==void 0}),t._zod.onattach.push(r=>{let o=r._zod.bag.minimum??Number.NEGATIVE_INFINITY;e.minimum>o&&(r._zod.bag.minimum=e.minimum)}),t._zod.check=r=>{let o=r.value;if(o.length>=e.minimum)return;let s=jo(o);r.issues.push({origin:s,code:"too_small",minimum:e.minimum,inclusive:!0,input:o,inst:t,continue:!e.abort})}}),Ev=C("$ZodCheckLengthEquals",(t,e)=>{var n;it.init(t,e),(n=t._zod.def).when??(n.when=r=>{let o=r.value;return!Go(o)&&o.length!==void 0}),t._zod.onattach.push(r=>{let o=r._zod.bag;o.minimum=e.length,o.maximum=e.length,o.length=e.length}),t._zod.check=r=>{let o=r.value,i=o.length;if(i===e.length)return;let s=jo(o),a=i>e.length;r.issues.push({origin:s,...a?{code:"too_big",maximum:e.length}:{code:"too_small",minimum:e.length},inclusive:!0,exact:!0,input:r.value,inst:t,continue:!e.abort})}}),Vo=C("$ZodCheckStringFormat",(t,e)=>{var n,r;it.init(t,e),t._zod.onattach.push(o=>{let i=o._zod.bag;i.format=e.format,e.pattern&&(i.patterns??(i.patterns=new Set),i.patterns.add(e.pattern))}),e.pattern?(n=t._zod).check??(n.check=o=>{e.pattern.lastIndex=0,!e.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:e.format,input:o.value,...e.pattern?{pattern:e.pattern.toString()}:{},inst:t,continue:!e.abort})}):(r=t._zod).check??(r.check=()=>{})}),xv=C("$ZodCheckRegex",(t,e)=>{Vo.init(t,e),t._zod.check=n=>{e.pattern.lastIndex=0,!e.pattern.test(n.value)&&n.issues.push({origin:"string",code:"invalid_format",format:"regex",input:n.value,pattern:e.pattern.toString(),inst:t,continue:!e.abort})}}),Tv=C("$ZodCheckLowerCase",(t,e)=>{e.pattern??(e.pattern=fv),Vo.init(t,e)}),_v=C("$ZodCheckUpperCase",(t,e)=>{e.pattern??(e.pattern=mv),Vo.init(t,e)}),Sv=C("$ZodCheckIncludes",(t,e)=>{it.init(t,e);let n=gn(e.includes),r=new RegExp(typeof e.position=="number"?`^.{${e.position}}${n}`:n);e.pattern=r,t._zod.onattach.push(o=>{let i=o._zod.bag;i.patterns??(i.patterns=new Set),i.patterns.add(r)}),t._zod.check=o=>{o.value.includes(e.includes,e.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:e.includes,input:o.value,inst:t,continue:!e.abort})}}),kv=C("$ZodCheckStartsWith",(t,e)=>{it.init(t,e);let n=new RegExp(`^${gn(e.prefix)}.*`);e.pattern??(e.pattern=n),t._zod.onattach.push(r=>{let o=r._zod.bag;o.patterns??(o.patterns=new Set),o.patterns.add(n)}),t._zod.check=r=>{r.value.startsWith(e.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:e.prefix,input:r.value,inst:t,continue:!e.abort})}}),Av=C("$ZodCheckEndsWith",(t,e)=>{it.init(t,e);let n=new RegExp(`.*${gn(e.suffix)}$`);e.pattern??(e.pattern=n),t._zod.onattach.push(r=>{let o=r._zod.bag;o.patterns??(o.patterns=new Set),o.patterns.add(n)}),t._zod.check=r=>{r.value.endsWith(e.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:e.suffix,input:r.value,inst:t,continue:!e.abort})}});var Rv=C("$ZodCheckOverwrite",(t,e)=>{it.init(t,e),t._zod.check=n=>{n.value=e.tx(n.value)}});var Us=class{constructor(e=[]){this.content=[],this.indent=0,this&&(this.args=e)}indented(e){this.indent+=1,e(this),this.indent-=1}write(e){if(typeof e=="function"){e(this,{execution:"sync"}),e(this,{execution:"async"});return}let r=e.split(`
`).filter(s=>s),o=Math.min(...r.map(s=>s.length-s.trimStart().length)),i=r.map(s=>s.slice(o)).map(s=>" ".repeat(this.indent*2)+s);for(let s of i)this.content.push(s)}compile(){let e=Function,n=this?.args,o=[...(this?.content??[""]).map(i=>`  ${i}`)];return new e(...n,o.join(`
`))}};var Cv={major:4,minor:0,patch:0};var xe=C("$ZodType",(t,e)=>{var n;t??(t={}),t._zod.def=e,t._zod.bag=t._zod.bag||{},t._zod.version=Cv;let r=[...t._zod.def.checks??[]];t._zod.traits.has("$ZodCheck")&&r.unshift(t);for(let o of r)for(let i of o._zod.onattach)i(t);if(r.length===0)(n=t._zod).deferred??(n.deferred=[]),t._zod.deferred?.push(()=>{t._zod.run=t._zod.parse});else{let o=(i,s,a)=>{let c=Vn(i),l;for(let d of s){if(d._zod.def.when){if(!d._zod.def.when(i))continue}else if(c)continue;let u=i.issues.length,h=d._zod.check(i);if(h instanceof Promise&&a?.async===!1)throw new sn;if(l||h instanceof Promise)l=(l??Promise.resolve()).then(async()=>{await h,i.issues.length!==u&&(c||(c=Vn(i,u)))});else{if(i.issues.length===u)continue;c||(c=Vn(i,u))}}return l?l.then(()=>i):i};t._zod.run=(i,s)=>{let a=t._zod.parse(i,s);if(a instanceof Promise){if(s.async===!1)throw new sn;return a.then(c=>o(c,r,s))}return o(a,r,s)}}t["~standard"]={validate:o=>{try{let i=Hg(t,o);return i.success?{value:i.data}:{issues:i.error?.issues}}catch{return Fg(t,o).then(s=>s.success?{value:s.data}:{issues:s.error?.issues})}},vendor:"zod",version:1}}),Fs=C("$ZodString",(t,e)=>{xe.init(t,e),t._zod.pattern=[...t?._zod.bag?.patterns??[]].pop()??dv(t._zod.bag),t._zod.parse=(n,r)=>{if(e.coerce)try{n.value=String(n.value)}catch{}return typeof n.value=="string"||n.issues.push({expected:"string",code:"invalid_type",input:n.value,inst:t}),n}}),Re=C("$ZodStringFormat",(t,e)=>{Vo.init(t,e),Fs.init(t,e)}),Hv=C("$ZodGUID",(t,e)=>{e.pattern??(e.pattern=Yg),Re.init(t,e)}),Fv=C("$ZodUUID",(t,e)=>{if(e.version){let r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[e.version];if(r===void 0)throw new Error(`Invalid UUID version: "${e.version}"`);e.pattern??(e.pattern=Wu(r))}else e.pattern??(e.pattern=Wu());Re.init(t,e)}),Gv=C("$ZodEmail",(t,e)=>{e.pattern??(e.pattern=Kg),Re.init(t,e)}),Bv=C("$ZodURL",(t,e)=>{Re.init(t,e),t._zod.check=n=>{try{let r=n.value,o=new URL(r),i=o.href;e.hostname&&(e.hostname.lastIndex=0,e.hostname.test(o.hostname)||n.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:rv.source,input:n.value,inst:t,continue:!e.abort})),e.protocol&&(e.protocol.lastIndex=0,e.protocol.test(o.protocol.endsWith(":")?o.protocol.slice(0,-1):o.protocol)||n.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:e.protocol.source,input:n.value,inst:t,continue:!e.abort})),!r.endsWith("/")&&i.endsWith("/")?n.value=i.slice(0,-1):n.value=i;return}catch{n.issues.push({code:"invalid_format",format:"url",input:n.value,inst:t,continue:!e.abort})}}}),jv=C("$ZodEmoji",(t,e)=>{e.pattern??(e.pattern=Xg()),Re.init(t,e)}),Vv=C("$ZodNanoID",(t,e)=>{e.pattern??(e.pattern=Wg),Re.init(t,e)}),Zv=C("$ZodCUID",(t,e)=>{e.pattern??(e.pattern=Gg),Re.init(t,e)}),Wv=C("$ZodCUID2",(t,e)=>{e.pattern??(e.pattern=Bg),Re.init(t,e)}),qv=C("$ZodULID",(t,e)=>{e.pattern??(e.pattern=jg),Re.init(t,e)}),Yv=C("$ZodXID",(t,e)=>{e.pattern??(e.pattern=Vg),Re.init(t,e)}),Kv=C("$ZodKSUID",(t,e)=>{e.pattern??(e.pattern=Zg),Re.init(t,e)}),Xv=C("$ZodISODateTime",(t,e)=>{e.pattern??(e.pattern=cv(e)),Re.init(t,e)}),Jv=C("$ZodISODate",(t,e)=>{e.pattern??(e.pattern=sv),Re.init(t,e)}),Qv=C("$ZodISOTime",(t,e)=>{e.pattern??(e.pattern=lv(e)),Re.init(t,e)}),eb=C("$ZodISODuration",(t,e)=>{e.pattern??(e.pattern=qg),Re.init(t,e)}),tb=C("$ZodIPv4",(t,e)=>{e.pattern??(e.pattern=Jg),Re.init(t,e),t._zod.onattach.push(n=>{let r=n._zod.bag;r.format="ipv4"})}),nb=C("$ZodIPv6",(t,e)=>{e.pattern??(e.pattern=Qg),Re.init(t,e),t._zod.onattach.push(n=>{let r=n._zod.bag;r.format="ipv6"}),t._zod.check=n=>{try{new URL(`http://[${n.value}]`)}catch{n.issues.push({code:"invalid_format",format:"ipv6",input:n.value,inst:t,continue:!e.abort})}}}),rb=C("$ZodCIDRv4",(t,e)=>{e.pattern??(e.pattern=ev),Re.init(t,e)}),ob=C("$ZodCIDRv6",(t,e)=>{e.pattern??(e.pattern=tv),Re.init(t,e),t._zod.check=n=>{let[r,o]=n.value.split("/");try{if(!o)throw new Error;let i=Number(o);if(`${i}`!==o)throw new Error;if(i<0||i>128)throw new Error;new URL(`http://[${r}]`)}catch{n.issues.push({code:"invalid_format",format:"cidrv6",input:n.value,inst:t,continue:!e.abort})}}});function ib(t){if(t==="")return!0;if(t.length%4!==0)return!1;try{return atob(t),!0}catch{return!1}}var sb=C("$ZodBase64",(t,e)=>{e.pattern??(e.pattern=nv),Re.init(t,e),t._zod.onattach.push(n=>{n._zod.bag.contentEncoding="base64"}),t._zod.check=n=>{ib(n.value)||n.issues.push({code:"invalid_format",format:"base64",input:n.value,inst:t,continue:!e.abort})}});function k0(t){if(!qu.test(t))return!1;let e=t.replace(/[-_]/g,r=>r==="-"?"+":"/"),n=e.padEnd(Math.ceil(e.length/4)*4,"=");return ib(n)}var ab=C("$ZodBase64URL",(t,e)=>{e.pattern??(e.pattern=qu),Re.init(t,e),t._zod.onattach.push(n=>{n._zod.bag.contentEncoding="base64url"}),t._zod.check=n=>{k0(n.value)||n.issues.push({code:"invalid_format",format:"base64url",input:n.value,inst:t,continue:!e.abort})}}),lb=C("$ZodE164",(t,e)=>{e.pattern??(e.pattern=ov),Re.init(t,e)});function A0(t,e=null){try{let n=t.split(".");if(n.length!==3)return!1;let[r]=n;if(!r)return!1;let o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||e&&(!("alg"in o)||o.alg!==e))}catch{return!1}}var cb=C("$ZodJWT",(t,e)=>{Re.init(t,e),t._zod.check=n=>{A0(n.value,e.alg)||n.issues.push({code:"invalid_format",format:"jwt",input:n.value,inst:t,continue:!e.abort})}});var Ju=C("$ZodNumber",(t,e)=>{xe.init(t,e),t._zod.pattern=t._zod.bag.pattern??hv,t._zod.parse=(n,r)=>{if(e.coerce)try{n.value=Number(n.value)}catch{}let o=n.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return n;let i=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:"Infinity":void 0;return n.issues.push({expected:"number",code:"invalid_type",input:o,inst:t,...i?{received:i}:{}}),n}}),db=C("$ZodNumber",(t,e)=>{bv.init(t,e),Ju.init(t,e)}),ub=C("$ZodBoolean",(t,e)=>{xe.init(t,e),t._zod.pattern=pv,t._zod.parse=(n,r)=>{if(e.coerce)try{n.value=!!n.value}catch{}let o=n.value;return typeof o=="boolean"||n.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:t}),n}});var hb=C("$ZodAny",(t,e)=>{xe.init(t,e),t._zod.parse=n=>n}),pb=C("$ZodUnknown",(t,e)=>{xe.init(t,e),t._zod.parse=n=>n}),fb=C("$ZodNever",(t,e)=>{xe.init(t,e),t._zod.parse=(n,r)=>(n.issues.push({expected:"never",code:"invalid_type",input:n.value,inst:t}),n)});function Nv(t,e,n){t.issues.length&&e.issues.push(...Vt(n,t.issues)),e.value[n]=t.value}var mb=C("$ZodArray",(t,e)=>{xe.init(t,e),t._zod.parse=(n,r)=>{let o=n.value;if(!Array.isArray(o))return n.issues.push({expected:"array",code:"invalid_type",input:o,inst:t}),n;n.value=Array(o.length);let i=[];for(let s=0;s<o.length;s++){let a=o[s],c=e.element._zod.run({value:a,issues:[]},r);c instanceof Promise?i.push(c.then(l=>Nv(l,n,s))):Nv(c,n,s)}return i.length?Promise.all(i).then(()=>n):n}});function Hs(t,e,n){t.issues.length&&e.issues.push(...Vt(n,t.issues)),e.value[n]=t.value}function Ov(t,e,n,r){t.issues.length?r[n]===void 0?n in r?e.value[n]=void 0:e.value[n]=t.value:e.issues.push(...Vt(n,t.issues)):t.value===void 0?n in r&&(e.value[n]=void 0):e.value[n]=t.value}var gb=C("$ZodObject",(t,e)=>{xe.init(t,e);let n=Fo(()=>{let u=Object.keys(e.shape);for(let m of u)if(!(e.shape[m]instanceof xe))throw new Error(`Invalid element at key "${m}": expected a Zod schema`);let h=Uu(e.shape);return{shape:e.shape,keys:u,keySet:new Set(u),numKeys:u.length,optionalKeys:new Set(h)}});ve(t._zod,"propValues",()=>{let u=e.shape,h={};for(let m in u){let f=u[m]._zod;if(f.values){h[m]??(h[m]=new Set);for(let p of f.values)h[m].add(p)}}return h});let r=u=>{let h=new Us(["shape","payload","ctx"]),m=n.value,f=x=>{let P=jn(x);return`shape[${P}]._zod.run({ value: input[${P}], issues: [] }, ctx)`};h.write("const input = payload.value;");let p=Object.create(null),v=0;for(let x of m.keys)p[x]=`key_${v++}`;h.write("const newResult = {}");for(let x of m.keys)if(m.optionalKeys.has(x)){let P=p[x];h.write(`const ${P} = ${f(x)};`);let H=jn(x);h.write(`
        if (${P}.issues.length) {
          if (input[${H}] === undefined) {
            if (${H} in input) {
              newResult[${H}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${P}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${H}, ...iss.path] : [${H}],
              }))
            );
          }
        } else if (${P}.value === undefined) {
          if (${H} in input) newResult[${H}] = undefined;
        } else {
          newResult[${H}] = ${P}.value;
        }
        `)}else{let P=p[x];h.write(`const ${P} = ${f(x)};`),h.write(`
          if (${P}.issues.length) payload.issues = payload.issues.concat(${P}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${jn(x)}, ...iss.path] : [${jn(x)}]
          })));`),h.write(`newResult[${jn(x)}] = ${P}.value`)}h.write("payload.value = newResult;"),h.write("return payload;");let A=h.compile();return(x,P)=>A(u,x,P)},o,i=Fr,s=!Ms.jitless,c=s&&Du.value,l=e.catchall,d;t._zod.parse=(u,h)=>{d??(d=n.value);let m=u.value;if(!i(m))return u.issues.push({expected:"object",code:"invalid_type",input:m,inst:t}),u;let f=[];if(s&&c&&h?.async===!1&&h.jitless!==!0)o||(o=r(e.shape)),u=o(u,h);else{u.value={};let P=d.shape;for(let H of d.keys){let y=P[H],E=y._zod.run({value:m[H],issues:[]},h),S=y._zod.optin==="optional"&&y._zod.optout==="optional";E instanceof Promise?f.push(E.then(b=>S?Ov(b,u,H,m):Hs(b,u,H))):S?Ov(E,u,H,m):Hs(E,u,H)}}if(!l)return f.length?Promise.all(f).then(()=>u):u;let p=[],v=d.keySet,A=l._zod,x=A.def.type;for(let P of Object.keys(m)){if(v.has(P))continue;if(x==="never"){p.push(P);continue}let H=A.run({value:m[P],issues:[]},h);H instanceof Promise?f.push(H.then(y=>Hs(y,u,P))):Hs(H,u,P)}return p.length&&u.issues.push({code:"unrecognized_keys",keys:p,input:m,inst:t}),f.length?Promise.all(f).then(()=>u):u}});function Mv(t,e,n,r){for(let o of t)if(o.issues.length===0)return e.value=o.value,e;return e.issues.push({code:"invalid_union",input:e.value,inst:n,errors:t.map(o=>o.issues.map(i=>At(i,r,rt())))}),e}var Qu=C("$ZodUnion",(t,e)=>{xe.init(t,e),ve(t._zod,"optin",()=>e.options.some(n=>n._zod.optin==="optional")?"optional":void 0),ve(t._zod,"optout",()=>e.options.some(n=>n._zod.optout==="optional")?"optional":void 0),ve(t._zod,"values",()=>{if(e.options.every(n=>n._zod.values))return new Set(e.options.flatMap(n=>Array.from(n._zod.values)))}),ve(t._zod,"pattern",()=>{if(e.options.every(n=>n._zod.pattern)){let n=e.options.map(r=>r._zod.pattern);return new RegExp(`^(${n.map(r=>Bo(r.source)).join("|")})$`)}}),t._zod.parse=(n,r)=>{let o=!1,i=[];for(let s of e.options){let a=s._zod.run({value:n.value,issues:[]},r);if(a instanceof Promise)i.push(a),o=!0;else{if(a.issues.length===0)return a;i.push(a)}}return o?Promise.all(i).then(s=>Mv(s,n,t,r)):Mv(i,n,t,r)}}),vb=C("$ZodDiscriminatedUnion",(t,e)=>{Qu.init(t,e);let n=t._zod.parse;ve(t._zod,"propValues",()=>{let o={};for(let i of e.options){let s=i._zod.propValues;if(!s||Object.keys(s).length===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(i)}"`);for(let[a,c]of Object.entries(s)){o[a]||(o[a]=new Set);for(let l of c)o[a].add(l)}}return o});let r=Fo(()=>{let o=e.options,i=new Map;for(let s of o){let a=s._zod.propValues[e.discriminator];if(!a||a.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(s)}"`);for(let c of a){if(i.has(c))throw new Error(`Duplicate discriminator value "${String(c)}"`);i.set(c,s)}}return i});t._zod.parse=(o,i)=>{let s=o.value;if(!Fr(s))return o.issues.push({code:"invalid_type",expected:"object",input:s,inst:t}),o;let a=r.value.get(s?.[e.discriminator]);return a?a._zod.run(o,i):e.unionFallback?n(o,i):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",input:s,path:[e.discriminator],inst:t}),o)}}),bb=C("$ZodIntersection",(t,e)=>{xe.init(t,e),t._zod.parse=(n,r)=>{let o=n.value,i=e.left._zod.run({value:o,issues:[]},r),s=e.right._zod.run({value:o,issues:[]},r);return i instanceof Promise||s instanceof Promise?Promise.all([i,s]).then(([c,l])=>Pv(n,c,l)):Pv(n,i,s)}});function Xu(t,e){if(t===e)return{valid:!0,data:t};if(t instanceof Date&&e instanceof Date&&+t==+e)return{valid:!0,data:t};if(Gr(t)&&Gr(e)){let n=Object.keys(e),r=Object.keys(t).filter(i=>n.indexOf(i)!==-1),o={...t,...e};for(let i of r){let s=Xu(t[i],e[i]);if(!s.valid)return{valid:!1,mergeErrorPath:[i,...s.mergeErrorPath]};o[i]=s.data}return{valid:!0,data:o}}if(Array.isArray(t)&&Array.isArray(e)){if(t.length!==e.length)return{valid:!1,mergeErrorPath:[]};let n=[];for(let r=0;r<t.length;r++){let o=t[r],i=e[r],s=Xu(o,i);if(!s.valid)return{valid:!1,mergeErrorPath:[r,...s.mergeErrorPath]};n.push(s.data)}return{valid:!0,data:n}}return{valid:!1,mergeErrorPath:[]}}function Pv(t,e,n){if(e.issues.length&&t.issues.push(...e.issues),n.issues.length&&t.issues.push(...n.issues),Vn(t))return t;let r=Xu(e.value,n.value);if(!r.valid)throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`);return t.value=r.data,t}var yb=C("$ZodRecord",(t,e)=>{xe.init(t,e),t._zod.parse=(n,r)=>{let o=n.value;if(!Gr(o))return n.issues.push({expected:"record",code:"invalid_type",input:o,inst:t}),n;let i=[];if(e.keyType._zod.values){let s=e.keyType._zod.values;n.value={};for(let c of s)if(typeof c=="string"||typeof c=="number"||typeof c=="symbol"){let l=e.valueType._zod.run({value:o[c],issues:[]},r);l instanceof Promise?i.push(l.then(d=>{d.issues.length&&n.issues.push(...Vt(c,d.issues)),n.value[c]=d.value})):(l.issues.length&&n.issues.push(...Vt(c,l.issues)),n.value[c]=l.value)}let a;for(let c in o)s.has(c)||(a=a??[],a.push(c));a&&a.length>0&&n.issues.push({code:"unrecognized_keys",input:o,inst:t,keys:a})}else{n.value={};for(let s of Reflect.ownKeys(o)){if(s==="__proto__")continue;let a=e.keyType._zod.run({value:s,issues:[]},r);if(a instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(a.issues.length){n.issues.push({origin:"record",code:"invalid_key",issues:a.issues.map(l=>At(l,r,rt())),input:s,path:[s],inst:t}),n.value[a.value]=a.value;continue}let c=e.valueType._zod.run({value:o[s],issues:[]},r);c instanceof Promise?i.push(c.then(l=>{l.issues.length&&n.issues.push(...Vt(s,l.issues)),n.value[a.value]=l.value})):(c.issues.length&&n.issues.push(...Vt(s,c.issues)),n.value[a.value]=c.value)}}return i.length?Promise.all(i).then(()=>n):n}});var wb=C("$ZodEnum",(t,e)=>{xe.init(t,e);let n=Mu(e.entries);t._zod.values=new Set(n),t._zod.pattern=new RegExp(`^(${n.filter(r=>$u.has(typeof r)).map(r=>typeof r=="string"?gn(r):r.toString()).join("|")})$`),t._zod.parse=(r,o)=>{let i=r.value;return t._zod.values.has(i)||r.issues.push({code:"invalid_value",values:n,input:i,inst:t}),r}}),Eb=C("$ZodLiteral",(t,e)=>{xe.init(t,e),t._zod.values=new Set(e.values),t._zod.pattern=new RegExp(`^(${e.values.map(n=>typeof n=="string"?gn(n):n?n.toString():String(n)).join("|")})$`),t._zod.parse=(n,r)=>{let o=n.value;return t._zod.values.has(o)||n.issues.push({code:"invalid_value",values:e.values,input:o,inst:t}),n}});var xb=C("$ZodTransform",(t,e)=>{xe.init(t,e),t._zod.parse=(n,r)=>{let o=e.transform(n.value,n);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(s=>(n.value=s,n));if(o instanceof Promise)throw new sn;return n.value=o,n}}),Tb=C("$ZodOptional",(t,e)=>{xe.init(t,e),t._zod.optin="optional",t._zod.optout="optional",ve(t._zod,"values",()=>e.innerType._zod.values?new Set([...e.innerType._zod.values,void 0]):void 0),ve(t._zod,"pattern",()=>{let n=e.innerType._zod.pattern;return n?new RegExp(`^(${Bo(n.source)})?$`):void 0}),t._zod.parse=(n,r)=>e.innerType._zod.optin==="optional"?e.innerType._zod.run(n,r):n.value===void 0?n:e.innerType._zod.run(n,r)}),_b=C("$ZodNullable",(t,e)=>{xe.init(t,e),ve(t._zod,"optin",()=>e.innerType._zod.optin),ve(t._zod,"optout",()=>e.innerType._zod.optout),ve(t._zod,"pattern",()=>{let n=e.innerType._zod.pattern;return n?new RegExp(`^(${Bo(n.source)}|null)$`):void 0}),ve(t._zod,"values",()=>e.innerType._zod.values?new Set([...e.innerType._zod.values,null]):void 0),t._zod.parse=(n,r)=>n.value===null?n:e.innerType._zod.run(n,r)}),Sb=C("$ZodDefault",(t,e)=>{xe.init(t,e),t._zod.optin="optional",ve(t._zod,"values",()=>e.innerType._zod.values),t._zod.parse=(n,r)=>{if(n.value===void 0)return n.value=e.defaultValue,n;let o=e.innerType._zod.run(n,r);return o instanceof Promise?o.then(i=>Lv(i,e)):Lv(o,e)}});function Lv(t,e){return t.value===void 0&&(t.value=e.defaultValue),t}var kb=C("$ZodPrefault",(t,e)=>{xe.init(t,e),t._zod.optin="optional",ve(t._zod,"values",()=>e.innerType._zod.values),t._zod.parse=(n,r)=>(n.value===void 0&&(n.value=e.defaultValue),e.innerType._zod.run(n,r))}),Ab=C("$ZodNonOptional",(t,e)=>{xe.init(t,e),ve(t._zod,"values",()=>{let n=e.innerType._zod.values;return n?new Set([...n].filter(r=>r!==void 0)):void 0}),t._zod.parse=(n,r)=>{let o=e.innerType._zod.run(n,r);return o instanceof Promise?o.then(i=>zv(i,t)):zv(o,t)}});function zv(t,e){return!t.issues.length&&t.value===void 0&&t.issues.push({code:"invalid_type",expected:"nonoptional",input:t.value,inst:e}),t}var Rb=C("$ZodCatch",(t,e)=>{xe.init(t,e),t._zod.optin="optional",ve(t._zod,"optout",()=>e.innerType._zod.optout),ve(t._zod,"values",()=>e.innerType._zod.values),t._zod.parse=(n,r)=>{let o=e.innerType._zod.run(n,r);return o instanceof Promise?o.then(i=>(n.value=i.value,i.issues.length&&(n.value=e.catchValue({...n,error:{issues:i.issues.map(s=>At(s,r,rt()))},input:n.value}),n.issues=[]),n)):(n.value=o.value,o.issues.length&&(n.value=e.catchValue({...n,error:{issues:o.issues.map(i=>At(i,r,rt()))},input:n.value}),n.issues=[]),n)}});var Ib=C("$ZodPipe",(t,e)=>{xe.init(t,e),ve(t._zod,"values",()=>e.in._zod.values),ve(t._zod,"optin",()=>e.in._zod.optin),ve(t._zod,"optout",()=>e.out._zod.optout),t._zod.parse=(n,r)=>{let o=e.in._zod.run(n,r);return o instanceof Promise?o.then(i=>Dv(i,e,r)):Dv(o,e,r)}});function Dv(t,e,n){return Vn(t)?t:e.out._zod.run({value:t.value,issues:t.issues},n)}var Cb=C("$ZodReadonly",(t,e)=>{xe.init(t,e),ve(t._zod,"propValues",()=>e.innerType._zod.propValues),ve(t._zod,"values",()=>e.innerType._zod.values),ve(t._zod,"optin",()=>e.innerType._zod.optin),ve(t._zod,"optout",()=>e.innerType._zod.optout),t._zod.parse=(n,r)=>{let o=e.innerType._zod.run(n,r);return o instanceof Promise?o.then($v):$v(o)}});function $v(t){return t.value=Object.freeze(t.value),t}var Nb=C("$ZodLazy",(t,e)=>{xe.init(t,e),ve(t._zod,"innerType",()=>e.getter()),ve(t._zod,"pattern",()=>t._zod.innerType._zod.pattern),ve(t._zod,"propValues",()=>t._zod.innerType._zod.propValues),ve(t._zod,"optin",()=>t._zod.innerType._zod.optin),ve(t._zod,"optout",()=>t._zod.innerType._zod.optout),t._zod.parse=(n,r)=>t._zod.innerType._zod.run(n,r)}),Ob=C("$ZodCustom",(t,e)=>{it.init(t,e),xe.init(t,e),t._zod.parse=(n,r)=>n,t._zod.check=n=>{let r=n.value,o=e.fn(r);if(o instanceof Promise)return o.then(i=>Uv(i,n,r,t));Uv(o,n,r,t)}});function Uv(t,e,n,r){if(!t){let o={code:"custom",input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),e.issues.push(Fu(o))}}var R0=t=>{let e=typeof t;switch(e){case"number":return Number.isNaN(t)?"NaN":"number";case"object":{if(Array.isArray(t))return"array";if(t===null)return"null";if(Object.getPrototypeOf(t)!==Object.prototype&&t.constructor)return t.constructor.name}}return e},I0=()=>{let t={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"}};function e(r){return t[r]??null}let n={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",jwt:"JWT",template_literal:"input"};return r=>{switch(r.code){case"invalid_type":return`Invalid input: expected ${r.expected}, received ${R0(r.input)}`;case"invalid_value":return r.values.length===1?`Invalid input: expected ${zs(r.values[0])}`:`Invalid option: expected one of ${Ps(r.values,"|")}`;case"too_big":{let o=r.inclusive?"<=":"<",i=e(r.origin);return i?`Too big: expected ${r.origin??"value"} to have ${o}${r.maximum.toString()} ${i.unit??"elements"}`:`Too big: expected ${r.origin??"value"} to be ${o}${r.maximum.toString()}`}case"too_small":{let o=r.inclusive?">=":">",i=e(r.origin);return i?`Too small: expected ${r.origin} to have ${o}${r.minimum.toString()} ${i.unit}`:`Too small: expected ${r.origin} to be ${o}${r.minimum.toString()}`}case"invalid_format":{let o=r;return o.format==="starts_with"?`Invalid string: must start with "${o.prefix}"`:o.format==="ends_with"?`Invalid string: must end with "${o.suffix}"`:o.format==="includes"?`Invalid string: must include "${o.includes}"`:o.format==="regex"?`Invalid string: must match pattern ${o.pattern}`:`Invalid ${n[o.format]??r.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${r.divisor}`;case"unrecognized_keys":return`Unrecognized key${r.keys.length>1?"s":""}: ${Ps(r.keys,", ")}`;case"invalid_key":return`Invalid key in ${r.origin}`;case"invalid_union":return"Invalid input";case"invalid_element":return`Invalid value in ${r.origin}`;default:return"Invalid input"}}};function Br(){return{localeError:I0()}}var eh=class{constructor(){this._map=new Map,this._idmap=new Map}add(e,...n){let r=n[0];if(this._map.set(e,r),r&&typeof r=="object"&&"id"in r){if(this._idmap.has(r.id))throw new Error(`ID ${r.id} already exists in the registry`);this._idmap.set(r.id,e)}return this}clear(){return this._map=new Map,this._idmap=new Map,this}remove(e){let n=this._map.get(e);return n&&typeof n=="object"&&"id"in n&&this._idmap.delete(n.id),this._map.delete(e),this}get(e){let n=e._zod.parent;if(n){let r={...this.get(n)??{}};return delete r.id,{...r,...this._map.get(e)}}return this._map.get(e)}has(e){return this._map.has(e)}};function Mb(){return new eh}var jr=Mb();function Pb(t,e){return new t({type:"string",...K(e)})}function Lb(t,e){return new t({type:"string",format:"email",check:"string_format",abort:!1,...K(e)})}function th(t,e){return new t({type:"string",format:"guid",check:"string_format",abort:!1,...K(e)})}function zb(t,e){return new t({type:"string",format:"uuid",check:"string_format",abort:!1,...K(e)})}function Db(t,e){return new t({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...K(e)})}function $b(t,e){return new t({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...K(e)})}function Ub(t,e){return new t({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...K(e)})}function Hb(t,e){return new t({type:"string",format:"url",check:"string_format",abort:!1,...K(e)})}function Fb(t,e){return new t({type:"string",format:"emoji",check:"string_format",abort:!1,...K(e)})}function Gb(t,e){return new t({type:"string",format:"nanoid",check:"string_format",abort:!1,...K(e)})}function Bb(t,e){return new t({type:"string",format:"cuid",check:"string_format",abort:!1,...K(e)})}function jb(t,e){return new t({type:"string",format:"cuid2",check:"string_format",abort:!1,...K(e)})}function Vb(t,e){return new t({type:"string",format:"ulid",check:"string_format",abort:!1,...K(e)})}function Zb(t,e){return new t({type:"string",format:"xid",check:"string_format",abort:!1,...K(e)})}function Wb(t,e){return new t({type:"string",format:"ksuid",check:"string_format",abort:!1,...K(e)})}function qb(t,e){return new t({type:"string",format:"ipv4",check:"string_format",abort:!1,...K(e)})}function Yb(t,e){return new t({type:"string",format:"ipv6",check:"string_format",abort:!1,...K(e)})}function Kb(t,e){return new t({type:"string",format:"cidrv4",check:"string_format",abort:!1,...K(e)})}function Xb(t,e){return new t({type:"string",format:"cidrv6",check:"string_format",abort:!1,...K(e)})}function Jb(t,e){return new t({type:"string",format:"base64",check:"string_format",abort:!1,...K(e)})}function Qb(t,e){return new t({type:"string",format:"base64url",check:"string_format",abort:!1,...K(e)})}function ey(t,e){return new t({type:"string",format:"e164",check:"string_format",abort:!1,...K(e)})}function ty(t,e){return new t({type:"string",format:"jwt",check:"string_format",abort:!1,...K(e)})}function ny(t,e){return new t({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...K(e)})}function ry(t,e){return new t({type:"string",format:"date",check:"string_format",...K(e)})}function oy(t,e){return new t({type:"string",format:"time",check:"string_format",precision:null,...K(e)})}function iy(t,e){return new t({type:"string",format:"duration",check:"string_format",...K(e)})}function sy(t,e){return new t({type:"number",check:"number_format",abort:!1,format:"safeint",...K(e)})}function ay(t,e){return new t({type:"boolean",...K(e)})}function ly(t){return new t({type:"any"})}function cy(t){return new t({type:"unknown"})}function dy(t,e){return new t({type:"never",...K(e)})}function Gs(t,e){return new Yu({check:"less_than",...K(e),value:t,inclusive:!1})}function Zo(t,e){return new Yu({check:"less_than",...K(e),value:t,inclusive:!0})}function Bs(t,e){return new Ku({check:"greater_than",...K(e),value:t,inclusive:!1})}function Wo(t,e){return new Ku({check:"greater_than",...K(e),value:t,inclusive:!0})}function js(t,e){return new vv({check:"multiple_of",...K(e),value:t})}function Vs(t,e){return new yv({check:"max_length",...K(e),maximum:t})}function Vr(t,e){return new wv({check:"min_length",...K(e),minimum:t})}function Zs(t,e){return new Ev({check:"length_equals",...K(e),length:t})}function nh(t,e){return new xv({check:"string_format",format:"regex",...K(e),pattern:t})}function rh(t){return new Tv({check:"string_format",format:"lowercase",...K(t)})}function oh(t){return new _v({check:"string_format",format:"uppercase",...K(t)})}function ih(t,e){return new Sv({check:"string_format",format:"includes",...K(e),includes:t})}function sh(t,e){return new kv({check:"string_format",format:"starts_with",...K(e),prefix:t})}function ah(t,e){return new Av({check:"string_format",format:"ends_with",...K(e),suffix:t})}function Zn(t){return new Rv({check:"overwrite",tx:t})}function lh(t){return Zn(e=>e.normalize(t))}function ch(){return Zn(t=>t.trim())}function dh(){return Zn(t=>t.toLowerCase())}function uh(){return Zn(t=>t.toUpperCase())}function uy(t,e,n){return new t({type:"array",element:e,...K(n)})}function hy(t,e,n){let r=K(n);return r.abort??(r.abort=!0),new t({type:"custom",check:"custom",fn:e,...r})}function py(t,e,n){return new t({type:"custom",check:"custom",fn:e,...K(n)})}var z0=C("ZodISODateTime",(t,e)=>{Xv.init(t,e),Ne.init(t,e)});function fy(t){return ny(z0,t)}var D0=C("ZodISODate",(t,e)=>{Jv.init(t,e),Ne.init(t,e)});function my(t){return ry(D0,t)}var $0=C("ZodISOTime",(t,e)=>{Qv.init(t,e),Ne.init(t,e)});function gy(t){return oy($0,t)}var U0=C("ZodISODuration",(t,e)=>{eb.init(t,e),Ne.init(t,e)});function vy(t){return iy(U0,t)}var yy=(t,e)=>{Ds.init(t,e),t.name="ZodError",Object.defineProperties(t,{format:{value:n=>ju(t,n)},flatten:{value:n=>Bu(t,n)},addIssue:{value:n=>t.issues.push(n)},addIssues:{value:n=>t.issues.push(...n)},isEmpty:{get(){return t.issues.length===0}}})},sH=C("ZodError",yy),Yo=C("ZodError",yy,{Parent:Error});var wy=$g(Yo),Ey=Ug(Yo),xy=Vu(Yo),Ty=Zu(Yo);var Oe=C("ZodType",(t,e)=>(xe.init(t,e),t.def=e,Object.defineProperty(t,"_def",{value:e}),t.check=(...n)=>t.clone({...e,checks:[...e.checks??[],...n.map(r=>typeof r=="function"?{_zod:{check:r,def:{check:"custom"},onattach:[]}}:r)]}),t.clone=(n,r)=>kt(t,n,r),t.brand=()=>t,t.register=((n,r)=>(n.add(t,r),t)),t.parse=(n,r)=>wy(t,n,r,{callee:t.parse}),t.safeParse=(n,r)=>xy(t,n,r),t.parseAsync=async(n,r)=>Ey(t,n,r,{callee:t.parseAsync}),t.safeParseAsync=async(n,r)=>Ty(t,n,r),t.spa=t.safeParseAsync,t.refine=(n,r)=>t.check(SA(n,r)),t.superRefine=n=>t.check(kA(n)),t.overwrite=n=>t.check(Zn(n)),t.optional=()=>Sy(t),t.nullable=()=>ky(t),t.nullish=()=>Sy(ky(t)),t.nonoptional=n=>EA(t,n),t.array=()=>Be(t),t.or=n=>Ko([t,n]),t.and=n=>mA(t,n),t.transform=n=>Ay(t,vA(n)),t.default=n=>bA(t,n),t.prefault=n=>wA(t,n),t.catch=n=>xA(t,n),t.pipe=n=>Ay(t,n),t.readonly=()=>TA(t),t.describe=n=>{let r=t.clone();return jr.add(r,{description:n}),r},Object.defineProperty(t,"description",{get(){return jr.get(t)?.description},configurable:!0}),t.meta=(...n)=>{if(n.length===0)return jr.get(t);let r=t.clone();return jr.add(r,n[0]),r},t.isOptional=()=>t.safeParse(void 0).success,t.isNullable=()=>t.safeParse(null).success,t)),Ry=C("_ZodString",(t,e)=>{Fs.init(t,e),Oe.init(t,e);let n=t._zod.bag;t.format=n.format??null,t.minLength=n.minimum??null,t.maxLength=n.maximum??null,t.regex=(...r)=>t.check(nh(...r)),t.includes=(...r)=>t.check(ih(...r)),t.startsWith=(...r)=>t.check(sh(...r)),t.endsWith=(...r)=>t.check(ah(...r)),t.min=(...r)=>t.check(Vr(...r)),t.max=(...r)=>t.check(Vs(...r)),t.length=(...r)=>t.check(Zs(...r)),t.nonempty=(...r)=>t.check(Vr(1,...r)),t.lowercase=r=>t.check(rh(r)),t.uppercase=r=>t.check(oh(r)),t.trim=()=>t.check(ch()),t.normalize=(...r)=>t.check(lh(...r)),t.toLowerCase=()=>t.check(dh()),t.toUpperCase=()=>t.check(uh())}),G0=C("ZodString",(t,e)=>{Fs.init(t,e),Ry.init(t,e),t.email=n=>t.check(Lb(B0,n)),t.url=n=>t.check(Hb(j0,n)),t.jwt=n=>t.check(ty(iA,n)),t.emoji=n=>t.check(Fb(V0,n)),t.guid=n=>t.check(th(_y,n)),t.uuid=n=>t.check(zb(Ws,n)),t.uuidv4=n=>t.check(Db(Ws,n)),t.uuidv6=n=>t.check($b(Ws,n)),t.uuidv7=n=>t.check(Ub(Ws,n)),t.nanoid=n=>t.check(Gb(Z0,n)),t.guid=n=>t.check(th(_y,n)),t.cuid=n=>t.check(Bb(W0,n)),t.cuid2=n=>t.check(jb(q0,n)),t.ulid=n=>t.check(Vb(Y0,n)),t.base64=n=>t.check(Jb(nA,n)),t.base64url=n=>t.check(Qb(rA,n)),t.xid=n=>t.check(Zb(K0,n)),t.ksuid=n=>t.check(Wb(X0,n)),t.ipv4=n=>t.check(qb(J0,n)),t.ipv6=n=>t.check(Yb(Q0,n)),t.cidrv4=n=>t.check(Kb(eA,n)),t.cidrv6=n=>t.check(Xb(tA,n)),t.e164=n=>t.check(ey(oA,n)),t.datetime=n=>t.check(fy(n)),t.date=n=>t.check(my(n)),t.time=n=>t.check(gy(n)),t.duration=n=>t.check(vy(n))});function R(t){return Pb(G0,t)}var Ne=C("ZodStringFormat",(t,e)=>{Re.init(t,e),Ry.init(t,e)}),B0=C("ZodEmail",(t,e)=>{Gv.init(t,e),Ne.init(t,e)});var _y=C("ZodGUID",(t,e)=>{Hv.init(t,e),Ne.init(t,e)});var Ws=C("ZodUUID",(t,e)=>{Fv.init(t,e),Ne.init(t,e)});var j0=C("ZodURL",(t,e)=>{Bv.init(t,e),Ne.init(t,e)});var V0=C("ZodEmoji",(t,e)=>{jv.init(t,e),Ne.init(t,e)});var Z0=C("ZodNanoID",(t,e)=>{Vv.init(t,e),Ne.init(t,e)});var W0=C("ZodCUID",(t,e)=>{Zv.init(t,e),Ne.init(t,e)});var q0=C("ZodCUID2",(t,e)=>{Wv.init(t,e),Ne.init(t,e)});var Y0=C("ZodULID",(t,e)=>{qv.init(t,e),Ne.init(t,e)});var K0=C("ZodXID",(t,e)=>{Yv.init(t,e),Ne.init(t,e)});var X0=C("ZodKSUID",(t,e)=>{Kv.init(t,e),Ne.init(t,e)});var J0=C("ZodIPv4",(t,e)=>{tb.init(t,e),Ne.init(t,e)});var Q0=C("ZodIPv6",(t,e)=>{nb.init(t,e),Ne.init(t,e)});var eA=C("ZodCIDRv4",(t,e)=>{rb.init(t,e),Ne.init(t,e)});var tA=C("ZodCIDRv6",(t,e)=>{ob.init(t,e),Ne.init(t,e)});var nA=C("ZodBase64",(t,e)=>{sb.init(t,e),Ne.init(t,e)});var rA=C("ZodBase64URL",(t,e)=>{ab.init(t,e),Ne.init(t,e)});var oA=C("ZodE164",(t,e)=>{lb.init(t,e),Ne.init(t,e)});var iA=C("ZodJWT",(t,e)=>{cb.init(t,e),Ne.init(t,e)});var sA=C("ZodNumber",(t,e)=>{Ju.init(t,e),Oe.init(t,e),t.gt=(r,o)=>t.check(Bs(r,o)),t.gte=(r,o)=>t.check(Wo(r,o)),t.min=(r,o)=>t.check(Wo(r,o)),t.lt=(r,o)=>t.check(Gs(r,o)),t.lte=(r,o)=>t.check(Zo(r,o)),t.max=(r,o)=>t.check(Zo(r,o)),t.int=r=>t.check(re(r)),t.safe=r=>t.check(re(r)),t.positive=r=>t.check(Bs(0,r)),t.nonnegative=r=>t.check(Wo(0,r)),t.negative=r=>t.check(Gs(0,r)),t.nonpositive=r=>t.check(Zo(0,r)),t.multipleOf=(r,o)=>t.check(js(r,o)),t.step=(r,o)=>t.check(js(r,o)),t.finite=()=>t;let n=t._zod.bag;t.minValue=Math.max(n.minimum??Number.NEGATIVE_INFINITY,n.exclusiveMinimum??Number.NEGATIVE_INFINITY)??null,t.maxValue=Math.min(n.maximum??Number.POSITIVE_INFINITY,n.exclusiveMaximum??Number.POSITIVE_INFINITY)??null,t.isInt=(n.format??"").includes("int")||Number.isSafeInteger(n.multipleOf??.5),t.isFinite=!0,t.format=n.format??null});var aA=C("ZodNumberFormat",(t,e)=>{db.init(t,e),sA.init(t,e)});function re(t){return sy(aA,t)}var lA=C("ZodBoolean",(t,e)=>{ub.init(t,e),Oe.init(t,e)});function de(t){return ay(lA,t)}var cA=C("ZodAny",(t,e)=>{hb.init(t,e),Oe.init(t,e)});function X(){return ly(cA)}var dA=C("ZodUnknown",(t,e)=>{pb.init(t,e),Oe.init(t,e)});function hh(){return cy(dA)}var uA=C("ZodNever",(t,e)=>{fb.init(t,e),Oe.init(t,e)});function hA(t){return dy(uA,t)}var qs=C("ZodArray",(t,e)=>{mb.init(t,e),Oe.init(t,e),t.element=e.element,t.min=(n,r)=>t.check(Vr(n,r)),t.nonempty=n=>t.check(Vr(1,n)),t.max=(n,r)=>t.check(Vs(n,r)),t.length=(n,r)=>t.check(Zs(n,r)),t.unwrap=()=>t.element});function Be(t,e){return uy(qs,t,e)}var Zr=C("ZodObject",(t,e)=>{gb.init(t,e),Oe.init(t,e),ye.defineLazy(t,"shape",()=>e.shape),t.keyof=()=>Wn(Object.keys(t._zod.def.shape)),t.catchall=n=>t.clone({...t._zod.def,catchall:n}),t.passthrough=()=>t.clone({...t._zod.def,catchall:hh()}),t.loose=()=>t.clone({...t._zod.def,catchall:hh()}),t.strict=()=>t.clone({...t._zod.def,catchall:hA()}),t.strip=()=>t.clone({...t._zod.def,catchall:void 0}),t.extend=n=>ye.extend(t,n),t.merge=n=>ye.merge(t,n),t.pick=n=>ye.pick(t,n),t.omit=n=>ye.omit(t,n),t.partial=(...n)=>ye.partial(Ks,t,n[0]),t.required=(...n)=>ye.required(Cy,t,n[0])});function $(t,e){return new Zr({type:"object",get shape(){return ye.assignProp(this,"shape",{...t}),this.shape},catchall:hh(),...ye.normalizeParams(e)})}var Ys=C("ZodUnion",(t,e)=>{Qu.init(t,e),Oe.init(t,e),t.options=e.options});function Ko(t,e){return new Ys({type:"union",options:t,...ye.normalizeParams(e)})}var pA=C("ZodDiscriminatedUnion",(t,e)=>{Ys.init(t,e),vb.init(t,e)});function vn(t,e,n){return new pA({type:"union",options:e,discriminator:t,...ye.normalizeParams(n)})}var fA=C("ZodIntersection",(t,e)=>{bb.init(t,e),Oe.init(t,e)});function mA(t,e){return new fA({type:"intersection",left:t,right:e})}var Iy=C("ZodRecord",(t,e)=>{yb.init(t,e),Oe.init(t,e),t.keyType=e.keyType,t.valueType=e.valueType});var ph=C("ZodEnum",(t,e)=>{wb.init(t,e),Oe.init(t,e),t.enum=e.entries,t.options=Object.values(e.entries);let n=new Set(Object.keys(e.entries));t.extract=(r,o)=>{let i={};for(let s of r)if(n.has(s))i[s]=e.entries[s];else throw new Error(`Key ${s} not found in enum`);return new ph({...e,checks:[],...ye.normalizeParams(o),entries:i})},t.exclude=(r,o)=>{let i={...e.entries};for(let s of r)if(n.has(s))delete i[s];else throw new Error(`Key ${s} not found in enum`);return new ph({...e,checks:[],...ye.normalizeParams(o),entries:i})}});function Wn(t,e){let n=Array.isArray(t)?Object.fromEntries(t.map(r=>[r,r])):t;return new ph({type:"enum",entries:n,...ye.normalizeParams(e)})}var fh=C("ZodLiteral",(t,e)=>{Eb.init(t,e),Oe.init(t,e),t.values=new Set(e.values),Object.defineProperty(t,"value",{get(){if(e.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return e.values[0]}})});function Z(t,e){return new fh({type:"literal",values:Array.isArray(t)?t:[t],...ye.normalizeParams(e)})}var gA=C("ZodTransform",(t,e)=>{xb.init(t,e),Oe.init(t,e),t._zod.parse=(n,r)=>{n.addIssue=i=>{if(typeof i=="string")n.issues.push(ye.issue(i,n.value,e));else{let s=i;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),s.input??(s.input=n.value),s.inst??(s.inst=t),s.continue??(s.continue=!0),n.issues.push(ye.issue(s))}};let o=e.transform(n.value,n);return o instanceof Promise?o.then(i=>(n.value=i,n)):(n.value=o,n)}});function vA(t){return new gA({type:"transform",transform:t})}var Ks=C("ZodOptional",(t,e)=>{Tb.init(t,e),Oe.init(t,e),t.unwrap=()=>t._zod.def.innerType});function Sy(t){return new Ks({type:"optional",innerType:t})}var mh=C("ZodNullable",(t,e)=>{_b.init(t,e),Oe.init(t,e),t.unwrap=()=>t._zod.def.innerType});function ky(t){return new mh({type:"nullable",innerType:t})}var gh=C("ZodDefault",(t,e)=>{Sb.init(t,e),Oe.init(t,e),t.unwrap=()=>t._zod.def.innerType,t.removeDefault=t.unwrap});function bA(t,e){return new gh({type:"default",innerType:t,get defaultValue(){return typeof e=="function"?e():e}})}var yA=C("ZodPrefault",(t,e)=>{kb.init(t,e),Oe.init(t,e),t.unwrap=()=>t._zod.def.innerType});function wA(t,e){return new yA({type:"prefault",innerType:t,get defaultValue(){return typeof e=="function"?e():e}})}var Cy=C("ZodNonOptional",(t,e)=>{Ab.init(t,e),Oe.init(t,e),t.unwrap=()=>t._zod.def.innerType});function EA(t,e){return new Cy({type:"nonoptional",innerType:t,...ye.normalizeParams(e)})}var vh=C("ZodCatch",(t,e)=>{Rb.init(t,e),Oe.init(t,e),t.unwrap=()=>t._zod.def.innerType,t.removeCatch=t.unwrap});function xA(t,e){return new vh({type:"catch",innerType:t,catchValue:typeof e=="function"?e:()=>e})}var bh=C("ZodPipe",(t,e)=>{Ib.init(t,e),Oe.init(t,e),t.in=e.in,t.out=e.out});function Ay(t,e){return new bh({type:"pipe",in:t,out:e})}var yh=C("ZodReadonly",(t,e)=>{Cb.init(t,e),Oe.init(t,e)});function TA(t){return new yh({type:"readonly",innerType:t})}var Ny=C("ZodLazy",(t,e)=>{Nb.init(t,e),Oe.init(t,e),t.unwrap=()=>t._zod.def.getter()});var Oy=C("ZodCustom",(t,e)=>{Ob.init(t,e),Oe.init(t,e)});function _A(t){let e=new it({check:"custom"});return e._zod.check=t,e}function Wr(t,e){return hy(Oy,t??(()=>!0),e)}function SA(t,e={}){return py(Oy,t,e)}function kA(t){let e=_A(n=>(n.addIssue=r=>{if(typeof r=="string")n.issues.push(ye.issue(r,n.value,e._zod.def));else{let o=r;o.fatal&&(o.continue=!1),o.code??(o.code="custom"),o.input??(o.input=n.value),o.inst??(o.inst=e),o.continue??(o.continue=!e._zod.def.abort),n.issues.push(ye.issue(o))}},t(n.value,n)));return e}rt(Br());var RA=Wn(w),ee=Wr(t=>typeof t=="object"&&t!==null&&!Array.isArray(t)),ce=R(),My=Wn(["developer","system","assistant","user"]),IA=$({type:Z(w.TEXT_MESSAGE_START),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R(),role:My.optional(),name:R().optional()}),CA=$({type:Z(w.TEXT_MESSAGE_CONTENT),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R(),delta:R()}),NA=$({type:Z(w.TEXT_MESSAGE_END),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R()}),wh=$({type:Z(w.TEXT_MESSAGE_CHUNK),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R().optional(),role:My.optional(),delta:R().optional(),name:R().optional()}),OA=$({type:Z(w.TOOL_CALL_START),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),toolCallId:R(),toolCallName:R(),parentMessageId:R().optional()}),MA=$({type:Z(w.TOOL_CALL_ARGS),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),toolCallId:R(),delta:R()}),PA=$({type:Z(w.TOOL_CALL_END),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),toolCallId:R()}),Eh=$({type:Z(w.TOOL_CALL_CHUNK),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),toolCallId:R().optional(),toolCallName:R().optional(),parentMessageId:R().optional(),delta:R().optional()}),LA=$({type:Z("text"),id:R().optional(),text:R(),metadata:X().refine(t=>t!==null).optional()}),zA=$({type:Z("data"),value:R(),mimeType:R()}),DA=$({type:Z("url"),value:R(),mimeType:R().optional()}),$A=$({type:Z("file"),value:R(),provider:R().optional(),mimeType:R().optional()}),Xs=vn("type",[zA,DA,$A]),UA=$({type:Z("image"),id:R().optional(),source:Xs,metadata:X().refine(t=>t!==null).optional()}),HA=$({type:Z("audio"),id:R().optional(),source:Xs,metadata:X().refine(t=>t!==null).optional()}),FA=$({type:Z("video"),id:R().optional(),source:Xs,metadata:X().refine(t=>t!==null).optional()}),GA=$({type:Z("document"),id:R().optional(),source:Xs,metadata:X().refine(t=>t!==null).optional()}),xh=vn("type",[LA,UA,HA,FA,GA]),BA=$({type:Z(w.TOOL_CALL_RESULT),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R(),toolCallId:R(),content:Ko([R(),Be(xh)]),role:Z("tool").optional()}),Py=X(),jA=$({type:Z(w.STATE_SNAPSHOT),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),snapshot:Py.refine(t=>t!==void 0)}),bn=R().regex(new RegExp("^(/([^/~]|~[01])*)*$")),VA=$({op:Z("add"),path:bn,value:X().refine(t=>t!==void 0)}).meta({specOpen:!0}),ZA=$({op:Z("remove"),path:bn}).meta({specOpen:!0}),WA=$({op:Z("replace"),path:bn,value:X().refine(t=>t!==void 0)}).meta({specOpen:!0}),qA=$({op:Z("move"),from:bn,path:bn}).meta({specOpen:!0}),YA=$({op:Z("copy"),from:bn,path:bn}).meta({specOpen:!0}),KA=$({op:Z("test"),path:bn,value:X().refine(t=>t!==void 0)}).meta({specOpen:!0}),XA=vn("op",[VA,ZA,WA,qA,YA,KA]),Ly=Be(XA),JA=$({type:Z(w.STATE_DELTA),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),delta:Ly}),QA=$({subagentRunId:ce.optional(),id:R(),role:Z("developer"),name:R().optional(),encryptedValue:R().optional(),metadata:ee.optional(),content:R()}),eR=$({subagentRunId:ce.optional(),id:R(),role:Z("system"),name:R().optional(),encryptedValue:R().optional(),metadata:ee.optional(),content:R()}),tR=$({name:R(),arguments:R()}),nR=$({id:R(),type:Z("function"),function:tR,encryptedValue:R().optional(),metadata:ee.optional()}),rR=$({subagentRunId:ce.optional(),id:R(),role:Z("assistant"),name:R().optional(),encryptedValue:R().optional(),metadata:ee.optional(),content:R().optional(),toolCalls:Be(nR).optional()}),oR=$({subagentRunId:ce.optional(),id:R(),role:Z("user"),name:R().optional(),encryptedValue:R().optional(),metadata:ee.optional(),content:Ko([R(),Be(xh)])}),iR=$({subagentRunId:ce.optional(),id:R(),role:Z("tool"),content:Ko([R(),Be(xh)]),toolCallId:R(),error:R().optional(),encryptedValue:R().optional(),metadata:ee.optional()}),sR=$({subagentRunId:ce.optional(),id:R(),role:Z("activity"),activityType:R(),content:Wr(t=>typeof t=="object"&&t!==null&&!Array.isArray(t)),metadata:ee.optional()}),aR=$({subagentRunId:ce.optional(),id:R(),role:Z("reasoning"),content:R(),encryptedValue:R().optional(),metadata:ee.optional()}),zy=vn("role",[QA,eR,rR,oR,iR,sR,aR]),lR=$({type:Z(w.MESSAGES_SNAPSHOT),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),messages:Be(zy)}),cR=$({type:Z(w.ACTIVITY_SNAPSHOT),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R(),activityType:R(),content:Wr(t=>typeof t=="object"&&t!==null&&!Array.isArray(t)),replace:de().optional()}),dR=$({type:Z(w.ACTIVITY_DELTA),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R(),activityType:R(),patch:Ly}),uR=$({type:Z(w.RAW),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),event:X().refine(t=>t!==void 0),source:R().optional()}),hR=$({type:Z(w.CUSTOM),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),name:R(),value:X().refine(t=>t!==void 0)}),Dy=$({name:R(),description:R(),parameters:X().refine(t=>t!==null).optional(),metadata:ee.optional()}),pR=$({description:R(),value:R()}),fR=$({interruptId:R(),status:Wn(["resolved","cancelled"]),payload:X().refine(t=>t!==null).optional(),metadata:ee.optional()}),Js=$({threadId:R(),runId:R(),protocolVersion:R().optional(),parentRunId:R().optional(),state:Py.refine(t=>t!==null).nullable().transform(t=>t??void 0).optional(),messages:Be(zy),tools:Be(Dy).default(()=>[]),context:Be(pR).default(()=>[]),forwardedProps:X().refine(t=>t!==null).optional(),resume:Be(fR).optional()}),mR=$({type:Z(w.RUN_STARTED),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),threadId:R(),runId:R(),protocolVersion:R().optional(),parentRunId:R().optional(),input:Js.optional()}),gR=$({type:Z("success"),pendingToolCallIds:Be(R()).optional()}),vR=$({subagentRunId:ce.optional(),id:R(),reason:R(),message:R().optional(),toolCallId:R().optional(),responseSchema:Wr(t=>typeof t=="object"&&t!==null&&!Array.isArray(t)).optional(),expiresAt:R().optional(),metadata:ee.optional()}),bR=$({type:Z("interrupt"),interrupts:Be(vR).min(1)}),yR=$({type:Z("cancelled")}),wR=vn("type",[gR,bR,yR]),$y=$({provider:R().optional(),model:R().optional(),inputTokens:re().min(0).max(9007199254740991).optional(),outputTokens:re().min(0).max(9007199254740991).optional(),totalTokens:re().min(0).max(9007199254740991).optional(),reasoningTokens:re().min(0).max(9007199254740991).optional(),cachedInputTokens:re().min(0).max(9007199254740991).optional(),cacheWriteInputTokens:re().min(0).max(9007199254740991).optional()}),ER=$({type:Z(w.RUN_FINISHED),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),threadId:R(),runId:R(),result:X().refine(t=>t!==null).optional(),outcome:wR.optional(),usage:Be($y).optional()}),xR=$({type:Z(w.RUN_ERROR),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),message:R(),code:R().optional(),usage:Be($y).optional()}),TR=$({type:Z(w.STEP_STARTED),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),stepName:R()}),_R=$({type:Z(w.STEP_FINISHED),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),stepName:R()}),SR=$({type:Z(w.REASONING_START),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R()}),kR=$({type:Z(w.REASONING_MESSAGE_START),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R(),role:Z("reasoning")}),AR=$({type:Z(w.REASONING_MESSAGE_CONTENT),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R(),delta:R()}),RR=$({type:Z(w.REASONING_MESSAGE_END),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R()}),Th=$({type:Z(w.REASONING_MESSAGE_CHUNK),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R().optional(),delta:R().optional()}),IR=$({type:Z(w.REASONING_END),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),messageId:R()}),CR=Wn(["tool-call","message"]),NR=$({type:Z(w.REASONING_ENCRYPTED_VALUE),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce.optional(),subtype:CR,entityId:R(),encryptedValue:R()}),OR=$({type:Z(w.SUBAGENT_STARTED),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce,name:R(),description:R().optional(),parentSubagentRunId:ce.optional(),parentToolCallId:R().optional(),parentMessageId:R().optional()}),MR=$({type:Z("success")}),PR=$({type:Z("suspended"),interruptIds:Be(R()).optional()}),LR=vn("type",[MR,PR]),zR=$({type:Z(w.SUBAGENT_FINISHED),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce,result:X().refine(t=>t!==null).optional(),outcome:LR.optional()}),DR=$({type:Z(w.SUBAGENT_ERROR),timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional(),subagentRunId:ce,message:R(),code:R().optional()}),_h=vn("type",[IA,CA,NA,wh,OA,MA,PA,Eh,BA,jA,JA,lR,cR,dR,uR,hR,mR,ER,xR,TR,_R,SR,kR,AR,RR,Th,IR,NR,OR,zR,DR]),l3=Wn(["developer","system","assistant","user","tool","activity","reasoning"]),$R=$({name:R(),description:R().optional()}),UR=$({name:R().optional(),type:R().optional(),description:R().optional(),version:R().optional(),provider:R().optional(),documentationUrl:R().optional(),metadata:ee.optional()}),HR=$({streaming:de().optional(),websocket:de().optional(),httpBinary:de().optional(),pushNotifications:de().optional(),resumable:de().optional()}),FR=$({supported:de().optional(),items:Be(Dy).optional(),parallelCalls:de().optional(),clientProvided:de().optional()}),GR=$({structuredOutput:de().optional(),supportedMimeTypes:Be(R()).optional()}),BR=$({snapshots:de().optional(),deltas:de().optional(),memory:de().optional(),persistentState:de().optional()}),jR=$({supported:de().optional(),delegation:de().optional(),handoffs:de().optional(),subagents:Be($R).optional()}),VR=$({supported:de().optional(),streaming:de().optional(),encrypted:de().optional()}),ZR=$({image:de().optional(),audio:de().optional(),video:de().optional(),pdf:de().optional(),file:de().optional()}),WR=$({image:de().optional(),audio:de().optional()}),qR=$({input:ZR.optional(),output:WR.optional()}),YR=$({codeExecution:de().optional(),sandboxed:de().optional(),maxIterations:re().min(0).max(9007199254740991).optional(),maxExecutionTime:re().min(0).max(9007199254740991).optional()}),KR=$({supported:de().optional(),approvals:de().optional(),interventions:de().optional(),feedback:de().optional(),interrupts:de().optional(),approveWithEdits:de().optional()}),c3=$({identity:UR.optional(),transport:HR.optional(),tools:FR.optional(),output:GR.optional(),state:BR.optional(),multiAgent:jR.optional(),reasoning:VR.optional(),multimodal:qR.optional(),execution:YR.optional(),humanInTheLoop:KR.optional(),custom:Wr(t=>typeof t=="object"&&t!==null&&!Array.isArray(t)).optional()}),d3=$({subagentRunId:ce.optional()}),u3=$({type:RA,timestamp:re().min(-9007199254740991).max(9007199254740991).optional(),rawEvent:X().refine(t=>t!==null).optional(),metadata:ee.optional()}),h3=$({subagentRunId:ce.optional(),id:R(),role:R(),name:R().optional(),encryptedValue:R().optional(),metadata:ee.optional()}),p3=ee.optional();rt(Br());function Hy(){let t=this.buf,e=this.pos,n=0,r=0;for(let i=0;i<28;i+=7){let s=t[e++];if(n|=(s&127)<<i,(s&128)==0){this.pos=e,this.assertBounds(),this.varint64Lo=n,this.varint64Hi=r;return}}let o=t[e++];if(n|=(o&15)<<28,r=(o&112)>>4,(o&128)==0){this.pos=e,this.assertBounds(),this.varint64Lo=n,this.varint64Hi=r;return}for(let i=3;i<=31;i+=7){let s=t[e++];if(r|=(s&127)<<i,(s&128)==0){this.pos=e,this.assertBounds(),this.varint64Lo=n,this.varint64Hi=r;return}}throw new Error("invalid varint")}var Qs=4294967296;function Sh(t){let e=t[0]==="-";e&&(t=t.slice(1));let n=1e6,r=0,o=0;function i(s,a){let c=Number(t.slice(s,a));o*=n,r=r*n+c,r>=Qs&&(o=o+(r/Qs|0),r=r%Qs)}return i(-24,-18),i(-18,-12),i(-12,-6),i(-6),e?Gy(r,o):Ah(r,o)}function Fy(t,e){let n=Ah(t,e),r=n.hi&2147483648;r&&(n=Gy(n.lo,n.hi));let o=kh(n.lo,n.hi);return r?"-"+o:o}function kh(t,e){if({lo:t,hi:e}=XR(t,e),e<=2097151)return String(Qs*e+t);let n=t&16777215,r=(t>>>24|e<<8)&16777215,o=e>>16&65535,i=n+r*6777216+o*6710656,s=r+o*8147497,a=o*2,c=1e7;return i>=c&&(s+=Math.floor(i/c),i%=c),s>=c&&(a+=Math.floor(s/c),s%=c),a.toString()+Uy(s)+Uy(i)}function XR(t,e){return{lo:t>>>0,hi:e>>>0}}function Ah(t,e){return{lo:t|0,hi:e|0}}function Gy(t,e){return e=~e,t?t=~t+1:e+=1,Ah(t,e)}var Uy=t=>{let e=String(t);return"0000000".slice(e.length)+e};function By(){let t=this.buf[this.pos++];if((t&128)===0)return this.assertBounds(),t;let e=t&127;if(t=this.buf[this.pos++],e|=(t&127)<<7,(t&128)===0)return this.assertBounds(),e;if(t=this.buf[this.pos++],e|=(t&127)<<14,(t&128)===0)return this.assertBounds(),e;if(t=this.buf[this.pos++],e|=(t&127)<<21,(t&128)===0)return this.assertBounds(),e;t=this.buf[this.pos++],e|=(t&15)<<28;for(let n=5;(t&128)!==0&&n<10;n++)t=this.buf[this.pos++];if((t&128)!==0)throw new Error("invalid varint");return this.assertBounds(),e>>>0}var Rt=JR();function JR(){let t=new DataView(new ArrayBuffer(8));if(typeof BigInt=="function"&&typeof t.getBigInt64=="function"&&typeof t.getBigUint64=="function"&&typeof t.setBigInt64=="function"&&typeof t.setBigUint64=="function"&&(!!globalThis.Deno||!!globalThis.Bun||typeof process!="object"||typeof process.env!="object"||process.env.BUF_BIGINT_DISABLE!=="1")){let n=BigInt("-9223372036854775808"),r=BigInt("9223372036854775807"),o=BigInt("0"),i=BigInt("18446744073709551615");return{zero:BigInt(0),supported:!0,parse(s){let a=typeof s=="bigint"?s:BigInt(s);if(a>r||a<n)throw new Error(`invalid int64: ${s}`);return a},uParse(s){let a=typeof s=="bigint"?s:BigInt(s);if(a>i||a<o)throw new Error(`invalid uint64: ${s}`);return a},enc(s){return t.setBigInt64(0,this.parse(s),!0),{lo:t.getInt32(0,!0),hi:t.getInt32(4,!0)}},uEnc(s){return t.setBigInt64(0,this.uParse(s),!0),{lo:t.getInt32(0,!0),hi:t.getInt32(4,!0)}},dec(s,a){return t.setInt32(0,s,!0),t.setInt32(4,a,!0),t.getBigInt64(0,!0)},uDec(s,a){return t.setInt32(0,s,!0),t.setInt32(4,a,!0),t.getBigUint64(0,!0)}}}return{zero:"0",supported:!1,parse(n){return typeof n!="string"&&(n=n.toString()),jy(n),n},uParse(n){return typeof n!="string"&&(n=n.toString()),Vy(n),n},enc(n){return typeof n!="string"&&(n=n.toString()),jy(n),Sh(n)},uEnc(n){return typeof n!="string"&&(n=n.toString()),Vy(n),Sh(n)},dec(n,r){return Fy(n,r)},uDec(n,r){return kh(n,r)}}}function jy(t){if(!/^-?[0-9]+$/.test(t))throw new Error("invalid int64: "+t)}function Vy(t){if(!/^[0-9]+$/.test(t))throw new Error("invalid uint64: "+t)}var Rh;function QR(t){var e;Rh=Object.assign(Object.assign({},t),{encodeUtf8Into:(e=t.encodeUtf8Into)!==null&&e!==void 0?e:Ch(t.encodeUtf8.bind(t))})}function Ih(){if(!Rh){let t=globalThis;if(!t.TextEncoder||!t.TextDecoder)throw new Error("encoding API missing: install TextEncoder and TextDecoder on globalThis");let e=new t.TextEncoder,n=new t.TextDecoder("utf-8",{ignoreBOM:!0}),r,o={encodeUtf8(s){return e.encode(s)},decodeUtf8(s,a){return a?(r||(r=new t.TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0})),r.decode(s)):n.decode(s)},checkUtf8(s){try{return encodeURIComponent(s),!0}catch{return!1}}};e.encodeInto&&(o.encodeUtf8Into=e.encodeInto.bind(e));let i=String.prototype.isWellFormed;i&&(o.checkUtf8=s=>i.call(s)),QR(o)}return Rh}function Ch(t){return(e,n)=>{let r=t(e);return n.set(r),{written:r.byteLength}}}var yn;(function(t){t[t.Varint=0]="Varint",t[t.Bit64=1]="Bit64",t[t.LengthDelimited=2]="LengthDelimited",t[t.StartGroup=3]="StartGroup",t[t.EndGroup=4]="EndGroup",t[t.Bit32=5]="Bit32"})(yn||(yn={}));var eI=4294967295,tI=2147483647,nI=-2147483648,W=class{constructor(e){this.stackPos=[],this.encodeUtf8Into=e?Ch(e):Ih().encodeUtf8Into,this.buffer=Wy,this.viewCache=oI,this.pos=0}ensureCapacity(e){let n=this.pos+e;if(n>this.buffer.length){let r=this.buffer.length||rI;for(;r<n;)r*=2;let o=new Uint8Array(r);this.pos>0&&o.set(this.buffer),this.buffer=o}}view(){let e=this.buffer,n=this.viewCache;if(n.byteLength===e.byteLength)return n;let r=new DataView(e.buffer);return this.viewCache=r,r}finish(){let e=this.buffer.slice(0,this.pos);return this.pos=0,this.stackPos=[],e}fork(){return this.stackPos.push(this.pos),this.ensureCapacity(Xo),this.buffer[this.pos++]=0,this}join(){let e=this.stackPos.pop();if(e===void 0)throw new Error("invalid state, fork stack empty");let n=this.pos-e-Xo,r=Nh(n);return r>Xo&&(this.ensureCapacity(r-Xo),this.buffer.copyWithin(e+r,e+Xo,this.pos)),this.pos=e,this.uint32(n),this.pos+=n,this}tag(e,n){return this.uint32((e<<3|n)>>>0)}raw(e){return this.ensureCapacity(e.length),this.buffer.set(e,this.pos),this.pos+=e.length,this}uint32(e){if(Zy(e),this.ensureCapacity(5),e<128)return this.buffer[this.pos++]=e,this;for(;e>127;)this.buffer[this.pos++]=e&127|128,e>>>=7;return this.buffer[this.pos++]=e,this}int32(e){if(Oh(e),e>=0)return this.uint32(e);this.ensureCapacity(10);for(let n=0;n<9;n++)this.buffer[this.pos++]=e&127|128,e>>=7;return this.buffer[this.pos++]=1,this}bool(e){return this.ensureCapacity(1),this.buffer[this.pos++]=e?1:0,this}bytes(e){return this.uint32(e.byteLength),this.raw(e)}string(e){typeof e!="string"&&(e=String(e));let n=e.length;if(n<=qy){this.ensureCapacity(n+1);let c=this.buffer,l=this.pos;c[l++]=n;let d=0;for(;d<n;d++){let u=e.charCodeAt(d);if(u>127)break;c[l++]=u}if(d==n)return this.pos=l,this}this.ensureCapacity(n*3+5);let r=Nh(n),o=this.buffer,i=this.pos,{written:s}=this.encodeUtf8Into(e,o.subarray(i+r)),a=Nh(s);return a!=r&&o.copyWithin(i+a,i+r,i+r+s),this.uint32(s),this.pos+=s,this}float(e){return iI(e),this.ensureCapacity(4),this.view().setFloat32(this.pos,e,!0),this.pos+=4,this}double(e){return this.ensureCapacity(8),this.view().setFloat64(this.pos,e,!0),this.pos+=8,this}fixed32(e){return Zy(e),this.ensureCapacity(4),this.view().setUint32(this.pos,e,!0),this.pos+=4,this}sfixed32(e){return Oh(e),this.ensureCapacity(4),this.view().setInt32(this.pos,e,!0),this.pos+=4,this}sint32(e){return Oh(e),this.uint32((e<<1^e>>31)>>>0)}sfixed64(e){let n=Rt.enc(e);this.ensureCapacity(8);let r=this.view();return r.setInt32(this.pos,n.lo,!0),r.setInt32(this.pos+4,n.hi,!0),this.pos+=8,this}fixed64(e){let n=Rt.uEnc(e);this.ensureCapacity(8);let r=this.view();return r.setInt32(this.pos,n.lo,!0),r.setInt32(this.pos+4,n.hi,!0),this.pos+=8,this}int64(e){let n=Rt.enc(e);return this.writeVarint64(n.lo,n.hi)}sint64(e){let n=Rt.enc(e),r=n.hi>>31,o=n.lo<<1^r,i=(n.hi<<1|n.lo>>>31)^r;return this.writeVarint64(o,i)}uint64(e){let n=Rt.uEnc(e);return this.writeVarint64(n.lo,n.hi)}writeVarint64(e,n){this.ensureCapacity(10);let r=this.buffer,o=this.pos;for(let a=0;a<28;a=a+7){let c=e>>>a,l=!(!(c>>>7)&&n==0);if(r[o++]=(l?c|128:c)&255,!l)return this.pos=o,this}let i=e>>>28&15|(n&7)<<4,s=n>>3!=0;if(r[o++]=(s?i|128:i)&255,!s)return this.pos=o,this;for(let a=3;a<31;a=a+7){let c=n>>>a,l=!!(c>>>7);if(r[o++]=(l?c|128:c)&255,!l)return this.pos=o,this}return r[o++]=n>>>31&1,this.pos=o,this}},rI=128,Xo=1,Wy=new Uint8Array(0),oI=new DataView(Wy.buffer),qy=32;function Nh(t){return t<128?1:t<16384?2:t<2097152?3:t<268435456?4:5}var O=class{constructor(e,n=Ih().decodeUtf8){this.decodeUtf8=n,this.varint64Lo=0,this.varint64Hi=0,this.varint64=Hy,this.uint32=By,this.buf=e,this.len=e.length,this.pos=0,this.view=new DataView(e.buffer,e.byteOffset,e.byteLength)}tag(){let e=this.pos,n=this.uint32(),r=this.pos-e;if(r>5||r==5&&this.buf[this.pos-1]>15)throw new Error("illegal tag: varint overflows uint32");let o=n>>>3,i=n&7;if(o<=0||i>5)throw new Error("illegal tag: field no "+o+" wire type "+i);return[o,i]}skip(e,n,r=100){let o=this.pos;switch(e){case yn.Varint:for(;this.buf[this.pos++]&128;);break;case yn.Bit64:this.pos+=4;case yn.Bit32:this.pos+=4;break;case yn.LengthDelimited:let i=this.uint32();this.pos+=i;break;case yn.StartGroup:if(r<=0)throw new Error("maximum recursion depth reached");for(;;){let[s,a]=this.tag();if(a===yn.EndGroup){if(n!==void 0&&s!==n)throw new Error("invalid end group tag");break}this.skip(a,s,r-1)}break;default:throw new Error("cant skip wire type "+e)}return this.assertBounds(),this.buf.subarray(o,this.pos)}assertBounds(){if(this.pos>this.len)throw new RangeError("premature EOF")}int32(){return this.uint32()|0}sint32(){let e=this.uint32();return e>>>1^-(e&1)}int64(){return this.varint64(),Rt.dec(this.varint64Lo,this.varint64Hi)}uint64(){return this.varint64(),Rt.uDec(this.varint64Lo,this.varint64Hi)}sint64(){this.varint64();let e=this.varint64Lo,n=this.varint64Hi,r=-(e&1);return e=(e>>>1|(n&1)<<31)^r,n=n>>>1^r,Rt.dec(e,n)}bool(){let e=this.buf[this.pos];return e<128?(this.pos++,e!==0):(this.varint64(),this.varint64Lo!==0||this.varint64Hi!==0)}fixed32(){return this.view.getUint32((this.pos+=4)-4,!0)}sfixed32(){return this.view.getInt32((this.pos+=4)-4,!0)}fixed64(){return Rt.uDec(this.sfixed32(),this.sfixed32())}sfixed64(){return Rt.dec(this.sfixed32(),this.sfixed32())}float(){return this.view.getFloat32((this.pos+=4)-4,!0)}double(){return this.view.getFloat64((this.pos+=8)-8,!0)}bytes(){let e=this.uint32(),n=this.pos;return this.pos+=e,this.assertBounds(),this.buf.subarray(n,n+e)}string(e){let n=this.uint32(),r=this.pos;this.pos+=n,this.assertBounds();let o=this.buf;if(n<=qy){let i=new Array(n);for(let s=0;s<n;s++){let a=o[r+s];if(a>127)return this.decodeUtf8(o.subarray(r,this.pos),e);i[s]=a}return String.fromCharCode.apply(String,i)}return this.decodeUtf8(o.subarray(r,this.pos),e)}};function Oh(t){if(typeof t=="string")t=Number(t);else if(typeof t!="number")throw new Error("invalid int32: "+typeof t);if(!Number.isInteger(t)||t>tI||t<nI)throw new Error("invalid int32: "+t)}function Zy(t){if(typeof t=="string")t=Number(t);else if(typeof t!="number")throw new Error("invalid uint32: "+typeof t);if(!Number.isInteger(t)||t>eI||t<0)throw new Error("invalid uint32: "+t)}function iI(t){if(typeof t=="string"){let e=t;if(t=Number(t),Number.isNaN(t)&&e!=="NaN")throw new Error("invalid float32: "+e)}else if(typeof t!="number")throw new Error("invalid float32: "+typeof t);if(!Number.isFinite(Math.fround(t))&&Number.isFinite(t))throw new Error("invalid float32: "+t)}var sI=(function(t){return t[t.NULL_VALUE=0]="NULL_VALUE",t[t.UNRECOGNIZED=-1]="UNRECOGNIZED",t})({});function Mh(){return{fields:{}}}var ue={encode(t,e=new W){return Object.entries(t.fields).forEach(([n,r])=>{r!==void 0&&zh.encode({key:n,value:r},e.uint32(10).fork()).join()}),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Mh();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:{if(i!==10)break;let s=zh.decode(n,n.uint32());s.value!==void 0&&(o.fields[s.key]=s.value);continue}}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ue.fromPartial(t??{})},fromPartial(t){let e=Mh();return e.fields=Object.entries(t.fields??{}).reduce((n,[r,o])=>(o!==void 0&&(n[r]=o),n),{}),e},wrap(t){let e=Mh();if(t!==void 0)for(let n of Object.keys(t))e.fields[n]=t[n];return e},unwrap(t){let e={};if(t.fields)for(let n of Object.keys(t.fields))e[n]=t.fields[n];return e}};function Yy(){return{key:"",value:void 0}}var zh={encode(t,e=new W){return t.key!==""&&e.uint32(10).string(t.key),t.value!==void 0&&U.encode(U.wrap(t.value),e.uint32(18).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Yy();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.key=n.string();continue;case 2:if(i!==18)break;o.value=U.unwrap(U.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return zh.fromPartial(t??{})},fromPartial(t){let e=Yy();return e.key=t.key??"",e.value=t.value??void 0,e}};function Ph(){return{nullValue:void 0,numberValue:void 0,stringValue:void 0,boolValue:void 0,structValue:void 0,listValue:void 0}}var U={encode(t,e=new W){return t.nullValue!==void 0&&e.uint32(8).int32(t.nullValue),t.numberValue!==void 0&&e.uint32(17).double(t.numberValue),t.stringValue!==void 0&&e.uint32(26).string(t.stringValue),t.boolValue!==void 0&&e.uint32(32).bool(t.boolValue),t.structValue!==void 0&&ue.encode(ue.wrap(t.structValue),e.uint32(42).fork()).join(),t.listValue!==void 0&&Jo.encode(Jo.wrap(t.listValue),e.uint32(50).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Ph();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==8)break;o.nullValue=n.int32();continue;case 2:if(i!==17)break;o.numberValue=n.double();continue;case 3:if(i!==26)break;o.stringValue=n.string();continue;case 4:if(i!==32)break;o.boolValue=n.bool();continue;case 5:if(i!==42)break;o.structValue=ue.unwrap(ue.decode(n,n.uint32()));continue;case 6:if(i!==50)break;o.listValue=Jo.unwrap(Jo.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return U.fromPartial(t??{})},fromPartial(t){let e=Ph();return e.nullValue=t.nullValue??void 0,e.numberValue=t.numberValue??void 0,e.stringValue=t.stringValue??void 0,e.boolValue=t.boolValue??void 0,e.structValue=t.structValue??void 0,e.listValue=t.listValue??void 0,e},wrap(t){let e=Ph();if(t===null)e.nullValue=sI.NULL_VALUE;else if(typeof t=="boolean")e.boolValue=t;else if(typeof t=="number")e.numberValue=t;else if(typeof t=="string")e.stringValue=t;else if(globalThis.Array.isArray(t))e.listValue=t;else if(typeof t=="object")e.structValue=t;else if(typeof t<"u")throw new globalThis.Error("Unsupported any value type: "+typeof t);return e},unwrap(t){if(t.stringValue!==void 0)return t.stringValue;if(t?.numberValue!==void 0)return t.numberValue;if(t?.boolValue!==void 0)return t.boolValue;if(t?.structValue!==void 0)return t.structValue;if(t?.listValue!==void 0)return t.listValue;if(t?.nullValue!==void 0)return null}};function Lh(){return{values:[]}}var Jo={encode(t,e=new W){for(let n of t.values)U.encode(U.wrap(n),e.uint32(10).fork()).join();return e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Lh();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.values.push(U.unwrap(U.decode(n,n.uint32())));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Jo.fromPartial(t??{})},fromPartial(t){let e=Lh();return e.values=t.values?.map(n=>n)||[],e},wrap(t){let e=Lh();return e.values=t??[],e},unwrap(t){return t?.hasOwnProperty("values")&&globalThis.Array.isArray(t.values)?t.values:t}},Ky=(function(t){return t[t.ADD=0]="ADD",t[t.REMOVE=1]="REMOVE",t[t.REPLACE=2]="REPLACE",t[t.MOVE=3]="MOVE",t[t.COPY=4]="COPY",t[t.TEST=5]="TEST",t[t.UNRECOGNIZED=-1]="UNRECOGNIZED",t})({});function Xy(){return{op:0,path:"",from:void 0,value:void 0}}var Kn={encode(t,e=new W){return t.op!==0&&e.uint32(8).int32(t.op),t.path!==""&&e.uint32(18).string(t.path),t.from!==void 0&&e.uint32(26).string(t.from),t.value!==void 0&&U.encode(U.wrap(t.value),e.uint32(34).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Xy();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==8)break;o.op=n.int32();continue;case 2:if(i!==18)break;o.path=n.string();continue;case 3:if(i!==26)break;o.from=n.string();continue;case 4:if(i!==34)break;o.value=U.unwrap(U.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Kn.fromPartial(t??{})},fromPartial(t){let e=Xy();return e.op=t.op??0,e.path=t.path??"",e.from=t.from??void 0,e.value=t.value??void 0,e}};function Jy(){return{text:"",id:void 0,metadata:void 0}}var ea={encode(t,e=new W){return t.text!==""&&e.uint32(10).string(t.text),t.id!==void 0&&e.uint32(18).string(t.id),t.metadata!==void 0&&U.encode(U.wrap(t.metadata),e.uint32(26).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Jy();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.text=n.string();continue;case 2:if(i!==18)break;o.id=n.string();continue;case 3:if(i!==26)break;o.metadata=U.unwrap(U.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ea.fromPartial(t??{})},fromPartial(t){let e=Jy();return e.text=t.text??"",e.id=t.id??void 0,e.metadata=t.metadata??void 0,e}};function Qy(){return{source:void 0,metadata:void 0,id:void 0}}var ta={encode(t,e=new W){return t.source!==void 0&&gt.encode(t.source,e.uint32(10).fork()).join(),t.metadata!==void 0&&U.encode(U.wrap(t.metadata),e.uint32(18).fork()).join(),t.id!==void 0&&e.uint32(26).string(t.id),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Qy();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.source=gt.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.metadata=U.unwrap(U.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.id=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ta.fromPartial(t??{})},fromPartial(t){let e=Qy();return e.source=t.source!==void 0&&t.source!==null?gt.fromPartial(t.source):void 0,e.metadata=t.metadata??void 0,e.id=t.id??void 0,e}};function ew(){return{value:"",mimeType:""}}var na={encode(t,e=new W){return t.value!==""&&e.uint32(10).string(t.value),t.mimeType!==""&&e.uint32(18).string(t.mimeType),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=ew();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.value=n.string();continue;case 2:if(i!==18)break;o.mimeType=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return na.fromPartial(t??{})},fromPartial(t){let e=ew();return e.value=t.value??"",e.mimeType=t.mimeType??"",e}};function tw(){return{value:"",mimeType:void 0}}var ra={encode(t,e=new W){return t.value!==""&&e.uint32(10).string(t.value),t.mimeType!==void 0&&e.uint32(18).string(t.mimeType),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=tw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.value=n.string();continue;case 2:if(i!==18)break;o.mimeType=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ra.fromPartial(t??{})},fromPartial(t){let e=tw();return e.value=t.value??"",e.mimeType=t.mimeType??void 0,e}};function nw(){return{value:"",provider:void 0,mimeType:void 0}}var oa={encode(t,e=new W){return t.value!==""&&e.uint32(10).string(t.value),t.provider!==void 0&&e.uint32(18).string(t.provider),t.mimeType!==void 0&&e.uint32(26).string(t.mimeType),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=nw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.value=n.string();continue;case 2:if(i!==18)break;o.provider=n.string();continue;case 3:if(i!==26)break;o.mimeType=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return oa.fromPartial(t??{})},fromPartial(t){let e=nw();return e.value=t.value??"",e.provider=t.provider??void 0,e.mimeType=t.mimeType??void 0,e}};function rw(){return{data:void 0,url:void 0,file:void 0}}var gt={encode(t,e=new W){return t.data!==void 0&&na.encode(t.data,e.uint32(10).fork()).join(),t.url!==void 0&&ra.encode(t.url,e.uint32(18).fork()).join(),t.file!==void 0&&oa.encode(t.file,e.uint32(26).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=rw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.data=na.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.url=ra.decode(n,n.uint32());continue;case 3:if(i!==26)break;o.file=oa.decode(n,n.uint32());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return gt.fromPartial(t??{})},fromPartial(t){let e=rw();return e.data=t.data!==void 0&&t.data!==null?na.fromPartial(t.data):void 0,e.url=t.url!==void 0&&t.url!==null?ra.fromPartial(t.url):void 0,e.file=t.file!==void 0&&t.file!==null?oa.fromPartial(t.file):void 0,e}};function ow(){return{source:void 0,metadata:void 0,id:void 0}}var ia={encode(t,e=new W){return t.source!==void 0&&gt.encode(t.source,e.uint32(10).fork()).join(),t.metadata!==void 0&&U.encode(U.wrap(t.metadata),e.uint32(18).fork()).join(),t.id!==void 0&&e.uint32(26).string(t.id),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=ow();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.source=gt.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.metadata=U.unwrap(U.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.id=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ia.fromPartial(t??{})},fromPartial(t){let e=ow();return e.source=t.source!==void 0&&t.source!==null?gt.fromPartial(t.source):void 0,e.metadata=t.metadata??void 0,e.id=t.id??void 0,e}};function iw(){return{source:void 0,metadata:void 0,id:void 0}}var sa={encode(t,e=new W){return t.source!==void 0&&gt.encode(t.source,e.uint32(10).fork()).join(),t.metadata!==void 0&&U.encode(U.wrap(t.metadata),e.uint32(18).fork()).join(),t.id!==void 0&&e.uint32(26).string(t.id),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=iw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.source=gt.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.metadata=U.unwrap(U.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.id=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return sa.fromPartial(t??{})},fromPartial(t){let e=iw();return e.source=t.source!==void 0&&t.source!==null?gt.fromPartial(t.source):void 0,e.metadata=t.metadata??void 0,e.id=t.id??void 0,e}};function sw(){return{source:void 0,metadata:void 0,id:void 0}}var aa={encode(t,e=new W){return t.source!==void 0&&gt.encode(t.source,e.uint32(10).fork()).join(),t.metadata!==void 0&&U.encode(U.wrap(t.metadata),e.uint32(18).fork()).join(),t.id!==void 0&&e.uint32(26).string(t.id),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=sw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.source=gt.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.metadata=U.unwrap(U.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.id=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return aa.fromPartial(t??{})},fromPartial(t){let e=sw();return e.source=t.source!==void 0&&t.source!==null?gt.fromPartial(t.source):void 0,e.metadata=t.metadata??void 0,e.id=t.id??void 0,e}};function aw(){return{text:void 0,image:void 0,audio:void 0,video:void 0,document:void 0}}var Xn={encode(t,e=new W){return t.text!==void 0&&ea.encode(t.text,e.uint32(10).fork()).join(),t.image!==void 0&&ta.encode(t.image,e.uint32(18).fork()).join(),t.audio!==void 0&&ia.encode(t.audio,e.uint32(26).fork()).join(),t.video!==void 0&&sa.encode(t.video,e.uint32(34).fork()).join(),t.document!==void 0&&aa.encode(t.document,e.uint32(42).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=aw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.text=ea.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.image=ta.decode(n,n.uint32());continue;case 3:if(i!==26)break;o.audio=ia.decode(n,n.uint32());continue;case 4:if(i!==34)break;o.video=sa.decode(n,n.uint32());continue;case 5:if(i!==42)break;o.document=aa.decode(n,n.uint32());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Xn.fromPartial(t??{})},fromPartial(t){let e=aw();return e.text=t.text!==void 0&&t.text!==null?ea.fromPartial(t.text):void 0,e.image=t.image!==void 0&&t.image!==null?ta.fromPartial(t.image):void 0,e.audio=t.audio!==void 0&&t.audio!==null?ia.fromPartial(t.audio):void 0,e.video=t.video!==void 0&&t.video!==null?sa.fromPartial(t.video):void 0,e.document=t.document!==void 0&&t.document!==null?aa.fromPartial(t.document):void 0,e}};function lw(){return{id:"",type:"",function:void 0,metadata:void 0,encryptedValue:void 0}}var la={encode(t,e=new W){return t.id!==""&&e.uint32(10).string(t.id),t.type!==""&&e.uint32(18).string(t.type),t.function!==void 0&&ca.encode(t.function,e.uint32(26).fork()).join(),t.metadata!==void 0&&ue.encode(ue.wrap(t.metadata),e.uint32(34).fork()).join(),t.encryptedValue!==void 0&&e.uint32(42).string(t.encryptedValue),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=lw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.id=n.string();continue;case 2:if(i!==18)break;o.type=n.string();continue;case 3:if(i!==26)break;o.function=ca.decode(n,n.uint32());continue;case 4:if(i!==34)break;o.metadata=ue.unwrap(ue.decode(n,n.uint32()));continue;case 5:if(i!==42)break;o.encryptedValue=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return la.fromPartial(t??{})},fromPartial(t){let e=lw();return e.id=t.id??"",e.type=t.type??"",e.function=t.function!==void 0&&t.function!==null?ca.fromPartial(t.function):void 0,e.metadata=t.metadata??void 0,e.encryptedValue=t.encryptedValue??void 0,e}};function cw(){return{name:"",arguments:""}}var ca={encode(t,e=new W){return t.name!==""&&e.uint32(10).string(t.name),t.arguments!==""&&e.uint32(18).string(t.arguments),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=cw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.name=n.string();continue;case 2:if(i!==18)break;o.arguments=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ca.fromPartial(t??{})},fromPartial(t){let e=cw();return e.name=t.name??"",e.arguments=t.arguments??"",e}};function dw(){return{id:"",role:"",content:void 0,name:void 0,toolCalls:[],toolCallId:void 0,error:void 0,contentParts:[],metadata:void 0,subagentRunId:void 0,encryptedValue:void 0,activityType:void 0,activityContent:void 0}}var Jn={encode(t,e=new W){t.id!==""&&e.uint32(10).string(t.id),t.role!==""&&e.uint32(18).string(t.role),t.content!==void 0&&e.uint32(26).string(t.content),t.name!==void 0&&e.uint32(34).string(t.name);for(let n of t.toolCalls)la.encode(n,e.uint32(42).fork()).join();t.toolCallId!==void 0&&e.uint32(50).string(t.toolCallId),t.error!==void 0&&e.uint32(58).string(t.error);for(let n of t.contentParts)Xn.encode(n,e.uint32(66).fork()).join();return t.metadata!==void 0&&ue.encode(ue.wrap(t.metadata),e.uint32(74).fork()).join(),t.subagentRunId!==void 0&&e.uint32(82).string(t.subagentRunId),t.encryptedValue!==void 0&&e.uint32(90).string(t.encryptedValue),t.activityType!==void 0&&e.uint32(98).string(t.activityType),t.activityContent!==void 0&&ue.encode(ue.wrap(t.activityContent),e.uint32(106).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=dw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.id=n.string();continue;case 2:if(i!==18)break;o.role=n.string();continue;case 3:if(i!==26)break;o.content=n.string();continue;case 4:if(i!==34)break;o.name=n.string();continue;case 5:if(i!==42)break;o.toolCalls.push(la.decode(n,n.uint32()));continue;case 6:if(i!==50)break;o.toolCallId=n.string();continue;case 7:if(i!==58)break;o.error=n.string();continue;case 8:if(i!==66)break;o.contentParts.push(Xn.decode(n,n.uint32()));continue;case 9:if(i!==74)break;o.metadata=ue.unwrap(ue.decode(n,n.uint32()));continue;case 10:if(i!==82)break;o.subagentRunId=n.string();continue;case 11:if(i!==90)break;o.encryptedValue=n.string();continue;case 12:if(i!==98)break;o.activityType=n.string();continue;case 13:if(i!==106)break;o.activityContent=ue.unwrap(ue.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Jn.fromPartial(t??{})},fromPartial(t){let e=dw();return e.id=t.id??"",e.role=t.role??"",e.content=t.content??void 0,e.name=t.name??void 0,e.toolCalls=t.toolCalls?.map(n=>la.fromPartial(n))||[],e.toolCallId=t.toolCallId??void 0,e.error=t.error??void 0,e.contentParts=t.contentParts?.map(n=>Xn.fromPartial(n))||[],e.metadata=t.metadata??void 0,e.subagentRunId=t.subagentRunId??void 0,e.encryptedValue=t.encryptedValue??void 0,e.activityType=t.activityType??void 0,e.activityContent=t.activityContent??void 0,e}};function uw(){return{name:"",description:"",parameters:void 0,metadata:void 0}}var da={encode(t,e=new W){return t.name!==""&&e.uint32(10).string(t.name),t.description!==""&&e.uint32(18).string(t.description),t.parameters!==void 0&&U.encode(U.wrap(t.parameters),e.uint32(26).fork()).join(),t.metadata!==void 0&&ue.encode(ue.wrap(t.metadata),e.uint32(34).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=uw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.name=n.string();continue;case 2:if(i!==18)break;o.description=n.string();continue;case 3:if(i!==26)break;o.parameters=U.unwrap(U.decode(n,n.uint32()));continue;case 4:if(i!==34)break;o.metadata=ue.unwrap(ue.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return da.fromPartial(t??{})},fromPartial(t){let e=uw();return e.name=t.name??"",e.description=t.description??"",e.parameters=t.parameters??void 0,e.metadata=t.metadata??void 0,e}};function hw(){return{description:"",value:""}}var ua={encode(t,e=new W){return t.description!==""&&e.uint32(10).string(t.description),t.value!==""&&e.uint32(18).string(t.value),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=hw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.description=n.string();continue;case 2:if(i!==18)break;o.value=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ua.fromPartial(t??{})},fromPartial(t){let e=hw();return e.description=t.description??"",e.value=t.value??"",e}};function pw(){return{interruptId:"",status:"",payload:void 0,metadata:void 0}}var ha={encode(t,e=new W){return t.interruptId!==""&&e.uint32(10).string(t.interruptId),t.status!==""&&e.uint32(18).string(t.status),t.payload!==void 0&&U.encode(U.wrap(t.payload),e.uint32(26).fork()).join(),t.metadata!==void 0&&ue.encode(ue.wrap(t.metadata),e.uint32(34).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=pw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.interruptId=n.string();continue;case 2:if(i!==18)break;o.status=n.string();continue;case 3:if(i!==26)break;o.payload=U.unwrap(U.decode(n,n.uint32()));continue;case 4:if(i!==34)break;o.metadata=ue.unwrap(ue.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ha.fromPartial(t??{})},fromPartial(t){let e=pw();return e.interruptId=t.interruptId??"",e.status=t.status??"",e.payload=t.payload??void 0,e.metadata=t.metadata??void 0,e}};function fw(){return{threadId:"",runId:"",parentRunId:void 0,state:void 0,messages:[],tools:[],context:[],forwardedProps:void 0,resume:[],protocolVersion:void 0}}var pa={encode(t,e=new W){t.threadId!==""&&e.uint32(10).string(t.threadId),t.runId!==""&&e.uint32(18).string(t.runId),t.parentRunId!==void 0&&e.uint32(26).string(t.parentRunId),t.state!==void 0&&U.encode(U.wrap(t.state),e.uint32(34).fork()).join();for(let n of t.messages)Jn.encode(n,e.uint32(42).fork()).join();for(let n of t.tools)da.encode(n,e.uint32(50).fork()).join();for(let n of t.context)ua.encode(n,e.uint32(58).fork()).join();t.forwardedProps!==void 0&&U.encode(U.wrap(t.forwardedProps),e.uint32(66).fork()).join();for(let n of t.resume)ha.encode(n,e.uint32(74).fork()).join();return t.protocolVersion!==void 0&&e.uint32(82).string(t.protocolVersion),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=fw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.threadId=n.string();continue;case 2:if(i!==18)break;o.runId=n.string();continue;case 3:if(i!==26)break;o.parentRunId=n.string();continue;case 4:if(i!==34)break;o.state=U.unwrap(U.decode(n,n.uint32()));continue;case 5:if(i!==42)break;o.messages.push(Jn.decode(n,n.uint32()));continue;case 6:if(i!==50)break;o.tools.push(da.decode(n,n.uint32()));continue;case 7:if(i!==58)break;o.context.push(ua.decode(n,n.uint32()));continue;case 8:if(i!==66)break;o.forwardedProps=U.unwrap(U.decode(n,n.uint32()));continue;case 9:if(i!==74)break;o.resume.push(ha.decode(n,n.uint32()));continue;case 10:if(i!==82)break;o.protocolVersion=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return pa.fromPartial(t??{})},fromPartial(t){let e=fw();return e.threadId=t.threadId??"",e.runId=t.runId??"",e.parentRunId=t.parentRunId??void 0,e.state=t.state??void 0,e.messages=t.messages?.map(n=>Jn.fromPartial(n))||[],e.tools=t.tools?.map(n=>da.fromPartial(n))||[],e.context=t.context?.map(n=>ua.fromPartial(n))||[],e.forwardedProps=t.forwardedProps??void 0,e.resume=t.resume?.map(n=>ha.fromPartial(n))||[],e.protocolVersion=t.protocolVersion??void 0,e}};function mw(){return{id:"",reason:"",message:void 0,toolCallId:void 0,responseSchema:void 0,expiresAt:void 0,metadata:void 0,subagentRunId:void 0}}var fa={encode(t,e=new W){return t.id!==""&&e.uint32(10).string(t.id),t.reason!==""&&e.uint32(18).string(t.reason),t.message!==void 0&&e.uint32(26).string(t.message),t.toolCallId!==void 0&&e.uint32(34).string(t.toolCallId),t.responseSchema!==void 0&&U.encode(U.wrap(t.responseSchema),e.uint32(42).fork()).join(),t.expiresAt!==void 0&&e.uint32(50).string(t.expiresAt),t.metadata!==void 0&&U.encode(U.wrap(t.metadata),e.uint32(58).fork()).join(),t.subagentRunId!==void 0&&e.uint32(66).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=mw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.id=n.string();continue;case 2:if(i!==18)break;o.reason=n.string();continue;case 3:if(i!==26)break;o.message=n.string();continue;case 4:if(i!==34)break;o.toolCallId=n.string();continue;case 5:if(i!==42)break;o.responseSchema=U.unwrap(U.decode(n,n.uint32()));continue;case 6:if(i!==50)break;o.expiresAt=n.string();continue;case 7:if(i!==58)break;o.metadata=U.unwrap(U.decode(n,n.uint32()));continue;case 8:if(i!==66)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return fa.fromPartial(t??{})},fromPartial(t){let e=mw();return e.id=t.id??"",e.reason=t.reason??"",e.message=t.message??void 0,e.toolCallId=t.toolCallId??void 0,e.responseSchema=t.responseSchema??void 0,e.expiresAt=t.expiresAt??void 0,e.metadata=t.metadata??void 0,e.subagentRunId=t.subagentRunId??void 0,e}},aI=(function(t){return t[t.TEXT_MESSAGE_START=0]="TEXT_MESSAGE_START",t[t.TEXT_MESSAGE_CONTENT=1]="TEXT_MESSAGE_CONTENT",t[t.TEXT_MESSAGE_END=2]="TEXT_MESSAGE_END",t[t.TOOL_CALL_START=3]="TOOL_CALL_START",t[t.TOOL_CALL_ARGS=4]="TOOL_CALL_ARGS",t[t.TOOL_CALL_END=5]="TOOL_CALL_END",t[t.STATE_SNAPSHOT=6]="STATE_SNAPSHOT",t[t.STATE_DELTA=7]="STATE_DELTA",t[t.MESSAGES_SNAPSHOT=8]="MESSAGES_SNAPSHOT",t[t.RAW=9]="RAW",t[t.CUSTOM=10]="CUSTOM",t[t.RUN_STARTED=11]="RUN_STARTED",t[t.RUN_FINISHED=12]="RUN_FINISHED",t[t.RUN_ERROR=13]="RUN_ERROR",t[t.STEP_STARTED=14]="STEP_STARTED",t[t.STEP_FINISHED=15]="STEP_FINISHED",t[t.SUBAGENT_STARTED=16]="SUBAGENT_STARTED",t[t.SUBAGENT_FINISHED=17]="SUBAGENT_FINISHED",t[t.SUBAGENT_ERROR=18]="SUBAGENT_ERROR",t[t.TEXT_MESSAGE_CHUNK=19]="TEXT_MESSAGE_CHUNK",t[t.TOOL_CALL_CHUNK=20]="TOOL_CALL_CHUNK",t[t.TOOL_CALL_RESULT=21]="TOOL_CALL_RESULT",t[t.ACTIVITY_SNAPSHOT=22]="ACTIVITY_SNAPSHOT",t[t.ACTIVITY_DELTA=23]="ACTIVITY_DELTA",t[t.REASONING_START=24]="REASONING_START",t[t.REASONING_MESSAGE_START=25]="REASONING_MESSAGE_START",t[t.REASONING_MESSAGE_CONTENT=26]="REASONING_MESSAGE_CONTENT",t[t.REASONING_MESSAGE_END=27]="REASONING_MESSAGE_END",t[t.REASONING_MESSAGE_CHUNK=28]="REASONING_MESSAGE_CHUNK",t[t.REASONING_END=29]="REASONING_END",t[t.REASONING_ENCRYPTED_VALUE=30]="REASONING_ENCRYPTED_VALUE",t[t.UNRECOGNIZED=-1]="UNRECOGNIZED",t})({});function gw(){return{type:0,timestamp:void 0,rawEvent:void 0,metadata:void 0}}var z={encode(t,e=new W){return t.type!==0&&e.uint32(8).int32(t.type),t.timestamp!==void 0&&e.uint32(16).int64(t.timestamp),t.rawEvent!==void 0&&U.encode(U.wrap(t.rawEvent),e.uint32(26).fork()).join(),t.metadata!==void 0&&ue.encode(ue.wrap(t.metadata),e.uint32(34).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=gw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==8)break;o.type=n.int32();continue;case 2:if(i!==16)break;o.timestamp=qn(n.int64());continue;case 3:if(i!==26)break;o.rawEvent=U.unwrap(U.decode(n,n.uint32()));continue;case 4:if(i!==34)break;o.metadata=ue.unwrap(ue.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return z.fromPartial(t??{})},fromPartial(t){let e=gw();return e.type=t.type??0,e.timestamp=t.timestamp??void 0,e.rawEvent=t.rawEvent??void 0,e.metadata=t.metadata??void 0,e}};function vw(){return{baseEvent:void 0,messageId:"",role:void 0,name:void 0,subagentRunId:void 0}}var ma={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.messageId!==""&&e.uint32(18).string(t.messageId),t.role!==void 0&&e.uint32(26).string(t.role),t.name!==void 0&&e.uint32(34).string(t.name),t.subagentRunId!==void 0&&e.uint32(42).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=vw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.messageId=n.string();continue;case 3:if(i!==26)break;o.role=n.string();continue;case 4:if(i!==34)break;o.name=n.string();continue;case 5:if(i!==42)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ma.fromPartial(t??{})},fromPartial(t){let e=vw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.messageId=t.messageId??"",e.role=t.role??void 0,e.name=t.name??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function bw(){return{baseEvent:void 0,messageId:"",delta:"",subagentRunId:void 0}}var ga={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.messageId!==""&&e.uint32(18).string(t.messageId),t.delta!==""&&e.uint32(26).string(t.delta),t.subagentRunId!==void 0&&e.uint32(34).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=bw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.messageId=n.string();continue;case 3:if(i!==26)break;o.delta=n.string();continue;case 4:if(i!==34)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ga.fromPartial(t??{})},fromPartial(t){let e=bw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.messageId=t.messageId??"",e.delta=t.delta??"",e.subagentRunId=t.subagentRunId??void 0,e}};function yw(){return{baseEvent:void 0,messageId:"",subagentRunId:void 0}}var va={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.messageId!==""&&e.uint32(18).string(t.messageId),t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=yw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.messageId=n.string();continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return va.fromPartial(t??{})},fromPartial(t){let e=yw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.messageId=t.messageId??"",e.subagentRunId=t.subagentRunId??void 0,e}};function ww(){return{baseEvent:void 0,messageId:void 0,role:void 0,delta:void 0,name:void 0,subagentRunId:void 0}}var ba={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.messageId!==void 0&&e.uint32(18).string(t.messageId),t.role!==void 0&&e.uint32(26).string(t.role),t.delta!==void 0&&e.uint32(34).string(t.delta),t.name!==void 0&&e.uint32(42).string(t.name),t.subagentRunId!==void 0&&e.uint32(50).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=ww();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.messageId=n.string();continue;case 3:if(i!==26)break;o.role=n.string();continue;case 4:if(i!==34)break;o.delta=n.string();continue;case 5:if(i!==42)break;o.name=n.string();continue;case 6:if(i!==50)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ba.fromPartial(t??{})},fromPartial(t){let e=ww();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.messageId=t.messageId??void 0,e.role=t.role??void 0,e.delta=t.delta??void 0,e.name=t.name??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Ew(){return{baseEvent:void 0,toolCallId:"",toolCallName:"",parentMessageId:void 0,subagentRunId:void 0}}var ya={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.toolCallId!==""&&e.uint32(18).string(t.toolCallId),t.toolCallName!==""&&e.uint32(26).string(t.toolCallName),t.parentMessageId!==void 0&&e.uint32(34).string(t.parentMessageId),t.subagentRunId!==void 0&&e.uint32(42).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Ew();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.toolCallId=n.string();continue;case 3:if(i!==26)break;o.toolCallName=n.string();continue;case 4:if(i!==34)break;o.parentMessageId=n.string();continue;case 5:if(i!==42)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ya.fromPartial(t??{})},fromPartial(t){let e=Ew();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.toolCallId=t.toolCallId??"",e.toolCallName=t.toolCallName??"",e.parentMessageId=t.parentMessageId??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function xw(){return{baseEvent:void 0,toolCallId:"",delta:"",subagentRunId:void 0}}var wa={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.toolCallId!==""&&e.uint32(18).string(t.toolCallId),t.delta!==""&&e.uint32(26).string(t.delta),t.subagentRunId!==void 0&&e.uint32(34).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=xw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.toolCallId=n.string();continue;case 3:if(i!==26)break;o.delta=n.string();continue;case 4:if(i!==34)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return wa.fromPartial(t??{})},fromPartial(t){let e=xw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.toolCallId=t.toolCallId??"",e.delta=t.delta??"",e.subagentRunId=t.subagentRunId??void 0,e}};function Tw(){return{baseEvent:void 0,toolCallId:"",subagentRunId:void 0}}var Ea={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.toolCallId!==""&&e.uint32(18).string(t.toolCallId),t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Tw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.toolCallId=n.string();continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ea.fromPartial(t??{})},fromPartial(t){let e=Tw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.toolCallId=t.toolCallId??"",e.subagentRunId=t.subagentRunId??void 0,e}};function _w(){return{baseEvent:void 0,toolCallId:void 0,toolCallName:void 0,parentMessageId:void 0,delta:void 0,subagentRunId:void 0}}var xa={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.toolCallId!==void 0&&e.uint32(18).string(t.toolCallId),t.toolCallName!==void 0&&e.uint32(26).string(t.toolCallName),t.parentMessageId!==void 0&&e.uint32(34).string(t.parentMessageId),t.delta!==void 0&&e.uint32(42).string(t.delta),t.subagentRunId!==void 0&&e.uint32(50).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=_w();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.toolCallId=n.string();continue;case 3:if(i!==26)break;o.toolCallName=n.string();continue;case 4:if(i!==34)break;o.parentMessageId=n.string();continue;case 5:if(i!==42)break;o.delta=n.string();continue;case 6:if(i!==50)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return xa.fromPartial(t??{})},fromPartial(t){let e=_w();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.toolCallId=t.toolCallId??void 0,e.toolCallName=t.toolCallName??void 0,e.parentMessageId=t.parentMessageId??void 0,e.delta=t.delta??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Sw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:"",toolCallId:"",content:void 0,role:void 0,contentParts:[]}}var Ta={encode(t,e=new W){t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),t.toolCallId!==""&&e.uint32(34).string(t.toolCallId),t.content!==void 0&&e.uint32(42).string(t.content),t.role!==void 0&&e.uint32(50).string(t.role);for(let n of t.contentParts)Xn.encode(n,e.uint32(58).fork()).join();return e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Sw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.toolCallId=n.string();continue;case 5:if(i!==42)break;o.content=n.string();continue;case 6:if(i!==50)break;o.role=n.string();continue;case 7:if(i!==58)break;o.contentParts.push(Xn.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ta.fromPartial(t??{})},fromPartial(t){let e=Sw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e.toolCallId=t.toolCallId??"",e.content=t.content??void 0,e.role=t.role??void 0,e.contentParts=t.contentParts?.map(n=>Xn.fromPartial(n))||[],e}};function kw(){return{baseEvent:void 0,snapshot:void 0,subagentRunId:void 0}}var _a={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.snapshot!==void 0&&U.encode(U.wrap(t.snapshot),e.uint32(18).fork()).join(),t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=kw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.snapshot=U.unwrap(U.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return _a.fromPartial(t??{})},fromPartial(t){let e=kw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.snapshot=t.snapshot??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Aw(){return{baseEvent:void 0,delta:[],subagentRunId:void 0}}var Sa={encode(t,e=new W){t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join();for(let n of t.delta)Kn.encode(n,e.uint32(18).fork()).join();return t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Aw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.delta.push(Kn.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Sa.fromPartial(t??{})},fromPartial(t){let e=Aw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.delta=t.delta?.map(n=>Kn.fromPartial(n))||[],e.subagentRunId=t.subagentRunId??void 0,e}};function Rw(){return{baseEvent:void 0,messages:[]}}var ka={encode(t,e=new W){t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join();for(let n of t.messages)Jn.encode(n,e.uint32(18).fork()).join();return e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Rw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.messages.push(Jn.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ka.fromPartial(t??{})},fromPartial(t){let e=Rw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.messages=t.messages?.map(n=>Jn.fromPartial(n))||[],e}};function Iw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:"",activityType:"",content:void 0,replace:void 0}}var Aa={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),t.activityType!==""&&e.uint32(34).string(t.activityType),t.content!==void 0&&ue.encode(ue.wrap(t.content),e.uint32(42).fork()).join(),t.replace!==void 0&&e.uint32(48).bool(t.replace),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Iw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.activityType=n.string();continue;case 5:if(i!==42)break;o.content=ue.unwrap(ue.decode(n,n.uint32()));continue;case 6:if(i!==48)break;o.replace=n.bool();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Aa.fromPartial(t??{})},fromPartial(t){let e=Iw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e.activityType=t.activityType??"",e.content=t.content??void 0,e.replace=t.replace??void 0,e}};function Cw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:"",activityType:"",patch:[]}}var Ra={encode(t,e=new W){t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),t.activityType!==""&&e.uint32(34).string(t.activityType);for(let n of t.patch)Kn.encode(n,e.uint32(42).fork()).join();return e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Cw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.activityType=n.string();continue;case 5:if(i!==42)break;o.patch.push(Kn.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ra.fromPartial(t??{})},fromPartial(t){let e=Cw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e.activityType=t.activityType??"",e.patch=t.patch?.map(n=>Kn.fromPartial(n))||[],e}};function Nw(){return{baseEvent:void 0,event:void 0,source:void 0,subagentRunId:void 0}}var Ia={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.event!==void 0&&U.encode(U.wrap(t.event),e.uint32(18).fork()).join(),t.source!==void 0&&e.uint32(26).string(t.source),t.subagentRunId!==void 0&&e.uint32(34).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Nw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.event=U.unwrap(U.decode(n,n.uint32()));continue;case 3:if(i!==26)break;o.source=n.string();continue;case 4:if(i!==34)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ia.fromPartial(t??{})},fromPartial(t){let e=Nw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.event=t.event??void 0,e.source=t.source??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Ow(){return{baseEvent:void 0,name:"",value:void 0,subagentRunId:void 0}}var Ca={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.name!==""&&e.uint32(18).string(t.name),t.value!==void 0&&U.encode(U.wrap(t.value),e.uint32(26).fork()).join(),t.subagentRunId!==void 0&&e.uint32(34).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Ow();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.name=n.string();continue;case 3:if(i!==26)break;o.value=U.unwrap(U.decode(n,n.uint32()));continue;case 4:if(i!==34)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ca.fromPartial(t??{})},fromPartial(t){let e=Ow();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.name=t.name??"",e.value=t.value??void 0,e.subagentRunId=t.subagentRunId??void 0,e}};function Mw(){return{baseEvent:void 0,threadId:"",runId:"",parentRunId:void 0,input:void 0,protocolVersion:void 0}}var Na={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.threadId!==""&&e.uint32(18).string(t.threadId),t.runId!==""&&e.uint32(26).string(t.runId),t.parentRunId!==void 0&&e.uint32(34).string(t.parentRunId),t.input!==void 0&&pa.encode(t.input,e.uint32(42).fork()).join(),t.protocolVersion!==void 0&&e.uint32(50).string(t.protocolVersion),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Mw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.threadId=n.string();continue;case 3:if(i!==26)break;o.runId=n.string();continue;case 4:if(i!==34)break;o.parentRunId=n.string();continue;case 5:if(i!==42)break;o.input=pa.decode(n,n.uint32());continue;case 6:if(i!==50)break;o.protocolVersion=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Na.fromPartial(t??{})},fromPartial(t){let e=Mw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.threadId=t.threadId??"",e.runId=t.runId??"",e.parentRunId=t.parentRunId??void 0,e.input=t.input!==void 0&&t.input!==null?pa.fromPartial(t.input):void 0,e.protocolVersion=t.protocolVersion??void 0,e}};function Pw(){return{baseEvent:void 0,threadId:"",runId:"",result:void 0,outcome:"",interrupts:[],usage:[],pendingToolCallIds:[]}}var Oa={encode(t,e=new W){t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.threadId!==""&&e.uint32(18).string(t.threadId),t.runId!==""&&e.uint32(26).string(t.runId),t.result!==void 0&&U.encode(U.wrap(t.result),e.uint32(34).fork()).join(),t.outcome!==""&&e.uint32(42).string(t.outcome);for(let n of t.interrupts)fa.encode(n,e.uint32(50).fork()).join();for(let n of t.usage)Qn.encode(n,e.uint32(58).fork()).join();for(let n of t.pendingToolCallIds)e.uint32(66).string(n);return e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Pw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.threadId=n.string();continue;case 3:if(i!==26)break;o.runId=n.string();continue;case 4:if(i!==34)break;o.result=U.unwrap(U.decode(n,n.uint32()));continue;case 5:if(i!==42)break;o.outcome=n.string();continue;case 6:if(i!==50)break;o.interrupts.push(fa.decode(n,n.uint32()));continue;case 7:if(i!==58)break;o.usage.push(Qn.decode(n,n.uint32()));continue;case 8:if(i!==66)break;o.pendingToolCallIds.push(n.string());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Oa.fromPartial(t??{})},fromPartial(t){let e=Pw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.threadId=t.threadId??"",e.runId=t.runId??"",e.result=t.result??void 0,e.outcome=t.outcome??"",e.interrupts=t.interrupts?.map(n=>fa.fromPartial(n))||[],e.usage=t.usage?.map(n=>Qn.fromPartial(n))||[],e.pendingToolCallIds=t.pendingToolCallIds?.map(n=>n)||[],e}};function Lw(){return{baseEvent:void 0,code:void 0,message:"",usage:[]}}var Ma={encode(t,e=new W){t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.code!==void 0&&e.uint32(18).string(t.code),t.message!==""&&e.uint32(26).string(t.message);for(let n of t.usage)Qn.encode(n,e.uint32(34).fork()).join();return e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Lw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.code=n.string();continue;case 3:if(i!==26)break;o.message=n.string();continue;case 4:if(i!==34)break;o.usage.push(Qn.decode(n,n.uint32()));continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ma.fromPartial(t??{})},fromPartial(t){let e=Lw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.code=t.code??void 0,e.message=t.message??"",e.usage=t.usage?.map(n=>Qn.fromPartial(n))||[],e}};function zw(){return{baseEvent:void 0,stepName:"",subagentRunId:void 0}}var Pa={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.stepName!==""&&e.uint32(18).string(t.stepName),t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=zw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.stepName=n.string();continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Pa.fromPartial(t??{})},fromPartial(t){let e=zw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.stepName=t.stepName??"",e.subagentRunId=t.subagentRunId??void 0,e}};function Dw(){return{baseEvent:void 0,stepName:"",subagentRunId:void 0}}var La={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.stepName!==""&&e.uint32(18).string(t.stepName),t.subagentRunId!==void 0&&e.uint32(26).string(t.subagentRunId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Dw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.stepName=n.string();continue;case 3:if(i!==26)break;o.subagentRunId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return La.fromPartial(t??{})},fromPartial(t){let e=Dw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.stepName=t.stepName??"",e.subagentRunId=t.subagentRunId??void 0,e}};function $w(){return{baseEvent:void 0,subagentRunId:void 0,messageId:""}}var za={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=$w();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return za.fromPartial(t??{})},fromPartial(t){let e=$w();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e}};function Uw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:"",role:""}}var Da={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),t.role!==""&&e.uint32(34).string(t.role),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Uw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.role=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Da.fromPartial(t??{})},fromPartial(t){let e=Uw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e.role=t.role??"",e}};function Hw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:"",delta:""}}var $a={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),t.delta!==""&&e.uint32(34).string(t.delta),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Hw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.delta=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return $a.fromPartial(t??{})},fromPartial(t){let e=Hw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e.delta=t.delta??"",e}};function Fw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:""}}var Ua={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Fw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ua.fromPartial(t??{})},fromPartial(t){let e=Fw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e}};function Gw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:void 0,delta:void 0}}var Ha={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==void 0&&e.uint32(26).string(t.messageId),t.delta!==void 0&&e.uint32(34).string(t.delta),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Gw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue;case 4:if(i!==34)break;o.delta=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ha.fromPartial(t??{})},fromPartial(t){let e=Gw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??void 0,e.delta=t.delta??void 0,e}};function Bw(){return{baseEvent:void 0,subagentRunId:void 0,messageId:""}}var Fa={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.messageId!==""&&e.uint32(26).string(t.messageId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Bw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.messageId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Fa.fromPartial(t??{})},fromPartial(t){let e=Bw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.messageId=t.messageId??"",e}};function jw(){return{baseEvent:void 0,subagentRunId:void 0,subtype:"",entityId:"",encryptedValue:""}}var Ga={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==void 0&&e.uint32(18).string(t.subagentRunId),t.subtype!==""&&e.uint32(26).string(t.subtype),t.entityId!==""&&e.uint32(34).string(t.entityId),t.encryptedValue!==""&&e.uint32(42).string(t.encryptedValue),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=jw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.subtype=n.string();continue;case 4:if(i!==34)break;o.entityId=n.string();continue;case 5:if(i!==42)break;o.encryptedValue=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ga.fromPartial(t??{})},fromPartial(t){let e=jw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??void 0,e.subtype=t.subtype??"",e.entityId=t.entityId??"",e.encryptedValue=t.encryptedValue??"",e}};function Vw(){return{baseEvent:void 0,subagentRunId:"",name:"",description:void 0,parentSubagentRunId:void 0,parentToolCallId:void 0,parentMessageId:void 0}}var Ba={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==""&&e.uint32(18).string(t.subagentRunId),t.name!==""&&e.uint32(26).string(t.name),t.description!==void 0&&e.uint32(34).string(t.description),t.parentSubagentRunId!==void 0&&e.uint32(42).string(t.parentSubagentRunId),t.parentToolCallId!==void 0&&e.uint32(50).string(t.parentToolCallId),t.parentMessageId!==void 0&&e.uint32(58).string(t.parentMessageId),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Vw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.name=n.string();continue;case 4:if(i!==34)break;o.description=n.string();continue;case 5:if(i!==42)break;o.parentSubagentRunId=n.string();continue;case 6:if(i!==50)break;o.parentToolCallId=n.string();continue;case 7:if(i!==58)break;o.parentMessageId=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Ba.fromPartial(t??{})},fromPartial(t){let e=Vw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??"",e.name=t.name??"",e.description=t.description??void 0,e.parentSubagentRunId=t.parentSubagentRunId??void 0,e.parentToolCallId=t.parentToolCallId??void 0,e.parentMessageId=t.parentMessageId??void 0,e}};function Zw(){return{baseEvent:void 0,subagentRunId:"",result:void 0,outcome:"",interruptIds:[]}}var ja={encode(t,e=new W){t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==""&&e.uint32(18).string(t.subagentRunId),t.result!==void 0&&U.encode(U.wrap(t.result),e.uint32(26).fork()).join(),t.outcome!==""&&e.uint32(34).string(t.outcome);for(let n of t.interruptIds)e.uint32(42).string(n);return e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Zw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.result=U.unwrap(U.decode(n,n.uint32()));continue;case 4:if(i!==34)break;o.outcome=n.string();continue;case 5:if(i!==42)break;o.interruptIds.push(n.string());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return ja.fromPartial(t??{})},fromPartial(t){let e=Zw();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??"",e.result=t.result??void 0,e.outcome=t.outcome??"",e.interruptIds=t.interruptIds?.map(n=>n)||[],e}};function Ww(){return{baseEvent:void 0,subagentRunId:"",message:"",code:void 0}}var Va={encode(t,e=new W){return t.baseEvent!==void 0&&z.encode(t.baseEvent,e.uint32(10).fork()).join(),t.subagentRunId!==""&&e.uint32(18).string(t.subagentRunId),t.message!==""&&e.uint32(26).string(t.message),t.code!==void 0&&e.uint32(34).string(t.code),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Ww();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.baseEvent=z.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.subagentRunId=n.string();continue;case 3:if(i!==26)break;o.message=n.string();continue;case 4:if(i!==34)break;o.code=n.string();continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Va.fromPartial(t??{})},fromPartial(t){let e=Ww();return e.baseEvent=t.baseEvent!==void 0&&t.baseEvent!==null?z.fromPartial(t.baseEvent):void 0,e.subagentRunId=t.subagentRunId??"",e.message=t.message??"",e.code=t.code??void 0,e}};function qw(){return{textMessageStart:void 0,textMessageContent:void 0,textMessageEnd:void 0,toolCallStart:void 0,toolCallArgs:void 0,toolCallEnd:void 0,stateSnapshot:void 0,stateDelta:void 0,messagesSnapshot:void 0,raw:void 0,custom:void 0,runStarted:void 0,runFinished:void 0,runError:void 0,stepStarted:void 0,stepFinished:void 0,textMessageChunk:void 0,toolCallChunk:void 0,subagentStarted:void 0,subagentFinished:void 0,subagentError:void 0,toolCallResult:void 0,activitySnapshot:void 0,activityDelta:void 0,reasoningStart:void 0,reasoningMessageStart:void 0,reasoningMessageContent:void 0,reasoningMessageEnd:void 0,reasoningMessageChunk:void 0,reasoningEnd:void 0,reasoningEncryptedValue:void 0}}var Xw={encode(t,e=new W){return t.textMessageStart!==void 0&&ma.encode(t.textMessageStart,e.uint32(10).fork()).join(),t.textMessageContent!==void 0&&ga.encode(t.textMessageContent,e.uint32(18).fork()).join(),t.textMessageEnd!==void 0&&va.encode(t.textMessageEnd,e.uint32(26).fork()).join(),t.toolCallStart!==void 0&&ya.encode(t.toolCallStart,e.uint32(34).fork()).join(),t.toolCallArgs!==void 0&&wa.encode(t.toolCallArgs,e.uint32(42).fork()).join(),t.toolCallEnd!==void 0&&Ea.encode(t.toolCallEnd,e.uint32(50).fork()).join(),t.stateSnapshot!==void 0&&_a.encode(t.stateSnapshot,e.uint32(58).fork()).join(),t.stateDelta!==void 0&&Sa.encode(t.stateDelta,e.uint32(66).fork()).join(),t.messagesSnapshot!==void 0&&ka.encode(t.messagesSnapshot,e.uint32(74).fork()).join(),t.raw!==void 0&&Ia.encode(t.raw,e.uint32(82).fork()).join(),t.custom!==void 0&&Ca.encode(t.custom,e.uint32(90).fork()).join(),t.runStarted!==void 0&&Na.encode(t.runStarted,e.uint32(98).fork()).join(),t.runFinished!==void 0&&Oa.encode(t.runFinished,e.uint32(106).fork()).join(),t.runError!==void 0&&Ma.encode(t.runError,e.uint32(114).fork()).join(),t.stepStarted!==void 0&&Pa.encode(t.stepStarted,e.uint32(122).fork()).join(),t.stepFinished!==void 0&&La.encode(t.stepFinished,e.uint32(130).fork()).join(),t.textMessageChunk!==void 0&&ba.encode(t.textMessageChunk,e.uint32(138).fork()).join(),t.toolCallChunk!==void 0&&xa.encode(t.toolCallChunk,e.uint32(146).fork()).join(),t.subagentStarted!==void 0&&Ba.encode(t.subagentStarted,e.uint32(154).fork()).join(),t.subagentFinished!==void 0&&ja.encode(t.subagentFinished,e.uint32(162).fork()).join(),t.subagentError!==void 0&&Va.encode(t.subagentError,e.uint32(170).fork()).join(),t.toolCallResult!==void 0&&Ta.encode(t.toolCallResult,e.uint32(178).fork()).join(),t.activitySnapshot!==void 0&&Aa.encode(t.activitySnapshot,e.uint32(186).fork()).join(),t.activityDelta!==void 0&&Ra.encode(t.activityDelta,e.uint32(194).fork()).join(),t.reasoningStart!==void 0&&za.encode(t.reasoningStart,e.uint32(202).fork()).join(),t.reasoningMessageStart!==void 0&&Da.encode(t.reasoningMessageStart,e.uint32(210).fork()).join(),t.reasoningMessageContent!==void 0&&$a.encode(t.reasoningMessageContent,e.uint32(218).fork()).join(),t.reasoningMessageEnd!==void 0&&Ua.encode(t.reasoningMessageEnd,e.uint32(226).fork()).join(),t.reasoningMessageChunk!==void 0&&Ha.encode(t.reasoningMessageChunk,e.uint32(234).fork()).join(),t.reasoningEnd!==void 0&&Fa.encode(t.reasoningEnd,e.uint32(242).fork()).join(),t.reasoningEncryptedValue!==void 0&&Ga.encode(t.reasoningEncryptedValue,e.uint32(250).fork()).join(),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=qw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.textMessageStart=ma.decode(n,n.uint32());continue;case 2:if(i!==18)break;o.textMessageContent=ga.decode(n,n.uint32());continue;case 3:if(i!==26)break;o.textMessageEnd=va.decode(n,n.uint32());continue;case 4:if(i!==34)break;o.toolCallStart=ya.decode(n,n.uint32());continue;case 5:if(i!==42)break;o.toolCallArgs=wa.decode(n,n.uint32());continue;case 6:if(i!==50)break;o.toolCallEnd=Ea.decode(n,n.uint32());continue;case 7:if(i!==58)break;o.stateSnapshot=_a.decode(n,n.uint32());continue;case 8:if(i!==66)break;o.stateDelta=Sa.decode(n,n.uint32());continue;case 9:if(i!==74)break;o.messagesSnapshot=ka.decode(n,n.uint32());continue;case 10:if(i!==82)break;o.raw=Ia.decode(n,n.uint32());continue;case 11:if(i!==90)break;o.custom=Ca.decode(n,n.uint32());continue;case 12:if(i!==98)break;o.runStarted=Na.decode(n,n.uint32());continue;case 13:if(i!==106)break;o.runFinished=Oa.decode(n,n.uint32());continue;case 14:if(i!==114)break;o.runError=Ma.decode(n,n.uint32());continue;case 15:if(i!==122)break;o.stepStarted=Pa.decode(n,n.uint32());continue;case 16:if(i!==130)break;o.stepFinished=La.decode(n,n.uint32());continue;case 17:if(i!==138)break;o.textMessageChunk=ba.decode(n,n.uint32());continue;case 18:if(i!==146)break;o.toolCallChunk=xa.decode(n,n.uint32());continue;case 19:if(i!==154)break;o.subagentStarted=Ba.decode(n,n.uint32());continue;case 20:if(i!==162)break;o.subagentFinished=ja.decode(n,n.uint32());continue;case 21:if(i!==170)break;o.subagentError=Va.decode(n,n.uint32());continue;case 22:if(i!==178)break;o.toolCallResult=Ta.decode(n,n.uint32());continue;case 23:if(i!==186)break;o.activitySnapshot=Aa.decode(n,n.uint32());continue;case 24:if(i!==194)break;o.activityDelta=Ra.decode(n,n.uint32());continue;case 25:if(i!==202)break;o.reasoningStart=za.decode(n,n.uint32());continue;case 26:if(i!==210)break;o.reasoningMessageStart=Da.decode(n,n.uint32());continue;case 27:if(i!==218)break;o.reasoningMessageContent=$a.decode(n,n.uint32());continue;case 28:if(i!==226)break;o.reasoningMessageEnd=Ua.decode(n,n.uint32());continue;case 29:if(i!==234)break;o.reasoningMessageChunk=Ha.decode(n,n.uint32());continue;case 30:if(i!==242)break;o.reasoningEnd=Fa.decode(n,n.uint32());continue;case 31:if(i!==250)break;o.reasoningEncryptedValue=Ga.decode(n,n.uint32());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Xw.fromPartial(t??{})},fromPartial(t){let e=qw();return e.textMessageStart=t.textMessageStart!==void 0&&t.textMessageStart!==null?ma.fromPartial(t.textMessageStart):void 0,e.textMessageContent=t.textMessageContent!==void 0&&t.textMessageContent!==null?ga.fromPartial(t.textMessageContent):void 0,e.textMessageEnd=t.textMessageEnd!==void 0&&t.textMessageEnd!==null?va.fromPartial(t.textMessageEnd):void 0,e.toolCallStart=t.toolCallStart!==void 0&&t.toolCallStart!==null?ya.fromPartial(t.toolCallStart):void 0,e.toolCallArgs=t.toolCallArgs!==void 0&&t.toolCallArgs!==null?wa.fromPartial(t.toolCallArgs):void 0,e.toolCallEnd=t.toolCallEnd!==void 0&&t.toolCallEnd!==null?Ea.fromPartial(t.toolCallEnd):void 0,e.stateSnapshot=t.stateSnapshot!==void 0&&t.stateSnapshot!==null?_a.fromPartial(t.stateSnapshot):void 0,e.stateDelta=t.stateDelta!==void 0&&t.stateDelta!==null?Sa.fromPartial(t.stateDelta):void 0,e.messagesSnapshot=t.messagesSnapshot!==void 0&&t.messagesSnapshot!==null?ka.fromPartial(t.messagesSnapshot):void 0,e.raw=t.raw!==void 0&&t.raw!==null?Ia.fromPartial(t.raw):void 0,e.custom=t.custom!==void 0&&t.custom!==null?Ca.fromPartial(t.custom):void 0,e.runStarted=t.runStarted!==void 0&&t.runStarted!==null?Na.fromPartial(t.runStarted):void 0,e.runFinished=t.runFinished!==void 0&&t.runFinished!==null?Oa.fromPartial(t.runFinished):void 0,e.runError=t.runError!==void 0&&t.runError!==null?Ma.fromPartial(t.runError):void 0,e.stepStarted=t.stepStarted!==void 0&&t.stepStarted!==null?Pa.fromPartial(t.stepStarted):void 0,e.stepFinished=t.stepFinished!==void 0&&t.stepFinished!==null?La.fromPartial(t.stepFinished):void 0,e.textMessageChunk=t.textMessageChunk!==void 0&&t.textMessageChunk!==null?ba.fromPartial(t.textMessageChunk):void 0,e.toolCallChunk=t.toolCallChunk!==void 0&&t.toolCallChunk!==null?xa.fromPartial(t.toolCallChunk):void 0,e.subagentStarted=t.subagentStarted!==void 0&&t.subagentStarted!==null?Ba.fromPartial(t.subagentStarted):void 0,e.subagentFinished=t.subagentFinished!==void 0&&t.subagentFinished!==null?ja.fromPartial(t.subagentFinished):void 0,e.subagentError=t.subagentError!==void 0&&t.subagentError!==null?Va.fromPartial(t.subagentError):void 0,e.toolCallResult=t.toolCallResult!==void 0&&t.toolCallResult!==null?Ta.fromPartial(t.toolCallResult):void 0,e.activitySnapshot=t.activitySnapshot!==void 0&&t.activitySnapshot!==null?Aa.fromPartial(t.activitySnapshot):void 0,e.activityDelta=t.activityDelta!==void 0&&t.activityDelta!==null?Ra.fromPartial(t.activityDelta):void 0,e.reasoningStart=t.reasoningStart!==void 0&&t.reasoningStart!==null?za.fromPartial(t.reasoningStart):void 0,e.reasoningMessageStart=t.reasoningMessageStart!==void 0&&t.reasoningMessageStart!==null?Da.fromPartial(t.reasoningMessageStart):void 0,e.reasoningMessageContent=t.reasoningMessageContent!==void 0&&t.reasoningMessageContent!==null?$a.fromPartial(t.reasoningMessageContent):void 0,e.reasoningMessageEnd=t.reasoningMessageEnd!==void 0&&t.reasoningMessageEnd!==null?Ua.fromPartial(t.reasoningMessageEnd):void 0,e.reasoningMessageChunk=t.reasoningMessageChunk!==void 0&&t.reasoningMessageChunk!==null?Ha.fromPartial(t.reasoningMessageChunk):void 0,e.reasoningEnd=t.reasoningEnd!==void 0&&t.reasoningEnd!==null?Fa.fromPartial(t.reasoningEnd):void 0,e.reasoningEncryptedValue=t.reasoningEncryptedValue!==void 0&&t.reasoningEncryptedValue!==null?Ga.fromPartial(t.reasoningEncryptedValue):void 0,e}};function Yw(){return{provider:void 0,model:void 0,inputTokens:void 0,outputTokens:void 0,totalTokens:void 0,reasoningTokens:void 0,cachedInputTokens:void 0,cacheWriteInputTokens:void 0}}var Qn={encode(t,e=new W){return t.provider!==void 0&&e.uint32(10).string(t.provider),t.model!==void 0&&e.uint32(18).string(t.model),t.inputTokens!==void 0&&e.uint32(24).int64(t.inputTokens),t.outputTokens!==void 0&&e.uint32(32).int64(t.outputTokens),t.totalTokens!==void 0&&e.uint32(40).int64(t.totalTokens),t.reasoningTokens!==void 0&&e.uint32(48).int64(t.reasoningTokens),t.cachedInputTokens!==void 0&&e.uint32(56).int64(t.cachedInputTokens),t.cacheWriteInputTokens!==void 0&&e.uint32(64).int64(t.cacheWriteInputTokens),e},decode(t,e){let n=t instanceof O?t:new O(t),r=e===void 0?n.len:n.pos+e,o=Yw();for(;n.pos<r;){let i=n.uint32();switch(i>>>3){case 1:if(i!==10)break;o.provider=n.string();continue;case 2:if(i!==18)break;o.model=n.string();continue;case 3:if(i!==24)break;o.inputTokens=qn(n.int64());continue;case 4:if(i!==32)break;o.outputTokens=qn(n.int64());continue;case 5:if(i!==40)break;o.totalTokens=qn(n.int64());continue;case 6:if(i!==48)break;o.reasoningTokens=qn(n.int64());continue;case 7:if(i!==56)break;o.cachedInputTokens=qn(n.int64());continue;case 8:if(i!==64)break;o.cacheWriteInputTokens=qn(n.int64());continue}if((i&7)===4||i===0)break;n.skip(i&7)}return o},create(t){return Qn.fromPartial(t??{})},fromPartial(t){let e=Yw();return e.provider=t.provider??void 0,e.model=t.model??void 0,e.inputTokens=t.inputTokens??void 0,e.outputTokens=t.outputTokens??void 0,e.totalTokens=t.totalTokens??void 0,e.reasoningTokens=t.reasoningTokens??void 0,e.cachedInputTokens=t.cachedInputTokens??void 0,e.cacheWriteInputTokens=t.cacheWriteInputTokens??void 0,e}};function qn(t){let e=globalThis.Number(t.toString());if(e>globalThis.Number.MAX_SAFE_INTEGER)throw new globalThis.Error("Value is larger than Number.MAX_SAFE_INTEGER");if(e<globalThis.Number.MIN_SAFE_INTEGER)throw new globalThis.Error("Value is smaller than Number.MIN_SAFE_INTEGER");return e}var Yr=t=>t&&typeof t=="object"?t:void 0,ke=t=>Array.isArray(t)?t:[],lI=()=>typeof process<"u"&&typeof process.env<"u"&&!!process.env.SUPPRESS_TRANSFORMATION_WARNINGS,Jw=()=>{lI()||console.warn("[ag-ui][proto] Dropped a content part this build does not know: the protocol has a variant this SDK predates.")};var A3=new Set(Object.values(w)),cI={textMessageStart:"TEXT_MESSAGE_START",textMessageContent:"TEXT_MESSAGE_CONTENT",textMessageEnd:"TEXT_MESSAGE_END",textMessageChunk:"TEXT_MESSAGE_CHUNK",toolCallStart:"TOOL_CALL_START",toolCallArgs:"TOOL_CALL_ARGS",toolCallEnd:"TOOL_CALL_END",toolCallChunk:"TOOL_CALL_CHUNK",toolCallResult:"TOOL_CALL_RESULT",stateSnapshot:"STATE_SNAPSHOT",stateDelta:"STATE_DELTA",messagesSnapshot:"MESSAGES_SNAPSHOT",activitySnapshot:"ACTIVITY_SNAPSHOT",activityDelta:"ACTIVITY_DELTA",raw:"RAW",custom:"CUSTOM",runStarted:"RUN_STARTED",runFinished:"RUN_FINISHED",runError:"RUN_ERROR",stepStarted:"STEP_STARTED",stepFinished:"STEP_FINISHED",reasoningStart:"REASONING_START",reasoningMessageStart:"REASONING_MESSAGE_START",reasoningMessageContent:"REASONING_MESSAGE_CONTENT",reasoningMessageEnd:"REASONING_MESSAGE_END",reasoningMessageChunk:"REASONING_MESSAGE_CHUNK",reasoningEnd:"REASONING_END",reasoningEncryptedValue:"REASONING_ENCRYPTED_VALUE",subagentStarted:"SUBAGENT_STARTED",subagentFinished:"SUBAGENT_FINISHED",subagentError:"SUBAGENT_ERROR"},Yn=new Set([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]);var wn=t=>{let e=Yr(t);if(e){if([e.data,e.url,e.file].filter(Boolean).length>1)throw new Error("Invalid event: source carries more than one arm");if(e.data){let n=e.data;return{type:"data",value:n.value,mimeType:n.mimeType}}if(e.url){let n=e.url;return{type:"url",value:n.value,mimeType:n.mimeType}}if(e.file){let n=e.file;return{type:"file",value:n.value,provider:n.provider,mimeType:n.mimeType}}}};var Qw=t=>{let e=Yr(t);if(e){if([e.text,e.image,e.audio,e.video,e.document].filter(Boolean).length>1)throw new Error("Invalid event: content part carries more than one arm");if(e.text){let n=e.text;return{type:"text",id:n.id,text:n.text,metadata:n.metadata}}if(e.image){let n=e.image;return n.source!==void 0&&wn(n.source)===void 0?void 0:{type:"image",id:n.id,source:wn(n.source),metadata:n.metadata}}if(e.audio){let n=e.audio;return n.source!==void 0&&wn(n.source)===void 0?void 0:{type:"audio",id:n.id,source:wn(n.source),metadata:n.metadata}}if(e.video){let n=e.video;return n.source!==void 0&&wn(n.source)===void 0?void 0:{type:"video",id:n.id,source:wn(n.source),metadata:n.metadata}}if(e.document){let n=e.document;return n.source!==void 0&&wn(n.source)===void 0?void 0:{type:"document",id:n.id,source:wn(n.source),metadata:n.metadata}}}},dI=new Set(["activity"]),uI=new Set(["user","tool"]),hI=new Set(["developer","system","assistant","user","tool","activity","reasoning"]);var eE=t=>{let e=Yr(t)??{},n={...e},r=typeof e.role=="string"?e.role:"",o=hI.has(r),i=o?uI.has(r):ke(e.contentParts).length>0,s=o?dI.has(r):!i&&e.activityContent!==void 0;if(!o&&(e.content!==void 0?1:0)+(ke(e.contentParts).length>0?1:0)+(e.activityContent!==void 0?1:0)>1)throw new Error("Invalid event: message carries more than one content form");if(o){if(!i&&ke(e.contentParts).length>0)throw new Error("Invalid event: message carries content parts for a role that has none");if(e.activityContent!==void 0&&!s)throw new Error("Invalid event: message carries activity content for a non-activity role");if(s&&e.content!==void 0)throw new Error("Invalid event: activity content cannot ride with other content forms");if(i&&e.content!==void 0&&ke(e.contentParts).length>0)throw new Error("Invalid event: message carries both string content and content parts")}return i&&e.content===void 0&&(n.content=ke(e.contentParts).map(a=>{let c=Qw(a);return c===void 0&&Jw(),c}).filter(a=>a!==void 0)),s&&e.activityContent!==void 0&&(n.content=e.activityContent),delete n.activityContent,delete n.contentParts,ke(e.toolCalls).length===0&&delete n.toolCalls,Object.keys(n).forEach(a=>{n[a]===void 0&&delete n[a]}),n},Dh=t=>{if(Array.isArray(t)){for(let n of t)Dh(n);return}let e=Yr(t);if(e)for(let n of Object.keys(e))e[n]===void 0?delete e[n]:Dh(e[n])};var pI=t=>{let e=Yr(t);if(!e)return;let n={};return e.threadId!==void 0&&(n.threadId=e.threadId),e.runId!==void 0&&(n.runId=e.runId),e.protocolVersion!==void 0&&(n.protocolVersion=e.protocolVersion),e.parentRunId!==void 0&&(n.parentRunId=e.parentRunId),e.state!==void 0&&(n.state=e.state),n.messages=ke(e.messages).map(eE).filter(r=>r!==void 0),n.tools=ke(e.tools),n.context=ke(e.context),e.forwardedProps!==void 0&&(n.forwardedProps=e.forwardedProps),n.resume=ke(e.resume),n};var $h={TextMessageStartEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},BaseEvent:{singular:new Set([3,4]),descend:{},google:{3:"google.protobuf.Value",4:"google.protobuf.Struct"}},TextMessageContentEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},TextMessageEndEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ToolCallStartEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ToolCallArgsEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ToolCallEndEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},StateSnapshotEvent:{singular:new Set([1,2]),descend:{1:"BaseEvent"},google:{2:"google.protobuf.Value"}},StateDeltaEvent:{singular:new Set([1]),descend:{1:"BaseEvent",2:"JsonPatchOperation"}},JsonPatchOperation:{singular:new Set([4]),descend:{},google:{4:"google.protobuf.Value"}},MessagesSnapshotEvent:{singular:new Set([1]),descend:{1:"BaseEvent",2:"Message"}},Message:{singular:new Set([9,13]),descend:{5:"ToolCall",8:"InputContent"},google:{9:"google.protobuf.Struct",13:"google.protobuf.Struct"}},ToolCall:{singular:new Set([3,4]),descend:{},google:{4:"google.protobuf.Struct"}},InputContent:{singular:new Set([1,2,3,4,5]),descend:{1:"TextInputPart",2:"ImageInputPart",3:"AudioInputPart",4:"VideoInputPart",5:"DocumentInputPart"},arms:new Set([1,2,3,4,5])},TextInputPart:{singular:new Set([3]),descend:{},google:{3:"google.protobuf.Value"}},ImageInputPart:{singular:new Set([1,2]),descend:{1:"InputContentSource"},google:{2:"google.protobuf.Value"}},InputContentSource:{singular:new Set([1,2,3]),descend:{},arms:new Set([1,2,3])},AudioInputPart:{singular:new Set([1,2]),descend:{1:"InputContentSource"},google:{2:"google.protobuf.Value"}},VideoInputPart:{singular:new Set([1,2]),descend:{1:"InputContentSource"},google:{2:"google.protobuf.Value"}},DocumentInputPart:{singular:new Set([1,2]),descend:{1:"InputContentSource"},google:{2:"google.protobuf.Value"}},RawEvent:{singular:new Set([1,2]),descend:{1:"BaseEvent"},google:{2:"google.protobuf.Value"}},CustomEvent:{singular:new Set([1,3]),descend:{1:"BaseEvent"},google:{3:"google.protobuf.Value"}},RunStartedEvent:{singular:new Set([1,5]),descend:{1:"BaseEvent",5:"RunAgentInput"}},RunAgentInput:{singular:new Set([4,8]),descend:{5:"Message",6:"Tool",9:"ResumeEntry"},google:{4:"google.protobuf.Value",8:"google.protobuf.Value"}},Tool:{singular:new Set([3,4]),descend:{},google:{3:"google.protobuf.Value",4:"google.protobuf.Struct"}},ResumeEntry:{singular:new Set([3,4]),descend:{},google:{3:"google.protobuf.Value",4:"google.protobuf.Struct"}},RunFinishedEvent:{singular:new Set([1,4]),descend:{1:"BaseEvent",6:"Interrupt"},google:{4:"google.protobuf.Value"}},Interrupt:{singular:new Set([5,7]),descend:{},google:{5:"google.protobuf.Value",7:"google.protobuf.Value"}},RunErrorEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},StepStartedEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},StepFinishedEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},TextMessageChunkEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ToolCallChunkEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},SubagentStartedEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},SubagentFinishedEvent:{singular:new Set([1,3]),descend:{1:"BaseEvent"},google:{3:"google.protobuf.Value"}},SubagentErrorEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ToolCallResultEvent:{singular:new Set([1]),descend:{1:"BaseEvent",7:"InputContent"}},ActivitySnapshotEvent:{singular:new Set([1,5]),descend:{1:"BaseEvent"},google:{5:"google.protobuf.Struct"}},ActivityDeltaEvent:{singular:new Set([1]),descend:{1:"BaseEvent",5:"JsonPatchOperation"}},ReasoningStartEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningMessageStartEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningMessageContentEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningMessageEndEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningMessageChunkEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningEndEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},ReasoningEncryptedValueEvent:{singular:new Set([1]),descend:{1:"BaseEvent"}},"google.protobuf.Struct":{singular:new Set,descend:{1:"google.protobuf.Struct.FieldsEntry"}},"google.protobuf.Struct.FieldsEntry":{singular:new Set([2]),descend:{2:"google.protobuf.Value"}},"google.protobuf.Value":{singular:new Set([5,6]),descend:{5:"google.protobuf.Struct",6:"google.protobuf.ListValue"},arms:new Set([1,2,3,4,5,6]),armWireTypes:{1:0,2:1,3:2,4:0,5:2,6:2}},"google.protobuf.ListValue":{singular:new Set,descend:{1:"google.protobuf.Value"}}},tE={1:"TextMessageStartEvent",2:"TextMessageContentEvent",3:"TextMessageEndEvent",4:"ToolCallStartEvent",5:"ToolCallArgsEvent",6:"ToolCallEndEvent",7:"StateSnapshotEvent",8:"StateDeltaEvent",9:"MessagesSnapshotEvent",10:"RawEvent",11:"CustomEvent",12:"RunStartedEvent",13:"RunFinishedEvent",14:"RunErrorEvent",15:"StepStartedEvent",16:"StepFinishedEvent",17:"TextMessageChunkEvent",18:"ToolCallChunkEvent",19:"SubagentStartedEvent",20:"SubagentFinishedEvent",21:"SubagentErrorEvent",22:"ToolCallResultEvent",23:"ActivitySnapshotEvent",24:"ActivityDeltaEvent",25:"ReasoningStartEvent",26:"ReasoningMessageStartEvent",27:"ReasoningMessageContentEvent",28:"ReasoningMessageEndEvent",29:"ReasoningMessageChunkEvent",30:"ReasoningEndEvent",31:"ReasoningEncryptedValueEvent"};function qr(t,e){let n=0,r=0;for(;;){if(e.offset>=t.length)throw new Error("Invalid event");let o=t[e.offset++];if(r<28?n+=(o&127)*2**r:r===28&&(n+=(o&15)*2**28),r+=7,(o&128)===0)return n}}function nE(t,e){let n={offset:0},r=0,o=0;for(;n.offset<t.length;){let i=qr(t,n),s=Math.floor(i/8),a=i%8;if(s===0)throw new Error("Invalid event");if(a===3){r+=1;continue}if(a===4){if(r-=1,r<0)throw new Error("Invalid event");continue}if(a===0)qr(t,n);else if(a===1)n.offset+=8;else if(a===2){let c=qr(t,n);if(n.offset+c>t.length)throw new Error("Invalid event");if(r===0){if(e.arms?.has(s)){if(o!==0&&o!==s)throw new Error("Invalid event");o=s}let l=e.descend[s];if(l!==void 0){let d=$h[l];d!==void 0&&nE(t.subarray(n.offset,n.offset+c),d)}}n.offset+=c}else if(a===5)n.offset+=4;else throw new Error("Invalid event");if(n.offset>t.length)throw new Error("Invalid event")}if(r!==0)throw new Error("Invalid event")}function fI(t){let e=new Set,n={offset:0},r=0;for(;n.offset<t.length;){let o=qr(t,n),i=Math.floor(o/8),s=o%8;if(i===0)throw new Error("Invalid event");if(s===3){r+=1;continue}if(s===4){if(r-=1,r<0)throw new Error("Invalid event");continue}if(r===0&&Yn.has(i)){if(e.size>0&&!e.has(i))throw new Error("Invalid event");e.add(i)}if(s===0)qr(t,n);else if(s===1)n.offset+=8;else if(s===2){let a=qr(t,n);if(n.offset+a>t.length)throw new Error("Invalid event");if(r===0){let c=tE[i];if(c!==void 0){let l=$h[c];l!==void 0&&nE(t.subarray(n.offset,n.offset+a),l)}}n.offset+=a}else if(s===5)n.offset+=4;else throw new Error("Invalid event");if(n.offset>t.length)throw new Error("Invalid event")}if(r!==0)throw new Error("Invalid event")}function Kw(t){if(t.length===1)return t[0];let e=new Uint8Array(t.reduce((r,o)=>r+o.length,0)),n=0;for(let r of t)e.set(r,n),n+=r.length;return e}function rE(t,e){let n=new O(t),r=[],o=new Map,i,s=!1;for(;n.pos<n.len;){let c=n.pos,[l,d]=n.tag(),u=d===2?n.bytes():void 0;u===void 0&&n.skip(d,l);let h=e.arms?.has(l)&&d===(e.armWireTypes?.[l]??2);if(h){if(i!==void 0&&i!==l){let A=o.get(i);A!==void 0&&(r[A]=void 0),o.delete(i),s=!0}if(i=l,!e.singular.has(l)){let A=o.get(l);A!==void 0&&(r[A]=void 0,o.delete(l),s=!0)}}let m=e.descend[l]??e.google?.[l],f=u!==void 0&&(e.singular.has(l)||m!==void 0),p=o.get(l),v=p===void 0?void 0:r[p]?.payloads;if(f&&e.singular.has(l)&&v!==void 0){v.push(u),s=!0;continue}(f||h)&&o.set(l,r.length),r.push({number:l,raw:t.subarray(c,n.pos),...f&&{payloads:[u]},child:m===void 0?void 0:$h[m]})}let a=[];for(let c of r)if(c!==void 0){if(c.payloads!==void 0){let l=Kw(c.payloads),d=c.child===void 0?l:rE(l,c.child);if(c.payloads.length>1||d!==l){a.push(new W().uint32(c.number*8+2).bytes(d).finish()),s=!0;continue}}a.push(c.raw)}return s?Kw(a):t}var Uh=class extends Error{constructor(t="Unknown event type"){super(t),this.name="AGUIUnknownEventTypeError"}};function oE(t,e,n,r){let o=0,i=0,s=0;for(;;){if(e.offset>=t.length||s>=n)return-1;let a=t[e.offset++];if(s+=1,s===n&&a>r)return-1;if(o+=(a&127)*2**i,i+=7,(a&128)===0)return o}}var Za=(t,e)=>oE(t,e,5,15),iE=(t,e)=>oE(t,e,10,1);function mI(t){let e={offset:0},n=[];for(;e.offset<t.length;){let r=Za(t,e);if(r<0)return!1;let o=Math.floor(r/8),i=r%8;if(o===0)return!1;if(i===3)n.push(o);else if(i===4){if(n.pop()!==o)return!1}else if(i===0){if(iE(t,e)<0)return!1}else if(i===1)e.offset+=8;else if(i===5)e.offset+=4;else if(i===2){let s=Za(t,e);if(s<0||e.offset+s>t.length)return!1;e.offset+=s}else return!1;if(e.offset>t.length)return!1}return n.length===0}function gI(t){let e={offset:0},n=[],r=0;for(;e.offset<t.length;){let o=Za(t,e);if(o<0)return!1;let i=Math.floor(o/8),s=o%8;if(i===0)return!1;let a=n.length===0;if(s===3){if(a&&Yn.has(i))return!1;n.push(i)}else if(s===4){if(n.pop()!==i)return!1}else if(s===0){if(a&&Yn.has(i)||iE(t,e)<0)return!1}else if(s===1){if(a&&Yn.has(i))return!1;e.offset+=8}else if(s===5){if(a&&Yn.has(i))return!1;e.offset+=4}else if(s===2){let c=Za(t,e);if(c<0||e.offset+c>t.length)return!1;if(a){if(Yn.has(i)||!mI(t.subarray(e.offset,e.offset+c)))return!1;r+=1}e.offset+=c}else return!1;if(e.offset>t.length)return!1}return n.length===0&&r>0}function sE(t){fI(t);let e=Xw.decode(rE(t,{singular:Yn,descend:tE})),n=Object.entries(e).filter(([,c])=>c!==void 0);if(n.length!==1)throw n.length===0&&gI(t)?new Uh:new Error("Invalid event");let r=n[0],o=cI[r[0]];if(o===void 0)throw new Error("Invalid event");let i=r[1],s=Yr(i.baseEvent);if(!s)throw new Error("Invalid event");let a=aI[s.type];if(a!==o)throw new Error("Invalid event: envelope carries "+o+" but the base event declares "+String(a));if(i.type=o,i.timestamp=s.timestamp,i.rawEvent=s.rawEvent,s.metadata!==void 0&&(i.metadata=s.metadata),delete i.baseEvent,i.type==="MESSAGES_SNAPSHOT"&&Array.isArray(i.messages)&&(i.messages=i.messages.map(eE).filter(c=>c!==void 0)),i.type==="RUN_FINISHED"){let c=i,l=typeof c.outcome=="string"&&c.outcome!==""?c.outcome:void 0,d={};d.pendingToolCallIds=c.pendingToolCallIds,delete c.pendingToolCallIds,d.interrupts=c.interrupts,delete c.interrupts,delete c.outcome,l===void 0&&(ke(d.pendingToolCallIds).length>0&&(c.pendingToolCallIds=d.pendingToolCallIds),ke(d.interrupts).length>0&&(c.interrupts=d.interrupts)),l==="success"&&(c.outcome={type:"success",...ke(d.pendingToolCallIds).length>0?{pendingToolCallIds:d.pendingToolCallIds}:{},...ke(d.interrupts).length>0?{interrupts:d.interrupts}:{}}),l==="interrupt"&&(c.outcome={type:"interrupt",interrupts:ke(d.interrupts),...ke(d.pendingToolCallIds).length>0?{pendingToolCallIds:d.pendingToolCallIds}:{}}),l==="cancelled"&&(c.outcome={type:"cancelled",...ke(d.pendingToolCallIds).length>0?{pendingToolCallIds:d.pendingToolCallIds}:{},...ke(d.interrupts).length>0?{interrupts:d.interrupts}:{}}),l!==void 0&&!["success","interrupt","cancelled"].includes(l)&&(c.outcome={type:l,...ke(d.pendingToolCallIds).length>0?{pendingToolCallIds:d.pendingToolCallIds}:{},...ke(d.interrupts).length>0?{interrupts:d.interrupts}:{}})}if(i.type==="SUBAGENT_FINISHED"){let c=i,l=typeof c.outcome=="string"&&c.outcome!==""?c.outcome:void 0,d={};d.interruptIds=c.interruptIds,delete c.interruptIds,delete c.outcome,l===void 0&&ke(d.interruptIds).length>0&&(c.interruptIds=d.interruptIds),l==="success"&&(c.outcome={type:"success",...ke(d.interruptIds).length>0?{interruptIds:d.interruptIds}:{}}),l==="suspended"&&(c.outcome={type:"suspended",...ke(d.interruptIds).length>0?{interruptIds:d.interruptIds}:{}}),l!==void 0&&!["success","suspended"].includes(l)&&(c.outcome={type:l,...ke(d.interruptIds).length>0?{interruptIds:d.interruptIds}:{}})}if(i.type==="STATE_DELTA"&&Array.isArray(i.delta)&&(i.delta=i.delta.map(c=>{let l=Ky[c.op];return c.op=typeof l=="string"&&l!=="UNRECOGNIZED"?l.toLowerCase():String(c.op),Object.keys(c).forEach(d=>{c[d]===void 0&&delete c[d]}),c})),i.type==="ACTIVITY_DELTA"&&Array.isArray(i.patch)&&(i.patch=i.patch.map(c=>{let l=Ky[c.op];return c.op=typeof l=="string"&&l!=="UNRECOGNIZED"?l.toLowerCase():String(c.op),Object.keys(c).forEach(d=>{c[d]===void 0&&delete c[d]}),c})),i.type==="RUN_FINISHED"&&Array.isArray(i.usage)&&i.usage.length===0&&delete i.usage,i.type==="RUN_ERROR"&&Array.isArray(i.usage)&&i.usage.length===0&&delete i.usage,i.type==="TOOL_CALL_RESULT"){let c=i;if(c.content!==void 0&&ke(c.contentParts).length>0)throw new Error("Invalid event: content carries both string content and content parts");c.content===void 0&&(c.content=ke(c.contentParts).map(l=>{let d=Qw(l);return d===void 0&&Jw(),d}).filter(l=>l!==void 0)),delete c.contentParts}return i.type==="RUN_STARTED"&&i.input!==void 0&&(i.input=pI(i.input)),Dh(i),i}var Hh="application/vnd.ag-ui.event+proto";var Fh=/^[v^~<>=]*?(\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+))?(?:-([\da-z\-]+(?:\.[\da-z\-]+)*))?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i,Gh=t=>{if(typeof t!="string")throw new TypeError("Invalid argument expected string");let e=t.match(Fh);if(!e)throw new Error(`Invalid argument not valid semver ('${t}' received)`);return e.shift(),e},aE=t=>t==="*"||t==="x"||t==="X",lE=t=>{let e=parseInt(t,10);return isNaN(e)?t:e},bI=(t,e)=>typeof t!=typeof e?[String(t),String(e)]:[t,e],yI=(t,e)=>{if(aE(t)||aE(e))return 0;let[n,r]=bI(lE(t),lE(e));return n>r?1:n<r?-1:0},Bh=(t,e)=>{for(let n=0;n<Math.max(t.length,e.length);n++){let r=yI(t[n]||"0",e[n]||"0");if(r!==0)return r}return 0};var er=(t,e)=>{let n=Gh(t),r=Gh(e),o=n.pop(),i=r.pop(),s=Bh(n,r);return s!==0?s:o&&i?Bh(o.split("."),i.split(".")):o||i?o?-1:1:0};var jh=t=>typeof t=="string"&&/^[v\d]/.test(t)&&Fh.test(t);var cE="@ag-ui/client";function wI(t){if(!t.metadata||!Object.prototype.hasOwnProperty.call(t.metadata,cE))return;let e=t.metadata?.[cE];if(!e||typeof e!="object"||Array.isArray(e))return[];if(!Object.prototype.hasOwnProperty.call(e,"authoritativeActivityTypes"))return;let n=e.authoritativeActivityTypes;return n===null?null:Array.isArray(n)&&n.every(r=>typeof r=="string")?n:[]}var se=t=>{if(typeof structuredClone=="function")return structuredClone(t);try{return JSON.parse(JSON.stringify(t))}catch{return Array.isArray(t)?[...t]:{...t}}};function Me(){return fn()}function EI(t){return t instanceof TypeError?/read[- ]?only|not extensible|cannot add property|cannot delete property|can't be deleted|unable to delete property|object is frozen|is not writable/i.test(t.message):!1}function np(t){if(Object.freeze(t),typeof t=="object"&&t)for(let e of Object.values(t))typeof e=="object"&&e&&!Object.isFrozen(e)&&np(e);return t}var dE=512*1024;function uE(t,e,n){let r=0,o=[t,e],i=new WeakSet;for(;o.length>0;){let s=o.pop();if(typeof s=="string"){if(r+=s.length,r>n)return!0}else if(typeof s=="object"&&s){if(i.has(s))continue;if(i.add(s),Array.isArray(s))for(let a=0;a<s.length;a++)o.push(s[a]);else{let a=Object.keys(s);for(let c=0;c<a.length;c++){let l=a[c];if(r+=l.length,r>n)return!0;o.push(s[l])}}}}return!1}async function pe(t,e,n,r){let o=typeof process<"u"&&process.env!==void 0,i=o&&!!process.env.VITEST_WORKER_ID,s=o&&!!process.env.VITEST_WORKER_ID,a=s&&!uE(e,n,dE),c=a?se(e):e,l=a?se(n):n,d=!1,u=!1,h;for(let m of t)try{a&&(np(c),np(l));let f=await r(m,c,l);if(f===void 0)continue;let p=!1;if(f.messages!==void 0&&f.messages!==c&&(c=se(f.messages),d=!0,p=!0),f.state!==void 0&&f.state!==l&&(l=se(f.state),u=!0,p=!0),a&&p&&uE(c,l,dE)&&(a=!1),h=f.stopPropagation,h===!0)break}catch(f){if(i&&f instanceof TypeError)throw f;a&&s&&EI(f)?console.error("AG-UI: Subscriber attempted to mutate frozen inputs in-place. Return mutations via AgentStateMutation instead of mutating directly.",f):console.error("Subscriber error:",f);continue}return{...d?{messages:Object.isFrozen(c)?se(c):c}:{},...u?{state:Object.isFrozen(l)?se(l):l}:{},...h===void 0?{}:{stopPropagation:h}}}function xI(t,e={waiting:0}){return n=>new Se(r=>{let o=[],i=0,s=!1,a=!1,c,l=()=>{if(s||r.closed)return;if(i===o.length){o.length=0,i=0,a&&r.complete();return}let u=o[i];o[i]=void 0,i+=1,--e.waiting,s=!0;let h;try{h=t(u)}catch(m){r.error(m);return}h.then(m=>{r.closed||(c=m.subscribe({next:f=>r.next(f),error:f=>r.error(f),complete:()=>{c=void 0,s=!1,l()}}))},m=>r.error(m))},d=n.subscribe({next:u=>{o.push(u),e.waiting+=1,l()},error:u=>r.error(u),complete:()=>{a=!0,l()}});return()=>{d.unsubscribe(),c?.unsubscribe()}})}var hE=Symbol("no key");function TI(t,e){let n=t?.toolCalls;if(!Array.isArray(n))return!1;for(let r of n)if(r?.id===e)return!0;return!1}var _I=class{constructor(){this.covered=0,this.firstById=new Map,this.firstByToolCallId=new Map,this.idAt=[],this.toolCallIdsAt=[]}indexOf(t,e){this.sync(t);let n=this.firstById.get(e);return n!==void 0&&t[n]?.id!==e&&(this.rebuild(t),n=this.firstById.get(e)),n??-1}find(t,e){let n=this.indexOf(t,e);return n===-1?void 0:t[n]}toolCallOwner(t,e){this.sync(t);let n=this.firstByToolCallId.get(e);return n!==void 0&&!TI(t[n],e)&&(this.rebuild(t),n=this.firstByToolCallId.get(e)),n===void 0?void 0:t[n]}addedToolCall(t,e,n){if(t!==this.list)return;this.sync(t);let r=this.firstByToolCallId.get(n);if(!(r!==void 0&&t[r]===e)){if(r===void 0){let o=this.firstById.get(e.id);if(o!==void 0&&t[o]===e){this.firstByToolCallId.set(n,o),(this.toolCallIdsAt[o]??=[]).push(n);return}}this.invalidate()}}insertedBefore(t,e){if(!(t!==this.list||e>=this.covered)){for(let n=this.covered-1;n>=e;n--){this.idAt[n]!==hE&&this.firstById.delete(this.idAt[n]);for(let r of this.toolCallIdsAt[n]??[])this.firstByToolCallId.delete(r)}this.idAt.length=e,this.toolCallIdsAt.length=e,this.covered=e}}invalidate(){this.list=void 0}sync(t){if(t!==this.list||t.length<this.covered){this.rebuild(t);return}for(let e=this.covered;e<t.length;e++)this.add(t[e],e);this.covered=t.length}rebuild(t){this.list=t,this.covered=0,this.firstById.clear(),this.firstByToolCallId.clear(),this.idAt=[],this.toolCallIdsAt=[],this.sync(t)}add(t,e){if(this.idAt[e]=hE,this.toolCallIdsAt[e]=void 0,typeof t!="object"||!t)return;let n=t.id;this.firstById.has(n)||(this.firstById.set(n,e),this.idAt[e]=n);let r=t.toolCalls;if(Array.isArray(r))for(let o of r){if(typeof o!="object"||!o)continue;let i=o.id;this.firstByToolCallId.has(i)||(this.firstByToolCallId.set(i,e),(this.toolCallIdsAt[e]??=[]).push(i))}}};function Ya(t){if(!t)return{enabled:!1,events:!1,lifecycle:!1,verbose:!1};if(t===!0)return{enabled:!0,events:!0,lifecycle:!0,verbose:!0};let e=t.events??!0,n=t.lifecycle??!0,r=t.verbose??!1;return{enabled:e||n,events:e,lifecycle:n,verbose:r}}function rr(t){if(t instanceof rp)return t;if(t===!0)return new rp(Ya(!0))}var rp=class{constructor(t){this.config=t}event(t,e,n,r){this.config.events&&(this.config.verbose?console.debug(`[${t}] ${e}`,typeof n=="string"?n:JSON.stringify(n)):console.debug(`[${t}] ${e}`,r??n))}lifecycle(t,e,n){this.config.lifecycle&&(n?console.debug(`[${t}] ${e}`,n):console.debug(`[${t}] ${e}`))}get eventsEnabled(){return this.config.events}get lifecycleEnabled(){return this.config.lifecycle}get enabled(){return this.config.enabled}};function Vh(t){return t.enabled?new rp(t):void 0}function SI(t,e,n,r){if(e){let i=r.find(t,e);if(i?.role==="assistant")return i;i&&console.warn(`TOOL_CALL_START: parentMessageId '${e}' matches a '${i.role}' message, not assistant \u2014 falling back to toolCallId`);let s={id:i?n:e,role:"assistant",toolCalls:[]};return t.push(s),s}let o={id:n,role:"assistant",toolCalls:[]};return t.push(o),o}function vt(t,e){return!t||e.metadata===void 0?!1:(t.metadata=ig(t.metadata,se(e.metadata)),!0)}var tr=t=>typeof t=="object"&&t?t.role:void 0;function IE(t){if(tr(t)!=="assistant")return[];let e=t.toolCalls;if(!Array.isArray(e))return[];let n=[];for(let r of e){if(typeof r!="object"||!r)continue;let o=r.id;typeof o=="string"&&n.push(o)}return n}function op(t){let e=new Map,n=new Map,r=(f,p)=>{p.answered=!0,n.set(f,n.get(f)-1)},o=new Map,i=new Map,s=(f,p,v)=>{let A=f.get(p);A?A.push(v):f.set(p,[v])},a=-1;for(let f=0;f<t.length;f++){let p=t[f];if(typeof p!="object"||!p)continue;let v=tr(p);if(v==="tool"){let A=p.toolCallId;if(typeof A!="string")continue;let x=e.get(A);if(!x){s(i,A,f);continue}let P;for(let H=x.length-1;H>=0&&x[H].issuer===a;H--)x[H].answered||(P=x[H]);if(P){r(A,P);continue}n.get(A)>0&&s(o,A,f)}else if(v!=="activity"&&v!=="reasoning"){a=f;for(let A of IE(p))s(e,A,{issuer:f,answered:!1}),n.set(A,(n.get(A)??0)+1)}}let c=new Map,l=[],d=(f,p,v)=>{r(f,v),s(c,v.issuer,p),l[p]=!0};for(let[f,p]of o){let v=e.get(f),A=v.length-1;for(let x=p.length-1;x>=0;x--){let P=p[x];for(;A>=0&&(v[A].answered||v[A].issuer>=P);)A--;if(A<0)break;d(f,P,v[A])}}for(let[f,p]of i){let v=e.get(f);v?.length!==1||v[0].answered||d(f,p[0],v[0])}if(c.size===0)return t;for(let f of c.values())f.sort((p,v)=>p-v);let u=[],h,m=()=>{if(h){let f=u.length;for(let v=u.length-1;v>=0;v--){let A=u[v],x=tr(A);if(typeof A=="object"&&A&&x!=="activity"&&x!=="reasoning")break;x==="reasoning"&&(f=v)}let p=u.splice(f);for(let v of h)u.push(t[v]);for(let v of p)u.push(v)}h=void 0};for(let f=0;f<t.length;f++){if(l[f])continue;let p=t[f],v=tr(p);typeof p=="object"&&p&&v!=="tool"&&v!=="activity"&&v!=="reasoning"&&m(),u.push(p),h=c.get(f)??h}return m(),u}function kI(t){let e={...t};t.role==="activity"&&(e.content=se(t.content));let n=t.toolCalls;return Array.isArray(n)&&(e.toolCalls=n.map(r=>r?.function?{...r,function:{...r.function}}:{...r})),e}function AI(t,e,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!1;for(let o of r){let i=o==="content"?n:t[o],s=e[o];if(o==="toolCalls"&&Array.isArray(i)&&Array.isArray(s)){if(!RI(i,s))return!1}else if(i!==s)return!1}return!0}function RI(t,e){if(t.length!==e.length)return!1;for(let n=0;n<t.length;n+=1){let r=t[n],o=e[n],i=Object.keys(r);if(i.length!==Object.keys(o).length)return!1;for(let s of i)if(s==="function"&&r.function&&o.function){let a=r.function,c=o.function,l=Object.keys(a);if(l.length!==Object.keys(c).length)return!1;for(let d of l)if(a[d]!==c[d])return!1}else if(r[s]!==o[s])return!1}return!0}var CE=(t,e,n,r,o,i)=>{let s=rr(o),a=i?.coalesce===!0,c={waiting:0},l=se(n.messages),d=se(t.state),u={},h=new _I,m=new Set,f=new Set,p=[],v=new Set,A=E=>{let S=E.outcome?.type==="success"?E.outcome.pendingToolCallIds:void 0;return S!==void 0&&S.length>0?[...S]:p.filter(b=>!v.has(b))},x=E=>{E.messages!==void 0&&(l=E.messages,u.messages=E.messages),E.state!==void 0&&(d=E.state,u.state=E.state)},P=new WeakMap,H=E=>E.map(S=>{let b=P.get(S);if(b!==void 0&&AI(b.copy,S,b.content))return b.copy;let _=kI(S);return P.set(S,{copy:_,content:S.content}),_}),y=()=>{if(a&&c.waiting>0)return mn;let E={};return u.messages!==void 0&&(E.messages=H(u.messages)),u.state!==void 0&&(E.state=se(u.state)),u={},E.messages!==void 0||E.state!==void 0?we(E):mn};return e.pipe(xI(async E=>{let S=await pe(r,l,d,(b,_,k)=>b.onEvent?.({event:E,agent:n,input:t,messages:_,state:k}));if(x(S),S.stopPropagation===!0?s?.event("APPLY","Event dropped:",E,{type:E.type,reason:"stopPropagation by subscriber"}):s?.event("APPLY","Event applied:",E,{type:E.type,subscribers:r.length}),S.stopPropagation===!0)return y();switch(E.type){case w.TEXT_MESSAGE_START:{let b=await pe(r,l,d,(_,k,I)=>_.onTextMessageStartEvent?.({event:E,messages:k,state:I,agent:n,input:t}));if(x(b),b.stopPropagation!==!0){let{messageId:_,role:k="assistant",name:I,subagentRunId:D}=E,G=h.find(l,_);if(G?.role==="activity")return console.warn(`TEXT_MESSAGE_START: Message '${_}' is an activity message \u2014 message ids must be unique across activity and text messages`),y();let j=G;if(!j){let V={id:_,role:k,content:"",...I!==void 0&&{name:I},...D!=null&&{subagentRunId:D}};l.push(V),j=V}let Q=vt(j,E);(!G||Q)&&x({messages:l})}return y()}case w.TEXT_MESSAGE_CONTENT:{let{messageId:b,delta:_}=E,k=h.find(l,b);if(!k)return console.warn(`TEXT_MESSAGE_CONTENT: No message found with ID '${b}'`),y();if(k.role==="activity")return console.warn(`TEXT_MESSAGE_CONTENT: Message '${b}' is an activity message \u2014 message ids must be unique across activity and text messages`),y();let I=await pe(r,l,d,(D,G,j)=>D.onTextMessageContentEvent?.({event:E,messages:G,state:j,agent:n,input:t,textMessageBuffer:typeof k.content=="string"?k.content:""}));return x(I),I.stopPropagation!==!0&&(k.content=`${typeof k.content=="string"?k.content:""}${_}`,vt(k,E),x({messages:l})),y()}case w.TEXT_MESSAGE_END:{let{messageId:b}=E,_=h.find(l,b);if(!_)return console.warn(`TEXT_MESSAGE_END: No message found with ID '${b}'`),y();if(_.role==="activity")return console.warn(`TEXT_MESSAGE_END: Message '${b}' is an activity message \u2014 message ids must be unique across activity and text messages`),y();let k=await pe(r,l,d,(I,D,G)=>I.onTextMessageEndEvent?.({event:E,messages:D,state:G,agent:n,input:t,textMessageBuffer:typeof _.content=="string"?_.content:""}));return x(k),k.stopPropagation!==!0&&vt(_,E)&&x({messages:l}),await Promise.all(r.map(I=>I.onNewMessage?.({message:_,messages:l,state:d,agent:n,input:t}))),y()}case w.TOOL_CALL_START:{let b=await pe(r,l,d,(_,k,I)=>_.onToolCallStartEvent?.({event:E,messages:k,state:I,agent:n,input:t}));if(x(b),b.stopPropagation!==!0){let{toolCallId:_,toolCallName:k,parentMessageId:I,subagentRunId:D}=E;p.includes(_)||p.push(_);let G=h.toolCallOwner(l,_)?.toolCalls?.find(ge=>ge.id===_);if(m.has(_)||(m.add(_),G&&f.add(_)),G){let ge=G.function.name!==k;return ge&&(console.warn(`TOOL_CALL_START: tool call '${_}' already exists with name '${G.function.name}' \u2014 updating it to '${k}'`),G.function.name=k),(vt(G,E)||ge)&&x({messages:l}),y()}let j=l.length,Q=SI(l,I,_,h);l.length!==j&&h.indexOf(l,Q.id)===l.length-1&&D!=null&&Q.subagentRunId===void 0&&(Q.subagentRunId=D),Q.toolCalls??=[];let V={id:_,type:"function",function:{name:k,arguments:""}};Q.toolCalls.push(V),h.addedToolCall(l,Q,_),vt(V,E),x({messages:l})}return y()}case w.TOOL_CALL_ARGS:{let{toolCallId:b,delta:_}=E,k=h.toolCallOwner(l,b);if(!k)return console.warn(`TOOL_CALL_ARGS: No message found containing tool call with ID '${b}'`),y();let I=k.toolCalls?.find(G=>G.id===b);if(!I)return console.warn(`TOOL_CALL_ARGS: No tool call found with ID '${b}'`),y();let D=await pe(r,l,d,(G,j,Q)=>{let V=f.has(b)?"":I.function.arguments,ge=I.function.name,$e={};try{$e=Os(V)}catch{}return G.onToolCallArgsEvent?.({event:E,messages:j,state:Q,agent:n,input:t,toolCallBuffer:V,toolCallName:ge,partialToolCallArgs:$e})});return x(D),D.stopPropagation!==!0&&(f.delete(b)?I.function.arguments=_:I.function.arguments+=_,vt(I,E),x({messages:l})),y()}case w.TOOL_CALL_END:{let{toolCallId:b}=E,_=h.toolCallOwner(l,b);if(!_)return console.warn(`TOOL_CALL_END: No message found containing tool call with ID '${b}'`),y();let k=_.toolCalls?.find(D=>D.id===b);if(!k)return console.warn(`TOOL_CALL_END: No tool call found with ID '${b}'`),y();let I=await pe(r,l,d,(D,G,j)=>{let Q=k.function.arguments,V=k.function.name,ge={};try{ge=JSON.parse(Q)}catch{}return D.onToolCallEndEvent?.({event:E,messages:G,state:j,agent:n,input:t,toolCallName:V,toolCallArgs:ge})});return x(I),I.stopPropagation!==!0&&(m.delete(b),f.delete(b)),I.stopPropagation!==!0&&vt(k,E)&&x({messages:l}),await Promise.all(r.map(D=>D.onNewToolCall?.({toolCall:k,messages:l,state:d,agent:n,input:t}))),y()}case w.TOOL_CALL_RESULT:{let b=await pe(r,l,d,(_,k,I)=>_.onToolCallResultEvent?.({event:E,messages:k,state:I,agent:n,input:t}));if(x(b),b.stopPropagation!==!0){let{messageId:_,toolCallId:k,content:I,role:D,subagentRunId:G}=E;v.add(k);let j=$e=>$e.id===_&&$e.role==="tool"&&$e.toolCallId===k,Q=h.indexOf(l,_),V=Q;Q!==-1&&!j(l[Q])&&(V=l.findIndex(($e,Yt)=>Yt>Q&&j($e)));let ge={...V===-1?{}:l[V],id:_,toolCallId:k,role:D||"tool",content:I,...G!=null&&{subagentRunId:G}};if(G??delete ge.subagentRunId,vt(ge,E),V!==-1)l[V]=ge;else{let $e=-1,Yt=-1,he=!1;for(let oe=l.length-1;oe>=0;oe--){let Ae=l[oe];if(tr(Ae)==="tool"&&Ae.toolCallId===k)he=!0;else if(IE(Ae).includes(k)){if(Yt===-1&&(Yt=oe),!he){$e=oe;break}he=!1}}if($e===-1&&($e=Yt),$e===-1)l.push(ge);else{let oe=$e+1;for(;oe<l.length&&(typeof l[oe]!="object"||tr(l[oe])==="tool"||tr(l[oe])==="activity");)oe++;h.insertedBefore(l,oe),l.splice(oe,0,ge)}await Promise.all(r.map(oe=>oe.onNewMessage?.({message:ge,messages:l,state:d,agent:n,input:t})))}x({messages:l})}return y()}case w.STATE_SNAPSHOT:{let b=await pe(r,l,d,(_,k,I)=>_.onStateSnapshotEvent?.({event:E,messages:k,state:I,agent:n,input:t}));if(x(b),b.stopPropagation!==!0){let{snapshot:_}=E;d=se(_),x({state:d})}return y()}case w.STATE_DELTA:{let b=await pe(r,l,d,(_,k,I)=>_.onStateDeltaEvent?.({event:E,messages:k,state:I,agent:n,input:t}));if(x(b),b.stopPropagation!==!0){let{delta:_}=E;try{d=as.applyPatch(d,se(_),!0,!1).newDocument,x({state:d})}catch(k){let I=k instanceof Error?k.message:String(k);console.warn(`Failed to apply state patch:
Current state: ${JSON.stringify(d,null,2)}
Patch operations: ${JSON.stringify(_,null,2)}
Error: ${I}`)}}return y()}case w.MESSAGES_SNAPSHOT:{let b=await pe(r,l,d,(_,k,I)=>_.onMessagesSnapshotEvent?.({event:E,messages:k,state:I,agent:n,input:t}));if(x(b),b.stopPropagation!==!0){let _=se(E.messages).map(V=>{if(V.subagentRunId!==null)return V;let ge={...V};return delete ge.subagentRunId,ge}),k=new Map(_.map(V=>[V.id,V])),I=wI(E),D=_.some(V=>V.role==="activity"),G=_.some(V=>V.role==="reasoning"),j=V=>V.role==="activity"&&(I?!I.includes(V.activityType):I!==null&&!D)||V.role==="reasoning"&&!G;l=l.filter(V=>k.has(V.id)||j(V)).map(V=>k.get(V.id)??V);let Q=new Set(l.map(V=>V.id));for(let V of _)Q.has(V.id)||l.push(V);l=op(l),x({messages:l})}return y()}case w.ACTIVITY_SNAPSHOT:{let b=E,_=h.indexOf(l,b.messageId),k=_>=0?l[_]:void 0,I=k?.role==="activity"?k:void 0,D=b.replace??!0,G=await pe(r,l,d,(j,Q,V)=>j.onActivitySnapshotEvent?.({event:b,messages:Q,state:V,agent:n,input:t,activityMessage:I,existingMessage:k}));if(x(G),G.stopPropagation!==!0){let j={id:b.messageId,role:"activity",activityType:b.activityType,content:se(b.content),...b.subagentRunId!=null&&{subagentRunId:b.subagentRunId}},Q,V;_===-1?(l.push(j),Q=j,V=j):I?(D&&(l[_]={...I,activityType:b.activityType,content:se(b.content),subagentRunId:b.subagentRunId},b.subagentRunId??delete l[_].subagentRunId),V=l[_]):D&&(l[_]=j,Q=j,V=j),vt(V,b),x({messages:l}),Q&&await Promise.all(r.map(ge=>ge.onNewMessage?.({message:Q,messages:l,state:d,agent:n,input:t})))}return y()}case w.ACTIVITY_DELTA:{let b=E,_=h.indexOf(l,b.messageId);if(_===-1)return y();let k=l[_];if(k.role!=="activity")return console.warn(`ACTIVITY_DELTA: Message '${b.messageId}' is not an activity message`),y();let I=k,D=await pe(r,l,d,(G,j,Q)=>G.onActivityDeltaEvent?.({event:b,messages:j,state:Q,agent:n,input:t,activityMessage:I}));if(x(D),D.stopPropagation!==!0)try{vt(I,b)&&x({messages:l});let G=se(I.content??{}),j=as.applyPatch(G,b.patch??[],!0,!1).newDocument;l[_]={...I,content:se(j),activityType:b.activityType},x({messages:l})}catch(G){let j=G instanceof Error?G.message:String(G);console.warn(`Failed to apply activity patch for '${b.messageId}': ${j}`)}return y()}case w.RAW:return x(await pe(r,l,d,(b,_,k)=>b.onRawEvent?.({event:E,messages:_,state:k,agent:n,input:t}))),y();case w.CUSTOM:return x(await pe(r,l,d,(b,_,k)=>b.onCustomEvent?.({event:E,messages:_,state:k,agent:n,input:t}))),y();case w.RUN_STARTED:{let b=await pe(r,l,d,(_,k,I)=>_.onRunStartedEvent?.({event:E,messages:k,state:I,agent:n,input:t}));if(x(b),p=[],v=new Set,b.stopPropagation!==!0){m.clear(),f.clear();let _=E;if(_.input?.messages){for(let k of _.input.messages){let I=k;if(k.subagentRunId===null){let D={...k};delete D.subagentRunId,I=D}h.find(l,I.id)||l.push(I)}x({messages:l})}}return y()}case w.RUN_FINISHED:{let b=E,_=b.outcome?.type==="interrupt"?{event:b,outcome:"interrupt",interrupts:b.outcome.interrupts}:b.outcome?.type==="cancelled"?{event:b,outcome:"cancelled"}:{event:b,outcome:"success",result:b.result,pendingToolCallIds:A(b)},k=await pe(r,l,d,(I,D,G)=>I.onRunFinishedEvent?.({..._,messages:D,state:G,agent:n,input:t}));return x(k),k.stopPropagation!==!0&&(n.pendingInterrupts=_.outcome==="interrupt"?_.interrupts.map(I=>{if(I.subagentRunId!==null)return I;let D={...I};return delete D.subagentRunId,D}):[]),y()}case w.RUN_ERROR:return x(await pe(r,l,d,(b,_,k)=>b.onRunErrorEvent?.({event:E,messages:_,state:k,agent:n,input:t}))),y();case w.STEP_STARTED:return x(await pe(r,l,d,(b,_,k)=>b.onStepStartedEvent?.({event:E,messages:_,state:k,agent:n,input:t}))),y();case w.STEP_FINISHED:return x(await pe(r,l,d,(b,_,k)=>b.onStepFinishedEvent?.({event:E,messages:_,state:k,agent:n,input:t}))),y();case w.TEXT_MESSAGE_CHUNK:throw Error("TEXT_MESSAGE_CHUNK must be transformed before being applied");case w.TOOL_CALL_CHUNK:throw Error("TOOL_CALL_CHUNK must be transformed before being applied");case w.REASONING_START:return x(await pe(r,l,d,(b,_,k)=>b.onReasoningStartEvent?.({event:E,messages:_,state:k,agent:n,input:t}))),y();case w.REASONING_MESSAGE_START:{let b=await pe(r,l,d,(_,k,I)=>_.onReasoningMessageStartEvent?.({event:E,messages:k,state:I,agent:n,input:t}));if(x(b),b.stopPropagation!==!0){let{messageId:_,subagentRunId:k}=E,I=h.find(l,_);if(I?.role==="activity")return console.warn(`REASONING_MESSAGE_START: Message '${_}' is an activity message \u2014 message ids must be unique across activity and reasoning messages`),y();let D=I;if(!D){let j={id:_,role:"reasoning",content:"",...k!=null&&{subagentRunId:k}};l.push(j),D=j}let G=vt(D,E);(!I||G)&&x({messages:l})}return y()}case w.REASONING_MESSAGE_CONTENT:{let{messageId:b,delta:_}=E,k=h.find(l,b);if(!k)return console.warn(`REASONING_MESSAGE_CONTENT: No message found with ID '${b}'`),y();if(k.role==="activity")return console.warn(`REASONING_MESSAGE_CONTENT: Message '${b}' is an activity message \u2014 message ids must be unique across activity and reasoning messages`),y();let I=await pe(r,l,d,(D,G,j)=>D.onReasoningMessageContentEvent?.({event:E,messages:G,state:j,agent:n,input:t,reasoningMessageBuffer:typeof k.content=="string"?k.content:""}));return x(I),I.stopPropagation!==!0&&(k.content=`${typeof k.content=="string"?k.content:""}${_}`,vt(k,E),x({messages:l})),y()}case w.REASONING_MESSAGE_END:{let{messageId:b}=E,_=h.find(l,b);if(!_)return console.warn(`REASONING_MESSAGE_END: No message found with ID '${b}'`),y();if(_.role==="activity")return console.warn(`REASONING_MESSAGE_END: Message '${b}' is an activity message \u2014 message ids must be unique across activity and reasoning messages`),y();let k=await pe(r,l,d,(I,D,G)=>I.onReasoningMessageEndEvent?.({event:E,messages:D,state:G,agent:n,input:t,reasoningMessageBuffer:typeof _.content=="string"?_.content:""}));return x(k),k.stopPropagation!==!0&&vt(_,E)&&x({messages:l}),await Promise.all(r.map(I=>I.onNewMessage?.({message:_,messages:l,state:d,agent:n,input:t}))),y()}case w.REASONING_MESSAGE_CHUNK:throw Error("REASONING_MESSAGE_CHUNK must be transformed before being applied");case w.REASONING_END:return x(await pe(r,l,d,(b,_,k)=>b.onReasoningEndEvent?.({event:E,messages:_,state:k,agent:n,input:t}))),y();case w.REASONING_ENCRYPTED_VALUE:{let{subtype:b,entityId:_,encryptedValue:k}=E,I=await pe(r,l,d,(D,G,j)=>D.onReasoningEncryptedValueEvent?.({event:E,messages:G,state:j,agent:n,input:t}));if(x(I),I.stopPropagation!==!0){let D=!1;if(b==="tool-call"){for(let G of l)if(G.role==="assistant"&&G.toolCalls){let j=G.toolCalls.find(Q=>Q.id===_);if(j){j.encryptedValue=k,D=!0;break}}}else{let G=h.find(l,_);G?.role!=="activity"&&G&&(G.encryptedValue=k,D=!0)}D&&(u.messages=l)}return y()}case w.SUBAGENT_STARTED:return x(await pe(r,l,d,(b,_,k)=>b.onSubagentStartedEvent?.({event:E,messages:_,state:k,agent:n,input:t}))),y();case w.SUBAGENT_FINISHED:return x(await pe(r,l,d,(b,_,k)=>b.onSubagentFinishedEvent?.({event:E,messages:_,state:k,agent:n,input:t}))),y();case w.SUBAGENT_ERROR:return x(await pe(r,l,d,(b,_,k)=>b.onSubagentErrorEvent?.({event:E,messages:_,state:k,agent:n,input:t}))),y()}return E.type,y()},c),r.length>0?Iu({}):E=>E)};function Qa(t,e){typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(`[ag-ui][compat] Converting deprecated ${t} to ${e}. The old shape leaves the protocol after its shim window \u2014 see the repo-root DEPRECATIONS.md. Set SUPPRESS_TRANSFORMATION_WARNINGS=true to silence.`)}var Zh=t=>e=>{let n=rr(t),r=new Set,o=new Set,i=new Set,s=new Set,a={message:new Map,toolCall:new Map,activity:new Map,reasoning:new Map},c=!1,l=!1,d=!1,u=new Map,h=y=>{let E=u.get(y);return E||(E=new Map,u.set(y,E)),E},m=()=>{for(let y of u.values())if(y.size>0)return!0;return!1},f=new Map,p=new Set,v=!1,A=!1,x=()=>{A=!1,r.clear(),o.clear(),i.clear(),s.clear(),a.message.clear(),a.toolCall.clear(),a.activity.clear(),a.reasoning.clear(),u.clear(),f.clear(),p.clear(),c=!1,l=!1,v=!0},P=(y,E)=>{let S=y??[];if(Array.isArray(S))for(let b of S){if(!b||typeof b.id!="string")continue;if(b.subagentRunId===null)return new te(`Cannot send a message (id '${b.id}') with 'subagentRunId: null'. The field is optional \u2014 omit it entirely.`);let _=b.role==="reasoning"?a.reasoning:b.role==="activity"?a.activity:a.message;(E||!_.has(b.id))&&_.set(b.id,{subagentRunId:b.subagentRunId});for(let k of b.toolCalls??[])k&&typeof k.id=="string"&&(E||!a.toolCall.has(k.id))&&a.toolCall.set(k.id,{subagentRunId:b.subagentRunId??void 0})}},H=(y,E,S,b,_)=>{if(E!==void 0&&S&&S.subagentRunId!==E)return new te(`Cannot send '${y}': subagentRunId '${E}' does not match the ${b} '${_}' opener's subagent '${S.subagentRunId??"(the parent agent)"}'.`)};return e.pipe(ut(y=>{let E=y.type;if(n?.event("VERIFY","Event:",y,{type:y.type}),l&&E!==w.RUN_STARTED)return Y(()=>new te(`Cannot send event type '${E}': The run has already errored with 'RUN_ERROR'. No further events can be sent.`));if(c&&E!==w.RUN_ERROR&&E!==w.RUN_STARTED)return Y(()=>new te(`Cannot send event type '${E}': The run has already finished with 'RUN_FINISHED'. Start a new run with 'RUN_STARTED'.`));if(d){if(E===w.RUN_STARTED){if(v&&!c&&!l)return Y(()=>new te("Cannot send 'RUN_STARTED' while a run is still active. The previous run must be finished with 'RUN_FINISHED' before starting a new run."));(c||l)&&x()}}else if(d=!0,E!==w.RUN_STARTED&&E!==w.RUN_ERROR)return Y(()=>new te("First event must be 'RUN_STARTED'"));if(y.subagentRunId===null){A||(A=!0,Qa("subagentRunId: null","an absent field"));let{subagentRunId:S,...b}=y;y=b}if(E===w.SUBAGENT_STARTED||E===w.SUBAGENT_FINISHED||E===w.SUBAGENT_ERROR){let S=E===w.SUBAGENT_STARTED?["description","parentSubagentRunId","parentToolCallId","parentMessageId"]:E===w.SUBAGENT_FINISHED?["outcome"]:["code"];for(let _ of S)if(y[_]===null)return Y(()=>new te(`Cannot send '${E}' with '${_}: null'. The field is optional \u2014 omit it entirely.`));let b=y.outcome;if(b!=null&&b.type!=="success"&&b.type!=="suspended")return Y(()=>new te(`Cannot send '${E}' with outcome type '${String(b.type)}'. The outcome is either { type: "success" } or { type: "suspended" }.`));if(b&&b.interruptIds===null)return Y(()=>new te(`Cannot send '${E}' with 'outcome.interruptIds: null'. The field is optional \u2014 omit it entirely.`));if(b&&Array.isArray(b.interruptIds)&&b.interruptIds.some(_=>typeof _!="string"))return Y(()=>new te(`Cannot send '${E}' with a non-string entry in 'outcome.interruptIds'. Interrupt ids are strings.`))}if(E===w.RUN_FINISHED){let S=y.outcome;if(S?.type==="interrupt"&&Array.isArray(S.interrupts)){for(let b of S.interrupts)if(b&&b.subagentRunId===null)return Y(()=>new te(`Cannot send 'RUN_FINISHED' with an interrupt (id '${b.id}') carrying 'subagentRunId: null'. The field is optional \u2014 omit it entirely.`))}}switch(E){case w.TEXT_MESSAGE_START:{let S=y.messageId;if(r.has(S))return Y(()=>new te(`Cannot send 'TEXT_MESSAGE_START' event: A text message with ID '${S}' is already in progress. Complete it with 'TEXT_MESSAGE_END' first.`));let b=a.message.get(S);if(b){let _=H(E,y.subagentRunId,b,"message",S);if(_)return Y(()=>_)}return r.add(S),b||a.message.set(S,{subagentRunId:y.subagentRunId}),we(y)}case w.TEXT_MESSAGE_CONTENT:{let S=y.messageId;if(!r.has(S))return Y(()=>new te(`Cannot send 'TEXT_MESSAGE_CONTENT' event: No active text message found with ID '${S}'. Start a text message with 'TEXT_MESSAGE_START' first.`));let b=H(E,y.subagentRunId,a.message.get(S),"message",S);return b?Y(()=>b):we(y)}case w.TEXT_MESSAGE_END:{let S=y.messageId;if(!r.has(S))return Y(()=>new te(`Cannot send 'TEXT_MESSAGE_END' event: No active text message found with ID '${S}'. A 'TEXT_MESSAGE_START' event must be sent first.`));let b=H(E,y.subagentRunId,a.message.get(S),"message",S);return b?Y(()=>b):(r.delete(S),we(y))}case w.TOOL_CALL_START:{let S=y.toolCallId;if(o.has(S))return Y(()=>new te(`Cannot send 'TOOL_CALL_START' event: A tool call with ID '${S}' is already in progress. Complete it with 'TOOL_CALL_END' first.`));let b=y.parentMessageId,_=y.subagentRunId,k;if(b!==void 0){let D=a.message.get(b);if(D){if(_!==void 0&&_!==D.subagentRunId)return Y(()=>new te(`Cannot send 'TOOL_CALL_START': subagentRunId '${_}' does not match its parent message '${b}' owner '${D.subagentRunId??"(the parent agent)"}'. A tool call belongs to the message that carries it.`));k=D}}let I=a.toolCall.get(S);if(I){let D=H(E,_,I,"tool call",S);if(D)return Y(()=>D);if(_===void 0&&k&&k.subagentRunId!==I.subagentRunId)return Y(()=>new te(`Cannot send 'TOOL_CALL_START': tool call '${S}' is owned by '${I.subagentRunId??"(the parent agent)"}' but its parent message '${b}' is owned by '${k.subagentRunId??"(the parent agent)"}'. A tool call belongs to the message that carries it.`))}return o.add(S),I||a.toolCall.set(S,_===void 0?k??{subagentRunId:void 0}:{subagentRunId:_}),we(y)}case w.TOOL_CALL_ARGS:{let S=y.toolCallId;if(!o.has(S))return Y(()=>new te(`Cannot send 'TOOL_CALL_ARGS' event: No active tool call found with ID '${S}'. Start a tool call with 'TOOL_CALL_START' first.`));let b=H(E,y.subagentRunId,a.toolCall.get(S),"tool call",S);return b?Y(()=>b):we(y)}case w.TOOL_CALL_END:{let S=y.toolCallId;if(!o.has(S))return Y(()=>new te(`Cannot send 'TOOL_CALL_END' event: No active tool call found with ID '${S}'. A 'TOOL_CALL_START' event must be sent first.`));let b=H(E,y.subagentRunId,a.toolCall.get(S),"tool call",S);return b?Y(()=>b):(o.delete(S),we(y))}case w.STEP_STARTED:{let S=y.stepName,b=y.subagentRunId;return h(b).has(S)?Y(()=>new te(`Step "${S}" is already active for 'STEP_STARTED'${b===void 0?"":` in subagent '${b}'`}`)):(h(b).set(S,!0),we(y))}case w.STEP_FINISHED:{let S=y.stepName,b=y.subagentRunId;if(!h(b).has(S)){let _,k=!1;for(let[I,D]of u)if(I!==b&&D.has(S)){_=I,k=!0;break}return Y(k?()=>new te(`Cannot send 'STEP_FINISHED' for step "${S}" attributed to ${b===void 0?"the parent agent":`subagent '${b}'`}: that step is open under ${_===void 0?"the parent agent":`subagent '${_}'`}. A step must be finished by whoever started it.`):()=>new te(`Cannot send 'STEP_FINISHED' for step "${S}" that was not started`))}return h(b).delete(S),we(y)}case w.ACTIVITY_SNAPSHOT:{let S=y.messageId;return(!a.activity.has(S)||y.replace!==!1)&&a.activity.set(S,{subagentRunId:y.subagentRunId}),we(y)}case w.TOOL_CALL_RESULT:{let S=y.messageId;return typeof S=="string"&&a.message.set(S,{subagentRunId:y.subagentRunId}),we(y)}case w.REASONING_START:case w.REASONING_MESSAGE_START:{let S=y.messageId,b=E===w.REASONING_START,_=b?i:s;if(_.has(S))return Y(()=>new te(b?`Cannot send 'REASONING_START' event: A reasoning span with ID '${S}' is already in progress. Complete it with 'REASONING_END' first.`:`Cannot send 'REASONING_MESSAGE_START' event: A reasoning message with ID '${S}' is already in progress. Complete it with 'REASONING_MESSAGE_END' first.`));let k=a.reasoning.get(S);if(k){let I=H(E,y.subagentRunId,k,"reasoning message",S);if(I)return Y(()=>I)}return _.add(S),k||a.reasoning.set(S,{subagentRunId:y.subagentRunId}),we(y)}case w.REASONING_MESSAGE_CONTENT:case w.REASONING_MESSAGE_END:case w.REASONING_END:{let S=y.messageId,b=E===w.REASONING_END,_=b?i:s;if(!_.has(S))return Y(()=>new te(b?`Cannot send 'REASONING_END' event: No active reasoning span found with ID '${S}'. A 'REASONING_START' event must be sent first.`:`Cannot send '${E}' event: No active reasoning message found with ID '${S}'. Start a reasoning message with 'REASONING_MESSAGE_START' first.`));let k=H(E,y.subagentRunId,a.reasoning.get(S),"reasoning message",S);return k?Y(()=>k):((E===w.REASONING_END||E===w.REASONING_MESSAGE_END)&&_.delete(S),we(y))}case w.REASONING_ENCRYPTED_VALUE:{let S=y.entityId,b=y.subtype,_=b==="tool-call"?a.toolCall.get(S):b==="message"?a.message.get(S)??a.reasoning.get(S):a.reasoning.get(S),k=b==="tool-call"?"tool call":b==="message"?"message":"reasoning message",I=H(E,y.subagentRunId,_,k,S);return I?Y(()=>I):we(y)}case w.ACTIVITY_DELTA:{let S=y.messageId,b=H(E,y.subagentRunId,a.activity.get(S),"activity",S);return b?Y(()=>b):we(y)}case w.SUBAGENT_STARTED:{if(typeof y.subagentRunId!="string")return Y(()=>new te("Cannot send 'SUBAGENT_STARTED' without a 'subagentRunId'."));if(typeof y.name!="string")return Y(()=>new te("Cannot send 'SUBAGENT_STARTED' without a 'name'."));let S=y.subagentRunId,b=y.parentSubagentRunId;return f.has(S)?Y(()=>new te(`Cannot send 'SUBAGENT_STARTED': subagent '${S}' is already active. Finish it with 'SUBAGENT_FINISHED' first.`)):p.has(S)?Y(()=>new te(`Cannot send 'SUBAGENT_STARTED': subagent '${S}' has already finished in this run. Subagent IDs are per-invocation and cannot be reused.`)):b!==void 0&&!f.has(b)&&!p.has(b)?Y(()=>new te(`Cannot send 'SUBAGENT_STARTED': parentSubagentRunId '${b}' has not been started in this run.`)):(f.set(S,!0),we(y))}case w.SUBAGENT_FINISHED:case w.SUBAGENT_ERROR:{if(typeof y.subagentRunId!="string")return Y(()=>new te(`Cannot send '${E}' without a 'subagentRunId'.`));if(E===w.SUBAGENT_ERROR&&typeof y.message!="string")return Y(()=>new te("Cannot send 'SUBAGENT_ERROR' without a 'message'."));let S=y.subagentRunId;return f.has(S)?(f.delete(S),p.add(S),we(y)):Y(()=>new te(`Cannot send '${E}': no active subagent found with ID '${S}'. A 'SUBAGENT_STARTED' event must be sent first.`))}case w.MESSAGES_SNAPSHOT:{let S=P(y.messages,!0);if(S)return Y(()=>S)}return we(y);case w.RUN_STARTED:v=!0;{let S=P((y.input??{}).messages,!1);if(S)return Y(()=>S)}return we(y);case w.RUN_FINISHED:if(m()){let S=[];for(let[_,k]of u)for(let I of k.keys())S.push(_===void 0?I:`${I} (subagent '${_}')`);let b=S.join(", ");return Y(()=>new te(`Cannot send 'RUN_FINISHED' while steps are still active: ${b}`))}if(r.size>0){let S=Array.from(r.keys()).join(", ");return Y(()=>new te(`Cannot send 'RUN_FINISHED' while text messages are still active: ${S}`))}if(s.size>0){let S=Array.from(s.keys()).join(", ");return Y(()=>new te(`Cannot send 'RUN_FINISHED' while reasoning messages are still active: ${S}`))}if(i.size>0){let S=Array.from(i.keys()).join(", ");return Y(()=>new te(`Cannot send 'RUN_FINISHED' while reasoning spans are still active: ${S}`))}if(o.size>0){let S=Array.from(o.keys()).join(", ");return Y(()=>new te(`Cannot send 'RUN_FINISHED' while tool calls are still active: ${S}`))}if(f.size>0){let S=Array.from(f.keys()).join(", ");return Y(()=>new te(`Cannot send 'RUN_FINISHED' while subagents are still active: ${S}`))}return c=!0,we(y);case w.RUN_ERROR:return l=!0,we(y);case w.CUSTOM:return we(y);default:return we(y)}}))},nr=(function(t){return t.HEADERS="headers",t.DATA="data",t})({}),ap=t=>Gn(()=>on(t())).pipe(Cu(e=>{if(!e.ok){let o=e.headers.get("content-type")||"";return on(e.text()).pipe(ut(i=>{let s=i;if(o.includes("application/json"))try{s=JSON.parse(i)}catch{}let a=Error(`HTTP ${e.status}: ${typeof s=="string"?s:JSON.stringify(s)}`);return a.status=e.status,a.payload=s,Y(()=>a)}))}let n={type:nr.HEADERS,status:e.status,headers:e.headers},r=e.body?.getReader();return r?new Se(o=>{let i=!1;return o.next(n),(async()=>{try{for(;!o.closed;){let{done:s,value:a}=await r.read();if(s){i=!0;break}let c={type:nr.DATA,data:a};o.next(c)}o.complete()}catch(s){i=!0,o.error(s)}})(),()=>{i||r.cancel().catch(s=>{s?.name!=="AbortError"&&console.warn("Failed to cancel HTTP response stream:",s)})}}):Y(()=>Error("Failed to getReader() from response"))})),pE=10*1024*1024,II=(t,e)=>{let n=rr(e),r=new Bt,o=new TextDecoder("utf-8",{fatal:!1}),i="";t.subscribe({next:a=>{if(a.type!==nr.HEADERS&&a.type===nr.DATA&&a.data){let c=o.decode(a.data,{stream:!0});i+=c;let l=i.split(/\n\n/);i=l.pop()||"";for(let d of l)s(d);if(i.length>pE){r.error(Error(`SSE buffer size exceeded maximum limit of ${pE/(1024*1024)} MB`));return}}},error:a=>r.error(a),complete:()=>{i&&(i+=o.decode(),s(i)),r.complete()}});function s(a){let c=a.split(`
`),l=[];for(let d of c)d.startsWith("data:")&&l.push(d.slice(5).replace(/^ /,""));if(l.length>0)try{let d=l.join(`
`),u=JSON.parse(d);n?.event("SSE","Event received:",u,{type:u?.type}),r.next(u)}catch(d){r.error(d)}}return r.asObservable()},fE=10*1024*1024,CI=()=>typeof process<"u"&&process.env!==void 0&&!!process.env.SUPPRESS_TRANSFORMATION_WARNINGS,NI=(t,e)=>{let n=rr(e),r=new Bt,o=new Uint8Array,i=!1;t.subscribe({next:a=>{if(a.type!==nr.HEADERS&&a.type===nr.DATA&&a.data){let c=new Uint8Array(o.length+a.data.length);c.set(o,0),c.set(a.data,o.length),o=c,s()}},error:a=>r.error(a),complete:()=>{if(s(),!i){if(o.length>0){r.error(Error(`The binary stream ended mid-frame: ${o.length} trailing bytes could not be read as a complete message.`));return}r.complete()}}});function s(){if(!i)for(;o.length>=4;){let a=4+new DataView(o.buffer,o.byteOffset,4).getUint32(0,!1);if(a>fE){r.error(Error(`Protobuf message size exceeded maximum limit of ${fE/(1024*1024)} MB`));return}if(o.length<a)break;try{let c=o.slice(4,a),l=sE(c);n?.event("PROTO","Event received:",l,{type:l.type}),r.next(l)}catch(c){if(c instanceof Uh)CI()||console.warn("[ag-ui][proto] Dropped an event this build does not know: the protocol has a variant this SDK predates.");else{let l=c instanceof Error?c.message:String(c);i=!0,r.error(Error(`Failed to decode protocol buffer message: ${l}`));return}}o=o.slice(a)}}return r.asObservable()},lp=(t,e)=>{let n=rr(e),r=new Bt,o=new ms(1),i=!1,s,a=!1,c=()=>{a=!0,s?.unsubscribe()},l=u=>{c(),r.error(u)},d=()=>{c(),r.complete()};return s=t.subscribe({next:u=>{if(o.next(u),u.type===nr.HEADERS&&!i){i=!0;let h=u.headers.get("content-type");n?.lifecycle("HTTP","Stream format detected:",{contentType:h,parser:h===Hh?"protobuf":"sse"}),h===Hh?NI(o,n).subscribe({next:m=>r.next(m),error:m=>l(m),complete:()=>d()}):II(o,n).subscribe({next:m=>{if(typeof m!="object"||!m||Array.isArray(m)){let p=Error("Invalid event: the frame is not a JSON object.");n?.event("HTTP","Event invalid:",{json:m,error:String(p)}),l(p);return}let f=m;if(typeof f.type!="string"||f.type.length===0){let p=Error("Invalid event: the frame carries no event type.");n?.event("HTTP","Event invalid:",{json:m,error:String(p)}),l(p);return}n?.event("HTTP","Event received:",m,{type:f.type}),r.next(m)},error:m=>{if(m?.name==="AbortError"){r.next({type:w.RUN_ERROR,message:m.message||"Request aborted",code:"abort",rawEvent:m}),d();return}return l(m)},complete:()=>d()})}else i||l(Error("No headers event received before data events"))},error:u=>{o.error(u),l(u)},complete:()=>{o.complete()}}),a&&s.unsubscribe(),r.asObservable()},ot={TextMessageStart:"TextMessageStart",TextMessageContent:"TextMessageContent",TextMessageEnd:"TextMessageEnd",ActionExecutionStart:"ActionExecutionStart",ActionExecutionArgs:"ActionExecutionArgs",ActionExecutionEnd:"ActionExecutionEnd",ActionExecutionResult:"ActionExecutionResult",AgentStateMessage:"AgentStateMessage",MetaEvent:"MetaEvent",RunStarted:"RunStarted",RunFinished:"RunFinished",RunError:"RunError",NodeStarted:"NodeStarted",NodeFinished:"NodeFinished"},OI=t=>{if(typeof t=="string")return t;if(!Array.isArray(t))return;let e=t.filter(n=>n.type==="text").map(n=>n.text).filter(n=>n.length>0);if(e.length!==0)return e.join(`
`)};function NE(t,e){return sg(e)&&Qo(`[ag-ui][legacy] The result of tool call '${t}' carries content parts the legacy protocol cannot represent; only its text parts are bridged and the rest is dropped.`),Or(e)}var Qo=t=>{typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(t)},MI=(t,e,n)=>r=>{let o={},i=!0,s=!0,a="",c=null,l=null,d=[],u={},h=!1,m=f=>{typeof f=="object"&&f&&("messages"in f&&delete f.messages,o=f)};return r.pipe(ut(f=>{switch(f.type){case w.TEXT_MESSAGE_START:{let p=f;return[{type:ot.TextMessageStart,messageId:p.messageId,role:p.role}]}case w.TEXT_MESSAGE_CONTENT:{let p=f;return[{type:ot.TextMessageContent,messageId:p.messageId,content:p.delta}]}case w.TEXT_MESSAGE_END:{let p=f;return[{type:ot.TextMessageEnd,messageId:p.messageId}]}case w.TOOL_CALL_START:{let p=f;return d.push({id:p.toolCallId,type:"function",function:{name:p.toolCallName,arguments:""}}),s=!0,u[p.toolCallId]=p.toolCallName,[{type:ot.ActionExecutionStart,actionExecutionId:p.toolCallId,actionName:p.toolCallName,parentMessageId:p.parentMessageId}]}case w.TOOL_CALL_ARGS:{let p=f,v=d.find(x=>x.id===p.toolCallId);if(!v)return Qo(`[ag-ui][legacy] TOOL_CALL_ARGS: No tool call found with ID '${p.toolCallId}'`),[];v.function.arguments+=p.delta;let A=!1;if(l){let x=l.find(P=>P.tool==v.function.name);if(x)try{let P=JSON.parse(Os(v.function.arguments));x.tool_argument&&x.tool_argument in P?(m({...o,[x.state_key]:P[x.tool_argument]}),A=!0):x.tool_argument||(m({...o,[x.state_key]:P}),A=!0)}catch{}}return[{type:ot.ActionExecutionArgs,actionExecutionId:p.toolCallId,args:p.delta},...A?[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify(o),active:s}]:[]]}case w.TOOL_CALL_END:{let p=f;return[{type:ot.ActionExecutionEnd,actionExecutionId:p.toolCallId}]}case w.TOOL_CALL_RESULT:{let p=f,v=u[p.toolCallId];return(v===void 0||v==="")&&Qo(`[ag-ui][legacy] No usable tool name was seen for tool call '${p.toolCallId}' (${v===void 0?"no TOOL_CALL_START reached this bridge":"its TOOL_CALL_START carried an empty toolCallName"}), so its result is being bridged with the fabricated action name "unknown". Downstream consumers route on that name.`),[{type:ot.ActionExecutionResult,actionExecutionId:p.toolCallId,result:NE(p.toolCallId,p.content),actionName:v||"unknown"}]}case w.RAW:return h||(h=!0,Qo("[ag-ui][legacy] Dropping RAW events: the legacy runtime protocol has no equivalent, so the provider payloads they carry do not reach the legacy stream. Reported once per stream.")),[];case w.CUSTOM:{let p=f;switch(p.name){case"Exit":i=!1;break;case"PredictState":l=p.value;break}return[{type:ot.MetaEvent,name:p.name,value:p.value}]}case w.STATE_SNAPSHOT:return m(f.snapshot),[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify(o),active:s}];case w.STATE_DELTA:{let p=f,v;try{v=as.applyPatch(o,p.delta,!0,!1).newDocument}catch(A){let x=A instanceof Error?A.message:String(A);return Qo(`[ag-ui][legacy] Failed to apply state patch:
Current state: ${JSON.stringify(o,null,2)}
Patch operations: ${JSON.stringify(p.delta,null,2)}
Error: ${x}`),[]}return m(v),[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify(o),active:s}]}case w.MESSAGES_SNAPSHOT:return c=f.messages,[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify({...o,...c?{messages:c}:{}}),active:!0}];case w.RUN_STARTED:return[];case w.RUN_FINISHED:{if(c&&(o.messages=c),Object.keys(o).length===0)return[];let p=null;if(c)try{p=PI(c)}catch(v){return[{type:ot.RunError,message:v.message}]}return[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify({...o,...p?{messages:p}:{}}),active:!1}]}case w.RUN_ERROR:{let p=f;return[{type:ot.RunError,message:p.message,code:p.code}]}case w.STEP_STARTED:return a=f.stepName,d=[],l=null,[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify(o),active:!0}];case w.STEP_FINISHED:return d=[],l=null,[{type:ot.AgentStateMessage,threadId:t,agentName:n,nodeName:a,runId:e,running:i,role:"assistant",state:JSON.stringify(o),active:!1}];default:return[]}}))};function PI(t){let e=[];for(let n of t)if(n.role==="assistant"||n.role==="user"||n.role==="system"){let r=OI(n.content);if(r){let o={id:n.id,role:n.role,content:r};e.push(o)}if(n.role==="assistant"&&n.toolCalls&&n.toolCalls.length>0)for(let o of n.toolCalls){let i;try{i=JSON.parse(o.function.arguments)}catch(a){throw Error(`Failed to parse arguments for tool call '${o.id}' (${o.function.name}): ${a.message}`)}let s={id:o.id,name:o.function.name,arguments:i,parentMessageId:n.id};e.push(s)}}else if(n.role==="tool"){let r="unknown";for(let i of t)if(i.role==="assistant"&&i.toolCalls?.length){for(let s of i.toolCalls)if(s.id===n.toolCallId){r=s.function.name;break}}let o={id:n.id,result:NE(n.toolCallId,n.content),actionExecutionId:n.toolCallId,actionName:r};e.push(o)}return e}var LI=t=>t.kind==="tool"?t.fields.toolCallId:t.fields.messageId,zI=t=>t==="tool"?"toolCallId":"messageId",Wa=(t,e,n,r,o)=>{if(r!==void 0&&r!==o)throw Error(`Cannot continue ${t} '${e}': chunk ${n} '${r}' does not match the open stream's ${n} ${o===void 0?"(absent)":`'${o}'`}.`)},Ka=(t,e)=>e.metadata===void 0?t:{...t,metadata:e.metadata},Wh=(t,e)=>{let n=Ka(t,e);return e.rawEvent===void 0?n:{...n,rawEvent:e.rawEvent}},cp=t=>new Set(Object.keys(t.shape)),DI=cp(wh),$I=cp(Eh),UI=cp(Th),qh=(t,e)=>{let n;for(let r of Object.keys(t))e.has(r)||((n??={})[r]=t[r]);return n},HI=t=>{typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(`[ag-ui][transform] ${t} Set SUPPRESS_TRANSFORMATION_WARNINGS=true to silence.`)},Yh=(t,e,n,r)=>{if(e===void 0||n||t.length===0)return;let o=t[t.length-1],i=Object.keys(e).filter(s=>Object.prototype.hasOwnProperty.call(o,s));i.length>0&&HI(`A ${r} carried ${i.map(s=>`'${s}'`).join(", ")}, which the synthesized ${String(o.type)} already describes. The synthesized value is kept and the chunk's is dropped \u2014 this stage does not judge a described field, so the producer's value cannot be substituted for its own.`),t[t.length-1]={...e,...o}},Xa=t=>e=>{let n=rr(t),r=new Map,o=c=>{let l=r.get(c);if(!l)return[];switch(r.delete(c),l.kind){case"text":{let d={type:w.TEXT_MESSAGE_END,messageId:l.fields.messageId,...l.fields.subagentRunId!==void 0&&{subagentRunId:l.fields.subagentRunId}};return n?.event("TRANSFORM","TEXT_MESSAGE_END",d,{messageId:d.messageId}),[d]}case"tool":{let d={type:w.TOOL_CALL_END,toolCallId:l.fields.toolCallId,...l.fields.subagentRunId!==void 0&&{subagentRunId:l.fields.subagentRunId}};return n?.event("TRANSFORM","TOOL_CALL_END",d,{toolCallId:d.toolCallId}),[d]}case"reasoning":{let d={type:w.REASONING_MESSAGE_END,messageId:l.fields.messageId,...l.fields.subagentRunId!==void 0&&{subagentRunId:l.fields.subagentRunId}};return n?.event("TRANSFORM","REASONING_MESSAGE_END",d,{messageId:d.messageId}),[d]}}},i=()=>[...r.keys()].flatMap(c=>o(c)),s=(c,l)=>{for(let[d,u]of r)if(u.kind===c&&LI(u)===l)return{owner:d}},a=(c,l,d,u,h)=>{if(l!==void 0){let f=s(c,l);if(f){if(d!==void 0&&d!==f.owner)throw Error(`Cannot continue ${h} '${l}': chunk subagentRunId '${d}' does not match the open stream's subagent '${f.owner??"(the parent agent)"}'.`);return f.owner}return d}if(d!==void 0)return d;if(r.get(void 0)?.kind===c)return;let m=[...r.entries()].filter(([,f])=>f.kind===c);if(m.length===1)return m[0][0];if(m.length>1)throw Error(`Ambiguous ${u}: it carries neither a ${zI(c)} nor a subagentRunId, but ${m.length} lanes have an open ${h}. Attribute the chunk to the subagent it belongs to.`)};return e.pipe(ut(c=>{switch(c.type){case w.TEXT_MESSAGE_START:case w.TEXT_MESSAGE_CONTENT:case w.TEXT_MESSAGE_END:case w.TOOL_CALL_START:case w.TOOL_CALL_ARGS:case w.TOOL_CALL_END:case w.TOOL_CALL_RESULT:case w.STATE_SNAPSHOT:case w.STATE_DELTA:case w.CUSTOM:case w.STEP_STARTED:case w.STEP_FINISHED:case w.REASONING_START:case w.REASONING_MESSAGE_START:case w.REASONING_MESSAGE_CONTENT:case w.REASONING_MESSAGE_END:case w.REASONING_END:return[...o(c.subagentRunId??void 0),c];case w.RUN_STARTED:case w.RUN_FINISHED:case w.RUN_ERROR:case w.MESSAGES_SNAPSHOT:return[...i(),c];case w.RAW:case w.ACTIVITY_SNAPSHOT:case w.ACTIVITY_DELTA:case w.REASONING_ENCRYPTED_VALUE:case w.SUBAGENT_STARTED:return[c];case w.SUBAGENT_FINISHED:case w.SUBAGENT_ERROR:{let l=c.subagentRunId;return l==null?[c]:[...o(l),c]}case w.TEXT_MESSAGE_CHUNK:{let l=c,d=qh(c,DI),u=a("text",l.messageId,l.subagentRunId??void 0,"TEXT_MESSAGE_CHUNK","text message"),h=r.get(u),m=[],f=!1,p;if(h?.kind==="text"&&(l.messageId===void 0||l.messageId===h.fields.messageId))Wa("text message",h.fields.messageId,"role",l.role,h.fields.role),Wa("text message",h.fields.messageId,"name",l.name,h.fields.name),p=h.fields;else{if(m.push(...o(u)),l.messageId===void 0)throw Error("First TEXT_MESSAGE_CHUNK must have a messageId");p={messageId:l.messageId,role:l.role===void 0?"assistant":l.role,name:l.name,subagentRunId:l.subagentRunId},r.set(u,{kind:"text",fields:p});let v=Ka({type:w.TEXT_MESSAGE_START,messageId:l.messageId,role:p.role,...l.name!==void 0&&{name:l.name},...l.subagentRunId!==void 0&&{subagentRunId:l.subagentRunId}},l);m.push(v),n?.event("TRANSFORM","TEXT_MESSAGE_START",v,{messageId:l.messageId})}if(l.delta!==void 0||l.rawEvent!==void 0){let v=l.subagentRunId===void 0?p.subagentRunId:l.subagentRunId,A=Wh({...d,type:w.TEXT_MESSAGE_CONTENT,messageId:p.messageId,delta:l.delta===void 0?"":l.delta,...v!==void 0&&{subagentRunId:v}},l);m.push(A),f=!0,n?.event("TRANSFORM","TEXT_MESSAGE_CONTENT",A,{messageId:p.messageId})}if(m.length===0&&(l.metadata!==void 0||l.rawEvent!==void 0||l.subagentRunId===null||d!==void 0)){let v=l.subagentRunId===void 0?p.subagentRunId:l.subagentRunId;m.push({...d,type:w.TEXT_MESSAGE_CONTENT,messageId:p.messageId,delta:"",...l.metadata!==void 0&&{metadata:l.metadata},...l.rawEvent!==void 0&&{rawEvent:l.rawEvent},...v!==void 0&&{subagentRunId:v}}),f=!0}return Yh(m,d,f,"TEXT_MESSAGE_CHUNK"),m}case w.TOOL_CALL_CHUNK:{let l=c,d=qh(c,$I),u=a("tool",l.toolCallId,l.subagentRunId??void 0,"TOOL_CALL_CHUNK","tool call"),h=r.get(u),m=[],f=!1,p;if(h?.kind==="tool"&&(l.toolCallId===void 0||l.toolCallId===h.fields.toolCallId))Wa("tool call",h.fields.toolCallId,"toolCallName",l.toolCallName,h.fields.toolCallName),Wa("tool call",h.fields.toolCallId,"parentMessageId",l.parentMessageId,h.fields.parentMessageId),p=h.fields;else{if(m.push(...o(u)),l.toolCallId===void 0)throw Error("First TOOL_CALL_CHUNK must have a toolCallId");if(l.toolCallName===void 0)throw Error("First TOOL_CALL_CHUNK must have a toolCallName");p={toolCallId:l.toolCallId,toolCallName:l.toolCallName,parentMessageId:l.parentMessageId,subagentRunId:l.subagentRunId},r.set(u,{kind:"tool",fields:p});let v=Ka({type:w.TOOL_CALL_START,toolCallId:l.toolCallId,toolCallName:l.toolCallName,...l.parentMessageId!==void 0&&{parentMessageId:l.parentMessageId},...l.subagentRunId!==void 0&&{subagentRunId:l.subagentRunId}},l);m.push(v),n?.event("TRANSFORM","TOOL_CALL_START",v,{toolCallId:l.toolCallId,toolCallName:l.toolCallName})}if(l.delta!==void 0||l.rawEvent!==void 0){let v=l.subagentRunId===void 0?p.subagentRunId:l.subagentRunId,A=Wh({...d,type:w.TOOL_CALL_ARGS,toolCallId:p.toolCallId,delta:l.delta===void 0?"":l.delta,...v!==void 0&&{subagentRunId:v}},l);m.push(A),f=!0,n?.event("TRANSFORM","TOOL_CALL_ARGS",A,{toolCallId:p.toolCallId})}if(m.length===0&&(l.metadata!==void 0||l.rawEvent!==void 0||l.subagentRunId===null||d!==void 0)){let v=l.subagentRunId===void 0?p.subagentRunId:l.subagentRunId;m.push({...d,type:w.TOOL_CALL_ARGS,toolCallId:p.toolCallId,delta:"",...l.metadata!==void 0&&{metadata:l.metadata},...l.rawEvent!==void 0&&{rawEvent:l.rawEvent},...v!==void 0&&{subagentRunId:v}}),f=!0}return Yh(m,d,f,"TOOL_CALL_CHUNK"),m}case w.REASONING_MESSAGE_CHUNK:{let l=c,d=qh(c,UI),u=a("reasoning",l.messageId,l.subagentRunId??void 0,"REASONING_MESSAGE_CHUNK","reasoning message"),h=r.get(u),m=[],f=!1,p;if(h?.kind==="reasoning"&&(l.messageId===void 0||l.messageId===h.fields.messageId))p=h.fields;else{if(m.push(...o(u)),l.messageId===void 0)throw Error("First REASONING_MESSAGE_CHUNK must have a messageId");p={messageId:l.messageId,subagentRunId:l.subagentRunId},r.set(u,{kind:"reasoning",fields:p});let v=Ka({type:w.REASONING_MESSAGE_START,messageId:l.messageId,role:"reasoning",...l.subagentRunId!==void 0&&{subagentRunId:l.subagentRunId}},l);m.push(v),n?.event("TRANSFORM","REASONING_MESSAGE_START",v,{messageId:l.messageId})}if(l.delta!==void 0||l.rawEvent!==void 0){let v=l.subagentRunId===void 0?p.subagentRunId:l.subagentRunId,A=Wh({...d,type:w.REASONING_MESSAGE_CONTENT,messageId:p.messageId,delta:l.delta===void 0?"":l.delta,...v!==void 0&&{subagentRunId:v}},l);m.push(A),f=!0,n?.event("TRANSFORM","REASONING_MESSAGE_CONTENT",A,{messageId:p.messageId})}if(m.length===0&&(l.metadata!==void 0||l.rawEvent!==void 0||l.subagentRunId===null||d!==void 0)){let v=l.subagentRunId===void 0?p.subagentRunId:l.subagentRunId;m.push({...d,type:w.REASONING_MESSAGE_CONTENT,messageId:p.messageId,delta:"",...l.metadata!==void 0&&{metadata:l.metadata},...l.rawEvent!==void 0&&{rawEvent:l.rawEvent},...v!==void 0&&{subagentRunId:v}}),f=!0}return Yh(m,d,f,"REASONING_MESSAGE_CHUNK"),m}}return c.type,[c]}),Bn(()=>{i()}))},FI=1e6;function ni(t){if(t===void 0)return FI;if(t===1/0||Number.isSafeInteger(t)&&t>0)return t;throw new te(`Invalid enforcement entry budget ${String(t)}: expected a positive integer, or Infinity to disable it.`)}var GI=class extends te{constructor(t,e){super(`Enforcement limit exceeded at '${e||"(root)"}': the payload has more than ${t} entries to validate. If it is legitimate, raise or disable the limit (maxEnforcedEntries on the agent, or maxEntries in the enforcement options).`),this.name="AGUIEnforcementLimitError",this.limit=t,this.path=e}},Kr=Symbol("agui.strip.drop");function Kh(t,e,n){if(t.used+=e,t.used>t.max)throw new GI(t.max,n)}function ei(t){let e=t;for(;;){if(e instanceof Ks||e instanceof mh||e instanceof gh||e instanceof yh||e instanceof vh){e=e.unwrap();continue}if(e instanceof bh){e=e.def.in;continue}if(e instanceof Ny){e=e.def.getter();continue}return e}}function BI(t){let e=t.def;return typeof e?.discriminator=="string"?e.discriminator:void 0}function OE(t){let e=t,n=Array.isArray(e.def?.values)?e.def.values:e.values?Array.from(e.values):void 0;return n&&n.length===1?n[0]:e.value}function jI(t){let e=ei(t);return e instanceof fh?OE(e):void 0}function Xr(t,e,n,r,o){let i=ei(e);if(i instanceof Zr){if(typeof t!="object"||!t||Array.isArray(t))return t;let s=i.shape,a=t,c={},l=i.meta()?.specOpen===!0,d=Object.keys(a);Kh(o,d.length,n);for(let u of d){let h=Object.prototype.hasOwnProperty.call(s,u)?s[u]:void 0;if(h===void 0){if(l){c[u]=a[u];continue}r.push(`${n}/${u}`);continue}let m=r.length,f=Xr(a[u],h,`${n}/${u}`,r,o);if(f===Kr){if(r.length=m,h.safeParse(void 0).success){r.push(`${n}/${u}`);continue}return Kr}c[u]=f}return c}if(i instanceof qs){if(!Array.isArray(t))return t;Kh(o,t.length,n);let s=i.element,a=[];return t.forEach((c,l)=>{let d=r.length,u=Xr(c,s,`${n}/${l}`,r,o);if(u===Kr){r.length=d,r.push(`${n}/${l}`);return}a.push(u)}),a}if(i instanceof Iy){if(typeof t!="object"||!t||Array.isArray(t))return t;let s=i.def.valueType,a=t,c={},l=Object.keys(a);Kh(o,l.length,n);for(let d of l){let u=r.length,h=Xr(a[d],s,`${n}/${d}`,r,o);if(h===Kr){r.length=u,r.push(`${n}/${d}`);continue}c[d]=h}return c}if(i instanceof Ys){let s=i.options,a=BI(i);if(a!==void 0){if(typeof t!="object"||!t||Array.isArray(t))return t;let d=Object.prototype.hasOwnProperty.call(t,a)?t[a]:void 0;if(typeof d!="string")return{...t,[a]:d};for(let u of s){let h=ei(u);if(!(h instanceof Zr))continue;let m=h.shape;if(jI(m[a])===d)return Xr(t,u,n,r,o)}return Kr}let c=s.filter(d=>ei(d)instanceof Zr),l=typeof t=="object"&&!!t&&!Array.isArray(t);if(c.length>1&&l)return t;for(let d of s){let u=ei(d);if(u instanceof qs&&Array.isArray(t)||u instanceof Zr&&l)return Xr(t,d,n,r,o)}return t}return t}function ME(t,e,n){let r=[],o=Xr(t,e,"",r,{used:0,max:ni(n?.maxEntries)});if(o===Kr)throw Error("Internal error: the stripper found the whole value unrecognisable, which the schemas are not supposed to allow \u2014 schema/stripper mismatch.");return{value:o,stripped:r}}var VI=new Set(Object.values(w));function ZI(t){return VI.has(t.type)}var WI=new Map(_h.options.map(t=>{let e=t.shape;return[String(OE(e.type)),t]})),qI=()=>typeof process<"u"&&process.env!==void 0&&!!process.env.SUPPRESS_TRANSFORMATION_WARNINGS;function ip(t){qI()||console.warn(`[ag-ui][enforce] ${t}`)}var Xh=(t,e)=>{let n=ni(e?.maxEntries);return r=>{let o=rr(t);return r.pipe(ut(i=>{if(!ZI(i)){ip(`Dropping unrecognised event '${String(i.type)}': no middleware translated it and the protocol does not describe it.`);let l={type:i.type};return o?.event("ENFORCE","Unrecognised event dropped:",l,l),mn}let s=WI.get(i.type);if(s===void 0)throw Error(`No validator for recognised event type '${String(i.type)}'`);let{value:a,stripped:c}=ME(i,s,{maxEntries:n});for(let l of c)ip(`Removed unrecognised material at '${l}' on ${String(i.type)}. Nothing handled it; see the repo-root DEPRECATIONS.md if it is a retired shape.`);return we(s.parse(a))}))}};function YI(t,e){let n=ni(e?.maxEntries),{value:r,stripped:o}=ME(hu(t,"RunAgentInput"),Js,{maxEntries:n});for(let i of o)ip(`Removed unrecognised material at '${i}' from the outgoing input.`);return Js.parse(r)}var ri=class{runNext(t,e){return e.run(t).pipe(Xa(!1))}runNextWithState(t,e){let n=se(t.messages||[]),r=se(t.state===void 0?{}:t.state),o=new ms;return CE(t,o,e,[]).subscribe({next:i=>{i.messages!==void 0&&(n=i.messages),i.state!==void 0&&(r=i.state)},error:()=>{}}),this.runNext(t,e).pipe(Au(async i=>(o.next(i),await new Promise(s=>setTimeout(s,0)),{event:i,messages:se(n),state:se(r)})))}},KI=class extends ri{constructor(t){super(),this.fn=t}run(t,e){return this.fn(t,e)}};function XI(t){return t.startsWith("image/")?"image":t.startsWith("audio/")?"audio":t.startsWith("video/")?"video":"document"}function JI(t){return typeof t=="object"&&!!t&&"type"in t&&t.type==="binary"&&"mimeType"in t&&typeof t.mimeType=="string"}function QI(t){let e=XI(t.mimeType);return t.data?{type:e,source:{type:"data",value:t.data,mimeType:t.mimeType},...t.filename?{metadata:{filename:t.filename}}:{}}:t.url?{type:e,source:{type:"url",value:t.url,mimeType:t.mimeType},...t.filename?{metadata:{filename:t.filename}}:{}}:((typeof process>"u"||process.env===void 0||!process.env.SUPPRESS_TRANSFORMATION_WARNINGS)&&console.warn(`[ag-ui][compat] A binary content part carries only an id ('${t.id??""}') and cannot be converted to a modern media part; a 1.0 peer will not accept it. Provide data or a url. See the repo-root DEPRECATIONS.md.`),t)}function eC(t,e,n){if(typeof t!="object"||!t||!("type"in t)||t.type!==e.type||!("source"in t))return!1;let r=t.source;return typeof r!="object"||!r||!("type"in r)||r.type!==e.source.type||!("value"in r)||r.value!==e.source.value||!("mimeType"in r)||r.mimeType!==e.source.mimeType?!1:!n||"metadata"in t&&typeof t.metadata=="object"&&t.metadata!==null&&"filename"in t.metadata&&t.metadata.filename===n}function mE(t){let e=t.content;if(!Array.isArray(e))return t;let n=e.flatMap(r=>{if(JI(r)){let o=QI(r);return o.type!=="binary"&&e.some(i=>eC(i,o,r.filename))?[]:[o]}return[r]});return{...t,content:n}}var Jh="THINKING_START",Qh="THINKING_END",gE="THINKING_TEXT_MESSAGE_START",ep="THINKING_TEXT_MESSAGE_CONTENT",tp="THINKING_TEXT_MESSAGE_END";function dp(t){return typeof t=="object"&&!!t&&!Array.isArray(t)}var xn={event:["rawEvent","subagentRunId"],[w.RUN_STARTED]:["parentRunId","input"],[w.RUN_FINISHED]:["result","outcome"],[w.RUN_ERROR]:["usage"],[w.SUBAGENT_FINISHED]:["result"],[w.TOOL_CALL_START]:["parentMessageId"],[w.TOOL_CALL_CHUNK]:["parentMessageId"],[w.TOOL_CALL_RESULT]:["role"],"RUN_FINISHED.outcome":["pendingToolCallIds"],"RUN_FINISHED.usage[]":["provider","reasoningTokens","cachedInputTokens","cacheWriteInputTokens"],RunAgentInput:["forwardedProps"],Tool:["parameters"],ResumeEntry:["payload"],"input content":["metadata"]},tC=new Map(Object.entries(xn).filter(([t])=>Object.values(w).includes(t))),nC=t=>Qa(t,"an absent field");function En(t,e,n,r){if(!dp(t))return t;let o;for(let i of e)t[i]===null&&(r(n===void 0?`${i}: null`:`${n}.${i}: null`),o??={...t},delete o[i]);return o??t}function ti(t,e,n){if(!dp(t)||!Array.isArray(t[e]))return t;let r=t[e],o=r.map(n);return o.some((i,s)=>i!==r[s])?{...t,[e]:o}:t}function PE(t,e){return ti(t,"content",n=>{if(!dp(n))return n;switch(n.type){case"image":case"audio":case"video":case"document":return En(n,xn["input content"],`${n.type} input content`,e);default:return n}})}function rC(t,e=nC){let n=En(t,xn.RunAgentInput,"RunAgentInput",e);return n=ti(n,"tools",r=>En(r,xn.Tool,"Tool",e)),n=ti(n,"resume",r=>En(r,xn.ResumeEntry,"ResumeEntry",e)),ti(n,"messages",r=>PE(r,e))}var sp=class extends ri{constructor(...t){super(...t),this.currentReasoningId=null,this.currentMessageId=null,this.nullsNoticedThisRun=new Set,this.noticeNullOncePerRun=e=>{this.nullsNoticedThisRun.has(e)||(this.nullsNoticedThisRun.add(e),Qa(e,"an absent field"))}}warn(t,e){Qa(t,e)}mintedContinuationId(t,e){if(e!==null)return e;let n=Me();return this.warnAside(`Minting a messageId ('${n}') for ${t}: no THINKING opener preceded it, so there was no id to continue. The id is this client's invention, not the producer's, and verification will reject the translated event for naming something nothing opened.`),n}warnAside(t){typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(`[ag-ui][compat] ${t} Set SUPPRESS_TRANSFORMATION_WARNINGS=true to silence.`)}run(t,e){return this.currentReasoningId=null,this.currentMessageId=null,this.nullsNoticedThisRun.clear(),t.messages=t.messages.map(mE),e.run(t).pipe(jt(n=>this.transformEvent(n)))}transformEvent(t){let e=this.noticeNullOncePerRun;t.type===w.RUN_STARTED&&this.nullsNoticedThisRun.clear(),t=En(t,xn.event,void 0,e);let n=tC.get(t.type);switch(n&&(t=En(t,n,t.type,e)),t.type){case Jh:{this.currentReasoningId=Me();let{title:r,...o}=t;return this.warn(Jh,w.REASONING_START),r!==void 0&&this.warnAside(`Dropping ${Jh}.title ${JSON.stringify(r)}: ${w.REASONING_START} has no title field, so the span's label cannot be carried and nothing downstream can recover it.`),{...o,type:w.REASONING_START,messageId:this.currentReasoningId}}case gE:return this.currentMessageId=Me(),this.warn(gE,w.REASONING_MESSAGE_START),{...t,type:w.REASONING_MESSAGE_START,messageId:this.currentMessageId,role:"reasoning"};case ep:{let{delta:r,...o}=t;return this.warn(ep,w.REASONING_MESSAGE_CONTENT),{...o,type:w.REASONING_MESSAGE_CONTENT,messageId:this.mintedContinuationId(ep,this.currentMessageId),delta:r}}case tp:{let r=this.mintedContinuationId(tp,this.currentMessageId);return this.currentMessageId=null,this.warn(tp,w.REASONING_MESSAGE_END),{...t,type:w.REASONING_MESSAGE_END,messageId:r}}case Qh:{let r=this.mintedContinuationId(Qh,this.currentReasoningId);return this.currentReasoningId=null,this.warn(Qh,w.REASONING_END),{...t,type:w.REASONING_END,messageId:r}}case w.RUN_FINISHED:{let r=t,o=En(r.outcome,xn["RUN_FINISHED.outcome"],"RUN_FINISHED.outcome",e);return ti(o===r.outcome?r:{...r,outcome:o},"usage",i=>En(i,xn["RUN_FINISHED.usage[]"],"RUN_FINISHED.usage[]",e))}case w.MESSAGES_SNAPSHOT:{let r=t;return Array.isArray(r.messages)?{...r,messages:r.messages.map(o=>this.upgradeInboundMessage(o))}:t}case w.RUN_STARTED:{let r=rC(t.input,e),o=r===t.input?t:{...t,input:r},i=o;return!i.input||!Array.isArray(i.input.messages)?o:{...i,input:{...i.input,messages:i.input.messages.map(s=>this.upgradeInboundMessage(s))}}}default:return t}}upgradeInboundMessage(t){t=PE(t,this.noticeNullOncePerRun);let e=t.content;return!Array.isArray(e)||!e.some(n=>typeof n=="object"&&!!n&&n.type==="binary")?t:(this.warn("binary input content","the modern media content parts"),mE(t))}},oC=()=>t=>Gn(()=>{let e=new sp;return t.pipe(jt(n=>e.transformEvent(n)))});function iC(t,e=new Date){return t.expiresAt===void 0?!1:new Date(t.expiresAt)<=e}function up(t,e){let n=new Set(t.map(s=>s.id)),r=new Set(Object.keys(e)),o=[...n].filter(s=>!r.has(s));if(o.length>0)throw Error(`buildResumeArray: missing responses for open interrupts: ${o.join(", ")}`);let i=[...r].filter(s=>!n.has(s));if(i.length>0)throw Error(`buildResumeArray: responses reference unknown interrupt ids: ${i.join(", ")}`);return t.map(s=>{let a=e[s.id],c={interruptId:s.id,status:a.status};return a.status==="resolved"&&a.payload!==void 0&&(c.payload=a.payload),a.metadata!==void 0&&(c.metadata=a.metadata),c})}function LE(){return typeof process<"u"&&process.env!==void 0&&!!process.env.SUPPRESS_TRANSFORMATION_WARNINGS}function sC(t){LE()||console.warn(`[ag-ui][compat] Flattening message content for a <=0.0.39 peer DROPS non-text parts (${t.join(", ")}). The peer cannot receive them; upgrade it to keep media content. See the repo-root DEPRECATIONS.md.`)}function aC(t){LE()||console.warn(`[ag-ui][compat] Not flattening message content for a <=0.0.39 peer: ${t} content part(s) claim type "text" but carry a malformed 'text' value. That is a defect in the message, not media the peer cannot represent, and a downgrade must not repair it \u2014 the content is passed on unchanged so the outgoing enforcement boundary reports it. See the repo-root DEPRECATIONS.md.`)}function lC(t){let e=t.content;if(Array.isArray(e)){let n=a=>typeof a=="object"&&!!a&&"type"in a&&a.type==="text",r=a=>n(a)&&typeof a.text=="string",o=e.filter(a=>n(a)&&!r(a));if(o.length>0)return aC(o.length),t;let i=e.filter(a=>!r(a)).map(a=>typeof a=="object"&&a&&"type"in a?String(a.type):typeof a);i.length>0&&sC(i);let s=e.filter(r).map(a=>a.text).join("");return{...t,content:s}}return typeof e=="string"?t:e===void 0?{...t,content:""}:t}var cC=class extends ri{run(t,e){let{parentRunId:n,...r}=t,o={...r,messages:r.messages.map(lC)};return this.runNext(o,e)}},vE="THINKING_START",bE="THINKING_END",yE="THINKING_TEXT_MESSAGE_START",wE="THINKING_TEXT_MESSAGE_CONTENT",EE="THINKING_TEXT_MESSAGE_END",dC=class extends ri{constructor(...t){super(...t),this.currentReasoningId=null,this.currentMessageId=null}warnAboutTransformation(t,e){typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(`AG-UI is converting ${t} to ${e}. To remove this warning, upgrade your AG-UI integration package (e.g. @ag-ui/langgraph). To surpress it, set SUPPRESS_TRANSFORMATION_WARNINGS=true in your .env file.`)}run(t,e){return this.currentReasoningId=null,this.currentMessageId=null,this.runNext(t,e).pipe(jt(n=>this.transformEvent(n)))}transformEvent(t){switch(t.type){case vE:{this.currentReasoningId=Me();let{title:e,...n}=t;return this.warnAboutTransformation(vE,w.REASONING_START),{...n,type:w.REASONING_START,messageId:this.currentReasoningId}}case yE:return this.currentMessageId=Me(),this.warnAboutTransformation(yE,w.REASONING_MESSAGE_START),{...t,type:w.REASONING_MESSAGE_START,messageId:this.currentMessageId,role:"reasoning"};case wE:{let{delta:e,...n}=t;return this.warnAboutTransformation(wE,w.REASONING_MESSAGE_CONTENT),{...n,type:w.REASONING_MESSAGE_CONTENT,messageId:this.currentMessageId??Me(),delta:e}}case EE:{let e=this.currentMessageId??Me();return this.warnAboutTransformation(EE,w.REASONING_MESSAGE_END),{...t,type:w.REASONING_MESSAGE_END,messageId:e}}case bE:{let e=this.currentReasoningId??Me();return this.warnAboutTransformation(bE,w.REASONING_END),{...t,type:w.REASONING_END,messageId:e}}default:return t}}},xE="SUBAGENT_STARTED",TE="SUBAGENT_FINISHED",_E="SUBAGENT_ERROR";function Ja(t){if(t&&typeof t=="object"&&"subagentRunId"in t){let{subagentRunId:e,...n}=t;return n}return t}function SE(t){return t.map(e=>Ja(e))}var uC=class extends ri{warnDroppedLifecycleEvent(t){typeof process<"u"&&process.env!==void 0&&process.env.SUPPRESS_TRANSFORMATION_WARNINGS||console.warn(`AG-UI is dropping ${t} because the target agent predates subagent support. To remove this warning, upgrade your AG-UI integration package. To suppress it, set SUPPRESS_TRANSFORMATION_WARNINGS=true in your .env file.`)}run(t,e){let n={...t,messages:(t.messages??[]).map(r=>Ja(r))};return this.runNext(n,e).pipe(Ns(r=>{let o=r.type;(o===xE||o===TE||o===_E)&&this.warnDroppedLifecycleEvent(o)}),ku(r=>{let o=r.type;return o!==xE&&o!==TE&&o!==_E}),jt(r=>{let o=Ja(r);if(o.type===w.MESSAGES_SNAPSHOT){let i=o;if(Array.isArray(i.messages))return{...i,messages:SE(i.messages)}}if(o.type===w.RUN_FINISHED){let i=o;if(i.outcome&&Array.isArray(i.outcome.interrupts))return{...i,outcome:{...i.outcome,interrupts:i.outcome.interrupts.map(s=>Ja(s))}}}if(o.type===w.RUN_STARTED){let i=o;if(i.input&&Array.isArray(i.input.messages))return{...i,input:{...i.input,messages:SE(i.input.messages)}}}return o}))}},qa="1.0.5",kE=!1,AE=new WeakSet,hC=(t,e)=>/^\d+\.\d+$/.test(t)?er(t,e)>0?"newer":"not-newer":"uninterpretable",RE=t=>{let e=t.protocolVersion;if(!(e===void 0||e===$n))switch(hC(e,$n)){case"uninterpretable":console.warn(`[ag-ui] The producer declared protocol version '${e}', which this client cannot interpret.`);return;case"newer":console.warn(`[ag-ui] The producer speaks protocol ${e}; this client speaks ${$n}. Unrecognised material will be stripped with warnings.`);return;case"not-newer":return}},hp=class zE{resolvePeerCeiling(e){if(this.resolvingPeerCeiling)return qa;let n=Object.getOwnPropertyDescriptor(this,"maxVersion"),r=Object.getOwnPropertyDescriptor(this,"maxProtocolVersion"),o=Object.getPrototypeOf(this);for(;o&&o!==zE.prototype;)n??=Object.getOwnPropertyDescriptor(o,"maxVersion"),r??=Object.getOwnPropertyDescriptor(o,"maxProtocolVersion"),o=Object.getPrototypeOf(o);if(e==="maxVersion"&&n)return qa;let i=e==="maxProtocolVersion"?n:r;if(!i)return qa;this.resolvingPeerCeiling=!0;try{return i.get?i.get.call(this):i.value}finally{this.resolvingPeerCeiling=!1}}get maxProtocolVersion(){return this.resolvePeerCeiling("maxProtocolVersion")}get maxVersion(){return!this.resolvingPeerCeiling&&!kE&&(kE=!0,console.warn("[ag-ui] AbstractAgent.maxVersion is deprecated \u2014 use maxProtocolVersion. Same value; the new name says whose version it is and that it is a ceiling.")),this.resolvePeerCeiling("maxVersion")}get debug(){return this._debug}set debug(e){this._debug=Ya(e),this._debugLogger=Vh(this._debug)}get threadId(){return this._threadId??=fn()}set threadId(e){this._threadId=e}get maxEnforcedEntries(){return this._maxEnforcedEntries}set maxEnforcedEntries(e){this._maxEnforcedEntries=ni(e)}get debugLogger(){return this._debugLogger}set debugLogger(e){typeof e=="boolean"?this._debugLogger=e?Vh(Ya(!0)):void 0:this._debugLogger=e}resolvedCeilingDuringConstruction(){let e=this.maxProtocolVersion;if(typeof e!="string"||!jh(e))throw new te(`maxProtocolVersion resolved to ${JSON.stringify(e)} during construction, which is not a version this client can compare. A ceiling read from an instance field is not available yet \u2014 return a literal from the getter.`);return e}constructor({agentId:e,description:n,threadId:r,initialMessages:o,initialState:i,debug:s,maxEnforcedEntries:a}={}){this.subscribers=[],this.isRunning=!1,this.pendingInterrupts=[],this.middlewares=[],this.resolvingPeerCeiling=!1,this.agentId=e,this.description=n??"",this._threadId=r,this.messages=se(o??[]),this.state=se(i??{}),this._debug=Ya(s),this._debugLogger=Vh(this._debug),this._maxEnforcedEntries=ni(a);let c=this.resolvedCeilingDuringConstruction();er(c,"0.0.39")<=0&&this.middlewares.unshift(new cC),er(c,"0.0.45")<=0&&this.middlewares.unshift(new dC),er(c,"0.0.57")<=0&&this.middlewares.unshift(new uC)}subscribe(e){return this.subscribers.push(e),{unsubscribe:()=>{this.subscribers=this.subscribers.filter(n=>n!==e)}}}use(...e){let n=e.map(r=>typeof r=="function"?new KI(r):r);return this.middlewares.push(...n),this}async runAgent(e,n){try{this.isRunning=!0,this.agentId=this.agentId??fn();let r=this.prepareRunAgentInput(e);this.debugLogger?.lifecycle("LIFECYCLE","Run started:",{agentId:this.agentId,threadId:this.threadId});let o,i=new Set(this.messages.map(l=>l.id)),s=[{onRunStartedEvent:({event:l})=>RE(l),onRunFinishedEvent:l=>{l.outcome==="success"&&(o=l.result)}},...this.subscribers,n??{}];AE.add(r),await this.onInitialize(r,s),this.activeRunDetach$=new Bt;let a;this.activeRunCompletionPromise=new Promise(l=>{a=l}),await Is(fs(()=>[...this.middlewares,new sp].reduceRight((l,d)=>({run:u=>d.run(u,l),get messages(){return l.messages},get state(){return l.state}}),this).run(r),Xh(this.debugLogger,{maxEntries:this.maxEnforcedEntries}),Xa(this.debugLogger),Zh(this.debugLogger),l=>l.pipe(Cs(this.activeRunDetach$)),l=>this.applyBeforeSourceError(r,l,s),Hr(l=>(this.debugLogger?.lifecycle("LIFECYCLE","Run errored:",{agentId:this.agentId,error:l instanceof Error?l.message:String(l)}),this.isRunning=!1,this.onError(r,l,s))),Bn(()=>{this.debugLogger?.lifecycle("LIFECYCLE","Run finished:",{agentId:this.agentId,threadId:this.threadId}),this.isRunning=!1,this.onFinalize(r,s),a?.(),a=void 0,this.activeRunCompletionPromise=void 0,this.activeRunDetach$=void 0}))(we(null)));let c=se(this.messages).filter(l=>!i.has(l.id));return{result:o,newMessages:c}}finally{this.isRunning=!1}}connect(e){throw new pu}async connectAgent(e,n){try{this.isRunning=!0,this.agentId=this.agentId??fn();let r=this.prepareRunAgentInput(e),o,i=new Set(this.messages.map(l=>l.id)),s=[{onRunStartedEvent:({event:l})=>RE(l),onRunFinishedEvent:l=>{l.outcome==="success"&&(o=l.result)}},...this.subscribers,n??{}];await this.onInitialize(r,s),this.activeRunDetach$=new Bt;let a;this.activeRunCompletionPromise=new Promise(l=>{a=l}),await Is(fs(()=>Gn(()=>this.connect(r)),l=>Xh(this.debugLogger,{maxEntries:this.maxEnforcedEntries})(oC()(l)),Xa(this.debugLogger),Zh(this.debugLogger),l=>l.pipe(Cs(this.activeRunDetach$)),l=>this.applyBeforeSourceError(r,l,s),Hr(l=>(this.isRunning=!1,l instanceof pu?mn:this.onError(r,l,s))),Bn(()=>{this.isRunning=!1,this.onFinalize(r,s),a?.(),a=void 0,this.activeRunCompletionPromise=void 0,this.activeRunDetach$=void 0}))(we(null)),{defaultValue:void 0});let c=se(this.messages).filter(l=>!i.has(l.id));return{result:o,newMessages:c}}finally{this.isRunning=!1}}abortRun(){}async detachActiveRun(){if(!this.activeRunDetach$)return;let e=this.activeRunCompletionPromise??Promise.resolve();this.activeRunDetach$.next(),this.activeRunDetach$?.complete(),await e}applyBeforeSourceError(e,n,r){return Gn(()=>{let o,i=n.pipe(Hr(s=>(o={error:s},mn)));return this.processApplyEvents(e,this.apply(e,i,r),r).pipe(Ru(Gn(()=>{let s=o;return s?Y(()=>s.error):mn})))})}apply(e,n,r,o){return CE(e,n,this,r,this.debugLogger,o)}processApplyEvents(e,n,r){return n.pipe(Ns(o=>{o.messages&&(this.messages=o.messages,r.forEach(i=>{i.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this,input:e})})),o.state!==void 0&&(this.state=o.state,r.forEach(i=>{i.onStateChanged?.({state:this.state,messages:this.messages,agent:this,input:e})}))}))}prepareRunAgentInput(e){let n=se(this.messages);for(let o of n)o.subagentRunId===null&&delete o.subagentRunId;let r=op(n.filter(o=>o.role!=="activity"));return{threadId:this.threadId,runId:e?.runId||fn(),...er(this.maxProtocolVersion,qa)>=0&&{protocolVersion:$n},tools:se(e?.tools??[]),context:se(e?.context??[]),forwardedProps:se(e?.forwardedProps??{}),state:se(this.state),messages:r,...e?.resume===void 0?{}:{resume:se(e.resume)}}}async onInitialize(e,n){if(AE.has(e)&&this.pendingInterrupts.length>0){let o=new Set((e.resume??[]).map(s=>s.interruptId)),i=this.pendingInterrupts.map(s=>s.id).filter(s=>!o.has(s));if(i.length>0)throw new te(`Thread has ${i.length} pending interrupt(s) not addressed by resume: ${i.join(", ")}`);for(let s of this.pendingInterrupts)if(iC(s)&&(e.resume??[]).find(a=>a.interruptId===s.id)?.status!=="cancelled")throw new te(`Interrupt ${s.id} expired at ${s.expiresAt} and can no longer be answered. Cancel it to continue the thread.`)}let r=await pe(n,this.messages,this.state,(o,i,s)=>o.onRunInitialized?.({messages:i,state:s,agent:this,input:e}));if(r.messages!==void 0||r.state!==void 0){if(r.messages){this.messages=r.messages;for(let o of r.messages)o.subagentRunId===null&&delete o.subagentRunId;e.messages=op(r.messages.filter(o=>o.role!=="activity")),n.forEach(o=>{o.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this,input:e})})}r.state!==void 0&&(this.state=r.state,e.state=r.state,n.forEach(o=>{o.onStateChanged?.({state:this.state,messages:this.messages,agent:this,input:e})}))}}onError(e,n,r){return on(pe(r,this.messages,this.state,(o,i,s)=>o.onRunFailed?.({error:n,messages:i,state:s,agent:this,input:e}))).pipe(jt(o=>{let i=o;if((i.messages!==void 0||i.state!==void 0)&&(i.messages!==void 0&&(this.messages=i.messages,r.forEach(s=>{s.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this,input:e})})),i.state!==void 0&&(this.state=i.state,r.forEach(s=>{s.onStateChanged?.({state:this.state,messages:this.messages,agent:this,input:e})}))),i.stopPropagation!==!0){let s=String(n);if(!(n.name==="AbortError"||n.message==="Fetch is aborted"||n.message==="signal is aborted without reason"||n.message==="component unmounted"||s==="component unmounted"))throw console.error("Agent execution failed:",n),n}return{}}))}async onFinalize(e,n){let r=await pe(n,this.messages,this.state,(o,i,s)=>o.onRunFinalized?.({messages:i,state:s,agent:this,input:e}));(r.messages!==void 0||r.state!==void 0)&&(r.messages!==void 0&&(this.messages=r.messages,n.forEach(o=>{o.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this,input:e})})),r.state!==void 0&&(this.state=r.state,n.forEach(o=>{o.onStateChanged?.({state:this.state,messages:this.messages,agent:this,input:e})})))}clone(){let e=Object.create(Object.getPrototypeOf(this));return e.agentId=this.agentId,e.description=this.description,e.threadId=this.threadId,e.messages=se(this.messages),e.state=se(this.state),e._debug=this._debug,e._debugLogger=this._debugLogger,e._maxEnforcedEntries=this._maxEnforcedEntries,e.isRunning=this.isRunning,e.subscribers=[...this.subscribers],e.middlewares=[...this.middlewares],e.pendingInterrupts=se(this.pendingInterrupts),e.resolvingPeerCeiling=!1,e}addMessage(e){this.messages.push(e),(async()=>{for(let n of this.subscribers)await n.onNewMessage?.({message:e,messages:this.messages,state:this.state,agent:this});if(e.role==="assistant"&&e.toolCalls)for(let n of e.toolCalls)for(let r of this.subscribers)await r.onNewToolCall?.({toolCall:n,messages:this.messages,state:this.state,agent:this});for(let n of this.subscribers)await n.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this})})()}addMessages(e){this.messages.push(...e),(async()=>{for(let n of e){for(let r of this.subscribers)await r.onNewMessage?.({message:n,messages:this.messages,state:this.state,agent:this});if(n.role==="assistant"&&n.toolCalls)for(let r of n.toolCalls)for(let o of this.subscribers)await o.onNewToolCall?.({toolCall:r,messages:this.messages,state:this.state,agent:this})}for(let n of this.subscribers)await n.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this})})()}setMessages(e){this.messages=se(e),(async()=>{for(let n of this.subscribers)await n.onMessagesChanged?.({messages:this.messages,state:this.state,agent:this})})()}setState(e){this.state=se(e),(async()=>{for(let n of this.subscribers)await n.onStateChanged?.({messages:this.messages,state:this.state,agent:this})})()}legacy_to_be_removed_runAgentBridged(e){this.agentId=this.agentId??fn();let n=this.prepareRunAgentInput(e);return[...this.middlewares,new sp].reduceRight((r,o)=>({run:i=>o.run(i,r),get messages(){return r.messages},get state(){return r.state}}),this).run(n).pipe(Xh(this.debugLogger,{maxEntries:this.maxEnforcedEntries}),Xa(this.debugLogger),Zh(this.debugLogger),MI(this.threadId,n.runId,this.agentId),r=>r.pipe(jt(o=>(this.debugLogger?.event("LEGACY","Event:",o,{type:o.type}),o))))}};function pC(t){if(!Array.isArray(t.messages))return t;let e=!1,n=t.messages.map(r=>{if(r.subagentRunId===null){e=!0;let o={...r};return delete o.subagentRunId,o}return r});return e?{...t,messages:n}:t}var DE=class extends hp{requestInit(t){return{method:"POST",headers:{...this.headers,"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify(pC(t)),signal:this.abortController.signal}}runAgent(t,e){return this.abortController=t?.abortController??new AbortController,super.runAgent(t,e)}abortRun(){this.abortController.abort(),super.abortRun()}constructor(t){super(t),this.abortController=new AbortController,this.url=t.url,this.headers=se(t.headers??{}),this.fetch=t.fetch??((e,n)=>fetch(e,n))}run(t){return lp(ap(()=>this.fetch(this.url,this.requestInit(YI(t,{maxEntries:this.maxEnforcedEntries})))),this.debugLogger)}clone(){let t=super.clone();t.url=this.url,t.headers=se(this.headers??{}),t.fetch=this.fetch;let e=new AbortController,n=this.abortController.signal;return n.aborted&&e.abort(n.reason),t.abortController=e,t}};rt(Br());function st(t,e){return fC(t)?Promise.resolve(t).then(e):e(t)}function fC(t){return typeof t=="object"&&t!==null&&typeof t.then=="function"}function We(t,e){return e===void 0?t:{...t,credentials:e}}function at(t,e,n,r){let o=st(t,n);return r?o.then(i=>i.status!==401?i:(i.body?.cancel().catch(Boolean),st(e(),n))):o}function Jr(t){let e=(t?.method??"GET").toUpperCase();return e==="GET"||e==="HEAD"}function el(t){if(t.newThread!==void 0)return t.newThread();let e=Me();return t.setActiveThread(e),e}function tl(t,e,n,r){if(e.length===0)return;let o=new URL(String(t),location.href).origin;o===location.origin||n.includes(o)||r.has(o)||(r.add(o),console.warn(`<ag-ui-chat>: sending host credentials (${e.join(", ")}) to ${o}, which is not this page's origin (${location.origin}). Those headers are the page's own authentication, and whichever server answers the browser's preflight receives them \u2014 so a URL attribute built from a query parameter or from tenant-authored configuration is a channel for the token to leave on. If this destination is deliberate, name it in \`trustedOrigins\` to confirm it and silence this notice. Reported once per origin.`))}function Qr(t){return t.split(",").map(e=>e.trim()).filter(e=>e!=="")}function nl(t,e,n=new Set){let r=new Set(n);for(let a of t)a.role==="tool"&&r.add(a.toolCallId);let o=[],i=[],s=!1;for(let a of t){if(a.subagentRunId!==void 0){o.push(a);continue}let c=a.role==="assistant"?mC(a.toolCalls):[];a.role==="tool"||c.length>0&&!s||(o.push(...i.map(e)),i=[]),o.push(a),s=a.role==="tool";for(let d of c)r.has(d)||(r.add(d),i.push(d))}return o.length+i.length===t.length?t:(o.push(...i.map(e)),o)}function mC(t){return Array.isArray(t)?t.map(e=>Object(e).id).filter(e=>typeof e=="string"):[]}function rl(t,e){return Object(t.metadata)[e]??t[e]}var $E={connectors:"Connectors",connectorAdd:"Add a connector",connectorNone:"No connectors yet",connectorNoneBody:"Connect a remote MCP server, such as your issue tracker or a team wiki, and choose which of its tools the agent may use.",connectorsUnavailable:"Connectors could not be loaded.",connectorConnected:"Connected \xB7 {on} of {count} tools on",connectorNeedsAuth:"Needs authorization",connectorChanged:"Tools changed",connectorRefused:"Refused by the URL policy",connectorUnreachable:"Not reachable",connectorOff:"Off",connectorConnect:"Connect",connectorReview:"Review",connectorTurnOn:"Turn on",connectorTurnOff:"Turn off",connectorRemove:"Remove",connectorTestAgain:"Test again",connectorTesting:"Asking the server for its tools\u2026",connectorStartFrom:"Start from",connectorCustom:"Custom server",connectorPresetHint:"Presets are the servers this app suggests.",connectorName:"Name",connectorNameHint:"What the agent and the approval cards call it.",connectorUrl:"Server URL",connectorUrlHint:"A remote MCP server, over https.",connectorUrlPlaceholder:"https://example.com/mcp",connectorUrlLocked:"Set by the preset.",connectorToken:"API token",connectorTokenHint:"Kept by the app's server, never shown again.",connectorAddNotice:"Its tools are off until you choose them, and each call asks you first.",connectorCancel:"Cancel",connectorSaveConnect:"Save and connect",connectorSaveTest:"Save and test",connectorRequired:"Required.",connectorSaveFailed:"Could not save. Try again.",connectorConnectTitle:"Connect {name}",connectorWaiting:"Waiting for {name}",connectorWaitingBody:"Sign in and allow access in the window that opened. This panel carries on by itself when you are done.",connectorOpenAgain:"Open again",connectorBlocked:"The sign-in window did not open. Allow pop-ups for this page, then Open again.",connectorNotConnected:"{name} was not connected. Open again to retry, or cancel.",connectorNeedsAuthBody:"Sign in to {name} to choose its tools.",connectorUnreachableBody:"The server did not list its tools. Test again later.",connectorToolsOn:"{on} of {count} on",connectorTurnAllOn:"Turn all on",connectorNoTools:"The server lists no tools.",connectorToolInRun:"{name} in the run",connectorOnEachCall:"On each call",connectorAsk:"Ask",connectorAlwaysAllow:"Always allow",connectorAsksEveryTime:"Asks every time",connectorAskNotice:"Each call asks you first. Always allow skips the question for that tool only.",connectorAlwaysForbidden:"Every call to a connector tool asks you first: always allow is turned off here.",connectorChangedNotice:"The server's tools are not the ones you approved. The unchanged tools keep working; the rest stay out of the run until you approve them.",connectorToolNew:"New",connectorToolChanged:"Changed",connectorToolRemoved:"Removed",connectorToolRemovedBody:"No longer offered by the server.",connectorSave:"Save",connectorApproveChanges:"Approve changes",connectorSaved:"Saved {name}",connectorSignedIn:"Signed in to {name}; choose its tools",connectorIsOff:"{name} is off; its sign-in and tools are kept",connectorRemoved:"Removed {name} and signed out of it",connectorOn:"On",connectorMemberConnected:"Connected",connectorSignOut:"Sign out",connectorTeamConnected:"Connected for the team",connectorTeamNotConnected:"Not connected: ask an editor",connectorReadOnlyNotice:"An editor chooses which of its tools the agent may use, and each call asks you first.",connectorReadOnlyNoTools:"No tools are turned on yet.",connectorReadOnlyTools:"Tools",connectorShared:"One credential for everyone",connectorSharedHint:"Everyone uses the sign-in you connect, rather than their own. Only an editor can connect it.",connectorSignedOut:"Signed out of {name}",connectorMemberSignedIn:"Signed in to {name}"};var Ee={...$E,connectorProvenance:"From {name} ({host}), your connector",connectorProvenanceShared:"From {name} ({host}), a shared connector",approvalSharedAsks:"Every call to a shared connector asks you first.",approvalAlwaysAllow:"Always allow {tool}",approvalAlwaysAllowFailed:"Always allow {tool} was not saved, so it will ask again next time.",connectorViewWithheld:"This connector's app view is not shown here.",title:"Assistant",chatHistory:"Chat history",closeHistory:"Close history",searchConversations:"Search conversations",queued:"Waiting to send",removeQueued:'Do not send "{text}"',noMatches:"No conversations match that.",threadsToday:"Today",threadsPreviousWeek:"Previous 7 days",threadsOlder:"Older",chatMoved:"Moved this panel out of the way",chatMinimised:"Minimised this panel",undo:"Undo",newChat:"New chat",collapse:"Collapse",expand:"Expand",maximize:"Maximize",restore:"Restore",expandUnread:"Expand \u2014 {count} unread",toggleTheme:"Toggle theme",copyCode:"Copy",copied:"Copied",copyFailed:"Copy failed",checkpoints:"Continue a run",noCheckpoints:"Nothing to continue yet.",resumeRun:"Resume",forkRun:"Fork",forkedRun:"branched",greeting:"Hello, {name}",greetingNoName:"Hello there",conversation:"Conversation",jumpToLatest:"Jump to latest",announceResponding:"Assistant is responding",announceAnswerReady:"Assistant answered",announceAwaitingDecision:"{count} action is waiting for your approval",announceStopped:"Response stopped",announceFailed:"The response failed",thinking:"Assistant is thinking\u2026",thoughts:"Thoughts",thoughtFor:"Thought for {seconds}s",stopped:"\u23F9 Stopped",connectionLost:"Connection lost",runErrorFailed:"The response failed. Try again in a moment.",runErrorTimedOut:"The response took too long and was stopped.",runErrorInterrupted:"The response was interrupted before it finished.",runErrorNewChat:"Start a new conversation",usageBoth:"{input} in \xB7 {output} out tokens",usageInput:"{input} in tokens",usageOutput:"{output} out tokens",callNotFinished:"Not finished: the run ended or moved on before this tool call returned a result.",declinedAction:"User declined the action.",confirmCheckFailed:"Not run: the check that decides whether this action needs the user's confirmation failed.",navigating:"Navigating\u2026",historyReplaced:"The server replaced this conversation's history. Reload to see the updated transcript.",chartUndrawable:"A chart could not be drawn from the data sent, so it was removed.",historyCompacted:"Earlier turns condensed to fit the context window ({count} removed)",usingSkill:"Using skill {name}",enqueuedMessages:"Added during the run",citations:"Sources ({count})",citationDocument:"Document",mcpAppUnsupported:"An app view can't be shown here: {uri}",mcpAppExitFullscreen:"Exit full screen",mcpAppConfirmMessage:"This app wants to send this message for you:",mcpAppConfirmTool:"This app wants to run \u201C{tool}\u201D",runInterrupted:"The previous response didn\u2019t finish \u2014 the page changed before it arrived.",pageMoved:"The page changed since you last looked at it. Call read_page to see the current page, then retry.",attachmentsStillUploading:"{n} file still uploading \u2014 it was not sent with this message and is still attached.",notConnected:"This chat isn\u2019t connected to an agent, so the message wasn\u2019t sent.",continueNeedsTurn:"Type the next turn in the composer first, then pick a run to continue.",continueWhileRunning:"Wait for the current answer or stop it, then pick a run to continue.",continueWhileLoading:"Wait for the conversation to finish loading, then pick a run to continue.",skillNeeds:"\u201C{title}\u201D needs {fields} \u2014 fill it in below, then send.",message:"Message",inputPlaceholder:"Ask anything\u2026",send:"Send",stop:"Stop",attachFiles:"Attach files",recordVoice:"Record voice",stopRecording:"Stop recording",transcribing:"Transcribing\u2026",transcriptionFailed:"Transcription failed",recordingLimit:"Stopped at the {n}-minute limit \u2014 transcribing what was recorded.",placeShared:"The agent is told you are on {label}",placeWithheld:"{label} is not sent with your next message",placeStopSharing:"Stop sharing this page",placeShareAgain:"Share this page again",toolRunning:"running\u2026",toolDeferred:"waiting for you",toolDone:"\u2713 done",toolError:"\u26A0 error",toolDeclined:"\u2298 declined",toolInterrupted:"\u25CC not finished",resizePanel:"Resize the chat panel",decisionApproved:"approved by you",decisionDeclined:"declined by you",answeredByReviewer:"Approved by a reviewer model",answeredByRoutine:"Approved by a routine",argumentsLabel:"Arguments",resultLabel:"Result",errorLabel:"Error",declinedLabel:"Declined",interruptedLabel:"Not finished",details:"Details",toolGroupSteps:"{count} steps",toolGroupWorking:"Working through {count} steps",toolGroupWorked:"Worked through {count} steps",toolGroupWaiting:"{count} waiting for you",toolGroupFailed:"{count} failed",toolGroupDeclined:"{count} declined",toolStepRepeat:"({n})",subAgentWorking:"Working\u2026",subAgentDelegatedTo:"Delegated to {agent}",subAgentFinished:"{agent} finished",subAgentCancelled:"{agent} was cancelled",subAgentUnfinished:"{agent} was still running when the run ended",subAgentFailed:"The sub-agent failed",subAgentSteps:"Steps the sub-agent took",subAgentControls:"Task controls",subAgentSteer:"Steer",subAgentAnswer:"Answer",subAgentCancelTask:"Cancel",subAgentForceCancel:"Stop now",subAgentSend:"Send",subAgentSteerPlaceholder:"Tell the task what to change",subAgentAnswerPlaceholder:"Your answer",subAgentControlFailed:"Couldn't reach the task. Try again.",subAgentControlFinished:"The task has already finished.",subAgentControlNotWaiting:"The task is no longer waiting on that question.",subAgentControlUnavailable:"This task can't be controlled from here.",childSessionOpen:"Open the {agent} task",childSessionNeedsYou:"The {agent} task needs you",parentThread:"From {title}",parentThreadUnlisted:"From the conversation that started this one",approvalEditArgs:"Edit the arguments before approving",approvalArgsInvalid:"That is not valid JSON, so nothing was sent.",approvalArgsNotAnObject:"Arguments have to be a JSON object.",approvalEditFields:"Edit",approvalEditJson:"Edit as JSON",approvalFieldInvalid:"{field} needs a valid value, so nothing was sent.",suggestions:"Suggested follow-ups",messageActions:"Message actions",quoteSelection:"Quote",copyMessage:"Copy message",retryMessage:"Try again",feedbackUp:"Good answer",feedbackDown:"Poor answer",confirmAction:"Confirm action",confirmAlways:"Always allow",confirmRun:"Run \u201C{tool}\u201D?",confirm:"Confirm",cancel:"Cancel",approveAction:"Approve action",approvalPrompt:"Approve this action?",approve:"Approve",deny:"Deny",askUserAction:"Question",otherOption:"Other\u2026",answerPlaceholder:"Type your answer\u2026",submit:"Submit",chats:"Chats",noConversations:"No conversations yet.",rename:"Rename",renameConversation:"Rename conversation",delete:"Delete",deleteConversation:"Delete conversation",deletePrompt:"Delete?",skills:"Skills",manageSkills:"Manage skills",backToConversation:"Back to the conversation",newSkill:"New skill",newSkillTitle:"New skill",editSkillTitle:"Edit skill",noSkills:"No skills yet",noSkillsBody:"A skill is a set of instructions you or the agent can call up by name, like {example}.",draftSkill:"Draft one with the agent",writeSkill:"Write it yourself",skillName:"Name",skillNameHint:"Lowercase words joined by hyphens. It is what you type after /.",skillDescription:"Description",skillDescriptionHint:"The agent reads only this until it loads the skill, so say when to use it.",skillBody:"Instructions",skillBodyHint:"Markdown. A skill grants no tools: approvals still apply.",skillReach:"Who can use it",skillInMenu:"In the / menu",skillInMenuHint:"You pick it from the palette.",skillAgentMayLoad:"Agent may load it on its own",skillAgentMayLoadHint:"When the description matches the request.",skillUnreachable:"With both off nobody can reach this skill. Turn it off instead if that is the intent.",skillOff:"Off",turnOn:"Turn on",turnOff:"Turn off",create:"Create",save:"Save",skillSaved:"Saved /{name}",skillTurnedOn:"/{name} is on again",skillTurnedOff:"/{name} is off",skillsUnavailable:"Skills could not be loaded.",skillSaveFailed:"The skill could not be saved.",routines:"Routines",newRoutine:"New routine",newRoutineTitle:"New routine",editRoutineTitle:"Edit routine",noRoutines:"No routines yet",noRoutinesBody:"A routine asks the agent the same thing on a schedule. Each run is a conversation of its own.",routinesUnavailable:"Routines could not be loaded.",routineSaveFailed:"The routine could not be saved.",makeRoutine:"Make this a routine",routineName:"Name",routinePrompt:"Prompt",routinePromptHint:"What the agent is asked each time the routine runs.",routineSchedule:"When it runs",routineWeekly:"On days of the week",routineInterval:"Every few hours",routineAt:"At",routineEvery:"Every (hours)",routineTimezone:"Timezone",routineTools:"Pre-approved tools",routineToolsHint:"A run uses these without asking. Every other tool still waits for you.",routineNoTools:"This agent has no tools to pre-approve.",routineDestructive:"Destructive",routineGrantDestructive:"{name} is destructive: every run may use it without asking you. Grant it anyway?",routineGrant:"Grant",routineDaily:"Every day at {time}",routineWeekdays:"Weekdays at {time}",routineOnDays:"{days} at {time}",routineHourly:"Every hour",routineEveryHours:"Every {n} hours",routineInZone:"{schedule} ({zone})",routineNext:"Next {time}",routinePaused:"Paused",routinePausedBecause:"Paused: {reason}",routineLastNever:"Not run yet",routineLastPending:"Running",routineLastLapsed:"Lapsed",routineLastFinished:"Finished",routineLastUnknown:"Ran",pause:"Pause",resume:"Resume",runNow:"Run now",routineSaved:"Saved {name}",routinePausedStatus:"{name} is paused",routineResumedStatus:"{name} is on again",routineStarted:"{name} is running",routineBadge:"Run by the routine {name}",tooLarge:"Too large (max {size})",fileTypeNotAllowed:"File type not allowed",uploadFailed:"upload failed",retry:"Retry",retryUpload:"Retry upload",remove:"Remove",removeAttachment:"Remove attachment",justNow:"just now",minutesAgo:"{n}m ago",hoursAgo:"{n}h ago",daysAgo:"{n}d ago",weeksAgo:"{n}w ago",moreControls:"More",routineHour:"Hour",routineMinute:"Minute",toolGroupPreApproved:"{count} pre-approved",answeredByModel:"Answered by {model}",childReport:"Report from {agent}",childQuestion:"Question from {agent}",toolPayloadViewRaw:"View raw",toolPayloadHideRaw:"Hide raw",toolPayloadYes:"Yes",toolPayloadNo:"No",toolPayloadEmpty:"None",toolPayloadItems:"Items ({count})",toolPayloadFields:"Fields ({count})","skillScope:personal":"Personal","skillScope:shared":"Company"};function pp(t){let e={...Ee};for(let n of Object.keys(t)){let r=t[n];r!==void 0&&(e[n]=r)}return e}function gC(t){let e=document.createElement("input");return e.type="text",e.className="question-input",e.setAttribute("part","question-input"),e.placeholder=t,e}function fp(t,e,n={}){let r=n.strings??Ee,o=e.options??[],i=o.length>0,s=!i||e.allowCustom===!0;return new Promise(a=>{let c=document.createElement("div");c.className="question",c.setAttribute("part","question"),c.setAttribute("role","group"),c.setAttribute("aria-label",r.askUserAction);let l=document.createElement("div");l.className="question-body",l.setAttribute("part","question-body"),l.textContent=e.question;let d=document.createElement("div");d.className="question-options",d.setAttribute("part","question-options");let u=`q-${o.length}-${e.question.length}`,h=[];for(let y of o){let E=document.createElement("label");E.className="question-choice",E.setAttribute("part","question-choice");let S=document.createElement("input");S.type="radio",S.name=u,S.value=y,S.setAttribute("part","question-radio");let b=document.createElement("span");b.setAttribute("part","question-choice-text"),b.textContent=y,E.append(S,b),d.appendChild(E),h.push(S)}let m=null,f=null;if(s){if(f=gC(r.answerPlaceholder),i){let y=document.createElement("label");y.className="question-choice",y.setAttribute("part","question-choice"),m=document.createElement("input"),m.type="radio",m.name=u,m.value="",m.setAttribute("part","question-radio");let E=document.createElement("span");E.setAttribute("part","question-choice-text"),E.textContent=r.otherOption,y.append(m,E),d.appendChild(y),f.disabled=!0}d.appendChild(f)}let p=document.createElement("div");p.className="question-actions",p.setAttribute("part","question-actions");let v=document.createElement("button");v.type="button",v.className="question-btn",v.setAttribute("part","question-button"),v.textContent=r.submit,p.appendChild(v);let A=!1,x=()=>{let y=h.find(E=>E.checked);if(y!==void 0)return y.value;if(f!==null&&(m===null||m.checked)){let E=f.value.trim();return E===""?null:E}return null},P=()=>{f!==null&&m!==null&&(f.disabled=!m.checked),v.disabled=x()===null},H=y=>{if(!A){A=!0,v.disabled=!0;for(let E of h)E.disabled=!0;m!==null&&(m.disabled=!0),f!==null&&(f.disabled=!0),c.setAttribute("data-resolved",y===""?"cancelled":"answered"),a(y)}};for(let y of[...h,...m!==null?[m]:[]])y.addEventListener("change",P);if(f?.addEventListener("input",P),f?.addEventListener("keydown",y=>{if(y.key==="Enter"){y.preventDefault();let E=x();E!==null&&H(E)}}),v.addEventListener("click",()=>{let y=x();y!==null&&H(y)}),n.signal?.addEventListener("abort",()=>H(""),{once:!0}),c.append(l,d,p),t.appendChild(c),n.signal?.aborted===!0){H("");return}P(),(i?h[0]:f)?.focus()})}var vC="x-hidden";function mp(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)}function bC(t){if(!Array.isArray(t))return[];let e=[];for(let n of t){if(!mp(n)||!Object.hasOwn(n,"const"))continue;let r=n.title;e.push(typeof r=="string"?{const:n.const,title:r}:{const:n.const})}return e}function yC(t){if(!mp(t))return null;let e=t.title,n=t.format,r=bC(t.oneOf),o={...typeof e=="string"?{title:e}:{},...typeof n=="string"?{format:n}:{},...r.length>0?{choices:r}:{},...t[vC]===!0?{hidden:!0}:{}};return Object.keys(o).length>0?o:null}function ol(t){if(!mp(t))return;let e=new Map;for(let[n,r]of Object.entries(t)){let o=yC(r);o!==null&&e.set(n,o)}return e.size>0?e:void 0}function gp(t){let e={};if(!Array.isArray(t))return e;for(let n of t){if(n===null||typeof n!="object")continue;let r=n,o=r.name,i=r.summary,s=r.description,a=r.summary_template,c=ol(r.arguments);typeof o=="string"&&typeof i=="string"&&(e[o]={name:o,summary:i,...typeof a=="string"?{summaryTemplate:a}:{},...typeof s=="string"?{description:s}:{},...c===void 0?{}:{arguments:c}})}return e}var il=class{#e;#t={};#n=new Set;#r=new Ao;constructor(e){this.#e=e}register(e){this.#r.register(e)}registerPageState(e){for(let n of su(e))this.#r.register(n)}has(e){return this.#r.has(e)}defaultTools(){return[...this.#a().map(e=>({name:e.name,description:e.description,parameters:e.parameters})),...this.#r.tools()]}advertise(){let e=this.#e.getTools();return this.#n=new Set(e.map(n=>n.name)),e}wasAdvertised(e){return this.#n.has(e)}resolve(e){let n=this.#a().find(r=>r.name===e);return n!==void 0?n:this.#r.has(e)?this.#r.get(e):null}summary(e){return this.#t[e]?.summary}summaryTemplate(e){return this.#t[e]?.summaryTemplate}argumentDisplays(e){let n=this.resolve(e)?.parameters.properties;return ol(n)??this.#t[e]?.arguments}async fetchCatalog(){let e=this.#e.element.getAttribute("data-tools-url");if(e!==null)try{let n=await this.#e.request(e);this.#t=gp(await n.json())}catch{}}#o(){return this.#e.routeMap().length===0?[]:lu(()=>this.#e.routeMap(),()=>this.#e.navigate())}#i(){let e=this.#e.getPageMap();return e===null||this.#e.pageWithheld()?[]:[{name:xo,description:"Read the current page's structure (fields, buttons, route). Call after acting to observe the result within the same turn.",parameters:{type:"object",properties:{},required:[],[Ze]:"Read the page"},handler:()=>e()}]}#s(){let e=this.#e.element.getAttribute("data-page-actions");if(e===null)return[];let n=new Set(Qr(e));return[...ou(n,r=>this.#e.resolvePageTarget(r)),...n.has(Oo.CHAT)?Bd(this.#e.element):[]]}#a(){return[...this.#o(),...this.#i(),...this.#s(),...this.#l()]}#l(){return this.#e.askUser()?[{name:"ask_user",description:"Ask the user a question and wait for their answer. Provide `options` for a multiple-choice prompt; set `allow_custom` to also accept a free-text answer.",parameters:{type:"object",properties:{question:{type:"string",description:"The question to ask the user."},options:{type:"array",items:{type:"string"},description:"Preset choices offered as radio buttons."},allow_custom:{type:"boolean",description:"Allow a free-text answer in addition to any options."}},required:["question"]},handler:(e,n)=>this.#c(e,n)}]:[]}async#c(e,n){let o={question:typeof e.question=="string"?e.question:""},i=e.options;Array.isArray(i)&&(o.options=i.filter(d=>typeof d=="string")),e.allow_custom===!0&&(o.allowCustom=!0);let s=this.#e.decision.open();this.#e.hidePending();let a=()=>fp(this.#e.ensureGroup(),o,{signal:s,strings:this.#e.strings()}),c=this.#e.askUserRenderer(),l;this.#e.setAsking(n,!0);try{if(c===null)l=await a();else try{l=await c.call(this.#e.element,o,{signal:s})}catch(d){l=await this.#d(d,s,n,a)}}finally{this.#e.setAsking(n,!1)}return this.#e.decision.close(),this.#e.updateEmptyState(),this.#e.follow(),l}#d(e,n,r,o){return n.aborted?Promise.resolve(""):(console.warn(`ag-ui-chat: askUserRenderer failed for tool call ${r}, so the built-in question card asks instead`,e),o())}};function sl(t){if(t.name!==Ad)return null;let e=t.args?.id;return typeof e=="string"&&e!==""?e:null}function al(t,e){let n=t?.connector;if(typeof n!="object"||n===null)return null;let{id:r,name:o,host:i,editable:s}=n;if(typeof r!="string"||typeof o!="string"||typeof i!="string")return null;let a=document.createElement("div");a.className="connector-provenance",a.setAttribute("part","connector-provenance"),a.setAttribute("data-connector-id",r);let c=s===!0?e.connectorProvenance:e.connectorProvenanceShared;return a.textContent=F(c,{name:o,host:i}),a}function ll(t,e){return t?.choices?.find(n=>n.const===e)?.title}function an(t){let e=t.replace(/[._-]+/g," ").trim();return e===""?t:e.charAt(0).toUpperCase()+e.slice(1)}function wC(t,e){if(t==null||t==="")return{text:e.toolPayloadEmpty,kind:"empty"};if(typeof t=="boolean")return{text:t?e.toolPayloadYes:e.toolPayloadNo,kind:"boolean"};if(Array.isArray(t))return{text:e.toolPayloadItems.replace("{count}",String(t.length)),kind:"count"};if(typeof t=="object"){let n=Object.keys(t).length;return{text:e.toolPayloadFields.replace("{count}",String(n)),kind:"count"}}return{text:String(t),kind:"text"}}var EC=new Map([["date",{dateStyle:"medium",timeZone:"UTC"}],["date-time",{dateStyle:"medium",timeStyle:"short"}]]);function xC(t,e,n){let r=EC.get(e);if(r===void 0||typeof t!="string")return null;let o=new Date(t);if(Number.isNaN(o.getTime()))return null;try{return new Intl.DateTimeFormat(n,r).format(o)}catch{return null}}function TC(t,e,n){let r=ll(e,t);return r!==void 0?r:e.format===void 0?null:xC(t,e.format,n)}function cl(t,e,n={}){if(t===null||typeof t!="object"||Array.isArray(t))return null;let r=Object.entries(t);if(r.length===0)return null;let o=document.createElement("dl");o.className="tool-call-fields",o.setAttribute("part","tool-card-fields");for(let[i,s]of r){let a=n.arguments?.get(i)??{};if(a.hidden===!0)continue;let c=document.createElement("div");c.className="tool-call-field",c.setAttribute("part","tool-card-field"),c.setAttribute("data-key",i);let l=document.createElement("dt");l.className="tool-call-field-label",l.setAttribute("part","tool-card-field-label"),l.textContent=a.title??an(i);let d=TC(s,a,n.locale),{text:u,kind:h}=d===null?wC(s,e):{text:d,kind:"text"},m=document.createElement("dd");m.className="tool-call-field-value",m.setAttribute("part","tool-card-field-value"),m.setAttribute("data-kind",h),m.textContent=u,c.append(l,m),o.append(c)}return o}var _C=/^\d{4}-\d{2}-\d{2}$/;function SC(t){if(!_C.test(t))return!1;let e=new Date(`${t}T00:00:00Z`);return!Number.isNaN(e.getTime())&&e.toISOString().startsWith(t)}function dl(t){let e=document.createElement("input");return e.type=t,e}function kC(t){let n=t?.includes(`
`)===!0?document.createElement("textarea"):dl("text");return n.value=t??"",{kind:"text",control:n,read:()=>({value:n.value})}}function UE(t){return t instanceof HTMLInputElement&&t.type==="checkbox"?String(t.checked):t.value}function AC(t){let e=dl("number");return e.step="any",e.value=String(t),{kind:"number",control:e,read:()=>{let n=e.value.trim(),r=Number(n);return n===""||!Number.isFinite(r)?null:{value:r}}}}function RC(t){let e=dl("checkbox");return e.checked=t,{kind:"checkbox",control:e,read:()=>({value:e.checked})}}function IC(t){let e=dl("date");return e.value=t,{kind:"date",control:e,read:()=>e.value===""?null:{value:e.value}}}function CC(t,e,n){let r=document.createElement("select"),o=[],i=(s,a)=>{let c=document.createElement("option");c.value=String(o.length),c.textContent=s,o.push(a),r.append(c)};t.some(s=>s.const===e)||i(n.toolPayloadEmpty,null);for(let s of t)i(s.title??String(s.const),s.const);return r.selectedIndex=o.indexOf(e),{kind:"select",control:r,read:()=>({value:o[r.selectedIndex]})}}function NC(t,e,n){if(t!==null&&typeof t=="object")return null;let{choices:r}=e;return r!==void 0&&(t===null||r.some(o=>o.const===t))?CC(r,t,n):typeof t=="boolean"?RC(t):typeof t=="number"?AC(t):typeof t=="string"&&e.format==="date"&&SC(t)?IC(t):kC(typeof t=="string"?t:null)}function HE(t,e,n){if(e===void 0)return null;let r=document.createElement("div");r.className="approval-fields",r.setAttribute("part","approval-fields");let o=new Map;for(let[s,a]of Object.entries(t)){let c=e.get(s)??{};if(c.hidden===!0)continue;let l=NC(a,c,n);if(l===null)return null;let d=c.title??an(s),u=document.createElement("label");u.className="approval-field",u.setAttribute("part","approval-field"),u.setAttribute("data-key",s),u.setAttribute("data-kind",l.kind);let h=document.createElement("span");h.className="approval-field-label",h.setAttribute("part","approval-field-label"),h.textContent=d,l.control.classList.add("approval-field-input"),l.control.setAttribute("part","approval-field-input"),u.append(h,l.control),r.append(u),o.set(s,{field:l,label:d,shown:UE(l.control)})}let[i]=o.values();return i===void 0?null:{root:r,focus:()=>i.field.control.focus(),read:()=>{for(let{field:a}of o.values())a.control.removeAttribute("aria-invalid");let s=[];for(let[a,c]of Object.entries(t)){let l=o.get(a);if(l===void 0||UE(l.field.control)===l.shown){s.push([a,c]);continue}let d=l.field.read();if(d===null)return l.field.control.setAttribute("aria-invalid","true"),{invalid:l.label,control:l.field.control};s.push([a,d.value])}return{args:Object.fromEntries(s)}}}}function FE(t,e){let n=document.createElement("button");return n.type="button",n.className=`approval-btn approval-btn--${t}`,n.setAttribute("part",`approval-button approval-${t}`),n.textContent=e,n}function bp(t,e,n={}){let r=n.strings??Ee;return new Promise(o=>{let i=document.createElement("div");i.className="approval",i.setAttribute("part","approval"),e.toolName!==void 0&&i.setAttribute("data-tool-name",e.toolName),i.setAttribute("role","group"),i.setAttribute("aria-label",r.approveAction);let s=document.createElement("div");s.className="approval-body",s.setAttribute("part","approval-body"),s.textContent=e.message??r.approvalPrompt;let a=al(n.metadata,r),c=OC(a,n,r),l=BE(a,n)?MC(r):null,d=PC(e,n,r),u=document.createElement("div");u.className="approval-actions",u.setAttribute("part","approval-actions");let h=FE("deny",r.deny),m=FE("approve",r.approve),f=!1,p=v=>{f||(f=!0,h.disabled=!0,m.disabled=!0,i.setAttribute("data-resolved",v?"approved":"denied"),o(v),c?.settle(v))};if(h.addEventListener("click",()=>p(!1)),m.addEventListener("click",()=>{d!==null&&!d.commit()||p(!0)}),n.signal?.addEventListener("abort",()=>p(!1),{once:!0}),u.append(h,m),i.append(s,...[a,d?.root,c?.root,l].filter(v=>v!=null),u),t.appendChild(i),n.signal?.aborted===!0){p(!1);return}m.focus()})}function OC(t,e,n){let{alwaysAllow:r}=e;if(t===null||r===void 0||BE(t,e))return null;let o=t.dataset.connectorId,i=document.createElement("label");i.className="approval-always",i.setAttribute("part","approval-always");let s=document.createElement("input");s.type="checkbox";let a=document.createElement("span");a.textContent=F(n.approvalAlwaysAllow,{tool:r.tool}),i.append(s,a);let c=F(n.approvalAlwaysAllowFailed,{tool:r.tool}),l=u=>{if(u.kind==="saved")return;let h=document.createElement("div");h.className="approval-always-note",h.setAttribute("part","approval-always-note"),h.setAttribute("role","status"),h.textContent=u.kind==="forbidden"?u.rule??n.connectorAlwaysForbidden:c,i.replaceWith(h)};return{root:i,settle:u=>{s.disabled=!0,u&&s.checked&&new Promise(h=>h(r.save(o))).then(l,()=>l({kind:"failed"}))}}}function BE(t,e){let n=e.metadata?.connector;return t!==null&&n?.editable===!1}function MC(t){let e=document.createElement("div");return e.className="approval-always-asks",e.setAttribute("part","approval-always-asks"),e.textContent=t.approvalSharedAsks,e}function GE(t,e){let n=document.createElement("button");return n.type="button",n.className=`approval-mode approval-mode--${t}`,n.textContent=e,n}function vp(t,e,n){return t.textContent=e,t.hidden=!1,n.focus(),!1}function PC(t,e,n){let{onEdit:r,display:o}=e,i=t.args;if(r===void 0||i===void 0)return null;let s=JSON.stringify(i,null,2),a=document.createElement("div");a.className="approval-edit",a.setAttribute("part","approval-edit");let c=document.createElement("textarea");c.className="approval-args",c.setAttribute("part","approval-args"),c.setAttribute("aria-label",n.approvalEditArgs),c.rows=Math.min(10,s.split(`
`).length),c.value=s;let l=document.createElement("div");l.className="approval-error",l.setAttribute("part","approval-error"),l.setAttribute("role","alert"),l.hidden=!0;let d=()=>{if(c.value===s)return!0;let x;try{x=JSON.parse(c.value)}catch{return vp(l,n.approvalArgsInvalid,c)}return typeof x!="object"||x===null||Array.isArray(x)?vp(l,n.approvalArgsNotAnObject,c):(l.hidden=!0,r(x),!0)},u=cl(i,n,o),h=HE(i,o?.arguments,n);if(u===null||h===null)return a.append(c,l),{root:a,commit:d};let m=document.createElement("div");m.className="approval-modes",m.setAttribute("part","approval-modes");let f=GE("fields",n.approvalEditFields),p=GE("json",n.approvalEditJson);f.setAttribute("part","approval-mode approval-mode-fields"),p.setAttribute("part","approval-mode approval-mode-json"),m.append(f,p),h.root.hidden=!0,c.hidden=!0;let v=()=>!0,A=(x,P,H)=>{u.hidden=!0,m.hidden=!0,x.hidden=!1,v=H,P()};return f.addEventListener("click",()=>A(h.root,h.focus,()=>{let x=h.read();return"invalid"in x?vp(l,F(n.approvalFieldInvalid,{field:x.invalid}),x.control):(l.hidden=!0,JSON.stringify(x.args)!==JSON.stringify(i)&&r(x.args),!0)})),p.addEventListener("click",()=>A(c,()=>c.focus(),d)),a.append(u,m,h.root,c,l),{root:a,commit:()=>v()}}function yp(t,e){let n=document.createElement("button");return n.type="button",n.className=`confirm-btn confirm-btn--${t}`,n.setAttribute("part",`confirm-button confirm-${t}`),n.textContent=e,n}function wp(t,e,n={}){let r=n.strings??Ee;return new Promise(o=>{let i=document.createElement("div");i.className="confirm",i.setAttribute("part","confirm"),i.setAttribute("data-tool-name",e.toolName),i.setAttribute("role","group"),i.setAttribute("aria-label",r.confirmAction);let s=document.createElement("div");s.className="confirm-body",s.setAttribute("part","confirm-body"),s.textContent=e.message??F(r.confirmRun,{tool:e.toolName});let a=document.createElement("pre");a.className="confirm-args",a.setAttribute("part","confirm-args"),a.textContent=JSON.stringify(e.args,null,2),a.hidden=Object.keys(e.args).length===0;let c=document.createElement("div");c.className="confirm-actions",c.setAttribute("part","confirm-actions");let l=yp("cancel",r.cancel),d=n.onAlwaysAllow===void 0?null:yp("always",F(r.confirmAlways,{tool:e.toolName})),u=yp("confirm",r.confirm),h=!1,m=f=>{h||(h=!0,i.remove(),o(f))};if(l.addEventListener("click",()=>m(!1)),u.addEventListener("click",()=>m(!0)),d?.addEventListener("click",()=>{n.onAlwaysAllow?.(),m(!0)}),n.signal?.addEventListener("abort",()=>m(!1),{once:!0}),c.append(l,...d===null?[]:[d],u),i.append(s,a,c),t.appendChild(i),n.signal?.aborted===!0){m(!1);return}u.focus()})}function jE(t){let e=t.metadata?.[wo];return typeof e=="string"&&e.trim()!==""?e:void 0}function Ep(t){return t[yo]===!0}function ul(t){return t[Eo]===!0}var hl=class{#e;#t=new Set;#n=null;constructor(e){this.#e=e}forgetWaivers(){this.#t.clear()}buildContext(){return this.#n=window.location.href,this.#e.getContext()}async execute(e){if(sl(e)!==null)return null;let n=this.#e.tenure(),r=this.#e.conversation(),o=this.#e.threadId(),i=this.#e.transcript.cardFor(e);this.#e.transcript.forgetCard(e.id),this.#e.transcript.setCardElement(e.id,i.element),this.#e.transcript.holdRunning(e.id,i);let s=this.#e.tools.wasAdvertised(e.name)?this.#e.tools.resolve(e.name):null;if(s===null)return this.#e.transcript.isServerSettled(e.id)||i.settle(ie.INTERRUPTED,this.#e.strings().callNotFinished),null;if(this.#e.tools.wasAdvertised(xo)&&e.name!==xo&&!ul(s.parameters)&&this.#a()){let d=this.#e.strings().pageMoved;return i.settle(ie.ERROR,d),this.#e.transcript.showPending(),{content:`Error: ${d}`,error:d,outcome:dt.FAILED}}let a=this.#e.decision.open(),c=await this.#i(e,s);if(this.#e.decision.close(),a.aborted)return this.#s(i);if(c==="unanswered"){let d=this.#e.strings().confirmCheckFailed;return i.settle(ie.DECLINED,d),this.#e.transcript.showPending(),{content:d,outcome:dt.DENIED}}if(c!==null){let d={toolName:e.name,args:e.args},u=s.parameters[wo];typeof u=="string"&&(d.message=u);let h=this.#e.decision.open();i.setAsking(!0);let m;try{let f=wp(this.#e.transcript.ensureGroup(),d,{signal:h,strings:this.#e.strings(),...c==="destructive"?{onAlwaysAllow:()=>this.#t.add(e.name)}:{}});this.#e.transcript.updateEmptyState(),this.#e.transcript.follow(),m=await f}finally{i.setAsking(!1)}if(this.#e.decision.close(),this.#e.tenure()!==n)return null;if(i.recordDecision(m?"approved":"declined"),!m){let f=this.#e.strings().declinedAction;return i.settle(ie.DECLINED,f),this.#e.conversation()===r&&this.#e.transcript.showPending(),{content:f,outcome:dt.DENIED}}if(h.aborted)return this.#s(i)}let l=ul(s.parameters)&&this.#e.navigate()===null;l&&this.#e.conversationStore().saveCheckpoint(o,{toolCallId:e.id});try{let d=await s.handler(e.args,e.id);if(this.#e.tenure()!==n)return null;if(s.render!==void 0&&this.#e.transcript.renderToolOutput(s.render,e),l)return i.settle(ie.DONE,this.#e.strings().navigating),{content:"",halt:!0};let u=JSON.stringify(d??null);return i.settle(ie.DONE,u),this.#e.conversation()===r&&this.#e.transcript.showPending(),{content:u}}catch(d){if(this.#e.tenure()!==n)return null;l&&this.#e.conversationStore().saveCheckpoint(o,null);let u=d instanceof Error?d.message:String(d);return i.settle(ie.ERROR,u),this.#e.conversation()===r&&this.#e.transcript.showPending(),{content:`Error: ${u}`,error:u,outcome:dt.FAILED}}}async resolveInterrupts(e){let n=this.#e.decision.open();this.#e.announce(F(this.#e.strings().announceAwaitingDecision,{count:e.length})),this.#e.transcript.hidePending();let r=await Promise.all(e.map(async i=>{let s=i.toolCallId!==void 0?this.#e.transcript.card(i.toolCallId):void 0,a={},c=jE(i)??i.message;c!==void 0&&(a.message=c);let l=s?.element.getAttribute("data-tool-name");l!=null&&(a.toolName=l);let d,u=this.#e.approveWithEdits()&&s!==void 0;u&&(a.args=s.args);let h=u&&a.toolName!==void 0?this.#e.tools.argumentDisplays(a.toolName):void 0;s?.mark(ie.DEFERRED),s!==void 0&&this.#e.transcript.revealStep(s);let m=this.#r(a.toolName),f=()=>bp(s?.approvalSlot??this.#e.transcript.ensureGroup(),a,{signal:n,strings:this.#e.strings(),metadata:i.metadata,...m===null?{}:{alwaysAllow:m},...u?{onEdit:A=>{d=A},...h===void 0?{}:{display:{arguments:h}}}:{}}),p=this.#e.approvalRenderer(),v;if(p===null)v=await f();else try{v=await p.call(this.#e.element,a,{signal:n})}catch(A){v=await this.#o(A,n,i.id,f)}return s?.recordDecision(v?"approved":"declined"),v?s?.mark(ie.PENDING):s?.settle(ie.DECLINED,this.#e.strings().declinedAction),{id:i.id,approved:v,editedArgs:d}}));this.#e.transcript.updateEmptyState(),this.#e.transcript.follow(),this.#e.decision.close();let o={};for(let{id:i,approved:s,editedArgs:a}of r)o[i]=s?{status:"resolved",payload:a===void 0?{approved:!0}:{approved:!0,editedArgs:a}}:{status:"cancelled"};return o}#r(e){let n=this.#e.alwaysAllow();if(n===null||e===void 0)return null;let r=e.indexOf("__"),o=r<0?e:e.slice(r+2);return{tool:o,save:i=>n(i,o)}}#o(e,n,r,o){return n.aborted?Promise.resolve(!1):(console.warn(`ag-ui-chat: approvalRenderer failed for interrupt ${r}, so the built-in approval card asks instead`,e),o())}async#i(e,n){if(this.#e.autoConfirm())return null;let r=this.#e.confirmPredicate();if(r!==null)try{return await r.call(this.#e.element,e.name,e.args)===!0?"predicate":null}catch(o){return console.warn(`ag-ui-chat: confirmPredicate failed for tool ${e.name}, so the call was refused`,o),"unanswered"}return this.#t.has(e.name)?null:Ep(n.parameters)?"destructive":null}#s(e){return e.settle(ie.INTERRUPTED,this.#e.strings().callNotFinished),null}#a(){return this.#n!==null&&this.#n!==window.location.href}};var LC="http://www.w3.org/2000/svg",bt={top:20,right:12,bottom:30,left:44},zC=480,DC=220,$C=220/480,UC=160,HC=320,VE=8,FC=5.6,ZE=["var(--_chart-1)","var(--_chart-2)","var(--_chart-3)","var(--_chart-4)","var(--_chart-5)","var(--_chart-6)"];function or(t){return ZE[t%ZE.length]}function WE(t){let e=Math.max(DC,t),n=Math.min(HC,Math.max(UC,Math.round(e*$C)));return{width:e,height:n,plotW:e-bt.left-bt.right,plotH:n-bt.top-bt.bottom}}function Zt(t,e){let n=document.createElementNS(LC,t);for(let[r,o]of Object.entries(e))n.setAttribute(r,String(o));return n}function qE(t,e){let n=Zt("text",{"font-size":10,fill:"currentColor","fill-opacity":.65,...e});return n.textContent=t,n}function GC(t){let e=[];return t.labels.forEach((n,r)=>{let o=0;for(let i of t.series)o+=i.points[r]??0,e.push(o)}),e}function BC(t){let e=t.kind==="stacked"?GC(t):t.series.flatMap(o=>[...o.points]),n=Math.max(0,...e),r=Math.min(0,...e);return n===r?{min:r,max:n+1}:{min:r,max:n}}function ir(t,e,n,r){return bt.top+r.plotH-(t-e)/(n-e)*r.plotH}function xp(t,e,n){let r=n.plotW/e;return bt.left+r*t+r/2}function jC(t,e){let n=e.plotW/t.length,r=Math.max(...t.map(o=>o.length))*FC;return Math.max(1,Math.ceil(r/n))}function VC(t,e,n,r,o){for(let s of[r,o]){let a=ir(s,r,o,n);t.appendChild(Zt("line",{x1:bt.left,y1:a,x2:n.width-bt.right,y2:a,stroke:"currentColor","stroke-opacity":s===r?.35:.12})),t.appendChild(qE(String(Math.round(s)),{x:bt.left-6,y:a+4,"text-anchor":"end"}))}let i=jC(e.labels,n);e.labels.forEach((s,a)=>{a%i===0&&t.appendChild(qE(s,{x:xp(a,e.labels.length,n),y:n.height-bt.bottom+16,"text-anchor":"middle"}))})}function ZC(t,e,n,r,o){let i=n.plotW/e.labels.length,s=i*.7/e.series.length,a=ir(r,r,o,n);e.series.forEach((c,l)=>{c.points.forEach((d,u)=>{let h=ir(d,r,o,n);t.appendChild(Zt("rect",{x:bt.left+i*u+i*.15+s*l,y:h,width:s,height:Math.max(1,a-h),fill:or(l),rx:2}))})})}function WC(t,e,n,r,o){let i=n.plotW/e.labels.length,s=i*.7,a=e.labels.map(()=>0);e.series.forEach((c,l)=>{c.points.forEach((d,u)=>{let h=a[u]??0,m=h+d;a[u]=m;let f=ir(m,r,o,n);t.appendChild(Zt("rect",{x:bt.left+i*u+i*.15,y:f,width:s,height:Math.max(1,ir(h,r,o,n)-f),fill:or(l)}))})})}function qC(t,e,n,r,o){e.series.forEach((i,s)=>{let a=i.points.map((c,l)=>`${xp(l,e.labels.length,n)},${ir(c,r,o,n)}`).join(" ");t.appendChild(Zt("polyline",{points:a,fill:"none",stroke:or(s),"stroke-width":2,"stroke-linejoin":"round"}))})}function YC(t,e,n,r,o){e.series.forEach((i,s)=>{i.points.forEach((a,c)=>{t.appendChild(Zt("circle",{cx:xp(c,e.labels.length,n),cy:ir(a,r,o,n),r:4,fill:or(s),"fill-opacity":.85}))})})}function KC(t,e,n){let r=e.reduce((c,l)=>c+l,0),o=n.width/2,i=bt.top+n.plotH/2,s=Math.min(n.plotW,n.plotH)/2;if(r===0){t.appendChild(Zt("circle",{cx:o,cy:i,r:s,fill:"none",stroke:"currentColor","stroke-opacity":.3}));return}let a=-Math.PI/2;e.forEach((c,l)=>{let d=c/r*Math.PI*2,u=a+d;if(d>=Math.PI*2)t.appendChild(Zt("circle",{cx:o,cy:i,r:s,fill:or(l)}));else{let h=o+s*Math.cos(a),m=i+s*Math.sin(a),f=o+s*Math.cos(u),p=i+s*Math.sin(u),v=d>Math.PI?1:0;t.appendChild(Zt("path",{d:`M ${o} ${i} L ${h} ${m} A ${s} ${s} 0 ${v} 1 ${f} ${p} Z`,fill:or(l)}))}a=u})}function YE(t,e){let n=Zt("svg",{viewBox:`0 0 ${e.width} ${e.height}`,width:"100%",role:"img"});if(n.setAttribute("aria-label",t.title??`${t.kind} chart`),t.kind==="pie"){let i=t.series[0];return KC(n,i.points.map(s=>Math.max(0,s)),e),n}let{min:r,max:o}=BC(t);return VC(n,t,e,r,o),t.kind==="bar"?ZC(n,t,e,r,o):t.kind==="stacked"?WC(n,t,e,r,o):t.kind==="line"?qC(n,t,e,r,o):YC(n,t,e,r,o),n}function XC(t){if(t.length<2)return null;let e=document.createElement("div");return e.className="chart-legend",e.setAttribute("part","chart-legend"),t.forEach((n,r)=>{let o=document.createElement("span");o.className="chart-legend-item";let i=document.createElement("span");i.className="chart-legend-swatch",i.style.background=or(r),o.append(i,document.createTextNode(n)),e.appendChild(o)}),e}function JC(t,e){new ResizeObserver(()=>{e(Math.round(t.clientWidth/VE)*VE)}).observe(t)}function oi(t){if(t.labels.length===0||t.series.length===0)return null;let e=document.createElement("div");if(e.className="chart-block",e.setAttribute("part","chart-block"),t.title!==void 0&&t.title!==""){let i=document.createElement("div");i.className="chart-title",i.setAttribute("part","chart-title"),i.textContent=t.title,e.appendChild(i)}let n=zC,r=YE(t,WE(n));e.appendChild(r);let o=XC(t.kind==="pie"?t.labels:t.series.map(i=>i.label));return o!==null&&e.appendChild(o),JC(e,i=>{if(i===n)return;n=i;let s=YE(t,WE(n));r.replaceWith(s),r=s}),e}var QC=["bar","line","pie","scatter","stacked"];function eN(t){return QC.includes(t)?t:"bar"}function tN(t){if(!Array.isArray(t))return null;let e=[];for(let n of t){if(typeof n!="number"||!Number.isFinite(n)||Math.abs(n)>1e15)return null;e.push(n)}return e}function nN(t){if(!Array.isArray(t))return null;for(let e=0;e<t.length;e+=1)if(typeof t[e]!="string")return null;return t}function eo(t){if(typeof t!="object"||t===null)return null;let e=t,n=nN(e.labels);if(n===null||!Array.isArray(e.series))return null;let r=[];for(let s of e.series){if(typeof s!="object"||s===null)return null;let a=s,c=tN(a.points);if(c===null||c.length!==n.length)return null;r.push({label:typeof a.label=="string"?a.label:"",points:c})}if(r.length===0||r.length*n.length>2e4||n.length>2e3)return null;let o=eN(e.kind),i=e.title;return typeof i=="string"?{kind:o,title:i,labels:n,series:r}:{kind:o,labels:n,series:r}}var pl="render_chart";function rN(t){let e=eo(t);return e===null?null:oi(e)}function oN(t){let e=eo(t);return e!==null&&e.labels.length>0&&e.series.length>0}var iN="chart not rendered: expected labels (strings) and series, each with one finite number per label";function KE(){return{name:pl,description:"Show a chart in the conversation. Supply the data and the page draws it. Every series must have exactly one point per label.",parameters:{type:"object",properties:{kind:{type:"string",enum:["bar","line","pie","scatter","stacked"]},title:{type:"string"},labels:{type:"array",items:{type:"string"}},series:{type:"array",items:{type:"object",properties:{label:{type:"string"},points:{type:"array",items:{type:"number"}}},required:["points"]}}},required:["labels","series"],"x-summary":"Draw a chart"},handler:t=>oN(t)?"chart rendered":iN,render:rN}}function Tn(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}function fl(t,e,n){let r=document.createElement("slot");return r.name=t,r.className=e,r.innerHTML=n,r}function XE(t){let{input:e,send:n,attachButton:r,fileInput:o,strings:i,signal:s}=t,a=t.queuedRow;a.className="queued",a.setAttribute("part","queued"),a.setAttribute("role","group"),a.setAttribute("aria-label",i.queued),a.hidden=!0;let c=document.createElement("div");c.className="input-row",c.setAttribute("part","composer");let l=document.createElement("div");l.className="composer",l.setAttribute("part","composer-surface");let d=document.createElement("div");d.className="composer-tools",d.setAttribute("part","composer-tools"),e.className="input",e.setAttribute("part","input"),e.setAttribute("aria-label",i.message),e.rows=1,e.placeholder=i.inputPlaceholder,e.addEventListener("keydown",t.onKeydown,{signal:s}),e.addEventListener("input",t.onInput,{signal:s}),n.className="send",n.type="button",n.setAttribute("part","send"),n.replaceChildren(fl("icon-send","send-send",am),fl("icon-stop","send-stop",lm)),n.title=i.send,n.setAttribute("aria-label",i.send),n.dataset.state="idle",n.addEventListener("click",t.onSend,{signal:s});let u=t.hint;return u.className="skill-hint",u.setAttribute("part","skill-hint"),u.hidden=!0,r.className="attach-btn",r.type="button",r.setAttribute("part","attach-button"),r.replaceChildren(fl("icon-attach","attach-glyph",cm)),r.title=i.attachFiles,r.setAttribute("aria-label",i.attachFiles),r.hidden=!0,r.addEventListener("click",()=>o.click(),{signal:s}),o.className="attach-input",o.type="file",o.multiple=!0,o.hidden=!0,o.addEventListener("change",t.onFilesPicked,{signal:s}),t.attachSlot.className="attachment-slot",t.voiceSlot.className="voice-slot",d.append(r,t.voiceSlot,t.place,n),l.append(e,d),c.append(l,o),c}function Tp(t,e){return new Promise((n,r)=>{if(e.signal?.aborted===!0){r(new Error("upload cancelled"));return}let o=new FormData;o.append("file",t);let i=new XMLHttpRequest;i.open("POST",e.url),i.withCredentials=e.credentials==="include";for(let[c,l]of Object.entries(e.headers??{}))i.setRequestHeader(c,l);let s=e.onProgress;s!==void 0&&i.upload.addEventListener("progress",c=>{c.lengthComputable&&s(c.total===0?0:c.loaded/c.total)}),i.addEventListener("load",()=>{if(i.status>=200&&i.status<300)try{n(sN(JSON.parse(i.responseText)))}catch{r(new Error("upload returned an unreadable response"))}else r(new Error(aN(i)))}),i.addEventListener("error",()=>r(new Error("upload failed"))),i.addEventListener("abort",()=>r(new Error("upload cancelled")));let a=e.signal;a!==void 0&&a.addEventListener("abort",()=>i.abort()),i.send(o)})}function sN(t){if(typeof t!="object"||t===null)throw new Error("not an object");let e=t,n=e.id,r=e.name,o=e.mime,i=e.size,s=e.url;if(typeof n!="string"||typeof r!="string"||typeof o!="string"||typeof i!="number")throw new Error("missing fields");return typeof s=="string"?{id:n,name:r,mime:o,size:i,url:s}:{id:n,name:r,mime:o,size:i}}function aN(t){try{let e=JSON.parse(t.responseText);if(typeof e.error=="string")return e.error}catch{}return`upload failed (${t.status})`}function ml(t){let e=document.createElement("div");e.className="attachment-chips",e.setAttribute("part","attachment-chips");for(let n of t)e.appendChild(lN(n));return e}function lN(t){let e=document.createElement("div");e.className="attachment-chip attachment-chip--ready",e.setAttribute("part","attachment-chip");let n=document.createElement("span");n.className="attachment-chip-icon",n.setAttribute("part","attachment-chip-icon"),n.innerHTML=_p(t.mime),n.setAttribute("aria-hidden","true");let r=document.createElement("span");r.className="attachment-chip-name",r.setAttribute("part","attachment-chip-name"),r.textContent=t.name,r.title=t.name;let o=document.createElement("span");return o.className="attachment-chip-size",o.setAttribute("part","attachment-chip-size"),o.textContent=gl(t.size),e.append(n,r,o),e}function _p(t){return t.startsWith("image/")?Pm:t==="application/pdf"?Lm:t.startsWith("text/")?zm:Mm}function gl(t){if(t<1024)return`${t} B`;let e=["KB","MB","GB"],n=t/1024,r=0;for(;n>=1024&&r<e.length-1;)n/=1024,r+=1;return`${n<10?Math.round(n*10)/10:Math.round(n)} ${e[r]}`}var vl=class{element;#e;#t;#n=[];constructor(e){this.#e=e,this.#t=e.strings??Ee,this.element=document.createElement("div"),this.element.className="attachment-tray",this.element.setAttribute("part","attachment-tray"),this.element.hidden=!0}add(e){let n={localId:Me(),file:e,status:ft.UPLOADING,progress:0,ref:null,error:"",controller:null};this.#n.push(n);let r=this.#r(e);if(r!==null){n.status=ft.ERROR,n.error=r,this.#s(),this.#e.onChange?.();return}this.#s(),this.#e.onChange?.(),this.#o(n)}readyRefs(){let e=[];for(let n of this.#n)n.ref!==null&&e.push(n.ref);return e}hasPending(){return this.#n.some(e=>e.status===ft.UPLOADING)}pendingCount(){return this.#n.filter(e=>e.status===ft.UPLOADING).length}isEmpty(){return this.#n.length===0}clearReady(){this.#n=this.#n.filter(e=>e.status===ft.UPLOADING),this.#s()}clear(){for(let e of this.#n)e.controller?.abort();this.#n=[],this.#s()}dispose(){for(let e of this.#n)e.controller?.abort()}#r(e){return this.#e.maxBytes>0&&e.size>this.#e.maxBytes?F(this.#t.tooLarge,{size:gl(this.#e.maxBytes)}):cN(this.#e.accept,e)?null:this.#t.fileTypeNotAllowed}#o(e){let n=this.#r(e.file);if(n!==null){e.status=ft.ERROR,e.error=n,this.#s(),this.#e.onChange?.();return}e.status=ft.UPLOADING,e.progress=0,e.error="";let r=new AbortController;e.controller=r,this.#s(),this.#e.upload(e.file,o=>{e.progress=o,this.#s()},r.signal).then(o=>{e.status=ft.READY,e.ref=o}).catch(o=>{e.status=ft.ERROR,e.error=o instanceof Error?o.message:this.#t.uploadFailed}).finally(()=>{e.controller=null,this.#s(),this.#e.onChange?.()})}#i(e){e.controller?.abort(),this.#n=this.#n.filter(n=>n!==e),this.#s(),this.#e.onChange?.()}#s(){this.element.replaceChildren(),this.element.hidden=this.#n.length===0;for(let e of this.#n)this.element.appendChild(this.#a(e))}#a(e){let n=document.createElement("div");n.className=`attachment-chip attachment-chip--${e.status}`,n.setAttribute("part","attachment-chip");let r=document.createElement("span");r.className="attachment-chip-icon",r.setAttribute("part","attachment-chip-icon"),r.innerHTML=_p(e.file.type),r.setAttribute("aria-hidden","true");let o=document.createElement("span");o.className="attachment-chip-name",o.setAttribute("part","attachment-chip-name"),o.textContent=e.file.name,o.title=e.file.name;let i=document.createElement("span");if(i.className="attachment-chip-size",i.setAttribute("part","attachment-chip-size"),i.textContent=e.status===ft.ERROR?e.error:gl(e.file.size),n.append(r,o,i),e.status===ft.UPLOADING){let a=document.createElement("div");a.className="attachment-chip-bar",a.setAttribute("part","attachment-chip-bar");let c=document.createElement("div");c.className="attachment-chip-bar-fill",c.setAttribute("part","attachment-chip-bar-fill"),c.style.width=`${Math.round(e.progress*100)}%`,a.appendChild(c),n.appendChild(a)}if(e.status===ft.ERROR){let a=document.createElement("button");a.type="button",a.className="attachment-chip-retry",a.setAttribute("part","attachment-chip-retry"),a.title=this.#t.retry,a.setAttribute("aria-label",this.#t.retryUpload),a.textContent="\u21BB",a.addEventListener("click",()=>this.#o(e)),n.appendChild(a)}let s=document.createElement("button");return s.type="button",s.className="attachment-chip-remove",s.setAttribute("part","attachment-chip-remove"),s.title=this.#t.remove,s.setAttribute("aria-label",this.#t.removeAttachment),s.textContent="\u2715",s.addEventListener("click",()=>this.#i(e)),n.appendChild(s),n}};function cN(t,e){let n=Qr(t).map(i=>i.toLowerCase());if(n.length===0)return!0;let r=e.type.toLowerCase(),o=e.name.toLowerCase();return n.some(i=>i.startsWith(".")?o.endsWith(i):i.endsWith("/*")?r.startsWith(i.slice(0,-1)):r===i)}var bl=class{#e;#t=null;constructor(e){this.#e=e}get tray(){return this.#t}wire(e){this.#t?.element.remove(),this.#t=null;let n=this.#e.element.getAttribute("data-attachments-url"),r=this.#e.uploadHandler()??this.#n(n);if(r===null)return;let o=this.#e.element.getAttribute("data-attachment-accept")??"",i=new vl({upload:r,maxBytes:this.#r(),accept:o,strings:this.#e.strings(),onChange:()=>this.#l(i)});this.#t=i,this.#e.slot.appendChild(this.#t.element),this.#e.fileInput.accept=o,this.#e.button.hidden=!1,this.#o(e),this.#a(i,e)}attach(e){return this.#t===null?!1:(this.#t.add(e),!0)}onFilesPicked(){let e=this.#e.fileInput,n=e.files;if(n!==null)for(let r of Array.from(n))this.#t?.add(r);e.value=""}#n(e){return e===null?null:(n,r,o)=>st(this.#e.headersFor(e),i=>Tp(n,{url:e,headers:i,...this.#e.credentialsOption(),onProgress:r,signal:o}))}#r(){let e=this.#e.element.getAttribute("data-attachment-max-bytes");if(e===null)return Sd;let n=Number.parseInt(e,10);return Number.isFinite(n)&&n>=0?n:Sd}#o(e){let n=this.#e.chat;n.addEventListener("dragover",r=>{r.preventDefault(),n.classList.add("chat--dragover")},{signal:e}),n.addEventListener("dragleave",()=>{n.classList.remove("chat--dragover")},{signal:e}),n.addEventListener("drop",r=>{r.preventDefault(),n.classList.remove("chat--dragover");let o=r.dataTransfer?.files;if(o!==void 0)for(let i of Array.from(o))this.#t?.add(i)},{signal:e})}#i(e,n,r){let o=this.#s(),i=n.getData("text/plain");o===null||i.length<o||(e.preventDefault(),r.add(new File([i],`pasted-${JE()}.txt`,{type:"text/plain"})))}#s(){let e=this.#e.element.getAttribute("data-paste-attach");if(e===null)return Bi;if(e==="off")return null;let n=Number.parseInt(e,10);return Number.isNaN(n)||n<=0?(console.warn(`<ag-ui-chat>: data-paste-attach="${e}" is neither "off" nor a positive number of characters, so the default of ${Bi} is used.`),Bi):n}#a(e,n){this.#e.chat.addEventListener("paste",r=>{let o=r.clipboardData??null;if(o===null)return;let i=Array.from(o.files);if(i.length===0){this.#i(r,o,e);return}o.getData("text/plain")===""&&r.preventDefault();for(let s of i)this.#t?.add(dN(s))},{signal:n})}#l(e){this.#e.element.dispatchEvent(new CustomEvent(fd,{detail:{attachments:e.readyRefs(),pending:e.pendingCount()},bubbles:!0,composed:!0}))}};function JE(){return new Date().toISOString().replace(/[:.]/g,"-")}function dN(t){if(t.name!=="")return t;let e=t.type.split("/")[1]??t.type,n=JE();return new File([t],e===""?`pasted-${n}`:`pasted-${n}.${e}`,{type:t.type})}async function Sp(t,e){let n=new FormData;n.append("audio",t,"recording.webm");let r=await fetch(e.url,We({method:"POST",headers:{...e.headers??{}},body:n},e.credentials));if(!r.ok)throw new Error(await uN(r));let o=await r.json();if(typeof o=="object"&&o!==null&&typeof o.text=="string")return o.text;throw new Error("transcription returned an unreadable response")}async function uN(t){try{let e=await t.json();if(typeof e.error=="string")return e.error}catch{}return`transcription failed (${t.status})`}var QE=12e4,yl=class{element;#e;#t;#n;#r="idle";#o=null;#i=null;#s=[];#a=null;#l=!1;#c=!1;#d={};constructor(e){this.#e=e.transcribe,this.#t=e.onText,this.#n=e.strings??Ee,this.element=document.createElement("button"),this.element.type="button",this.element.className="voice-btn",this.element.setAttribute("part","voice-button");let n=document.createElement("slot");n.name="icon-voice",n.innerHTML=dm,this.element.append(n),this.#b("idle"),this.element.addEventListener("click",()=>{this.toggle()})}async toggle(){if(this.#r==="recording"){this.#h();return}this.#r!=="transcribing"&&await this.#p()}async#p(){let e={};this.#d=e;let n;try{n=await navigator.mediaDevices.getUserMedia({audio:!0})}catch{n=null}if(e!==this.#d||this.#c){for(let o of n?.getTracks()??[])o.stop();return}if(n===null){this.#v(this.#n.transcriptionFailed);return}this.#i=n,this.#s=[],this.#l=!1;let r;try{r=new MediaRecorder(n),r.addEventListener("dataavailable",o=>{this.#s.push(o.data)}),r.addEventListener("stop",()=>{this.#u(r.mimeType)}),this.#o=r,r.start()}catch{this.#v(this.#n.transcriptionFailed);return}this.#a=setTimeout(()=>{this.#l=!0,this.#h()},QE),this.#b("recording")}#h(){this.#g(),this.#o?.stop()}#g(){this.#a!==null&&(clearTimeout(this.#a),this.#a=null)}dispose(){this.#c=!0,this.#g(),this.#o!==null&&this.#o.state!=="inactive"&&this.#o.stop(),this.#o=null,this.#m()}async#u(e){if(this.#c)return;this.#m(),this.#b("transcribing");let n=new Blob(this.#s,{type:e||"audio/webm"});try{let r=await this.#e(n);if(this.#c)return;this.#b("idle"),this.#l&&(this.element.title=F(this.#n.recordingLimit,{n:QE/6e4})),r!==""&&this.#t(r)}catch(r){this.#v(r instanceof Error?r.message:this.#n.transcriptionFailed)}finally{this.#o=null}}#m(){for(let e of this.#i?.getTracks()??[])e.stop();this.#i=null}#v(e){this.#c||(this.#m(),this.#o=null,this.#b("idle"),this.element.title=e)}#b(e){this.#r=e,this.element.dataset.state=e;let n=this.#x(e);this.element.title=n,this.element.setAttribute("aria-label",n),this.element.setAttribute("aria-pressed",String(e==="recording")),this.element.disabled=e==="transcribing"}#x(e){return e==="recording"?this.#n.stopRecording:e==="transcribing"?this.#n.transcribing:this.#n.recordVoice}};var wl=class{#e;#t=null;constructor(e){this.#e=e}wire(){this.#t?.element.remove(),this.#t=null;let e=this.#e.element.getAttribute("data-transcribe-url"),n=this.#e.transcribeHandler()??this.#n(e);n!==null&&(this.#t=new yl({transcribe:n,onText:r=>this.#r(r),strings:this.#e.strings()}),this.#e.slot.appendChild(this.#t.element))}dispose(){this.#t?.dispose()}#n(e){return e===null?null:n=>st(this.#e.headersFor(e),r=>Sp(n,{url:e,headers:r,...this.#e.credentialsOption()}))}#r(e){let n=this.#e.input,r=n.value.trim();n.value=r===""?e:`${r} ${e}`,this.#e.onInput(),n.focus()}};var El=class{chips;palette;#e;#t=[];#n=!1;#r=!1;#o=[];#i=0;#s=null;constructor(e){this.#e=e,this.chips=document.createElement("div"),this.chips.className="skill-chips",this.chips.setAttribute("part","skill-chips"),this.chips.hidden=!0,this.palette=document.createElement("div"),this.palette.className="skill-palette",this.palette.setAttribute("part","skill-palette"),this.palette.setAttribute("role","listbox"),this.palette.hidden=!0}setSkills(e){this.#t=e,this.#p()}enableChips(e){this.#n=e,this.#p()}enableSlash(e){this.#r=e}setManage(e,n){this.#s=e===null?null:{label:e,onManage:n}}isOpen(){return!this.palette.hidden}onInput(e){this.#r&&e.startsWith("/")?this.#a(e.slice(1)):this.close()}onKeydown(e){return this.isOpen()?e.key==="ArrowDown"?(this.#l(1),!0):e.key==="ArrowUp"?(this.#l(-1),!0):e.key==="Escape"?(this.close(),!0):e.key==="Enter"?this.#i===this.#o.length?(this.#d(),!0):(this.#o.slice(this.#i,this.#i+1).forEach(n=>{this.#c(n)}),!0):!1:!1}close(){this.palette.hidden=!0,this.palette.replaceChildren()}#a(e){let n=e.trim().toLowerCase(),r=this.#t.filter(o=>o.name.toLowerCase().includes(n)||o.title.toLowerCase().includes(n));if(r.length===0&&(this.#s===null||n!=="")){this.close();return}this.#o=r,this.#i=0,this.#h(),this.palette.hidden=!1}#l(e){let n=this.#o.length+(this.#s===null?0:1);this.#i=(this.#i+e+n)%n,this.#h()}#c(e){this.close(),this.#e(e)}#d(){let e=this.#s;this.close(),e.onManage()}#p(){this.chips.replaceChildren();let e=this.#n?this.#t.filter(n=>n.chip===!0):[];this.chips.hidden=e.length===0;for(let n of e){let r=document.createElement("button");r.type="button",r.className="skill-chip",r.setAttribute("part","skill-chip"),r.textContent=n.title,r.title=`/${n.name}`,r.addEventListener("click",()=>this.#c(n)),this.chips.appendChild(r)}}#h(){if(this.palette.replaceChildren(),this.#o.forEach((e,n)=>{let r=document.createElement("button");r.type="button",r.className="skill-item",r.setAttribute("part","skill-item"),r.setAttribute("role","option"),r.setAttribute("aria-selected",n===this.#i?"true":"false");let o=document.createElement("span");o.className="skill-item-title",o.setAttribute("part","skill-item-title");let i=document.createElement("code");if(i.className="skill-item-token",i.setAttribute("part","skill-item-token"),i.textContent=`/${e.name}`,o.append(i,document.createTextNode(` ${e.title}`)),r.appendChild(o),e.description!==void 0){let s=document.createElement("span");s.className="skill-item-desc",s.setAttribute("part","skill-item-desc"),s.textContent=e.description,r.appendChild(s)}r.addEventListener("click",()=>this.#c(e)),this.palette.appendChild(r)}),this.#s!==null){let e=document.createElement("button");e.type="button",e.className="skill-item skill-item--manage",e.setAttribute("part","skill-item skill-manage"),e.setAttribute("role","option");let n=this.#i===this.#o.length;e.setAttribute("aria-selected",n?"true":"false"),e.textContent=this.#s.label,e.addEventListener("click",()=>this.#d()),this.palette.appendChild(e)}}};function xl(t,e,n){t.hidden=!1;let r=e.top-n.top,o=r<6+t.offsetHeight;t.dataset.below=String(o),t.style.top=`${o?e.bottom-n.top+6:r-6}px`;let i=t.offsetWidth/2,s=e.left+e.width/2-n.left;t.style.left=`${Math.min(Math.max(s,i),n.width-i)}px`}var hN=500;function ii(t,e=[],n){for(let r of TN(e)){if(!t.contains(r.startContainer)||!t.contains(r.endContainer))continue;let o=document.createRange();o.setStart(r.startContainer,r.startOffset),o.setEnd(r.endContainer,r.endOffset);let i=gN(o).trim();if(i!=="")return{text:i,rect:xN(o,n)}}return null}function kp(t){let e=pN(t);return e.length===0?"":`${mN(e.join(`
`)).split(`
`).map(o=>`> ${o}`.trimEnd()).join(`
`)}

`}function pN(t){let e=t.split(/\r\n?|\n/).map(i=>i.trimEnd()),n=e.filter(i=>i!=="").map(fN),r=n.length===0?0:Math.min(...n),o=[];for(let i of e){let s=i.slice(r);s===""&&(o.length===0||o[o.length-1]==="")||o.push(s)}for(;o[o.length-1]==="";)o.pop();return o}function fN(t){return t.length-t.trimStart().length}function mN(t){return t.length>500?`${t.slice(0,500).trimEnd()}...`:t}function gN(t){let e="";for(let n of wN(t)){let r=n.parentElement;if(!EN(r))continue;let o=n===t.startContainer?t.startOffset:0,i=n===t.endContainer?t.endOffset:n.data.length;e+=vN(n.data.slice(o,i),r)}return e}function vN(t,e){return bN.has(yN(e))?t:t.replace(/[^\S\n]*\n[^\S\n]*/g,`
`).replace(/[^\S\n]+/g," ")}var bN=new Set(["pre","pre-wrap","break-spaces"]);function yN(t){return window.getComputedStyle(t).whiteSpace}function wN(t){let e=t.commonAncestorContainer;if(e.nodeType===Node.TEXT_NODE)return[e];let n=[],r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=r.nextNode();o!==null;o=r.nextNode())t.intersectsNode(o)&&n.push(o);return n}function EN(t){return typeof t.checkVisibility!="function"?!0:t.checkVisibility({contentVisibilityAuto:!0,opacityProperty:!0,visibilityProperty:!0})}function xN(t,e){let n=[...t.getClientRects()];if(n.length===0)return t.getBoundingClientRect();if(e===void 0)return n[0];let r=n[0],o=ex(r,e);for(let i of n.slice(1)){let s=ex(i,e);s<o&&(o=s,r=i)}return r}function ex(t,e){let n=Math.max(t.left-e.x,0,e.x-t.right),r=Math.max(t.top-e.y,0,e.y-t.bottom);return Math.hypot(n,r)}function TN(t){let e=window.getSelection();if(e===null)return[];let n=[..._N(e,t)];return e.rangeCount>0&&n.push(e.getRangeAt(0)),n}function _N(t,e){let n=t.getComposedRanges;if(n===void 0)return[];try{return n.call(t,{shadowRoots:e})}catch{return n.call(t,...e)}}var SN=`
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
`;function Ap(t){let{within:e,exclude:n,onQuote:r}=t,o=new CSSStyleSheet;o.replaceSync(SN),document.adoptedStyleSheets=[...document.adoptedStyleSheets,o];let i=document.createElement("button");i.type="button",i.className="ag-ui-quote-offer",i.textContent=t.label,i.hidden=!0,document.body.append(i);let s="",a=()=>{i.hidden=!0,s=""},c=d=>{if(d.composedPath().includes(n)){a();return}if(kN()){a();return}let u=d instanceof MouseEvent?{x:d.clientX,y:d.clientY}:void 0,h=ii(e,[],u);if(h===null){a();return}s=h.text,xl(i,h.rect,{top:0,left:0,width:document.documentElement.clientWidth})},l=d=>{i.contains(d.target)||a()};return e.addEventListener("mouseup",c),e.addEventListener("keyup",c),e.addEventListener("mousedown",l),document.addEventListener("scroll",a,!0),window.addEventListener("resize",a),i.addEventListener("mousedown",d=>{d.preventDefault()}),i.addEventListener("click",()=>{let d=s;window.getSelection()?.removeAllRanges(),a(),r(d)}),{element:i,detach(){e.removeEventListener("mouseup",c),e.removeEventListener("keyup",c),e.removeEventListener("mousedown",l),document.removeEventListener("scroll",a,!0),window.removeEventListener("resize",a),i.remove(),document.adoptedStyleSheets=document.adoptedStyleSheets.filter(d=>d!==o)}}}function kN(){let t=document.activeElement;return t===null?!1:t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable===!0}var Tl=class{button=document.createElement("button");#e;#t="";#n=null;constructor(e){this.#e=e}insert(e){let n=kp(e);if(n==="")return;let r=this.#e.input,o=r.value.replace(/\s+$/,"");r.value=o===""?n:`${o}

${n}`,this.#e.autoGrow(),r.focus();let i=r.value.length;r.setSelectionRange(i,i)}offerInPage(e){this.#n?.detach();let n=Ap({within:e,label:this.#e.strings().quoteSelection,exclude:this.#e.element,onQuote:r=>this.#e.quote(r)});return this.#n=n,()=>{n.detach(),this.#n===n&&(this.#n=null)}}detachPageOffer(){this.#n?.detach(),this.#n=null}mount(e){let n=this.button;n.className="quote-selection",n.type="button",n.setAttribute("part","quote-selection"),n.textContent=this.#e.strings().quoteSelection,n.hidden=!0,n.addEventListener("mousedown",o=>{o.preventDefault()},{signal:e}),n.addEventListener("click",()=>{this.#e.quote(this.#t),window.getSelection()?.removeAllRanges(),this.#i()},{signal:e});let r=this.#e.messages;r.addEventListener("mouseup",o=>this.#o(o),{signal:e}),r.addEventListener("keyup",()=>this.#o(),{signal:e}),r.addEventListener("mousedown",()=>this.#i(),{signal:e})}#r(){return this.#e.element.getAttribute("data-quote-selection")!=="false"}#o(e){if(!this.#r())return;let n=e===void 0?void 0:{x:e.clientX,y:e.clientY},r=ii(this.#e.messages,[this.#e.root],n);if(r===null){this.#i();return}this.#t=r.text,xl(this.button,r.rect,this.#e.messagesWrap.getBoundingClientRect())}#i(){this.button.hidden=!0,this.#t=""}};function si(t,e=Date.now(),n=Ee){if(!Number.isFinite(t))return n.justNow;let r=Math.round((e-t)/1e3);if(r<60)return n.justNow;let o=Math.round(r/60);if(o<60)return F(n.minutesAgo,{n:o});let i=Math.round(o/60);if(i<24)return F(n.hoursAgo,{n:i});let s=Math.round(i/24);return s<7?F(n.daysAgo,{n:s}):F(n.weeksAgo,{n:Math.round(s/7)})}function _l(t){let e=t.activeElement;if(e!==null)return e;let n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;return n===document.body?null:n}function tx(t){return t.preview!==void 0&&t.preview!==null&&t.preview!==""?t.preview:null}function nx(t){return t.replace(/\s+/g," ").trim()}var ai=class{element;#e;#t;#n;#r=null;#o=null;#i;#s=[];constructor(e,n=Ee){this.#e=e,this.#i=n,this.element=document.createElement("div"),this.element.className="checkpoints",this.element.setAttribute("part","checkpoints"),this.element.setAttribute("role","dialog"),this.element.setAttribute("aria-label",n.checkpoints),this.element.tabIndex=-1,this.element.hidden=!0;let r=document.createElement("div");r.className="checkpoints-header",r.setAttribute("part","checkpoints-header"),this.#n=document.createElement("span"),this.#n.className="checkpoints-title",this.#n.setAttribute("part","checkpoints-title"),this.#n.textContent=n.checkpoints,r.append(this.#n),this.#t=document.createElement("div"),this.#t.className="checkpoints-list",this.#t.setAttribute("part","checkpoints-list"),this.element.append(r,this.#t),this.element.addEventListener("keydown",o=>this.#d(o))}setRuns(e){this.#s=e,this.#p()}setRelativeTimeFormatter(e){this.#o=e}#a(e){return this.#o!==null?this.#o(e):si(e,Date.now(),this.#i)}setStrings(e){this.#i=e,this.element.setAttribute("aria-label",e.checkpoints),this.#n.textContent=e.checkpoints,this.#p()}open(){this.open_||(this.#r=_l(this.element.getRootNode()),this.element.hidden=!1,(this.#c()[0]??this.element).focus())}close(){this.open_&&(this.element.hidden=!0,this.#r?.focus(),this.#r=null)}#l(){return this.element.getRootNode().activeElement}#c(){return Array.from(this.element.querySelectorAll("button, [tabindex]")).filter(e=>!e.hidden)}#d(e){if(e.key==="Escape"){e.stopPropagation(),this.close();return}if(e.key!=="Tab")return;let n=this.#c(),r=n[0],o=n[n.length-1],i=this.#l();e.shiftKey&&i===r?(e.preventDefault(),o?.focus()):!e.shiftKey&&i===o&&(e.preventDefault(),r?.focus())}get open_(){return!this.element.hidden}#p(){if(this.#t.replaceChildren(),this.#s.length===0){let n=document.createElement("div");n.className="checkpoints-empty",n.setAttribute("part","checkpoints-empty"),n.textContent=this.#i.noCheckpoints,this.#t.append(n);return}let e=this.#h();for(let n of this.#s)this.#t.append(this.#g(n,e))}#h(){let e=new Set,n=new Set;for(let r of this.#s){let o=tx(r);if(o===null)continue;let i=nx(o);e.has(i)&&n.add(i),e.add(i)}return n}#g(e,n){let r=document.createElement("div");r.className="checkpoint-row",r.setAttribute("part","checkpoint-row");let o=tx(e),i=e.started_at===null?null:this.#a(Date.parse(e.started_at)),s=document.createElement("span");if(s.className="checkpoint-label",s.setAttribute("part","checkpoint-label"),s.textContent=o??i??e.run_id,r.append(s),o!==null&&i!==null){let l=document.createElement("span");l.className="checkpoint-time",l.setAttribute("part","checkpoint-time"),l.textContent=i,r.append(l)}if((o===null?i!==null:n.has(nx(o)))&&e.run_id!==""){let l=document.createElement("span");l.className="checkpoint-id",l.setAttribute("part","checkpoint-id"),l.textContent=e.run_id.slice(0,8),l.title=e.run_id,r.append(l)}if(e.parent_run_id!==null){let l=document.createElement("span");l.className="checkpoint-branch",l.setAttribute("part","checkpoint-branch"),l.textContent=this.#i.forkedRun,l.title=e.parent_run_id,r.append(l)}let c=document.createElement("span");return c.className="checkpoint-actions",c.setAttribute("part","checkpoint-actions"),c.append(this.#u(e.run_id,"resume",this.#i.resumeRun),this.#u(e.run_id,"fork",this.#i.forkRun)),r.append(c),r}#u(e,n,r){let o=document.createElement("button");return o.type="button",o.className=`checkpoint-action checkpoint-${n}`,o.setAttribute("part",`checkpoint-action checkpoint-${n}`),o.textContent=r,o.addEventListener("click",()=>{this.close(),this.#e(e,n)}),o}};function Rp(t){let e=rl(t,"attachments");return Array.isArray(e)?e.filter(AN):[]}function AN(t){if(typeof t!="object"||t===null)return!1;let e=t;return typeof e.id=="string"&&typeof e.name=="string"&&typeof e.mime=="string"&&typeof e.size=="number"&&(e.url===void 0||typeof e.url=="string")}var li=class{#e;#t;#n;#r;constructor(e,n=()=>({}),r=()=>{},o=()=>!1){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n,this.#n=r,this.#r=o}async list(){try{let e=await at(this.#t(),this.#t,r=>fetch(this.#e,We({method:"GET",headers:{Accept:"application/json",...r}},this.#n())),this.#r());return e.ok?(await e.json()).runs??[]:[]}catch{return[]}}async continuable(){return(await this.list()).filter(e=>e.continuable)}resumeUrl(e){return this.#o("resume",e)}forkUrl(e){return this.#o("fork",e)}#o(e,n){return`${this.#e.slice(0,-5)}${e}/${encodeURIComponent(n)}/`}};function ci(t){return t===dt.FAILED?ie.ERROR:t===dt.DENIED?ie.DECLINED:t===dt.INTERRUPTED?ie.INTERRUPTED:ie.DONE}var rx="wake";function Ip(t){let e=Object(t).origin;return typeof e=="string"?e:null}function Sl(t){let e=Ip(t);if(e!=="task_output"&&e!=="task_question")return null;let n=Object(Object(t).task);return typeof n.body!="string"?null:{origin:e,agentName:typeof n.agentName=="string"?n.agentName:"",threadId:typeof n.threadId=="string"?n.threadId:"",body:n.body,outcome:typeof n.outcome=="string"?n.outcome:null}}function kl(t,e){let n=document.createElement("div");n.className="child-report",n.setAttribute("part","child-report"),n.setAttribute("data-origin",t.origin),t.outcome!==null&&n.setAttribute("data-outcome",t.outcome);let r={agent:t.agentName},o=document.createElement("div");o.className="child-report-title",o.textContent=F(t.origin==="task_output"?e.childReport:e.childQuestion,r);let i=document.createElement("div");if(i.className="child-report-body",i.textContent=t.body,n.append(o,i),t.threadId!==""){let s=document.createElement("button");s.type="button",s.className="child-report-link",s.setAttribute("part","child-report-link"),s.setAttribute("data-thread-id",t.threadId),s.setAttribute("data-agent-id",t.agentName),s.textContent=F(e.childSessionOpen,r),n.append(s)}return n}function Al(t,e){let n=Object(t);if(n.model_fallback!==!0||typeof n.model_id!="string"||n.model_id==="")return null;let r=document.createElement("p");return r.className="answered-by-model",r.setAttribute("part","answered-by-model"),r.textContent=F(e.answeredByModel,{model:n.model_id}),r}function Rl(t,e,n){let r=CN(t,e);if(r.length===0)return null;let o=document.createElement("details");o.className="citations",o.setAttribute("part","citations");let i=document.createElement("summary");i.className="citations-summary",i.textContent=n.citations.replace("{count}",String(r.length));let s=document.createElement("ol");s.className="citation-list";for(let a of r)s.append(RN(a,n));return o.append(i,s),o}function RN(t,e){let n=document.createElement("li");if(n.className="citation",t.quote!==null){let r=document.createElement(t.quote.kind==="marker"?"code":"q");r.className=`citation-anchor citation-anchor--${t.quote.kind}`,r.textContent=t.quote.text,n.append(r)}for(let r of t.sources)n.append(IN(r,e));return n}function IN(t,e){let n=document.createElement("div");if(n.className="citation-source",t.href===null){let r=document.createElement("span");r.className="citation-title",r.textContent=t.label===""?e.citationDocument:t.label,n.append(r)}else{let r=document.createElement("a");r.className="citation-title",r.href=t.href,r.target="_blank",r.rel="noopener noreferrer",r.textContent=t.label,n.append(r)}for(let r of t.excerpts){let o=document.createElement("blockquote");o.className="citation-excerpt",o.textContent=r,n.append(o)}return n}function CN(t,e){if(!Array.isArray(t))return[];let n=[];for(let r of t){let o=Np(r),i=Array.isArray(o?.sources)?o.sources.flatMap(s=>NN(s)??[]):[];i.length>0&&n.push({sources:i,quote:ON(o?.anchor,e)})}return n}function NN(t){let e=Np(t),n=Cp(e?.title),r=Array.isArray(e?.excerpts)?e.excerpts.filter(o=>typeof o=="string"&&o.trim()!==""):[];if(e?.kind==="web"){let o=Cp(e.url),i=MN(o);return o===""?null:{label:n===""?o:n,href:i,excerpts:r}}return e?.kind==="document"?{label:n===""?Cp(e.document_id):n,href:null,excerpts:r}:null}function ON(t,e){let n=Np(t),r=n?.kind,o=n?.start,i=n?.end;if(r!=="content"&&r!=="marker"||!Number.isInteger(o)||!Number.isInteger(i)||o<0||o>=i||i>e.length)return null;let s=e.slice(o,i).trim();return s===""?null:{kind:r,text:s}}function MN(t){try{let e=new URL(t);return e.protocol==="http:"||e.protocol==="https:"?e.href:null}catch{return null}}function Cp(t){return typeof t=="string"?t.trim():""}function Np(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)?t:null}var Il=class{#e;#t="";#n=[];#r=0;#o=0;#i=null;#s=null;#a=null;#l=null;#c=null;constructor(e){this.#e=e}get threadId(){return this.#t}get restored(){return this.#n}get continuation(){return this.#a}adoptActiveThread(){this.#t=this.#e.conversationStore().threadId()}startThread(){this.#t=el(this.#e.conversationStore())}stopContinuation(){this.#a?.cancel(),this.#a=null}forgetRestored(){this.#n=[],this.#r+=1,this.#o+=1,this.#d()}#d(){let e=this.#l;this.#l=null,e?.()}reapUnsent(){this.#e.conversationStore().isUnsent?.(this.#t)===!0&&this.#e.conversationStore().clear(this.#t)}runs(){let e=this.#e.element.getAttribute("data-runs-url");return e===null||e===""?null:(this.#s===null&&(this.#s=new li(e,()=>this.#e.headersFor(e),()=>this.#e.requestCredentials(),()=>this.#e.retryUnauthorized())),this.#s)}openThreads(){this.#e.checkpoints.close(),this.refreshDrawer(),this.#e.drawer.open()}openCheckpoints(){this.#e.drawer.close(),this.#h(),this.#e.checkpoints.open()}switchThread(e){if(e===this.#t)return this.#c?.threadId===e?this.#c.done:Promise.resolve();let n=this.#t,r=this.#p(e,n).finally(()=>{this.#c===o&&(this.#c=null)}),o={threadId:e,done:r};return this.#c=o,r}async#p(e,n){this.#e.cancelRun(),this.#e.resetState(),this.#e.conversationStore().setActiveThread(e),this.#t=e,this.#e.setRunning(!1);try{await this.rehydrate("switch")}catch(r){throw this.#t===e&&(this.#t=n,this.#e.conversationStore().setActiveThread(n),await this.rehydrate(null).catch(()=>{})),r}}renameThread(e,n){this.#e.conversationStore().renameThread(e,n),this.refreshDrawer()}deleteThread(e){let n=e===this.#t;n&&this.#e.stopRun(),this.#e.conversationStore().clear(e),this.#e.threadDeleted(e),n&&(this.#e.resetState(),this.adoptActiveThread(),this.#e.setRunning(!1),this.#e.threadChanged(this.#t,"delete")),this.refreshDrawer()}async refreshDrawer(){this.#e.drawer.setRelativeTimeFormatter(this.#e.formatRelativeTime());let e=await this.#e.conversationStore().listThreads();this.#e.drawer.setThreads(e,this.#t),this.#e.threadsListed(e)}async#h(){let e=this.runs();this.#e.checkpoints.setRelativeTimeFormatter(this.#e.formatRelativeTime()),this.#e.checkpoints.setRuns(e===null?[]:await e.continuable())}async continueRun(e,n){let r=this.runs();if(r===null)return;if(this.#e.running()||this.#a!==null){let a=this.#e.strings();this.#g(this.#l===null?a.continueWhileRunning:a.continueWhileLoading);return}let o=this.#e.input.value.trim();if(o===""){this.#g(this.#e.strings().continueNeedsTurn);return}this.#e.recordTurn(o),this.#e.input.value="",this.#e.autoGrow();let i=this.#r,s=this.#e.buildClient({endpoint:n==="resume"?r.resumeUrl(e):r.forkUrl(e),initialMessages:[],follows:this.#e.client()?.messages??this.#n,onSaved:a=>{i===this.#r&&(this.#n=a,this.#e.releaseClient())}});this.#a=s;try{if(this.#e.announceTurn(o),this.#a!==s)return;await s.send(o)}finally{this.#a===s&&(this.#a=null,this.#e.continuationEnded())}}#g(e){this.#e.hint.textContent=e,this.#e.hint.hidden=!1,this.#e.input.focus()}async rehydrate(e){this.#o+=1;let n=this.#o,r=this.#t,o=this.#e.conversationStore();this.#i={generation:n,store:o,threadId:r};let i=o.loadCheckpoint(r),s=i===null&&o.isUnsent?.(r)!==!0,a=s?this.#e.runningOnServer(r):null,c=s?o.waitingInterrupts?.(r).then(zN,()=>Op)??null:null,l=i===null?new Promise(h=>{this.#l=h}):null,d=this.#l,u=this.#e.holdRun(l);try{this.#e.element.setAttribute("data-restoring","");let h;try{h=await o.loadMessages(r)}finally{n===this.#o&&this.#e.element.removeAttribute("data-restoring")}let m=Op;if(c!==null&&(m=await c),!this.#u(n)){this.#m(o,r,i);return}if(h!==null){let p=this.#e.strings().callNotFinished,v=nl(h,A=>({id:Me(),role:"tool",content:p,toolCallId:A,metadata:{outcome:dt.INTERRUPTED}}),new Set(i===null?m.map(({toolCallId:A})=>A):[i.toolCallId]));this.#n=v;for(let A of v)if(this.replay(A),!this.#u(n)){this.#m(o,r,i);return}}let f=a!==null&&await a;if(!this.#u(n)){this.#m(o,r,i);return}if(i===null&&!f&&this.#b(r,h),e!==null&&this.#e.threadChanged(r,e),i!==null){if(!this.#u(n)){this.#m(o,r,i);return}await this.#y(i,n)}else f&&this.#u(n)?this.#e.reattach():m.length>0&&this.#u(n)&&this.#e.answerParked(m)}finally{u.release(),this.#l===d&&this.#d()}}#u(e){return e===this.#o&&this.#e.element.isConnected}#m(e,n,r){r!==null&&!this.#v(e,n)&&e.saveCheckpoint(n,null)}#v(e,n){let r=this.#i;return r?.generation===this.#o&&r.store===e&&r.threadId===n}#b(e,n){let r=n?.at(-1);if(r===void 0||r.role!==ct.USER)return;let o=this.#e.listedStatus(e);o==="running"||o==="waiting"||this.#e.transcript.appendNotice("\u26A0",this.#e.strings().runInterrupted,"interrupted")}replay(e){if(e.subagentRunId!==void 0)return;let n=typeof e.content=="string"?e.content:"";if(e.role===ct.USER){let r=e.metadata,o=Sl(r);if(o!==null){this.#e.transcript.ensureGroup().append(kl(o,this.#e.strings())),this.#e.transcript.afterGrew();return}if(Ip(r)===rx)return;let i=Rp(e);if(n!==""||i.length>0){let s=this.#e.appendMessage(ct.USER,n);i.length>0&&s.appendChild(ml(i))}return}if(e.role===ct.ASSISTANT){if(n!==""){let r=this.#e.appendMessage(ct.ASSISTANT,n);r.classList.add("message--restored");let o=Al(e.metadata,this.#e.strings());o!==null&&r.append(o);let i=Rl(e.metadata?.citations,n,this.#e.strings());i!==null&&r.append(i);let s=e.id;this.#e.actions.attach(r,typeof s=="string"&&s!==""?{messageId:s}:{rateable:!1})}for(let r of PN(e.toolCalls)){let o={id:r.id,name:r.function.name,args:this.#x(r.function.arguments),metadata:r.metadata};if(this.#e.transcript.noticeIfSkillLoad(o))continue;this.#e.transcript.setCardElement(o.id,this.#e.transcript.cardFor(o).element);let i=this.#e.tools.resolve(o.name)?.render;i!==void 0&&this.#e.transcript.renderToolOutput(i,o)}return}if(e.role==="activity"){let r=e;typeof r.activityType=="string"&&this.#e.activities.draw(e.id,r.activityType,r.content,!1);return}if(e.role==="tool"){let r=this.#e.transcript.card(e.toolCallId);if(r!==void 0){let o=Or(e.content);r.settle(ci(rl(e,"outcome")),o,Object(e.metadata).answered_by),this.#e.childSessions.attach(r,o)}}}#x(e){if(typeof e!="string")return{};try{let n=JSON.parse(e);if(typeof n=="object"&&n!==null)return n}catch{}return{}}async#y(e,n){this.#e.conversationStore().saveCheckpoint(this.#t,null);let r=this.#e.ensureClient(),o=JSON.stringify(this.#e.navigationResult().call(this.#e.element,e));this.#u(n)&&(r.addToolResult(e.toolCallId,o),this.#e.transcript.card(e.toolCallId)?.settle(ie.DONE,o),await r.resume())}};function PN(t){return Array.isArray(t)?t.filter(LN):[]}function LN(t){if(typeof t!="object"||t===null)return!1;let e=t;return typeof e.id=="string"&&typeof e.function?.name=="string"}var Op=[];function zN(t){return t.every(n=>n.toolCallId!==void 0&&n.metadata?.kind==="approval")?t:Op}var DN=8,$N=1440*60*1e3,Cl=class{element;#e;#t;#n;#r;#o;#i=null;#s;#a=[];#l="";#c;#d;#p="";#h="auto";#g=null;constructor(e,n=Ee){this.#e=e,this.#s=n,this.element=document.createElement("div"),this.element.className="drawer",this.element.setAttribute("part","drawer"),this.element.hidden=!0;let r=document.createElement("div");r.className="drawer-backdrop",r.setAttribute("part","drawer-backdrop"),r.addEventListener("click",()=>this.close()),this.#t=document.createElement("div"),this.#t.className="drawer-panel",this.#t.setAttribute("part","drawer-panel"),this.#t.setAttribute("role","dialog"),this.#t.setAttribute("aria-modal","true"),this.#t.setAttribute("aria-label",n.chatHistory),this.#t.addEventListener("keydown",i=>this.#v(i));let o=document.createElement("div");o.className="drawer-header",o.setAttribute("part","drawer-header"),this.#n=document.createElement("span"),this.#n.className="drawer-title",this.#n.setAttribute("part","drawer-title"),this.#n.textContent=n.chats,this.#r=document.createElement("button"),this.#r.type="button",this.#r.className="drawer-new",this.#r.setAttribute("part","drawer-new"),this.#r.textContent=n.newChat,this.#r.addEventListener("click",()=>{this.close(),this.#e.onNew()}),this.#c=document.createElement("button"),this.#c.type="button",this.#c.className="drawer-close",this.#c.setAttribute("part","drawer-close"),this.#c.title=n.closeHistory,this.#c.setAttribute("aria-label",n.closeHistory),this.#c.append(document.createTextNode("\xD7")),this.#c.addEventListener("click",()=>this.close()),o.append(this.#n,this.#r,this.#c),this.#d=document.createElement("input"),this.#d.type="search",this.#d.className="drawer-filter",this.#d.setAttribute("part","drawer-filter"),this.#d.placeholder=n.searchConversations,this.#d.setAttribute("aria-label",n.searchConversations),this.#d.addEventListener("input",()=>{this.#p=this.#d.value.trim().toLowerCase(),this.#b()}),this.#o=document.createElement("div"),this.#o.className="drawer-list",this.#o.setAttribute("part","drawer-list"),this.#t.append(o,this.#d,this.#o),this.element.append(r,this.#t)}setRelativeTimeFormatter(e){this.#i=e}#u(e){return this.#i!==null?this.#i(e):si(e,void 0,this.#s)}setStrings(e){this.#s=e,this.#t.setAttribute("aria-label",e.chatHistory),this.#n.textContent=e.chats,this.#r.textContent=e.newChat,this.#c.title=e.closeHistory,this.#c.setAttribute("aria-label",e.closeHistory),this.#d.placeholder=e.searchConversations,this.#d.setAttribute("aria-label",e.searchConversations),this.#b()}isOpen(){return!this.element.hidden}open(){this.isOpen()||(this.#g=_l(this.element.getRootNode()),this.element.hidden=!1,this.#r.focus())}close(){this.isOpen()&&(this.element.hidden=!0,this.#g?.focus(),this.#g=null)}toggle(){this.isOpen()?this.close():this.open()}#m(){return this.element.getRootNode().activeElement}#v(e){if(e.key==="Escape"){e.preventDefault(),this.close();return}if(e.key!=="Tab")return;let n=Array.from(this.#t.querySelectorAll("button, input, [tabindex]")).filter(s=>!s.hidden),r=n[0],o=n[n.length-1],i=this.#m();e.shiftKey&&i===r?(e.preventDefault(),o?.focus()):!e.shiftKey&&i===o&&(e.preventDefault(),r?.focus())}setSearchMode(e){this.#h=e,this.#b()}setThreads(e,n){this.#a=e,this.#l=n,this.#b()}#b(){this.#o.replaceChildren();let e=this.#h==="auto"?this.#a.length<DN:this.#h==="never";this.#d.hidden=e,e&&this.#p!==""&&(this.#d.value="",this.#p="");let n=this.#k();if(n.length===0){let a=document.createElement("div");a.className="drawer-empty",a.setAttribute("part","drawer-empty"),a.textContent=this.#a.length===0?this.#s.noConversations:this.#s.noMatches,this.#o.appendChild(a);return}let{roots:r,children:o}=this.#y(n),i=this.#E(r),s=new Set;for(let[a,c]of i){if(i.length>1){let l=document.createElement("div");l.className="drawer-group-label",l.setAttribute("part","drawer-group-label"),l.setAttribute("role","heading"),l.setAttribute("aria-level","3"),l.textContent=a,this.#o.appendChild(l)}for(let l of c)this.#x(l,o,s,this.#o,!1)}}#x(e,n,r,o,i){r.add(e.threadId),o.appendChild(this.#f(e,i));let s=(n.get(e.threadId)??[]).filter(c=>!r.has(c.threadId));if(s.length===0)return;let a=document.createElement("div");a.className="drawer-children",a.setAttribute("part","drawer-children"),o.appendChild(a);for(let c of s)this.#x(c,n,r,a,!0)}#y(e){let n=new Set(e.map(a=>a.threadId)),r=[],o=new Map;for(let a of e){let c=a.parent?.threadId;if(c===void 0||!n.has(c)){r.push(a);continue}let l=o.get(c);l===void 0?o.set(c,[a]):l.push(a)}let i=new Set,s=a=>{if(!i.has(a.threadId)){i.add(a.threadId);for(let c of o.get(a.threadId)??[])s(c)}};for(let a of r)s(a);for(let a of e)i.has(a.threadId)||(r.push(a),s(a));return{roots:r,children:o}}#E(e){let n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime(),o=[],i=[],s=[];for(let c of e){let l=c.updatedAt;(l>=r?o:l>=r-7*$N?i:s).push(c)}return[[this.#s.threadsToday,o],[this.#s.threadsPreviousWeek,i],[this.#s.threadsOlder,s]].filter(([,c])=>c.length>0)}#k(){return this.#p===""?this.#a:this.#a.filter(e=>e.title.toLowerCase().includes(this.#p)||e.preview.toLowerCase().includes(this.#p))}#f(e,n){let r=document.createElement("div");r.className="drawer-row",r.setAttribute("part","drawer-row"),n&&(r.classList.add("drawer-row--child"),r.setAttribute("part","drawer-row drawer-row-child")),e.threadId===this.#l&&r.classList.add("drawer-row--active");let o=document.createElement("button");o.type="button",o.className="drawer-row-select",o.setAttribute("part","drawer-row-select");let i=document.createElement("span");i.className="drawer-row-title",i.setAttribute("part","drawer-row-title"),i.textContent=e.title;let s=document.createElement("span");s.className="drawer-row-time",s.setAttribute("part","drawer-row-time"),s.textContent=this.#u(e.updatedAt);let a=document.createElement("span");if(a.className="drawer-row-preview",a.setAttribute("part","drawer-row-preview"),a.textContent=e.preview,o.append(i),e.routine!==void 0){let u=document.createElement("span");u.className="drawer-row-routine",u.setAttribute("part","drawer-row-routine"),u.title=F(this.#s.routineBadge,{name:e.routine.name}),u.textContent=e.routine.name,o.append(u)}o.append(s,a),o.addEventListener("click",()=>{this.close(),this.#e.onSelect(e.threadId)});let c=document.createElement("button");c.type="button",c.className="drawer-row-rename",c.setAttribute("part","drawer-row-rename"),c.title=this.#s.rename,c.setAttribute("aria-label",this.#s.renameConversation),c.textContent="\u270E",c.addEventListener("click",()=>this.#_(r,e));let l=document.createElement("button");l.type="button",l.className="drawer-row-delete",l.setAttribute("part","drawer-row-delete"),l.title=this.#s.delete,l.setAttribute("aria-label",this.#s.deleteConversation),l.textContent="\u{1F5D1}",l.addEventListener("click",()=>this.#A(r,e));let d=document.createElement("div");return d.className="drawer-row-actions",d.setAttribute("part","drawer-row-actions"),d.append(c,l),r.append(o,d),r}#_(e,n){let r=document.createElement("input");r.type="text",r.className="drawer-rename-input",r.setAttribute("part","drawer-rename-input"),r.value=n.title;let o=!1,i=()=>{if(o)return;o=!0;let a=r.value.trim();a===""||a===n.title?this.#b():this.#e.onRename(n.threadId,a)},s=()=>{o||(o=!0,this.#b())};r.addEventListener("keydown",a=>{a.key==="Enter"?(a.preventDefault(),i()):a.key==="Escape"&&(a.preventDefault(),a.stopPropagation(),s())}),r.addEventListener("blur",()=>i()),e.replaceChildren(r),r.focus(),r.select()}#A(e,n){let r=document.createElement("div");r.className="drawer-confirm",r.setAttribute("part","drawer-confirm");let o=document.createElement("span");o.className="drawer-confirm-label",o.setAttribute("part","drawer-confirm-label"),o.textContent=this.#s.deletePrompt;let i=document.createElement("button");i.type="button",i.className="drawer-confirm-yes",i.setAttribute("part","drawer-confirm-yes"),i.textContent=this.#s.delete,i.addEventListener("click",()=>this.#e.onDelete(n.threadId));let s=document.createElement("button");s.type="button",s.className="drawer-confirm-no",s.setAttribute("part","drawer-confirm-no"),s.textContent=this.#s.cancel,s.addEventListener("click",()=>this.#b()),r.append(o,i,s),e.replaceChildren(r)}};var Nl=class{#e=null;open(){return this.#e=new AbortController,this.#e.signal}close(){this.#e=null}abort(){this.#e?.abort()}};function ox(t){return t.href??`${t.label}\0${t.detail??""}`}function Ol(t,e){t.textContent=e??"",t.hidden=e===void 0}var Ml=class{element=document.createElement("div");barElement=document.createElement("span");#e=document.createElement("span");#t=document.createElement("span");#n=document.createElement("span");#r=document.createElement("span");#o=document.createElement("span");#i=document.createElement("button");#s=null;#a=null;#l=Ee;constructor(){this.element.className="place",this.element.setAttribute("part","place"),this.element.hidden=!0,this.#n.className="place-icon",this.#n.setAttribute("part","place-icon"),this.#r.className="place-label",this.#r.setAttribute("part","place-label"),this.#o.className="place-detail",this.#o.setAttribute("part","place-detail"),this.#i.type="button",this.#i.className="place-toggle",this.#i.setAttribute("part","place-toggle");let e=document.createElement("span");e.className="place-text",e.append(this.#r,this.#o),this.element.append(this.#n,e,this.#i),this.barElement.className="bar-place",this.barElement.setAttribute("part","bar-place"),this.barElement.hidden=!0,this.#e.className="place-label",this.#e.setAttribute("part","place-label"),this.#t.className="place-detail",this.#t.setAttribute("part","place-detail"),this.barElement.append(this.#e,this.#t)}mount(e,n){this.#l=n,this.#i.addEventListener("click",()=>this.#c(),{signal:e}),this.#d()}update(e){e!==null&&this.#a!==null&&this.#a!==ox(e)&&(this.#a=null),this.#s=e,this.#d()}get withheld(){return this.#s!==null&&this.#a!==null}context(){let e=this.#s;if(e===null||this.#a!==null)return[];let n={label:e.label,...e.detail===void 0?{}:{detail:e.detail},...e.href===void 0?{}:{href:e.href}};return[{description:sm,value:JSON.stringify(n)}]}#c(){let e=this.#s;e!==null&&(this.#a=this.#a===null?ox(e):null,this.#d())}#d(){let e=this.#s;if(this.element.hidden=e===null,this.barElement.hidden=e===null,e===null)return;let n=this.#a===null;if(this.element.toggleAttribute("data-excluded",!n),this.barElement.toggleAttribute("data-excluded",!n),e.icon===void 0)this.#n.innerHTML=um;else{let o=document.createElement("img");o.src=e.icon,o.alt="",this.#n.replaceChildren(o)}Ol(this.#r,e.label),Ol(this.#o,e.detail),Ol(this.#e,e.label),Ol(this.#t,e.detail),this.element.title=F(n?this.#l.placeShared:this.#l.placeWithheld,{label:e.label});let r=n?this.#l.placeStopSharing:this.#l.placeShareAgain;this.#i.innerHTML=n?hm:pm,this.#i.title=r,this.#i.setAttribute("aria-label",r)}};function UN(t){let e=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/:[A-Za-z_][A-Za-z0-9_]*/g,"[^/]+");return new RegExp(`^${e}$`)}function ix(t,e){let n=t.find(r=>UN(r.path).test(e));return n===void 0?null:{label:n.title??n.id,...n.group===void 0?{}:{detail:n.group},href:e}}function ln(t,e,n=mt){let r=Math.min(n,Math.max(0,(e.width-t.width)/2)),o=Math.min(n,Math.max(0,(e.height-t.height)/2));return{left:Math.max(e.left+r,Math.min(t.left,e.left+e.width-t.width-r)),top:Math.max(e.top+o,Math.min(t.top,e.top+e.height-t.height-o))}}function sr(t,e,n=tn){let r=t.right-t.left,o=t.bottom-t.top,i=Math.max(e.left+n,Math.min(t.left,e.left+e.width-n-r)),s=Math.max(e.top+n,Math.min(t.top,e.top+e.height-n-o));return{left:i,top:s,right:i+r,bottom:s+o}}var HN=4,FN=16,GN=64;function sx(t,e){let n=!1,{signal:r}=e;t.addEventListener("click",s=>{!n||s.detail===0||(n=!1,s.stopPropagation(),s.preventDefault())},{capture:!0,signal:r}),t.addEventListener("pointerdown",s=>{if(n=!1,!e.enabled())return;let a=e.rect(),c=s.clientX,l=s.clientY,d=!1,u=m=>{let f=m.clientX-c,p=m.clientY-l;if(!d&&Math.hypot(f,p)<HN)return;d=!0,t.setAttribute("data-dragging","true");let v=ln({...a,left:a.left+f,top:a.top+p},e.viewport());e.apply(v.left,v.top)},h=m=>{if(window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h),!d)return;t.removeAttribute("data-dragging"),n=!0;let f=ln({...a,left:a.left+(m.clientX-c),top:a.top+(m.clientY-l)},e.viewport());e.commit(f.left,f.top)};window.addEventListener("pointermove",u),window.addEventListener("pointerup",h),window.addEventListener("pointercancel",h)},{signal:r});let o=null,i=()=>{if(o===null)return;let{left:s,top:a}=o;o=null,e.commit(s,a)};t.addEventListener("keydown",s=>{if(!e.enabled())return;let a=s.shiftKey?GN:FN,c=e.rect(),l=null;if(s.key==="ArrowLeft"?l={left:c.left-a,top:c.top}:s.key==="ArrowRight"?l={left:c.left+a,top:c.top}:s.key==="ArrowUp"?l={left:c.left,top:c.top-a}:s.key==="ArrowDown"&&(l={left:c.left,top:c.top+a}),l===null)return;s.preventDefault();let d=ln({...c,...l},e.viewport());e.apply(d.left,d.top),o=d},{signal:r}),t.addEventListener("keyup",i,{signal:r}),t.addEventListener("blur",i,{signal:r})}function di(t,e,n,r){return{hostInset:ax({top:n.y==="top"?t.top:null,right:n.x==="right"?r.width-t.right:null,bottom:n.y==="bottom"?r.height-t.bottom:null,left:n.x==="left"?t.left:null}),launcherInset:ax({top:n.y==="top"?e.top-t.top:null,right:n.x==="right"?t.right-(e.left+e.width):null,bottom:n.y==="bottom"?t.bottom-(e.top+e.height):null,left:n.x==="left"?e.left-t.left:null})}}function ax(t){let e=n=>n===null?"auto":`${Math.round(n)}px`;return`${e(t.top)} ${e(t.right)} ${e(t.bottom)} ${e(t.left)}`}function Mp(t,e,n,r,o=mt){let i=n.left+n.width-t.left,s=t.left+t.width-n.left,a=n.top+n.height-t.top,c=t.top+t.height-n.top,l={x:i>=s?"left":"right",y:a>=c?"top":"bottom"},d=l.x==="left"?t.left:t.left+t.width-e.width,u=l.y==="top"?t.top:t.top+t.height-e.height,h=sr({left:d,top:u,right:d+e.width,bottom:u+e.height},n,o);return{corner:l,...di(h,t,l,r)}}var BN="button, a[href], input, select, textarea, [contenteditable]";function lx(t,e){t.addEventListener("pointerdown",n=>{if(n.button!==0||!e.enabled()||jN(n,t))return;let r=e.rect(),o=n.clientX,i=n.clientY,s=!1,a=(d,u)=>{let h=d-o,m=u-i;return{left:r.left+h,top:r.top+m,right:r.right+h,bottom:r.bottom+m}},c=d=>{!s&&Math.hypot(d.clientX-o,d.clientY-i)<4||(s=!0,t.setAttribute("data-dragging","true"),e.apply(a(d.clientX,d.clientY),r))},l=d=>{window.removeEventListener("pointermove",c),window.removeEventListener("pointerup",l),window.removeEventListener("pointercancel",l),s&&(t.removeAttribute("data-dragging"),e.commit(a(d.clientX,d.clientY),r))};n.preventDefault(),window.addEventListener("pointermove",c),window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l)})}function jN(t,e){let n=t.composedPath();return n.slice(0,n.indexOf(e)).some(r=>r instanceof Element&&r.matches(BN))}function dx(t,e){let n=document.createElement("div");n.className=`resize-handle resize-handle--${Pl(t)}`,n.setAttribute("part",`resize-handle resize-handle-${Pl(t)}`),n.setAttribute("role","separator"),t.x===void 0?n.setAttribute("aria-orientation","horizontal"):t.y===void 0&&n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-label",e.label),n.tabIndex=0,n.addEventListener("pointerdown",i=>{let s=e.axis();if(s==="none"||!cx(t,s))return;let a=e.rect(),c=d=>{e.apply(Pp(t,s,a,d.clientX,d.clientY))},l=d=>{window.removeEventListener("pointermove",c),window.removeEventListener("pointerup",l),n.removeAttribute("data-dragging"),e.commit(Pp(t,s,a,d.clientX,d.clientY))};n.setAttribute("data-dragging","true"),window.addEventListener("pointermove",c),window.addEventListener("pointerup",l),i.preventDefault()});let r=null,o=()=>{if(r===null)return;let i=r;r=null,e.commit(i)};return n.addEventListener("keydown",i=>{let s=e.axis();if(s==="none"||!cx(t,s))return;let a=i.shiftKey?64:16,c=e.rect(),l=VN[i.key];if(l===void 0||l.x!==0&&t.x===void 0||l.y!==0&&t.y===void 0)return;i.preventDefault();let d=(t.x==="left"?c.left:c.right)+l.x*a,u=(t.y==="top"?c.top:c.bottom)+l.y*a,h=Pp(t,s,c,d,u);e.apply(h),r=h}),n.addEventListener("keyup",o),n.addEventListener("blur",o),n}var VN={ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1}};function Pl(t){return[t.y,t.x].filter(e=>e!==void 0).join("-")}function cx(t,e){return e==="both"||t.x!==void 0}function Pp(t,e,n,r,o){let i=t.x==="left"?Math.min(r,n.right-280):n.left,s=t.x==="right"?Math.max(r,n.left+280):n.right,a=e==="both",c=a&&t.y==="top"?Math.min(o,n.bottom-240):n.top,l=a&&t.y==="bottom"?Math.max(o,n.top+240):n.bottom;return{left:i,top:c,right:s,bottom:l}}var Ll={collapseTo:"launcher",launcherDraggable:!0,panelMovable:!0,resizeAxis:"both",startsCollapsed:!0,maximizes:"both"},ux={collapseTo:"launcher",launcherDraggable:!1,panelMovable:!1,resizeAxis:"width",startsCollapsed:!1,maximizes:"width"},ZN=new Map([[null,Ll],["",Ll],["floating",Ll],["bottom-left",Ll],["side",ux],["sidebar",{...ux,collapseTo:"rail"}],["full",{collapseTo:"launcher",launcherDraggable:!1,panelMovable:!1,resizeAxis:"none",startsCollapsed:!1,maximizes:null}],["page",{collapseTo:null,launcherDraggable:!1,panelMovable:!1,resizeAxis:"none",startsCollapsed:!1,maximizes:null}],["embedded",{collapseTo:"header",launcherDraggable:!1,panelMovable:!1,resizeAxis:"both",startsCollapsed:!1,maximizes:null}]]),WN={collapseTo:"launcher",launcherDraggable:!1,panelMovable:!1,resizeAxis:"both",startsCollapsed:!1,maximizes:null};function ui(t,e=null){let n=ZN.get(t)??WN;return e==="bar"&&n.collapseTo==="launcher"?{...n,collapseTo:"bar",launcherDraggable:!1}:e==="none"&&n.collapseTo!==null?{...n,collapseTo:"none",launcherDraggable:!1}:n}var Lp=`${_t}:size`,ar="--_drag-width",lr="--_drag-height",zp="--_dock-bottom",hx="--_dock-right",px="--_dock-top",Dp=`${_t}:launcher`,$p=`${_t}:dock`;function fx(t){if(typeof t!="object"||t===null)return null;let{left:e,top:n}=t;return typeof e=="number"&&typeof n=="number"?{left:e,top:n}:null}function to(t,e){return t.width>=e.width-1&&t.height>=e.height-1}function hi(t,e){let n=Number.parseFloat(t.getPropertyValue(e));return Number.isFinite(n)?n:0}function zl(t,e,n){return t.left<e.left-.5||t.top<e.top-.5||t.right>n.width+.5||t.bottom>n.height+.5}function mx(t,e){return{left:t.left,top:t.top,right:t.left+(e.right-e.left),bottom:t.top+(e.bottom-e.top)}}function Dl(t,e,n){let r=o=>`${Math.round(o)}px`;return[t.y==="top"?r(e.top):"auto",t.x==="right"?r(n.width-e.right):"auto",t.y==="bottom"?r(n.height-e.bottom):"auto",t.x==="left"?r(e.left):"auto"].join(" ")}var qN=[{y:"top"},{y:"bottom"},{x:"left"},{x:"right"},{x:"left",y:"top"},{x:"right",y:"top"},{x:"left",y:"bottom"},{x:"right",y:"bottom"}],$l=class{#e;constructor(e){this.#e=e}enablePanelDrag(e){this.#v=e,lx(e,{enabled:()=>!this.#e.collapsed()&&this.#Ae(),rect:()=>this.#e.element.getBoundingClientRect(),apply:(n,r)=>this.#He(n,r),commit:(n,r)=>this.#Fe(n,r)})}enableLauncherDrag(e){sx(this.#e.launcher,{signal:e,enabled:()=>this.#e.collapsed()&&this.#w(),rect:()=>this.#ne(),viewport:()=>this.#S(),apply:(n,r)=>this.#T(n,r),commit:(n,r)=>this.#J(n,r)})}mountResizeGrips(e){this.#b=!1;for(let n of qN){let r=dx(n,{axis:()=>this.#f(),rect:()=>this.#e.element.getBoundingClientRect(),apply:o=>{this.#b=!0,this.#Ee(n,o)},commit:o=>{this.#b=!1,this.#Ye(n,o)},label:this.#e.strings().resizePanel});r.tabIndex=-1,r.setAttribute("aria-hidden","true"),this.#x.set(Pl(n),r),e.appendChild(r)}this.#Ie()}restoreSize(){this.#e.element.style.removeProperty(ar),this.#e.element.style.removeProperty(lr),this.#C(this.#xe())}switchPlacement(e){let n=this.#e.element,r=n.getBoundingClientRect();n.style.removeProperty(ar),n.style.removeProperty(lr),this.#e.connected()&&(this.#C(this.#xe()),ui(e,n.getAttribute("collapse-to")).launcherDraggable&&this.#n(r))}resetSize(){let e=this.#e.element.getBoundingClientRect();this.#e.element.style.removeProperty(ar),this.#e.element.style.removeProperty(lr),this.#Ce(this.#le(),null),this.#R()?(this.#l!==null&&this.#e.element.style.removeProperty("--ag-ui-inset"),this.#l=null,this.#Y(null),this.#B()):this.#n(e),this.syncResizeAnchor()}enterMaximized(){this.#t()}leaveMaximized(){this.restoreSize(),this.#t()}#t(){this.#R()?this.#B():this.restoreLauncherPosition(),this.syncResizeAnchor()}#n(e){let n=this.#e.element,r=n.getBoundingClientRect(),o=this.#i??this.#Re(),i=getComputedStyle(n);o?.panel===void 0||!this.#w()||i.getPropertyValue("--ag-ui-width")!==""||i.getPropertyValue("--ag-ui-height")!==""||this.#Q({...o,panel:{left:o.panel.left+r.left-e.left,top:o.panel.top+r.top-e.top}})}probe=document.createElement("div");#r=null;#o=null;#i=null;#s=null;#a=null;#l=null;#c=Number.POSITIVE_INFINITY;#d=Number.NEGATIVE_INFINITY;#p="above";#h=0;#g=null;#u=null;#m={x:"right",y:"bottom"};#v=null;#b=!1;#x=new Map;#y(e){let n=this.#R()&&this.#F()?this.#M():this.#S(),r=n.left+mt,o=n.top+mt,i=n.left+n.width-mt,s=n.top+n.height-mt;return{left:Math.min(Math.max(e.left,r),e.right),top:Math.min(Math.max(e.top,o),e.bottom),right:Math.max(Math.min(e.right,i),e.left),bottom:Math.max(Math.min(e.bottom,s),e.top)}}dragging(){return this.#b||this.#e.launcher.hasAttribute("data-dragging")||this.#e.root.querySelector(".header[data-dragging], .resize-handle[data-dragging]")!==null}describeSurface(){let e=this.#e.element.getBoundingClientRect(),n=this.#S(),r=to(e,this.#he());return{placement:this.#e.element.getAttribute("placement"),collapseTo:this.#I().collapseTo,collapsed:this.#e.collapsed(),collapsible:this.#e.collapsible(),maximized:this.#e.element.hasAttribute("maximized"),movable:this.#F()&&!r,draggable:this.#e.element.getAttribute("data-launcher-drag")!=="false",fullBleed:r,box:{left:Math.round(e.left),top:Math.round(e.top),width:Math.round(e.width),height:Math.round(e.height)},viewport:{left:Math.round(n.left),top:Math.round(n.top),width:Math.round(n.width),height:Math.round(n.height)}}}moveTo(e,n={}){if(!this.#F())return!1;let r=n.announce===!0?this.#E():null,o=this.#S(),i=this.#e.element.getBoundingClientRect();if(to(i,this.#he()))return!1;let[s,a]=e.split("-"),c=this.#R(),l=c?this.#M():o,d=l.left+tn,u=l.top+tn,h=a==="left"?d:Math.max(d,l.left+l.width-tn-i.width),m=s==="top"?u:Math.max(u,l.top+l.height-tn-i.height),f={left:h,top:m,right:h+i.width,bottom:m+i.height};if(c)return this.#l={left:h,top:m},this.#H(f),this.#Y(this.#l),r!==null&&this.#e.announceSurfaceChange(this.#e.strings().chatMoved,r),!0;let p=this.#e.launcher.offsetWidth,v=this.#e.launcher.offsetHeight;return this.#pe(f,{left:a==="left"?f.left:f.right-p,top:s==="top"?f.top:f.bottom-v,width:p,height:v}),this.#se(),r!==null&&this.#e.announceSurfaceChange(this.#e.strings().chatMoved,r),!0}#E(){let e=this.#e.element.style.getPropertyValue("--ag-ui-inset"),n=this.#e.element.style.getPropertyValue("--ag-ui-launcher-inset"),r=this.#e.element.getAttribute("data-expand-corner"),o=this.#r,i=this.#o,s=this.#l??this.#ye(),a=this.#u,c=this.#s,l=this.#a,d=this.#i??this.#Re(),u=this.#k();return()=>{this.#l=s,this.#Y(s),d===null?(this.#i=null,this.#e.clearPreference(Dp)):this.#Q(d),u===this.#k()?(this.#U("--ag-ui-inset",e),this.#U("--ag-ui-launcher-inset",n),r===null?this.#e.element.removeAttribute("data-expand-corner"):this.#e.element.setAttribute("data-expand-corner",r),this.#r=o,this.#o=i,this.#u=a,this.#s=c,this.#a=l):this.#Be(),this.restoreLauncherPosition(),this.syncResizeAnchor()}}#k(){return this.#R()?"dock":this.#I().launcherDraggable?"corner":"placement"}#f(){return this.#e.element.hasAttribute("maximized")?"none":this.#I().resizeAxis}#_(){let e=this.#e.element.getBoundingClientRect(),n=this.#e.element.style.getPropertyValue(ar),r=this.#e.element.style.getPropertyValue(lr),o=this.#A(e,-1),i=o.x===null||o.y===null?this.#A(e,1):o;return this.#U(ar,n),this.#U(lr,r),{x:o.x??i.x??"right",y:o.y??i.y??"bottom"}}#A(e,n){this.#C({width:e.width+n,height:e.height+n});let r=this.#e.element.getBoundingClientRect(),o=(i,s)=>Math.abs(i-s)>=.5;return{x:o(r.width,e.width)?o(r.left,e.left)?"right":"left":null,y:o(r.height,e.height)?o(r.top,e.top)?"bottom":"top":null}}syncResizeAnchor(){if(!this.#e.connected())return;let e=this.#u??this.#_();this.#m=e,this.#e.element.setAttribute("data-resize-anchor",`${e.y}-${e.x}`),this.#Ie(),this.#z()}#z(){this.#v?.toggleAttribute("data-fills-screen",this.#K());let e=this.#e.element;this.#$()!==e.hasAttribute("data-fills-window")&&requestAnimationFrame(()=>{let n=this.#$();n!==e.hasAttribute("data-fills-window")&&(this.#g=n?{room:this.#S().height,window:this.#N().height,bar:this.#h}:null,e.toggleAttribute("data-fills-window",n))})}#$(){return this.#K()&&this.#I().panelMovable}#U(e,n){if(n===""){this.#e.element.style.removeProperty(e);return}this.#e.element.style.setProperty(e,n)}#C(e){let n=this.#f();n!=="none"&&(e.width!==void 0&&this.#e.element.style.setProperty(ar,`${e.width}px`),e.height!==void 0&&n==="both"&&this.#e.element.style.setProperty(lr,`${e.height}px`))}releaseOwnedAxes(){let e=this.#f();e!=="both"&&this.#e.element.style.removeProperty(lr),e==="none"&&this.#e.element.style.removeProperty(ar)}#I(){let e=this.#e.element;return ui(e.getAttribute("placement"),e.getAttribute("collapse-to"))}#R(){let e=this.#I().collapseTo;return e==="bar"||e==="none"}syncDock(e,n){let r=this.#e.element,o=this.#I().collapseTo,i=o==="bar"?e.offsetHeight:0,s=o==="none"&&n!==null?n.getBoundingClientRect():null,a=s===null?null:this.#ke(s);return o==="bar"?r.style.setProperty(zp,`${i}px`):s!==null&&a==="above"?r.style.setProperty(zp,`${Math.max(0,this.#N().height-s.top)}px`):r.style.removeProperty(zp),s!==null&&a==="below"?r.style.setProperty(px,`${Math.max(0,s.bottom)}px`):r.style.removeProperty(px),s!==null?r.style.setProperty(hx,`${this.#q(s)}px`):r.style.removeProperty(hx),a===null?r.removeAttribute("data-dock-anchored"):r.setAttribute("data-dock-anchored",a),this.#h=i,o!=="bar"&&(this.#g=null),this.#c=o==="bar"&&i>0?e.getBoundingClientRect().top:s!==null&&a==="above"?s.top:Number.POSITIVE_INFINITY,this.#d=s!==null&&a==="below"?s.bottom:Number.NEGATIVE_INFINITY,this.#B(),i}#M(){let e=this.#S(),n=Math.max(e.top,this.#d),r=Math.min(e.top+e.height,this.#c);return{...e,top:n,height:Math.max(0,r-n)}}#ke(e){let n=this.#e.element.getAttribute("anchor-side");if(n==="above"||n==="below")this.#p=n;else if(!this.dragging()){let r=this.#S(),o=r.top+r.height-e.bottom;this.#p=o>e.top-r.top?"below":"above"}return this.#p}#q(e){let n=this.#N(),r=n.width-this.#S().left-tn-this.#e.element.offsetWidth,o=tn+hi(getComputedStyle(this.probe),"padding-right");return Math.max(o,Math.min(n.width-e.right,r))}#B(){if(!this.#R()||!this.#I().panelMovable||this.dragging())return;let e=this.#e.element,n=this.#F()?this.#l??this.#ye():null;if(n===null){if(this.#l!==null){if(!(e.style.getPropertyValue("--ag-ui-inset")===this.#a)&&!this.#we())return;this.#l=null,e.style.removeProperty("--ag-ui-inset")}this.#Ge();return}this.#l=n,e.style.removeProperty("--ag-ui-inset");let r=e.getBoundingClientRect(),o=this.#S();if(to(r,this.#he())){zl(r,o,this.#N())&&this.#ae(r);return}this.syncResizeAnchor(),this.#H(sr({left:n.left,top:n.top,right:n.left+r.width,bottom:n.top+r.height},this.#M(),mt))}#H(e){this.#e.element.style.setProperty("--ag-ui-inset",Dl(this.#m,e,this.#N()))}#Y(e){if(e===null){this.#e.clearPreference($p);return}this.#e.writePreference($p,JSON.stringify({left:e.left,top:e.top}))}#ye(){let e=this.#e.readPreference($p);if(e===null)return null;try{return fx(JSON.parse(e))}catch{return null}}#F(){return this.#e.element.getAttribute("data-launcher-drag")!=="false"&&this.#I().panelMovable}#Ae(){return this.#F()&&!this.#K()}#K(){return to(this.#e.element.getBoundingClientRect(),this.#he())}#he(){let e=this.#S(),n=this.#g;return n!==null&&n.window===this.#N().height&&Math.abs(e.height-n.room-n.bar)<=1?{...e,height:n.room}:e}#we(){let e=this.#N();return zl(this.#e.element.getBoundingClientRect(),{left:0,top:0,...e},e)}#w(){return this.#e.element.getAttribute("data-launcher-drag")!=="false"&&this.#I().launcherDraggable}#S(){let e=window.visualViewport,n=e?.width??window.innerWidth,r=e?.height??window.innerHeight,o=getComputedStyle(this.probe),i=hi(o,"padding-left"),s=hi(o,"padding-top");return{left:i,top:s,width:Math.max(0,n-i-hi(o,"padding-right")),height:Math.max(0,r-s-hi(o,"padding-bottom"))}}#N(){let e=document.documentElement;return{width:e.clientWidth||window.innerWidth,height:e.clientHeight||window.innerHeight}}publishVisualViewport(){let e=window.visualViewport;if(e==null)return;let n=this.#N().height;if(Math.abs(e.height-n)<1){this.#e.element.style.removeProperty("--ag-ui-visual-viewport-height"),this.#e.element.style.removeProperty("--ag-ui-visual-viewport-inset-bottom"),this.#e.element.style.removeProperty("--ag-ui-visual-viewport-inset-top");return}this.#e.element.style.setProperty("--ag-ui-visual-viewport-height",`${Math.round(e.height)}px`);let r=n-e.height-e.offsetTop;this.#e.element.style.setProperty("--ag-ui-visual-viewport-inset-bottom",`${Math.max(0,Math.round(r))}px`),this.#e.element.style.setProperty("--ag-ui-visual-viewport-inset-top",`${Math.max(0,Math.round(e.offsetTop))}px`)}#ne(){let e=this.#e.launcher.offsetWidth,n=this.#e.launcher.offsetHeight,r=this.#r;if(r!==null)return{left:r.left,top:r.top,width:e,height:n};let o=this.#e.launcher.getBoundingClientRect();return{left:o.left+o.width/2-e/2,top:o.top+o.height/2-n/2,width:e,height:n}}#j(e){this.#r=e,this.#o=null;let n=this.#e.element.getBoundingClientRect(),r=Mp(this.#ne(),{width:n.width,height:n.height},this.#S(),this.#N());this.#e.element.style.setProperty("--ag-ui-inset",r.hostInset),this.#e.element.style.setProperty("--ag-ui-launcher-inset",r.launcherInset),this.#u=r.corner,this.#e.element.setAttribute("data-expand-corner",`${r.corner.y}-${r.corner.x}`),this.syncResizeAnchor()}#T(e,n){this.#i={left:e,top:n},this.#j({left:e,top:n})}#J(e,n){this.#T(e,n),this.#se()}#He(e,n){if(this.#R()){let c=sr(e,this.#M(),mt);return this.#l={left:c.left,top:c.top},this.#H(c),{held:c,launcher:null}}if(!this.#w())return{held:e,launcher:null};if(this.#r===null){let c=this.#ne();this.#r={left:c.left,top:c.top}}let r=this.#r,o=sr(e,this.#S(),mt),i=this.#u??this.#m;this.#e.element.style.setProperty("--ag-ui-inset",Dl(i,o,this.#N())),this.#o={left:o.left,top:o.top};let s={...this.#ne(),left:r.left+(o.left-n.left),top:r.top+(o.top-n.top)},a={...s,...ln(s,this.#S())};return this.#e.element.style.setProperty("--ag-ui-launcher-inset",di(o,a,i,this.#N()).launcherInset),{held:o,launcher:a}}#Fe(e,n){let{held:r,launcher:o}=this.#He(e,n);if(this.#R()){this.#Y({left:r.left,top:r.top});return}o!==null&&(this.#pe(r,o),this.#se())}#pe(e,n){let r=this.#S(),o=this.#N(),i={width:e.right-e.left,height:e.bottom-e.top},{corner:s}=Mp(n,i,r,o),a=di(e,n,s,o);this.#e.element.style.setProperty("--ag-ui-inset",a.hostInset),this.#e.element.style.setProperty("--ag-ui-launcher-inset",a.launcherInset),this.#r={left:n.left,top:n.top},this.#o={left:e.left,top:e.top},this.#u=s,this.#e.element.setAttribute("data-expand-corner",`${s.y}-${s.x}`),this.syncResizeAnchor()}#qe(e){let n=this.#e.element.getBoundingClientRect(),r=sr({left:e.left,top:e.top,right:e.left+n.width,bottom:e.top+n.height},this.#S(),mt),o=this.#ne(),i={...o,left:o.left+(r.left-e.left),top:o.top+(r.top-e.top)};this.#pe(r,{...i,...ln(i,this.#S())})}#se(){let e=this.#r;if(e===null)return;let n=this.#o;this.#Q(n===null?e:{...e,panel:n})}#Q(e){this.#i=e,this.#e.writePreference(Dp,JSON.stringify(e))}restoreLauncherPosition(){this.#fe(!0),this.#z()}settleLauncherPosition(){this.#fe(!1),this.#z()}#fe(e){if(this.#R()){this.#B();return}if(!this.#I().launcherDraggable)return;let n=this.#w();if(!n&&this.#r!==null){if(!e&&!this.#we())return;this.releaseLauncherPosition()}let r=n?this.#i??this.#Re():null;if(r===null){this.#Ge();return}if(this.#re(r))return;if(r.panel!==void 0){this.#r={left:r.left,top:r.top},this.#qe(r.panel);return}let o=this.#ne();this.#j(ln({...o,left:r.left,top:r.top},this.#S()))}#re(e){let n=this.#e.element,r=this.#S();if(!to(n.getBoundingClientRect(),r))return!1;n.style.removeProperty("--ag-ui-inset");let o=n.getBoundingClientRect(),i=zl(o,r,this.#N()),s=i?mx(r,o):o,a={...this.#ne(),left:e.left,top:e.top};return this.#pe(s,{...a,...ln(a,r)}),i||n.style.removeProperty("--ag-ui-inset"),!0}#Ge(){let e=this.#e.element,n=e.style.getPropertyValue("--ag-ui-inset"),r=this.#S();if(!to(e.getBoundingClientRect(),this.#he())){(n===""||n===this.#a)&&(this.#U("--ag-ui-inset",this.#s??""),this.syncResizeAnchor()),this.#a=null;return}(n===this.#s||n===this.#a)&&e.style.removeProperty("--ag-ui-inset");let o=e.getBoundingClientRect(),i=this.#N();e.style.getPropertyValue("--ag-ui-inset")===""&&zl(o,r,i)&&this.#ae(o)}#ae(e){this.#a=Dl({x:"left",y:"top"},mx(this.#S(),e),this.#N()),this.#e.element.style.setProperty("--ag-ui-inset",this.#a),this.syncResizeAnchor()}#Re(){let e=this.#e.readPreference(Dp);if(e===null)return null;try{let n=JSON.parse(e);if(typeof n!="object"||n===null)return null;let{left:r,top:o,panel:i}=n;if(typeof r!="number"||typeof o!="number")return null;let s=fx(i);return s===null?{left:r,top:o}:{left:r,top:o,panel:s}}catch{return null}}releaseLauncherPosition(){this.#l!==null&&!(this.#R()&&this.#F())&&(this.#l=null,this.#e.element.style.removeProperty("--ag-ui-inset")),!this.#w()&&this.#Be()}#Be(){this.#r=null,this.#o=null,this.#u=null,this.#s=null,this.#a=null,this.#e.element.style.removeProperty("--ag-ui-inset"),this.#e.element.style.removeProperty("--ag-ui-launcher-inset"),this.#e.element.removeAttribute("data-expand-corner")}#Ee(e,n){if(n=this.#y(n),this.#R()&&this.#l===null){let r=this.#e.element.getBoundingClientRect();return n={left:e.x===this.#m.x?r.left:n.left,right:e.x===this.#m.x?r.right:n.right,top:e.y===this.#m.y?r.top:n.top,bottom:e.y===this.#m.y?r.bottom:n.bottom},this.#C({width:n.right-n.left,height:n.bottom-n.top}),n}if(this.#C({width:n.right-n.left,height:n.bottom-n.top}),this.#R()&&(this.#l={left:n.left,top:n.top}),e.x===this.#m.x||e.y===this.#m.y){let r=this.#m,o=Dl(r,n,this.#N());if(this.#e.element.style.setProperty("--ag-ui-inset",o),this.#s=this.#r===null&&!this.#R()?o:null,this.#r!==null){let i=this.#e.launcher.offsetWidth;this.#r={left:r.x==="left"?n.left:n.right-i,top:r.y==="top"?n.top:n.bottom-i}}}if(this.#o!==null&&!this.#R()){let r=this.#e.element.getBoundingClientRect();this.#o={left:r.left,top:r.top}}return n}#Ye(e,n){let r=this.#Ee(e,n);this.#e.element.style.getPropertyValue("--ag-ui-inset")===this.#a&&(this.#s=this.#a,this.#a=null),this.#P({width:r.right-r.left,height:r.bottom-r.top}),this.#se(),this.#l!==null&&this.#Y(this.#l),this.syncResizeAnchor()}#Ie(){let e=`${this.#m.y==="top"?"bottom":"top"}-${this.#m.x==="left"?"right":"left"}`;for(let[n,r]of this.#x){let o=n===e;r.tabIndex=o?0:-1,o?r.removeAttribute("aria-hidden"):r.setAttribute("aria-hidden","true")}}#le(){let e=this.#e.element.getAttribute("placement");return e===null||e===""?"floating":e}#P(e){this.#Ce(this.#le(),{...this.#xe(),...e})}#Ce(e,n){let r={...this.#me()};if(n===null?delete r[e]:r[e]=n,Object.keys(r).length===0){this.#e.clearPreference(Lp);return}let o={v:2,placements:r};this.#e.writePreference(Lp,JSON.stringify(o))}#xe(){return this.#me()[this.#le()]??{}}#me(){let e=this.#e.readPreference(Lp);if(e===null)return{};try{let n=JSON.parse(e);if(typeof n!="object"||n===null)return{};let r=n;return r.v===2&&typeof r.placements=="object"&&r.placements!==null?r.placements:{floating:n}}catch{return{}}}};var Ul=class{element;#e;#t=null;constructor(e){this.element=document.createElement("div"),this.element.className="parent-breadcrumb",this.element.setAttribute("part","parent-breadcrumb"),this.element.hidden=!0,this.#e=document.createElement("button"),this.#e.type="button",this.#e.className="parent-breadcrumb-link",this.#e.setAttribute("part","parent-breadcrumb-link"),this.#e.addEventListener("click",()=>{this.#t!==null&&e(this.#t)}),this.element.append(this.#e)}show(e,n,r){let o=e.find(s=>s.threadId===n)?.parent??null;if(this.#t=o,this.element.hidden=o===null,o===null){this.#e.textContent="";return}let i=e.find(s=>s.threadId===o.threadId)?.title;this.#e.textContent=i===void 0?r.parentThreadUnlisted:F(r.parentThread,{title:i})}};var Hl=class{element;receipt;constructor(e,n){this.receipt=e,this.element=document.createElement("button"),this.element.type="button",this.element.className="child-session-link",this.element.setAttribute("part","child-session-link"),this.element.setAttribute("data-thread-id",e.threadId),this.element.setAttribute("data-agent-id",e.agentId),this.element.addEventListener("click",()=>n(this.receipt))}update(e,n){let r=n==="waiting";n===null?this.element.removeAttribute("data-status"):this.element.setAttribute("data-status",n),this.element.textContent=F(r?e.childSessionNeedsYou:e.childSessionOpen,{agent:this.receipt.agentId})}};var YN="start_session";function gx(t,e){if(t!==YN)return null;let n;try{n=JSON.parse(e)}catch{return null}if(typeof n!="object"||n===null)return null;let{agent_id:r,thread_id:o}=n;return typeof r!="string"||typeof o!="string"||o===""?null:{agentId:r,threadId:o}}var Fl=class{#e;#t;#n=new Set;#r=[];#o=new Set;constructor(e){this.#e=e,this.#t=new Ul(n=>this.#a(n.scope,n.threadId)),e.element.addEventListener("click",n=>this.#s(n))}get breadcrumb(){return this.#t.element}attach(e,n){let r=gx(e.element.getAttribute("data-tool-name"),n);if(r===null)return;let o=new Hl(r,i=>this.#a(i.agentId,i.threadId));this.#i(o),e.subagentSlot.appendChild(o.element),this.#n.add(o)}listed(e){this.#r=e.map(n=>n.parent!==void 0&&this.#o.has(n.parent.threadId)?KN(n):n),this.relocalize()}status(e){return this.#r.find(n=>n.threadId===e)?.status??null}deleted(e){this.#o.add(e),this.listed(this.#r)}shown(){this.#t.show(this.#r,this.#e.activeThread(),this.#e.strings())}relocalize(){let e=this.#e.transcript();for(let n of this.#n)e.contains(n.element)?this.#i(n):this.#n.delete(n);this.shown()}#i(e){let n=this.#r.find(r=>r.threadId===e.receipt.threadId);e.update(this.#e.strings(),n?.status??null)}#s(e){let n=e.composedPath()[0],r=n instanceof Element?n.closest(".child-report-link"):null;r!==null&&this.#a(r.getAttribute("data-agent-id")||null,String(r.getAttribute("data-thread-id")))}#a(e,n){let r=new CustomEvent(Rr,{detail:{agentId:e,threadId:n},bubbles:!0,composed:!0,cancelable:!0});this.#e.element.dispatchEvent(r)&&this.#e.open(n)}};function KN(t){let{parent:e,...n}=t;return n}var Gl=class{region=document.createElement("div");#e=null;mount(){this.region.className="sr-only",this.region.setAttribute("role","status"),this.region.setAttribute("aria-live","polite"),this.region.setAttribute("aria-atomic","true")}announce(e){this.#e!==null&&clearTimeout(this.#e),this.region.textContent=e,this.#e=setTimeout(()=>{this.#e=null,this.region.textContent=""},Dm)}dispose(){this.#e!==null&&(clearTimeout(this.#e),this.#e=null)}};function no(t,e,n,r){let o=document.createElement("div");o.className=`run-notice run-notice--${n}`,o.setAttribute("part",`run-notice run-notice-${n}`),o.setAttribute("role","status");let i=document.createElement("span");i.className="run-notice-icon",i.setAttribute("part","run-notice-icon"),i.textContent=t,i.setAttribute("aria-hidden","true");let s=document.createElement("span");if(s.className="run-notice-text",s.setAttribute("part","run-notice-text"),s.textContent=e,o.append(i,s),r!==void 0){let a=document.createElement("button");a.type="button",a.className="run-notice-undo",a.setAttribute("part","run-notice-undo"),a.textContent=r.label,a.addEventListener("click",()=>{a.disabled=!0,r.onActivate()}),o.append(a)}return o}var XN=8e3,JN=new Set(["not_running","no_task","no_run"]),QN=new Set(["not_live_here","remote"]),eO=new Set([Ie.FINISHED,Ie.FAILED,Ie.CANCELLED,Ie.UNFINISHED]),jl=class{element;get agent(){return this.#o}#e;#t;#n;#r=new Map;#o=null;#i;#s;#a;#l;#c;#d;#p;#h;#g;#u;#m;#v=null;#b=null;#x=!1;#y=null;#E=null;constructor(e=Ee,n=null){this.#i=e,this.#s=n,this.element=document.createElement("div"),this.element.className="subagent",this.element.setAttribute("part","subagent"),this.#e=document.createElement("button"),this.#e.type="button",this.#e.className="subagent-row",this.#e.setAttribute("part","subagent-row"),this.#e.setAttribute("aria-expanded","false"),this.#e.disabled=!0;let r=document.createElement("span");r.className="subagent-icon",r.setAttribute("part","subagent-icon"),r.setAttribute("aria-hidden","true"),this.#t=document.createElement("span"),this.#t.className="subagent-status",this.#t.setAttribute("part","subagent-status"),this.#t.textContent=e.subAgentWorking,this.#e.append(r,this.#t),this.#n=document.createElement("div"),this.#n.className="subagent-steps",this.#n.setAttribute("part","subagent-steps"),this.#n.setAttribute("role","list"),this.#n.setAttribute("aria-label",e.subAgentSteps),this.#n.hidden=!0,this.#e.addEventListener("click",()=>{this.#R(this.#e.getAttribute("aria-expanded")!=="true")}),this.#a=document.createElement("div"),this.#a.className="subagent-controls",this.#a.setAttribute("part","subagent-controls"),this.#a.setAttribute("role","group"),this.#a.setAttribute("aria-label",e.subAgentControls),this.#a.hidden=!0,this.#l=document.createElement("p"),this.#l.className="subagent-question",this.#l.setAttribute("part","subagent-question"),this.#l.hidden=!0;let o=document.createElement("div");o.className="subagent-actions",o.setAttribute("part","subagent-actions"),this.#c=Bl("subagent-steer",e.subAgentSteer),this.#d=Bl("subagent-answer",e.subAgentAnswer),this.#p=Bl("subagent-cancel",e.subAgentCancelTask),this.#c.setAttribute("part","subagent-steer"),this.#d.setAttribute("part","subagent-answer"),this.#p.setAttribute("part","subagent-cancel"),this.#c.setAttribute("aria-expanded","false"),this.#d.setAttribute("aria-expanded","false"),o.append(this.#c,this.#d,this.#p),this.#h=document.createElement("form"),this.#h.className="subagent-reply",this.#h.setAttribute("part","subagent-reply"),this.#h.hidden=!0,this.#g=document.createElement("input"),this.#g.type="text",this.#g.className="subagent-reply-input",this.#g.setAttribute("part","subagent-reply-input"),this.#g.maxLength=XN,this.#u=Bl("subagent-reply-send",e.subAgentSend),this.#u.setAttribute("part","subagent-reply-send"),this.#u.type="submit",this.#h.append(this.#g,this.#u),this.#m=document.createElement("p"),this.#m.className="subagent-control-error",this.#m.setAttribute("part","subagent-control-error"),this.#m.setAttribute("role","alert"),this.#m.hidden=!0,this.#a.append(this.#l,o,this.#h,this.#m),this.#c.addEventListener("click",()=>this.#z({kind:"steer"})),this.#d.addEventListener("click",()=>{let i=this.#b;i!==null&&this.#z({kind:"answer",questionId:i.id})}),this.#p.addEventListener("click",()=>{let i=this.#y==="requested";this.#C(this.#p,{kind:"cancel",force:i})}),this.#h.addEventListener("submit",i=>{i.preventDefault(),this.#U()}),this.element.append(this.#e,this.#a,this.#n)}report(e){this.element.setAttribute("data-phase",e.phase),e.agent!==null&&(this.#o=e.agent,this.element.setAttribute("data-agent",e.agent)),e.status!==null&&(this.#t.textContent=e.status),e.tool!==null&&this.#f(e.tool),e.task!==null&&this.#k(e.phase,e.task),eO.has(e.phase)&&(this.element.removeAttribute("data-awaiting-answer"),this.#x=!0,this.#b=null),this.#A()}#k(e,n){this.element.setAttribute("data-task-id",n.taskId),this.#v=n.taskId,n.source!==null&&this.element.setAttribute("data-source",n.source),e===Ie.BACKGROUNDED?this.element.setAttribute("data-background",n.reason??""):e===Ie.QUESTION?(this.element.setAttribute("data-awaiting-answer",""),this.#b=n.questionId===null?null:{id:n.questionId,text:n.question}):e===Ie.ANSWERED?(this.element.removeAttribute("data-awaiting-answer"),this.#b=null):e===Ie.CANCEL_REQUESTED?(this.#y=n.forced===!0?"forced":"requested",this.element.setAttribute("data-cancel",this.#y)):e===Ie.RETRIED&&n.attempt!==null&&this.element.setAttribute("data-attempt",String(n.attempt))}#f(e){let n=this.#r.get(e.toolCallId)??this.#_(e);if(e.ok===null){n.removeAttribute("data-ok");return}n.setAttribute("data-ok",String(e.ok))}#_(e){let n=document.createElement("div");n.className="subagent-step",n.setAttribute("part","subagent-step"),n.setAttribute("role","listitem"),n.setAttribute("data-tool-call-id",e.toolCallId);let r=document.createElement("span");r.className="subagent-step-icon",r.setAttribute("part","subagent-step-icon"),r.setAttribute("aria-hidden","true");let o=document.createElement("span");return o.className="subagent-step-name",o.setAttribute("part","subagent-step-name"),o.textContent=e.name,n.append(r,o),this.#n.appendChild(n),this.#r.set(e.toolCallId,n),this.#e.disabled=!1,n}#A(){let e=this.#s?.available()&&this.#v!==null&&!this.#x;this.#a.hidden=!e;let n=this.#b;this.#d.hidden=n===null,e&&n!==null?this.element.setAttribute("data-answerable",n.id):this.element.removeAttribute("data-answerable"),this.#l.hidden=n?.text==null,this.#l.textContent=n?.text??"";let r=this.#y;this.#p.hidden=r==="forced",this.#p.textContent=r==="requested"?this.#i.subAgentForceCancel:this.#i.subAgentCancelTask,(!e||this.#E?.kind==="answer"&&this.#E.questionId!==n?.id)&&this.#$()}#z(e){if(this.#E?.kind===e.kind){this.#$();return}this.#E=e,this.#h.hidden=!1,this.#h.setAttribute("data-mode",e.kind);let n=e.kind==="steer"?this.#i.subAgentSteerPlaceholder:this.#i.subAgentAnswerPlaceholder;this.#g.placeholder=n,this.#g.setAttribute("aria-label",n),this.#c.setAttribute("aria-expanded",String(e.kind==="steer")),this.#d.setAttribute("aria-expanded",String(e.kind==="answer")),this.#g.focus()}#$(){this.#E=null,this.#h.hidden=!0,this.#h.removeAttribute("data-mode"),this.#c.setAttribute("aria-expanded","false"),this.#d.setAttribute("aria-expanded","false")}async#U(){let e=this.#g.value,n=this.#E;if(n===null||e.trim()==="")return;let r=n.kind==="steer"?{kind:"steer",message:e}:{kind:"answer",questionId:n.questionId,answer:e};await this.#C(this.#u,r)&&(this.#g.value="",this.#$())}async#C(e,n){let r=this.#v;if(this.#s===null||r===null)return!1;e.disabled=!0,this.#m.hidden=!0;let o=await this.#s.send(r,n);return e.disabled=!1,o.ok?!0:(this.#m.textContent=this.#I(o.status,o.reason),this.#m.hidden=!1,!1)}#I(e,n){return n!==null&&JN.has(n)?this.#i.subAgentControlFinished:n==="not_waiting"?this.#i.subAgentControlNotWaiting:n!==null&&QN.has(n)||n===null&&(e===404||e===405)?this.#i.subAgentControlUnavailable:this.#i.subAgentControlFailed}#R(e){this.#n.hidden=!e,this.#e.setAttribute("aria-expanded",String(e))}};function Bl(t,e){let n=document.createElement("button");return n.type="button",n.className=t,n.textContent=e,n}var tO=Object.values(Ie);function Up(t){return typeof t!="object"||t===null||Array.isArray(t)?null:t}function It(t){return typeof t=="string"&&t!==""?t:null}function nO(t){let e=Up(t);if(e===null)return null;let n=It(e.toolCallId),r=It(e.name),o=e.ok;return n===null||r===null||o!==null&&typeof o!="boolean"?null:{toolCallId:n,name:r,ok:o}}function rO(t){let e=Up(t),n=e===null?null:It(e.taskId);if(e===null||n===null)return null;let r=e.forced,o=e.attempt,i=e.source;return{taskId:n,reason:It(e.reason),questionId:It(e.questionId),forced:typeof r=="boolean"?r:null,attempt:Number.isInteger(o)?o:null,message:It(e.message),question:It(e.question),answer:It(e.answer),source:i==="user"||i==="model"?i:null,truncated:e.truncated===!0}}function vx(t){let e=Up(t);if(e===null)return null;let n=It(e.delegationId),r=e.phase;return n===null||typeof r!="string"||!tO.includes(r)?null:{delegationId:n,phase:r,agent:It(e.agent),status:It(e.status),tool:nO(e.tool),task:rO(e.task)}}var Vl=class{#e;#t=new Map;#n=new Map;constructor(e){this.#e=e}report(e){let n=vx(e);n!==null&&this.#s(n)}start(e,n,r){r!==null&&(this.#n.set(e,r),this.#s({delegationId:r,agent:n===""?null:n,phase:Ie.STARTED,status:F(this.#e.strings().subAgentDelegatedTo,{agent:n}),tool:null,task:null}))}finish(e){this.#r(e,Ie.FINISHED,null)}fail(e,n,r=null){let o=r===null?void 0:om.get(r),i=n===""?this.#e.strings().subAgentFailed:n;if(o===void 0){this.#r(e,Ie.FAILED,i);return}this.#r(e,o,null,i)}clear(){this.#t.clear(),this.#n.clear()}#r(e,n,r,o=null){let i=this.#n.get(e);if(i===void 0)return;let s=this.#t.get(i)?.agent??null;this.#s({delegationId:i,agent:s,phase:n,status:r??this.#o(n,s,o),tool:null,task:null})}#o(e,n,r){let o=this.#e.strings();if(n===null)return r??o.subAgentWorking;let i=e===Ie.CANCELLED?o.subAgentCancelled:e===Ie.UNFINISHED?o.subAgentUnfinished:o.subAgentFinished;return F(i,{agent:n})}#i(){let e=this.#e.threadId();return{available:()=>this.#e.controls()!==null,send:async(n,r)=>{let o=this.#e.controls();return o===null?{ok:!1,status:0,reason:null}:o.send(e,n,r)}}}#s(e){let n=this.#e.card(e.delegationId);if(n===void 0)return;let r=this.#t.get(e.delegationId);r===void 0&&(r=new jl(this.#e.strings(),this.#i()),this.#t.set(e.delegationId,r),n.subagentSlot.appendChild(r.element)),r.report(e),this.#e.follow()}};function oO(t){return{[ie.PENDING]:t.toolRunning,[ie.DEFERRED]:t.toolDeferred,[ie.DONE]:t.toolDone,[ie.ERROR]:t.toolError,[ie.DECLINED]:t.toolDeclined,[ie.INTERRUPTED]:t.toolInterrupted}}function iO(t){return{[ie.DONE]:t.resultLabel,[ie.ERROR]:t.errorLabel,[ie.DECLINED]:t.declinedLabel,[ie.INTERRUPTED]:t.interruptedLabel}}function sO(t){return new Map([["reviewer",t.answeredByReviewer],["routine",t.answeredByRoutine]])}function aO(t){let e=bx(t);return e===void 0?t:JSON.stringify(e,null,2)}function bx(t){try{return JSON.parse(t)}catch{return}}var pi=class{element;approvalSlot;subagentSlot;#e;#t;#n;#r;#o;#i;args;#s;#a;#l=!1;constructor(e,n,r,o=Ee,i={}){this.#i=o,this.args=n,this.#s=e,this.#a=i.formatPayload??null,this.element=document.createElement("div"),this.element.className="tool-call",this.element.setAttribute("data-tool-name",e),this.element.setAttribute("data-expanded","false");let s=document.createElement("div");s.className="tool-call-head",s.setAttribute("part","tool-card-head");let a=document.createElement("span");a.className="tool-call-icon",a.setAttribute("part","tool-card-icon"),a.setAttribute("aria-hidden","true");let c=document.createElement("span");c.className="tool-call-name",c.setAttribute("part","tool-card-name"),c.textContent=r??e,this.#e=document.createElement("span"),this.#e.className="tool-call-status",this.#d(ie.PENDING),this.#t=document.createElement("span"),this.#t.className="tool-call-decision",this.#t.setAttribute("part","tool-card-decision"),this.#t.hidden=!0,s.append(a,c,this.#e,this.#t);let l=this.#h("args",o.argumentsLabel);this.#p(l,{kind:"arguments",toolName:e,args:n},n,JSON.stringify(n,null,2),i.display);let d=Object.keys(n).length>0;l.root.hidden=!d,this.element.toggleAttribute("data-has-args",d);let u=this.#h("result",o.resultLabel);this.#r=u,this.#o=u.label,u.root.hidden=!0,this.#n=document.createElement("button"),this.#n.type="button",this.#n.className="tool-call-toggle",this.#n.setAttribute("part","tool-card-toggle"),this.#n.setAttribute("aria-expanded","false"),this.#n.textContent=o.details,this.#n.addEventListener("click",()=>this.#u(!this.#g()));let h=document.createElement("div");h.className="tool-call-body",h.setAttribute("part","tool-card-body"),h.append(l.root,u.root),this.approvalSlot=document.createElement("div"),this.approvalSlot.className="tool-call-approval",this.approvalSlot.setAttribute("part","tool-card-approval"),this.subagentSlot=document.createElement("div"),this.subagentSlot.className="tool-call-subagent",this.subagentSlot.setAttribute("part","tool-card-subagent");let m=al(i.metadata,o);this.element.append(s,...m===null?[]:[m],this.subagentSlot,this.#n,h,this.approvalSlot)}mark(e){this.#l||this.#d(e)}setAsking(e){this.element.toggleAttribute("data-asking",e)}recordDecision(e){this.element.setAttribute("data-decision",e),this.#t.textContent=e==="approved"?this.#i.decisionApproved:this.#i.decisionDeclined,this.#t.hidden=!1}#c(e){if(typeof e!="string")return;let n=e.indexOf(":"),r=e.slice(0,n),o=n<0?void 0:sO(this.#i).get(r);if(o===void 0)return;this.element.setAttribute("data-answered-by",r);let i=document.createElement("span");i.className="tool-call-answered-by",i.setAttribute("part","tool-card-answered-by"),i.textContent=o,this.#t.after(i)}get settled(){return this.#l}settle(e,n,r){this.#l||(this.#l=!0,this.#d(e),this.#c(r),n.trim()!==""&&(this.#o.textContent=iO(this.#i)[e],this.#p(this.#r,{kind:"result",toolName:this.#s,status:e,text:n},bx(n),aO(n)),this.#r.root.hidden=!1,this.element.setAttribute("data-has-result","")))}#d(e){this.element.setAttribute("data-status",e),this.element.setAttribute("part",`tool-card tool-card-${e}`),this.#e.setAttribute("part",`tool-card-status tool-card-status-${e}`),this.#e.textContent=oO(this.#i)[e]}#p(e,n,r,o,i={}){let{body:s}=e,a=this.#a===null?null:this.#a(n);if(a!==null){if(s.setAttribute("data-formatted","true"),typeof a=="string"){s.textContent=a;return}s.replaceChildren(a);return}let c=cl(r,this.#i,i);if(c===null){s.textContent=o;return}let l=()=>{s.setAttribute("data-formatted","true"),s.replaceChildren(c)};l();let d=document.createElement("button");d.type="button",d.className="tool-call-raw-toggle",d.setAttribute("part","tool-card-raw-toggle"),d.setAttribute("aria-pressed","false"),d.textContent=this.#i.toolPayloadViewRaw,d.addEventListener("click",()=>{let u=d.getAttribute("aria-pressed")!=="true";if(d.setAttribute("aria-pressed",String(u)),d.textContent=u?this.#i.toolPayloadHideRaw:this.#i.toolPayloadViewRaw,u){s.removeAttribute("data-formatted"),s.textContent=o;return}l()}),e.head.append(d)}#h(e,n){let r=document.createElement("div");r.className=`tool-call-section tool-call-section--${e}`,r.setAttribute("part",`tool-card-section tool-card-${e}-section`);let o=document.createElement("div");o.className="tool-call-section-head",o.setAttribute("part","tool-card-section-head");let i=document.createElement("span");i.className="tool-call-section-label",i.setAttribute("part",`tool-card-section-label tool-card-${e}-label`),i.textContent=n,o.append(i);let s=document.createElement("pre");return s.className=`tool-call-${e}`,s.setAttribute("part",`tool-card-${e}`),r.append(o,s),{root:r,head:o,label:i,body:s}}#g(){return this.element.getAttribute("data-expanded")==="true"}#u(e){this.element.setAttribute("data-expanded",String(e)),this.#n.setAttribute("aria-expanded",String(e))}};var Wl=class{#e;#t;constructor(e,n){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n}list(){return this.#o(this.#e,{method:"GET"},e=>{let{routines:n,grantable:r}=e??{};return Array.isArray(n)?{routines:n.map(Zl).filter(o=>o!==null),grantable:Array.isArray(r)?yx(r):[]}:null})}create(e){return this.#r(this.#e,"POST",e,Zl)}update(e,n){return this.#r(this.#n(e),"PUT",n,Zl)}setEnabled(e,n){return this.#r(this.#n(e),"PATCH",{enabled:n},Zl)}runNow(e){return this.#r(`${this.#n(e)}run/`,"POST",{},n=>{let r=n?.threadId;return typeof r=="string"?r:null})}runs(e){return this.#o(`${this.#n(e)}runs/`,{method:"GET"},n=>{let r=n?.runs;return Array.isArray(r)?r.map(o=>{let{threadId:i,state:s}=o??{};return{threadId:typeof i=="string"?i:null,state:typeof s=="string"?s:null}}):null})}#n(e){return`${this.#e}${encodeURIComponent(e)}/`}#r(e,n,r,o){let i={method:n,headers:{"Content-Type":"application/json"},body:JSON.stringify(r)};return this.#o(e,i,o)}async#o(e,n,r){let o;try{o=await this.#t(e,n)}catch{return{ok:!1,status:0,message:null,destructive:[]}}let i=await o.json().catch(()=>null);if(o.ok){let c=r(i);if(c!==null)return{ok:!0,value:c}}let{error:s,destructive:a}=i??{};return{ok:!1,status:o.status,message:typeof s=="string"?s:null,destructive:Array.isArray(a)?a.filter(c=>typeof c=="string"):[]}}};function yx(t){let e=[];for(let n of t){let{name:r,destructive:o}=n??{};typeof r=="string"&&e.push({name:r,destructive:o===!0})}return e}function lO(t){let e=t??{},{kind:n,weekdays:r,at:o}=e,i=e.every_hours;if(n==="weekly"&&Array.isArray(r)&&typeof o=="string"){let s=r.filter(a=>Number.isInteger(a));return{kind:n,weekdays:s,at:o}}return n==="interval"&&typeof i=="number"?{kind:n,every_hours:i}:null}function Zl(t){let e=t??{},{id:n,name:r,prompt:o,timezone:i,pausedReason:s,nextFireAt:a,lastThreadId:c}=e,l=lO(e.schedule);if(typeof n!="string"||typeof r!="string"||typeof o!="string"||typeof i!="string"||l===null)return null;let d=e.preapprovedTools;return{id:n,name:r,prompt:o,schedule:l,timezone:i,enabled:e.enabled!==!1,pausedReason:typeof s=="string"?s:"",nextFireAt:typeof a=="string"?a:null,preapprovedTools:Array.isArray(d)?yx(d):[],lastThreadId:typeof c=="string"?c:null}}function Hp(t,e,n,r){let o=document.createElement("slot");o.name=t,o.append(...n);let i=new WeakSet,s=a=>{let c=a===void 0?o.assignedElements():[...a.children].filter(l=>l.slot===t);for(let l of c)i.has(l)||(i.add(l),l.value=e)};return o.addEventListener("slotchange",()=>s()),{slot:o,bind:s,value:()=>{let[a]=o.assignedElements();return a===void 0?r():String(a.value)}}}function Ex(t,e,n){let[r="",o=""]=t.split(":"),i=document.createElement("div");i.className="routine-time",i.setAttribute("part","routine-time"),i.setAttribute("role","group"),i.setAttribute("aria-labelledby",e);let s=wx("hour",n.routineHour),a=wx("minute",n.routineMinute);Fp(s,1,24,r),Fp(a,5,60,o);let c=document.createElement("span");return c.className="routine-time-colon",c.setAttribute("aria-hidden","true"),c.textContent=":",i.append(s,c,a),{element:i,value:()=>`${s.value}:${a.value}`,useStep:l=>{let d=Number(l);Number.isInteger(d)&&d>=1&&d<=30&&Fp(a,d,60,a.value)}}}function wx(t,e){let n=document.createElement("select");return n.id=`routine-field-at-${t}`,n.setAttribute("aria-label",e),n}function Fp(t,e,n,r){let o=[];for(let i=0;i<n;i+=e)o.push(String(i).padStart(2,"0"));o.includes(r)||(o.push(r),o.sort()),t.replaceChildren(...o.map(i=>cO(i))),t.value=r}function cO(t){let e=document.createElement("option");return e.value=t,e.textContent=t,e}function xx(t){let e=Intl.DateTimeFormat().resolvedOptions().timeZone,n=document.createElement("input");n.type="text",n.autocomplete="off",n.spellcheck=!1,n.value=t===""?e:t;let r=document.createElement("datalist");r.id="routine-zones";let o=new Set([...Intl.supportedValuesOf("timeZone"),n.value,e]);return r.append(...[...o].sort().map(i=>dO(i))),n.setAttribute("list",r.id),{input:n,list:r}}function dO(t){let e=document.createElement("option");return e.value=t,e.textContent=t,e}var Gp=Date.UTC(2024,0,1),uO=864e5;function ql(t,e){return new Intl.DateTimeFormat(e,{weekday:"short",timeZone:"UTC"}).format(Gp+t*uO)}function Tx(t,e,n,r,o=null){let i=document.createElement("form");i.className="skill-form routine-form",i.setAttribute("part","routine-form"),i.noValidate=!0,i.addEventListener("submit",he=>{he.preventDefault(),r()});let s=document.createElement("div");s.className="skill-form-error",s.setAttribute("role","alert"),s.hidden=!0;let a=(he,oe,Ae,Mt,Lc=Ae)=>{let Cn=document.createElement("div");Cn.className="skill-field",Cn.dataset.field=he;let yr=document.createElement("label");if(yr.className="skill-field-label",yr.textContent=oe,Ae.id=`routine-field-${he}`,yr.htmlFor=Ae.id,Cn.append(yr,Lc),Mt!==void 0){let _e=document.createElement("div");_e.className="skill-field-hint",_e.textContent=Mt,Cn.append(_e)}return Cn},c=(he,oe)=>{let Ae=document.createElement("input");return Ae.type=he,Ae.autocomplete="off",Ae.value=oe,Ae},l=c("text",t.name),d=document.createElement("textarea");d.rows=4,d.value=t.prompt;let u=document.createElement("fieldset");u.className="skill-field routine-when";let h=document.createElement("legend");h.className="skill-field-label",h.textContent=n.routineSchedule;let m=document.createElement("div");m.className="routine-kinds";let f=(he,oe)=>{let Ae=document.createElement("label"),Mt=c("radio",he);return Mt.name="routine-kind",Mt.checked=t.schedule.kind===he,Mt.addEventListener("change",G),Ae.append(Mt,oe),m.append(Ae),Mt},p=f("weekly",n.routineWeekly);f("interval",n.routineInterval);let v=document.createElement("div");v.className="routine-weekly";let A=document.createElement("div");A.className="routine-days";let x=t.schedule.kind==="weekly"?t.schedule.weekdays:[0,1,2,3,4],P=[0,1,2,3,4,5,6].map(he=>{let oe=document.createElement("label");oe.className="routine-day",oe.setAttribute("part","routine-day");let Ae=c("checkbox",String(he));return Ae.checked=x.includes(he),oe.append(Ae,ql(he)),A.append(oe),Ae}),H=t.schedule.kind==="weekly"?t.schedule.at:"09:00",y=document.createElement("span");y.className="skill-field-label",y.id="routine-label-at",y.textContent=n.routineAt;let E=Ex(H,y.id,n),S=Hp("routine-time",H,[E.element],E.value),b=document.createElement("div");b.className="skill-field",b.dataset.field="at",b.append(y,S.slot),v.append(A,b);let _=c("number",String(t.schedule.kind==="interval"?t.schedule.every_hours:24));_.min="1",_.max="8784";let k=a("every",n.routineEvery,_);k.classList.add("routine-interval");let I=xx(t.timezone),D=Hp("routine-timezone",I.input.value,[I.input,I.list],()=>I.input.value);u.append(h,m,v,k,a("timezone",n.routineTimezone,I.input,void 0,D.slot));function G(){v.hidden=!p.checked,k.hidden=p.checked}G();let j=he=>{E.useStep(he.getAttribute("data-routine-minute-step")),S.bind(he),D.bind(he)};o!==null?j(o):queueMicrotask(()=>{let he=i.getRootNode();he instanceof ShadowRoot&&j(he.host)});let Q=document.createElement("fieldset");Q.className="skill-field routine-tools",Q.setAttribute("part","routine-tools");let V=document.createElement("legend");V.className="skill-field-label",V.textContent=n.routineTools;let ge=document.createElement("div");ge.className="skill-field-hint",ge.textContent=e.length===0?n.routineNoTools:n.routineToolsHint,Q.append(V,ge);let $e=new Set(t.preapprovedTools),Yt=new Set(t.confirmDestructive);for(let he of e)Q.append(hO(he,$e,Yt,n));return i.append(s,a("name",n.routineName,l),a("prompt",n.routinePrompt,d,n.routinePromptHint),u,Q),{form:i,read:()=>{let he=e.map(oe=>oe.name).filter(oe=>$e.has(oe));return{name:l.value,prompt:d.value,schedule:p.checked?{kind:"weekly",weekdays:P.flatMap((oe,Ae)=>oe.checked?[Ae]:[]),at:S.value()}:{kind:"interval",every_hours:Number(_.value)},timezone:D.value(),enabled:t.enabled,preapprovedTools:he,confirmDestructive:e.filter(oe=>oe.destructive&&$e.has(oe.name)).map(oe=>oe.name)}},showError:he=>{s.textContent=he,s.hidden=!1,s.scrollIntoView({block:"nearest"})}}}function hO(t,e,n,r){let o=document.createElement("div");o.className="routine-tool",o.setAttribute("part","routine-tool");let i=document.createElement("label");i.className="skill-switch";let s=document.createElement("span"),a=document.createElement("code");if(a.textContent=t.name,s.append(a),t.destructive){let f=document.createElement("span");f.className="routine-destructive",f.setAttribute("part","routine-destructive"),f.textContent=r.routineDestructive,s.append(f)}let c=document.createElement("input");c.type="checkbox",c.name=t.name,c.checked=e.has(t.name),i.append(s,c),o.append(i);let l=document.createElement("div");l.className="routine-confirm",l.setAttribute("role","alertdialog"),l.hidden=!0;let d=document.createElement("p"),u=F(r.routineGrantDestructive,{name:t.name});d.textContent=u;let h=document.createElement("button");h.type="button",h.className="skill-editor-btn skill-editor-btn--danger",h.textContent=r.routineGrant;let m=document.createElement("button");return m.type="button",m.className="skill-editor-btn skill-editor-btn--ghost",m.textContent=r.cancel,l.append(d,h,m),l.setAttribute("aria-label",u),o.append(l),c.addEventListener("change",()=>{if(!c.checked){e.delete(t.name),n.delete(t.name),l.hidden=!0;return}if(t.destructive&&!n.has(t.name)){c.checked=!1,l.hidden=!1,h.focus();return}e.add(t.name)}),h.addEventListener("click",()=>{n.add(t.name),e.add(t.name),c.checked=!0,l.hidden=!0,c.focus()}),m.addEventListener("click",()=>{l.hidden=!0,c.focus()}),o}function _x(t,e,n,r=Intl.DateTimeFormat().resolvedOptions().timeZone,o){if(t.kind==="interval")return t.every_hours===1?n.routineHourly:F(n.routineEveryHours,{n:t.every_hours});let i=/^(\d{1,2}):(\d{2})$/.exec(t.at),s=i===null?0:Number(i[1])*60+Number(i[2]),a=new Intl.DateTimeFormat(o,{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).format(Gp+s*6e4),c=[...new Set(t.weekdays)].sort((u,h)=>u-h),l=c.join(","),d;if(l==="0,1,2,3,4,5,6")d=F(n.routineDaily,{time:a});else if(l==="0,1,2,3,4")d=F(n.routineWeekdays,{time:a});else{let u=new Intl.ListFormat(o,{style:"long"}).format(c.map(h=>ql(h,o)));d=F(n.routineOnDays,{days:u,time:a})}return e===r?d:F(n.routineInZone,{schedule:d,zone:e})}var Yl=class{#e;#t=[];#n=[];#r=new Map;#o="closed";#i=0;#s=null;#a=!1;constructor(e){this.#e=e}get isOpen(){return this.#o!=="closed"}get atRoot(){return this.#o!=="edit"}refresh(){this.#o==="list"&&this.#a&&this.#d()}open(e){this.#l(e),this.#c(!1)}openFromConversation(e){this.#l(e),this.#c(!0)}back(){if(this.#o==="edit"){this.#o="list",this.#d();return}this.#e.onClose()}reset(){this.#i+=1,this.#t=[],this.#n=[],this.#r=new Map,this.#s=null,this.#a=!1,this.#o="closed"}#l(e){this.reset(),this.#s=e,this.#o="list"}async#c(e){let n=this.#i,r=this.#s,o=await r.list();if(n!==this.#i)return;if(!o.ok){let s=this.#e.strings(),a=document.createElement("p");a.className="skill-editor-unavailable",a.setAttribute("role","alert"),a.textContent=s.routinesUnavailable,this.#e.view.show({title:s.routines,body:[a]});return}this.#t=o.value.routines,this.#n=o.value.grantable,this.#a=!0;let i=e?this.#e.fromConversation():null;i===null?this.#d():this.#h(null,i);for(let s of this.#t)r.runs(s.id).then(a=>{n!==this.#i||!a.ok||(this.#r.set(s.id,a.value[0]??null),this.#o==="list"&&this.#d())})}#d(){let e=this.#e.strings(),n=Fe("new-routine",e.newRoutine,Ar);n.addEventListener("click",()=>this.#h(null,null));let r=[];if(this.#e.fromConversation()!==null){let i=document.createElement("button");i.type="button",i.className="skill-editor-btn skill-editor-btn--block",i.setAttribute("part","make-routine"),i.textContent=e.makeRoutine,i.addEventListener("click",()=>this.#h(null,this.#e.fromConversation())),r.push(i)}if(this.#t.length===0){let i=document.createElement("div");i.className="skill-empty",i.setAttribute("part","routine-empty");let s=document.createElement("h3");s.textContent=e.noRoutines;let a=document.createElement("p");a.textContent=e.noRoutinesBody,i.append(s,a),this.#e.view.show({title:e.routines,actions:[n],body:[i],footer:r});return}let o=document.createElement("div");o.className="skill-rows",o.setAttribute("part","routine-rows");for(let i of this.#t)o.append(this.#p(i));this.#e.view.show({title:e.routines,sub:String(this.#t.length),actions:[n],body:[o],footer:r})}#p(e){let n=this.#e.strings(),r=document.createElement("div");r.className=e.enabled?"skill-row routine-row":"skill-row routine-row skill-row--off",r.setAttribute("part","routine-row"),r.dataset.routineId=e.id;let o=document.createElement("button");o.type="button",o.className="skill-row-open";let i=document.createElement("span");i.className="skill-row-name routine-row-name",i.textContent=e.name;let s=document.createElement("span");s.className="skill-row-desc routine-schedule",s.textContent=_x(e.schedule,e.timezone,n);let a=document.createElement("span");a.className="routine-next",a.textContent=pO(e,n);let c=document.createElement("span");c.className="skill-row-meta",c.append(a),o.append(i,s,c),o.addEventListener("click",()=>this.#h(e,null));let l=this.#r.get(e.id),d=fO(e,l,n),u=l?.threadId??e.lastThreadId,h=document.createElement(u===null?"span":"button");h.className="routine-last",h.setAttribute("part","routine-last"),h.textContent=d,h instanceof HTMLButtonElement&&u!==null&&(h.type="button",h.addEventListener("click",()=>this.#e.onOpenThread(u)));let m=document.createElement("button");m.type="button",m.className="skill-editor-btn skill-editor-btn--ghost",m.setAttribute("part","routine-toggle"),m.textContent=e.enabled?n.pause:n.resume,m.addEventListener("click",()=>{this.#m(e,!e.enabled)});let f=document.createElement("button");f.type="button",f.className="skill-editor-btn skill-editor-btn--ghost",f.setAttribute("part","routine-run"),f.textContent=n.runNow,f.addEventListener("click",()=>{this.#v(e)});let p=document.createElement("div");return p.className="routine-actions",p.append(h,m,f),r.append(o,p),r}#h(e,n){let r=this.#e.strings();this.#o="edit";let o=this.#g(e),i=e===null?{name:n?.name??"",prompt:n?.prompt??"",schedule:{kind:"weekly",weekdays:[0,1,2,3,4],at:"09:00"},timezone:Intl.DateTimeFormat().resolvedOptions().timeZone,enabled:!0,preapprovedTools:[],confirmDestructive:[]}:{name:e.name,prompt:e.prompt,schedule:e.schedule,timezone:e.timezone,enabled:e.enabled,preapprovedTools:e.preapprovedTools.map(d=>d.name),confirmDestructive:e.preapprovedTools.filter(d=>d.destructive).map(d=>d.name)},s=document.createElement("button"),a=Tx(i,o,r,()=>s.click(),this.#e.element),c=document.createElement("button");c.type="button",c.className="skill-editor-btn skill-editor-btn--ghost",c.textContent=r.cancel,c.addEventListener("click",()=>this.back()),s.type="button",s.className="skill-editor-btn skill-editor-btn--primary",s.textContent=e===null?r.create:r.save,s.addEventListener("click",()=>{this.#u(e,a.read(),d=>a.showError(d))});let l=document.createElement("span");l.className="skill-editor-grow",this.#e.view.show({title:e===null?r.newRoutineTitle:r.editRoutineTitle,...e===null?{}:{sub:e.name},body:[a.form],footer:[l,c,s]})}#g(e){let n=new Map;for(let r of[...this.#n,...e?.preapprovedTools??[]])n.set(r.name,(n.get(r.name)??!1)||r.destructive);return[...n].map(([r,o])=>({name:r,destructive:o}))}async#u(e,n,r){let o=this.#s,i=this.#i,s=e===null?await o.create(n):await o.update(e.id,n);if(i===this.#i){if(!s.ok){r(s.message??this.#e.strings().routineSaveFailed);return}this.#b(s.value,this.#e.strings().routineSaved)}}async#m(e,n){let r=this.#s,o=this.#i,i=await r.setEnabled(e.id,n);if(o!==this.#i)return;let s=this.#e.strings();if(!i.ok){this.#e.view.announce(i.message??s.routineSaveFailed);return}this.#b(i.value,n?s.routineResumedStatus:s.routinePausedStatus,!1)}async#v(e){let n=this.#s,r=this.#i,o=await n.runNow(e.id);if(r!==this.#i)return;let i=this.#e.strings();if(!o.ok){this.#e.view.announce(o.message??i.routineSaveFailed);return}this.#r.set(e.id,{threadId:o.value,state:"pending"}),this.#o==="list"&&this.#d(),this.#e.view.announce(F(i.routineStarted,{name:e.name}))}#b(e,n,r=!0){let o=this.#t.some(i=>i.id===e.id);this.#t=o?this.#t.map(i=>i.id===e.id?e:i):[e,...this.#t],r&&(this.#o="list"),this.#o==="list"&&this.#d(),this.#e.view.announce(F(n,{name:e.name}))}};function pO(t,e){if(!t.enabled||t.nextFireAt===null)return t.pausedReason===""?e.routinePaused:F(e.routinePausedBecause,{reason:t.pausedReason});let n=new Intl.DateTimeFormat(void 0,{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}).format(new Date(t.nextFireAt));return F(e.routineNext,{time:n})}function fO(t,e,n){let r=e?.state??null;return r==="pending"?n.routineLastPending:r==="lapsed"?n.routineLastLapsed:r==="finished"?n.routineLastFinished:(e??null)===null&&t.lastThreadId===null?n.routineLastNever:n.routineLastUnknown}var Sx=`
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
`;var kx=`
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
`;var Ax=`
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
`;var Rx=`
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
`;var Ix=`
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
`;var Cx=`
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
`;var Nx=`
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
`;var Ox=`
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
`;var Mx=`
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
`;var Px=`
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
`;var Lx=`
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
`;var zx=`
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
`;var Dx=`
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
`;var $x=`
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
`;var Ux=`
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
`;var Hx=`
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
`;var Fx=`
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
`;var Gx=`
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
`;var Bx=`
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
`;var jx=`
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
`;var Vx=`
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
`;var Zx=`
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
`;var Wx=`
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
`;var fi=['[data-tool-display="inline"]','[data-tool-display="minimal"]','[data-tool-display="compact"]','[data-tool-display="full"]'].join(", "),fe=`:host(:where(:not(${fi})))`,Kl=`:host(:is(${fi}))`,qx=['[data-tool-group-display="full"]','[data-tool-group-display="minimal"]','[data-tool-group-display="inline"]'].join(", ");function cr(t){let e=t==="compact"?`:not(${qx})`:`[data-tool-group-display="${t}"]`;return`:host(:where(:not(${fi}))${e}) .tool-group-list .tool-call`}var Yx=`
/* \u2500\u2500 The folded tool-step group \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   One quiet row per run of consecutive calls, the cards one click down as
   plain lines rather than boxes. Every rule is scoped to grouped mode, so
   none of it reaches a group drawn earlier once the host moves to a card
   mode. */
${fe} .tool-group {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

${fe} .tool-group-head {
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

${fe} .tool-group-head:not(:disabled):hover {
  background: var(--_hover);
  color: var(--_fg);
}

/* A one-step row with nothing behind it -- a call with no arguments and no
   result yet, or a blank one -- is a label, not a control: the step group
   disables it and drops its expanded state, and this drops the pointer and
   the chevron. Disabled rather than enabled-and-inert, so it takes no focus. */
${fe} .tool-group-head:disabled {
  cursor: default;
}

${fe} .tool-group-head:disabled .tool-group-chevron {
  display: none;
}

${fe} .tool-group-head:focus-visible {
  outline: 2px solid var(--_ring);
  outline-offset: 1px;
}

${fe} .tool-group-label {
  min-width: 0;
  font-weight: 500;
  color: var(--_ink-2);
  overflow-wrap: anywhere;
}

${fe} .tool-group-meta {
  min-width: 0;
  color: var(--_muted);
  overflow-wrap: anywhere;
}

/* Each note opens with a middle dot, which also parts the first note from
   the label. */
${fe} .tool-group-note::before {
  content: "\\00B7";
  margin: 0 6px 0 2px;
}

/* The pre-approved count belongs to the folded row: opened, each card says it.
   A meta holding nothing else goes with it, or its gap would stay. */
${fe} .tool-group[data-open="true"] .tool-group-note--pre-approved,
${fe} .tool-group[data-open="true"] .tool-group-meta:has(> .tool-group-note--pre-approved:only-child) {
  display: none;
}

${fe} .tool-group[data-state="error"] .tool-group-meta {
  color: var(--_danger);
}

${fe} .tool-group-icon {
  flex: none;
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  background: currentColor;
  mask: var(--_ico-check) center / contain no-repeat;
  color: var(--_success);
}

${fe} .tool-group[data-state="error"] .tool-group-icon {
  mask-image: var(--_ico-error);
  color: var(--_danger);
}

${fe} .tool-group[data-state="running"] .tool-group-icon {
  mask: none;
  background: none;
  border: 2px solid var(--_muted);
  border-top-color: transparent;
  border-radius: 50%;
  animation: ag-ui-tool-spin var(--_tool-spin-duration) linear infinite;
}

/* Waiting on the user: a steady accent dot rather than a spinner, and the
   count in the accent's ink. */
${fe} .tool-group[data-state="waiting"] .tool-group-icon {
  mask: none;
  border-radius: 50%;
  transform: scale(0.6);
  background: var(--_accent);
}

${fe} .tool-group[data-state="waiting"] .tool-group-meta {
  color: var(--_accent-ink);
  font-weight: 500;
}

${fe} .tool-group-chevron {
  flex: none;
  width: 12px;
  height: 12px;
  background: currentColor;
  mask: var(--_ico-chevron) center / contain no-repeat;
  opacity: 0.7;
  transition: transform var(--_motion) var(--_ease);
}

${fe} .tool-group[data-open="true"] .tool-group-chevron {
  transform: rotate(90deg);
}

@media (prefers-reduced-motion: reduce) {
  ${fe} .tool-group[data-state="running"] .tool-group-icon {
    animation: none;
  }
}

${fe} .tool-group-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 2px 0 4px 6px;
  padding-left: 13px;
  border-left: 1px solid var(--_border);
}

${fe} .tool-group[data-open="false"] .tool-group-list {
  display: none;
}

/* A card inside the group is one line of the list: icon, name, and its
   Details control at the end, with the arguments and result opening under
   the whole row. Its ink is the second ink in every theme, unless the host
   set the tool token, which then reaches the grouped calls too. */
${fe} .tool-group .tool-call {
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

${fe} .tool-group .tool-call-head {
  flex: 1 1 auto;
  justify-content: flex-start;
}

${fe} .tool-group .tool-call-name {
  flex: 0 1 auto;
  font-weight: 450;
}

/* The repeat ordinal on a step whose label an earlier step has. */
${fe} .tool-call-repeat {
  color: var(--_muted);
  font-variant-numeric: tabular-nums;
}

${fe} .tool-group .tool-call-toggle {
  font-family: inherit;
  font-size: var(--_text-xs);
  color: var(--_muted);
}

${fe} .tool-group .tool-call-body,
${fe} .tool-group .tool-call-approval,
${fe} .tool-group .tool-call-subagent {
  flex-basis: 100%;
}

/* The inner display mode: how an opened group draws its calls. The same
   visibility rules the card modes apply to a flat card, so a call inside the
   group shows the regions the flat card of that mode shows. The flat inline
   mode's chrome rule is left out on purpose: a card in the group has already
   lost its box and is laid out as a row of the list, and that rule's padding
   and gap would undo the row. Selected from the host attribute, so changing it
   restyles groups already on screen. */
${cr("compact")}[data-expanded="false"] .tool-call-section {
  display: none;
}

${cr("inline")} .tool-call-section--args {
  display: none;
}

${cr("minimal")} .tool-call-toggle,
${cr("minimal")} .tool-call-body {
  display: none;
}

/* The toggle over nothing, as the card modes refuse it: under every inner mode
   but compact the arguments are not behind the toggle, so a call whose result
   is missing or blank has nothing for it to open. */
:host(:where(:not(${fi})):is(${qx})) .tool-group-list .tool-call:not([data-has-result]) .tool-call-toggle {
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
${cr("minimal")}[data-status="deferred"] .tool-call-body {
  display: flex;
}

${cr("compact")}[data-status="deferred"] .tool-call-section--args:not([hidden]),
${cr("inline")}[data-status="deferred"] .tool-call-section--args:not([hidden]) {
  display: flex;
}

/* A one-step group already names its call in the row, so the card's own head
   is not drawn inside it. Under the minimal inner mode a card is only its head,
   so the row has nothing to open onto and draws no chevron. Grouped-only, so a
   card mode keeps the head. data-count is rewritten live as a run grows.

   A call that records who let it through, a person's decision or a reviewer's
   or routine's approval, keeps its head for that note alone, and keeps the
   chevron under minimal so the note can be reached. */
${fe} .tool-group[data-count="1"] .tool-call:not([data-answered-by], [data-decision]) .tool-call-head,
${fe} .tool-group[data-count="1"] .tool-call:is([data-answered-by], [data-decision]) .tool-call-head > :not(.tool-call-answered-by, .tool-call-decision) {
  display: none;
}

:host(:where(:not(${fi}))[data-tool-group-display="minimal"]) .tool-group[data-count="1"]:not(:has(.tool-call:is([data-answered-by], [data-decision]))) .tool-group-chevron {
  display: none;
}

/* Grouping is decided as each card is built, so a card mode set afterwards
   finds groups already drawn. It flattens them: the group and its list stop
   generating boxes, the row and the repeat ordinals go, and every card lays
   out as a direct child of the answer, exactly as a card built in that mode
   does. */
${Kl} .tool-group,
${Kl} .tool-group-list {
  display: contents;
}

${Kl} .tool-group-head,
${Kl} .tool-call-repeat {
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
`;var Kx=`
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
`;var Xx=`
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
`;var Jx=`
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
`;var Qx=`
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
`;var eT=`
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
`;var tT=`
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
`;var nT=`
/* \u2500\u2500 Density \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
:host([density="compact"]) {
  --_font-size: var(--ag-ui-font-size, 13px);
  --_space: var(--ag-ui-space, 6px);
  --_pad: var(--ag-ui-pad, 10px);
  --_msg-pad: var(--ag-ui-msg-pad, 5px 9px);
  --_msg-radius: var(--ag-ui-msg-radius, 10px);
}
`;var rT=`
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
`;var oT=`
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
`;var iT=`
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
`;var sT=`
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
`;var aT=`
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
`;var lT=`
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
`;var cT=`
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
`;var me={modern:':host(:not([theme~="classic"], [theme~="code"]))',quiet:':host(:not([theme~="classic"], [theme~="code"], [theme~="soft"], [theme~="ledger"]))'};var dT=`
/* \u2500\u2500 status as an icon, never a pill \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   The word stays for assistive technology through the card's own label; the
   pill only ever repeated what the icon said. */
${me.modern} .tool-call-status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

${me.modern} .tool-call:is([data-status="done"], [data-status="error"], [data-status="declined"]) .tool-call-icon::before {
  content: "";
  width: 14px;
  height: 14px;
  background: currentColor;
  mask: var(--_ico-check) center / contain no-repeat;
}

${me.modern} .tool-call[data-status="done"] .tool-call-icon {
  color: var(--_success);
}

${me.modern} .tool-call[data-status="error"] .tool-call-icon {
  color: var(--_danger);
}

${me.modern} .tool-call[data-status="error"] .tool-call-icon::before {
  mask-image: var(--_ico-error);
}

/* An interrupted call is muted like a declined one but keeps the base glyph
   rather than taking the declined mark: nobody refused it, it only did not
   finish. */
${me.modern} .tool-call:is([data-status="declined"], [data-status="interrupted"]) .tool-call-icon {
  color: var(--_muted);
}

${me.modern} .tool-call[data-status="declined"] .tool-call-icon::before {
  mask-image: var(--_ico-declined);
}

/* The settled icon inherits colour from the icon box, so the box's own glyph
   colour from the base rules must not win. */
${me.modern} .tool-call .tool-call-icon::before {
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
${me.modern} .message-actions:has(~ .message--assistant) {
  display: none;
}

${me.modern} .chart-block {
  box-sizing: border-box;
}

/* The baseline placeholder is the browser default, which measured under
   4.5:1 on every dark surface. A derived ink clears it in both schemes. */
${me.modern} .input::placeholder {
  color: var(--_ink-3);
  opacity: 1;
}
`;var uT=`
/* \u2500\u2500 Quiet \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   The default. Its tokens are the token defaults; this is the little
   structure it adds on top: no bubble for the agent, hairlines, and a
   composer that sits on the panel rather than in a band. */

${me.quiet} .chat {
  font-feature-settings: "cv11", "ss01";
  letter-spacing: -0.003em;
  line-height: var(--_leading);
}

${me.quiet} .header {
  padding: 12px 14px 12px 18px;
}

${me.quiet} .header-title {
  font-size: var(--_text-md);
  font-weight: 600;
  letter-spacing: -0.01em;
}

/* The buttons sit back in the third ink on the panel. Once the host sets the
   header text they draw in it instead, since the header behind them is then
   the host's colour (see the switches in the token defaults). */
${me.quiet} .header-btn {
  color: var(--_header-fg-set, var(--_ink-3));
  border-radius: 8px;
}

/* The glyph takes the header text, which is the full ink when that is unset. */
${me.quiet} .header-btn:hover {
  color: var(--_header-fg);
}

${me.quiet} .message--user {
  border-radius: var(--_msg-radius);
  padding: 8px 12px;
}

${me.quiet} .message--assistant {
  padding: 0;
  max-width: 100%;
}

${me.quiet} .message--assistant a {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--_line-strong);
  text-underline-offset: 3px;
}

${me.quiet} .thoughts-toggle {
  color: var(--_muted);
  font-size: var(--_text-sm);
}

${me.quiet} .input-row {
  border-top: 0;
  padding-top: 4px;
}

${me.quiet} .composer {
  border-color: var(--_line-strong);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.04);
}

${me.quiet} .composer:focus-within {
  border-color: var(--_ink-3);
  box-shadow: 0 0 0 3px var(--_wash);
}

${me.quiet} .send {
  border-radius: 9px;
}

${me.quiet} :is(.suggestion-chip, .skill-chip) {
  background: transparent;
  border: 1px solid var(--_line);
  color: var(--_ink-2);
  border-radius: 999px;
}

${me.quiet} :is(.suggestion-chip, .skill-chip):hover {
  background: var(--_hover);
  color: var(--_fg);
}

${me.quiet} .confirm {
  border: 1px solid var(--_line-strong);
  border-radius: var(--_radius);
  padding: 14px;
  gap: 12px;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.04);
}

${me.quiet} .confirm-btn {
  border-radius: 8px;
  padding: 7px 14px;
  font-weight: 500;
  font-size: var(--_text-sm);
  border-color: var(--_line-strong);
}

${me.quiet} .confirm-btn--confirm {
  border-color: var(--_accent);
  font-weight: 600;
}

${me.quiet} .launcher {
  border: 1px solid var(--_line-strong);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.06), 0 8px 24px -10px rgb(0 0 0 / 0.25);
}
`;var hT=`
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
`;var pT=`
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
`;var fT=`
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
`;var mT=`
.answered-by-model {
  margin: 6px 0 0;
  font-size: 0.8em;
  color: var(--_muted);
  white-space: normal;
  overflow-wrap: anywhere;
}
`;var gT=`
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
`;var vT=`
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
`;var bT=`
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
`;var yT=`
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
`;var wT=`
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
`;var ET=`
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
`;var xT=[rT,sT,aT,fT,cT,hT,nT,Ux,$x,Lx,Gx,Fx,Dx,zx,Jx,Px,ET,bT,wT,Wx,Kx,Zx,Hx,Ax,Mx,kx,Sx,Vx,jx,gT,Nx,yT,Cx,Ox,Rx,Ix,eT,tT,oT,Xx,mT,Bx,vT,Yx,iT,dT,uT,pT,lT,Qx].join("");function TT(t,e=[],n=""){let r=new CSSStyleSheet;return r.replaceSync(`${xT}${n}`),t.adoptedStyleSheets=[r,...e],r}var _T=4,mO=64,Xl=class{trigger;menu;#e;#t=!1;constructor(e){this.#e=e,this.trigger=Fe("more",e.label,Um),this.trigger.setAttribute("aria-haspopup","menu"),this.trigger.setAttribute("aria-expanded","false"),this.trigger.setAttribute("aria-controls","ag-ui-header-menu"),this.menu=document.createElement("div"),this.menu.className="header-menu",this.menu.id="ag-ui-header-menu",this.menu.setAttribute("part","header-menu"),this.menu.setAttribute("role","menu"),this.menu.setAttribute("aria-label",e.label),this.menu.hidden=!0;let{signal:n}=e;this.trigger.addEventListener("click",o=>this.toggle(o.detail===0),{signal:n}),this.trigger.addEventListener("keydown",o=>this.#l(o),{signal:n}),this.menu.addEventListener("keydown",o=>this.#c(o),{signal:n}),this.menu.addEventListener("click",()=>this.close(),{signal:n}),this.menu.addEventListener("focusout",o=>this.#d(o),{signal:n}),document.addEventListener("pointerdown",o=>this.#p(o),{signal:n});let r=new ResizeObserver(()=>this.fit());r.observe(e.header),n.addEventListener("abort",()=>r.disconnect())}get open(){return!this.menu.hidden}fit(){let{controls:e,row:n,movable:r,header:o,title:i}=this.#e,s=this.open,a=this.#n(),c=a!==null&&(e.contains(a)||this.menu.contains(a))?a:null;this.close();let l=n.filter(x=>r.includes(x)||x.parentElement===e);e.replaceChildren(...l);for(let x of r)x.removeAttribute("role"),x.removeAttribute("tabindex");this.menu.replaceChildren();let d=this.#e.menuOnly??null;d!==null&&(d.setAttribute("role","menuitem"),d.tabIndex=-1);let u=this.#e.pinned??[];for(let x of u)x.setAttribute("role","menuitem"),x.tabIndex=-1;let h=d!==null&&this.#t,m=h||u.length>0;m&&this.#s();let f=o.clientWidth>0,p=()=>f&&(o.scrollWidth>o.clientWidth+1||i.clientWidth<mO),v=l.length,A=()=>v>_T+1||(m||this.#o())&&v>_T;for(let x of r){if(!A()&&!p())break;this.#i(x),v-=1}h&&this.menu.append(d),this.menu.append(...u),s&&this.#o()&&this.show(!1),this.#r(c)}offer(e){this.#t!==e&&(this.#t=e,this.fit())}#n(){try{return this.#e.controls.getRootNode().activeElement??null}catch{return null}}#r(e){if(e===null)return;(this.menu.contains(e)&&!this.open||!e.isConnected?this.trigger:e).focus()}toggle(e=!1){this.open?this.close():this.show(e)}show(e){let n=this.#a();if(n.length===0)return;let{header:r}=this.#e;this.menu.style.insetBlockStart=`${r.offsetTop+r.offsetHeight+4}px`,this.menu.hidden=!1,this.trigger.setAttribute("aria-expanded","true"),e!==!1&&(e==="last"?n[n.length-1]:n[0])?.focus()}close(e=!1){this.open&&(this.menu.hidden=!0,this.trigger.setAttribute("aria-expanded","false"),e&&this.trigger.focus())}#o(){return this.menu.childElementCount>0}#i(e){let{row:n}=this.#e;this.#s(),e.setAttribute("role","menuitem"),e.tabIndex=-1;let r=this.#a().find(o=>n.indexOf(o)>n.indexOf(e));this.menu.insertBefore(e,r??null)}#s(){let{controls:e}=this.#e;if(this.trigger.parentElement!==e){let n=e.querySelector(".header-btn--maximize")??e.lastElementChild;e.insertBefore(this.trigger,n)}}#a(){return[...this.menu.children]}#l(e){(e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),this.show(e.key==="ArrowUp"?"last":!0))}#c(e){let n=this.#a(),r=n.indexOf(e.target),i={ArrowDown:(r+1)%n.length,ArrowUp:(r-1+n.length)%n.length,Home:0,End:n.length-1}[e.key];i!==void 0?(e.preventDefault(),n[i]?.focus()):e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.close(!0))}#d(e){let n=e.relatedTarget;n!==null&&!this.menu.contains(n)&&n!==this.trigger&&this.close()}#p(e){let n=e.composedPath();this.open&&!n.includes(this.menu)&&!n.includes(this.trigger)&&this.close()}};function ro(t,e,n,r){let o=document.createElement("span");o.className="icon-holder",o.setAttribute("part",e);let i=document.createElement("slot");if(i.name=t,r!==null){let s=document.createElement("img");s.className="icon-img",s.src=r,s.alt="",i.append(s)}else n!==null&&(i.innerHTML=n);return o.append(i),o}function ST(t){let{strings:e}=t,n=document.createElement("div");n.className="header",n.setAttribute("part","header");let r=t.title;r.className="header-title",r.setAttribute("part","title"),r.textContent=t.titleText,(t.host.querySelector('[slot="icon"]')!==null||t.iconUrl!==null)&&n.append(ro("icon","icon",null,t.iconUrl));let o=document.createElement("slot");o.name="header-actions";let i=document.createElement("div");i.className="header-controls",i.setAttribute("part","header-controls");let s=Fe("history",e.chatHistory,Tm);s.addEventListener("click",t.onHistory);let a=Fe("checkpoints",e.checkpoints,Am);a.addEventListener("click",t.onCheckpoints);let c=Fe("new",e.newChat,xm);c.addEventListener("click",t.onNewChat);let l=Fe("collapse",e.collapse,_o);l.addEventListener("click",t.onCollapse);let d=Fe("maximize",e.maximize,Fi);d.addEventListener("click",t.onMaximize);let u=null;t.onSkills!==null&&(u=Fe("skills",e.skills,_m),u.addEventListener("click",t.onSkills));let h=null;t.onRoutines!==null&&(h=Fe("routines",e.routines,Rd),h.addEventListener("click",t.onRoutines));let m=null;t.onMakeRoutine!==null&&(m=Fe("make-routine",e.makeRoutine,Rd),m.addEventListener("click",t.onMakeRoutine));let f=null;t.onConnectors!==null&&(f=Fe("connectors",e.connectors,Sm),f.addEventListener("click",t.onConnectors));let p=t.connectorsButton?f:null,v=t.themeToggle;v!==null&&(v.type="button",v.className="header-btn header-btn--theme",v.setAttribute("part","header-button theme-toggle"),v.title=e.toggleTheme,v.setAttribute("aria-label",e.toggleTheme),v.addEventListener("click",t.onToggleTheme,{signal:t.signal}));let A=t.withCheckpoints?a:null,x=y=>y.filter(E=>E!==null),P=x([u,h,p,s,A,c,v,d,l]);i.append(...x([u,h,p,s,A,c,v,l])),n.append(r,o,i);let H=new Xl({header:n,title:r,controls:i,row:P,movable:x([v,p,u,h,A,s]),menuOnly:m,pinned:p===null?x([f]):[],label:e.moreControls,signal:t.signal});return H.fit(),{header:n,checkpoints:a,maximize:d,collapse:l,overflow:H}}function kT(t){let{launcher:e,badge:n,railLabel:r,bar:o,barHistory:i,barPlace:s}=t;e.className="launcher",e.type="button",e.setAttribute("part","launcher"),e.setAttribute("aria-label",t.strings.expand),n.className="launcher-badge",n.setAttribute("part","launcher-badge"),n.setAttribute("aria-hidden","true"),n.hidden=!0,r.className="rail-label",r.setAttribute("part","rail-label"),r.setAttribute("aria-hidden","true"),r.textContent=t.titleText,e.replaceChildren(ro("launcher","launcher-icon",Rm,t.iconUrl),r,n),e.addEventListener("click",t.onOpen,{signal:t.signal}),o.className="dock-bar",o.setAttribute("part","bar"),i.className="bar-history",i.type="button",i.setAttribute("part","bar-history"),i.title=t.strings.chatHistory,i.setAttribute("aria-label",t.strings.chatHistory);let a=document.createElement("span");a.className="bar-history-glyph",a.setAttribute("aria-hidden","true"),a.textContent="\u2630",i.replaceChildren(a),i.addEventListener("click",t.onHistory,{signal:t.signal}),o.replaceChildren(e,s,i)}function AT(t,e,n){switch(t){case"chevron-up":return ym;case"chevron-down":return _o;case"chevron-left":return Em;case"chevron-right":return wm}let r=e==="sidebar"||e==="side";return t!=="panel-close"&&!r?_o:r&&n==="left"?bm:vm}function RT(t){return t.getAttribute("data-unread-badge")!=="false"}var Jl=class{element;#e;#t;#n;#r;#o;#i;#s;#a;#l;constructor(e,n,r={}){this.#a=e,this.#l=r.atRoot??null,this.element=document.createElement("div"),this.element.className="panel-view",this.element.setAttribute("part","panel-view"),this.element.setAttribute("role","region"),this.element.hidden=!0;let o=document.createElement("div");o.className="panel-view-bar",o.setAttribute("part","panel-view-bar"),this.#e=Fe("back",e(),km),this.#e.addEventListener("click",n);let i=document.createElement("div");i.className="panel-view-heading",this.#t=document.createElement("h2"),this.#t.className="panel-view-title",this.#t.setAttribute("part","panel-view-title"),this.#l!==null&&(this.#t.tabIndex=-1),this.#n=document.createElement("span"),this.#n.className="panel-view-sub",i.append(this.#t,this.#n),this.#r=document.createElement("div"),this.#r.className="panel-view-actions",o.append(this.#e,i,this.#r),this.#o=document.createElement("div"),this.#o.className="panel-view-body",this.#o.setAttribute("part","panel-view-body"),this.#i=document.createElement("div"),this.#i.className="panel-view-footer",this.#i.setAttribute("part","panel-view-footer"),this.#s=document.createElement("div"),this.#s.className="panel-view-status",this.#s.setAttribute("role","status"),this.element.append(o,this.#o,this.#i,this.#s),this.element.addEventListener("keydown",s=>{s.key==="Escape"&&(s.stopPropagation(),n())})}get isOpen(){return!this.element.hidden}show(e){let n=this.#l?.()??!1,r=this.element.getRootNode().activeElement,o=r!==null&&this.element.contains(r);this.#e.hidden=n;let i=this.#a();this.#e.title=i,this.#e.setAttribute("aria-label",i),this.#t.textContent=e.title,this.#n.textContent=e.sub??"",this.#n.hidden=e.sub===void 0,this.#r.replaceChildren(...e.actions??[]),this.#o.replaceChildren(...e.body),this.#o.scrollTop=0,this.#i.replaceChildren(...e.footer??[]),this.#i.hidden=e.footer===void 0||e.footer.length===0,this.element.setAttribute("aria-label",e.title),this.#s.textContent="",this.element.hidden=!1,this.#l===null?this.#e.focus():o&&(n?this.#t:this.#e).focus()}focusHeading(){this.#t.focus()}announce(e){this.#s.textContent=e}close(){this.element.hidden=!0,this.#r.replaceChildren(),this.#o.replaceChildren(),this.#i.replaceChildren(),this.#s.textContent=""}};function IT(t){return t.getAttribute("data-launcher-icon-url")??t.getAttribute("data-icon-url")}var gO=["name","description","body"];function CT(t,e,n){let r=document.createElement("form");r.className="skill-form",r.setAttribute("part","skill-form"),r.noValidate=!0,r.addEventListener("submit",y=>{y.preventDefault(),n()});let o=document.createElement("div");o.className="skill-form-error",o.setAttribute("role","alert"),o.hidden=!0;let i=document.createElement("input");i.type="text",i.spellcheck=!1,i.autocomplete="off",i.value=t.name;let s=document.createElement("textarea");s.rows=3,s.value=t.description;let a=document.createElement("textarea");a.className="skill-form-body",a.spellcheck=!1,a.value=t.body;let c=new Map,l=(y,E,S,b)=>{let _=document.createElement("div");_.className="skill-field",_.dataset.field=y;let k=document.createElement("label");k.className="skill-field-label",k.textContent=E;let I=`skill-field-${y}`;S.id=I,k.htmlFor=I;let D=document.createElement("div");D.className="skill-field-error",D.setAttribute("role","alert"),D.hidden=!0;let G=document.createElement("div");G.className="skill-field-hint",G.textContent=b;let j=S;if(y==="name"){j=document.createElement("div"),j.className="skill-field-slash";let Q=document.createElement("span");Q.textContent="/",j.append(Q,S)}return _.append(k,j,D,G),c.set(y,{wrap:_,error:D}),_},d=l("name",e.skillName,i,e.skillNameHint),u=l("description",e.skillDescription,s,e.skillDescriptionHint),h=document.createElement("fieldset");h.className="skill-field skill-reach";let m=document.createElement("legend");m.className="skill-field-label",m.textContent=e.skillReach;let f=document.createElement("div");f.className="skill-notice",f.textContent=e.skillUnreachable;let p=(y,E,S)=>{let b=document.createElement("label");b.className="skill-switch";let _=document.createElement("span"),k=document.createElement("b");k.textContent=y;let I=document.createElement("small");I.textContent=E,_.append(k,I);let D=document.createElement("input");return D.type="checkbox",D.checked=S,D.addEventListener("change",x),b.append(_,D),h.append(b),D};h.append(m);let v=p(e.skillInMenu,e.skillInMenuHint,t.userInvocable),A=p(e.skillAgentMayLoad,e.skillAgentMayLoadHint,t.modelInvocable);h.append(f);function x(){f.hidden=v.checked||A.checked}x();let P=l("body",e.skillBody,a,e.skillBodyHint);r.append(o,d,u,h,P);let H={name:i,description:s,body:a};return{form:r,read:()=>({name:i.value,description:s.value,body:a.value,userInvocable:v.checked,modelInvocable:A.checked}),showError:(y,E)=>{o.hidden=!0;for(let[k,{wrap:I,error:D}]of c)D.hidden=!0,I.classList.remove("skill-field--bad"),H[k].removeAttribute("aria-invalid");let S=gO.find(k=>k===E);if(S===void 0){o.textContent=y,o.hidden=!1;return}let{wrap:b,error:_}=c.get(S);_.textContent=y,_.hidden=!1,b.classList.add("skill-field--bad"),H[S].setAttribute("aria-invalid","true"),H[S].focus()}}}function vO(t,e){let{scope:n}=t,r=n===void 0?void 0:e[`skillScope:${n}`];if(n===void 0||typeof r!="string")return[];let o=document.createElement("span");return o.className="skill-row-scope",o.setAttribute("part","skill-scope"),o.dataset.scope=n,o.textContent=r,[o]}var bO={name:"",description:"",body:"",userInvocable:!0,modelInvocable:!0},Ql=class{#e;#t=[];#n="closed";#r=0;#o=null;constructor(e){this.#e=e}get isOpen(){return this.#n!=="closed"}get atRoot(){return this.#n!=="edit"}open(e){this.#o=e,this.#r+=1,this.#n="list",this.#i()}back(){if(this.#n==="edit"){this.#n="list",this.#a();return}this.#e.onClose()}refresh(){this.#n==="list"&&(this.#r+=1,this.#i())}reset(){this.#r+=1,this.#t=[],this.#o=null,this.#n="closed"}async#i(){let e=this.#r,n=await this.#o.list();if(e===this.#r){if(!n.ok){this.#s();return}this.#t=n.value,this.#a()}}#s(){let e=this.#e.strings(),n=document.createElement("p");n.className="skill-editor-unavailable",n.setAttribute("role","alert"),n.textContent=e.skillsUnavailable,this.#e.view.show({title:e.skills,body:[n]})}#a(){let e=this.#e.strings(),n=Fe("new-skill",e.newSkill,Ar);if(n.addEventListener("click",()=>this.#p(null)),this.#t.length===0){this.#e.view.show({title:e.skills,actions:[n],body:[this.#c()]});return}let r=document.createElement("div");r.className="skill-rows",r.setAttribute("part","skill-rows");for(let o of this.#t)r.append(this.#l(o));this.#e.view.show({title:e.skills,sub:String(this.#t.length),actions:[n],body:[r],footer:this.#d("skill-editor-btn skill-editor-btn--block")})}#l(e){let n=this.#e.strings(),r=document.createElement("div");r.className=e.enabled?"skill-row":"skill-row skill-row--off",r.setAttribute("part","skill-row");let o=document.createElement("button");o.type="button",o.className="skill-row-open";let i=document.createElement("span");i.className="skill-row-name",i.textContent=`/${e.name}`;let s=document.createElement("span");s.className="skill-row-desc",s.textContent=e.description;let a=document.createElement("span");a.className="skill-row-line",a.append(i,...vO(e,n));let c=document.createElement("span");c.className="skill-row-meta";let l=[e.enabled?null:n.skillOff,e.userInvocable?n.skillInMenu:null,e.modelInvocable?n.skillAgentMayLoad:null];for(let d of l)if(d!==null){let u=document.createElement("span");u.textContent=d,c.append(u)}if(o.append(a,s,c),o.addEventListener("click",()=>this.#p(e)),r.append(o),!e.enabled){let d=document.createElement("button");d.type="button",d.className="skill-editor-btn skill-editor-btn--ghost",d.textContent=n.turnOn,d.addEventListener("click",()=>{this.#g(e,!0)}),r.append(d)}return r}#c(){let e=this.#e.strings(),n=document.createElement("div");n.className="skill-empty",n.setAttribute("part","skill-empty");let r=document.createElement("h3");r.textContent=e.noSkills;let o=document.createElement("p"),i=e.noSkillsBody,s=i.indexOf("{example}");if(s<0)o.textContent=i;else{let c=document.createElement("code");c.textContent="/weekly-report",o.append(i.slice(0,s),c,i.slice(s+9))}let a=document.createElement("button");return a.type="button",a.className="skill-editor-btn skill-editor-btn--ghost",a.textContent=e.writeSkill,a.addEventListener("click",()=>this.#p(null)),n.append(r,o,...this.#d("skill-editor-btn skill-editor-btn--primary"),a),n}#d(e){let n=this.#e.onDraft;if(n===null)return[];let r=document.createElement("button");return r.type="button",r.className=e,r.textContent=this.#e.strings().draftSkill,r.addEventListener("click",()=>n()),[r]}#p(e){let n=this.#e.strings();this.#n="edit";let r=document.createElement("button"),o=CT(e??bO,n,()=>r.click()),i=document.createElement("button");i.type="button",i.className="skill-editor-btn skill-editor-btn--ghost",i.textContent=n.cancel,i.addEventListener("click",()=>this.back()),r.type="button",r.className="skill-editor-btn skill-editor-btn--primary",r.textContent=e===null?n.create:n.save,r.addEventListener("click",()=>{this.#h(e,o.read(),c=>{o.showError(c.message??n.skillSaveFailed,c.field)})});let s=document.createElement("span");s.className="skill-editor-grow";let a=[];if(e?.enabled===!0){let c=document.createElement("button");c.type="button",c.className="skill-editor-btn skill-editor-btn--danger",c.textContent=n.turnOff,c.addEventListener("click",()=>{this.#g(e,!1)}),a.push(c)}a.push(s,i,r),this.#e.view.show({title:e===null?n.newSkillTitle:n.editSkillTitle,...e===null?{}:{sub:`/${e.name}`},body:[o.form],footer:a})}async#h(e,n,r){let o=this.#o,i=this.#r,s=e===null?await o.create(n):await o.update(e.id,n);if(i===this.#r){if(!s.ok){r(s);return}this.#u(s.value,this.#e.strings().skillSaved)}}async#g(e,n){let r=this.#o,o=this.#r,i=await r.setEnabled(e.id,n);if(o!==this.#r)return;let s=this.#e.strings();if(!i.ok){this.#n="list",this.#a(),this.#e.view.announce(i.message??s.skillSaveFailed);return}this.#u(i.value,n?s.skillTurnedOn:s.skillTurnedOff)}#u(e,n){let r=this.#t.some(o=>o.id===e.id);this.#t=r?this.#t.map(o=>o.id===e.id?e:o):[e,...this.#t],this.#n="list",this.#a(),this.#e.view.announce(F(n,{name:e.name})),this.#e.onChanged()}};var yO=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DIV","DL","DT","FIGCAPTION","FIGURE","FOOTER","H1","H2","H3","H4","H5","H6","HEADER","HR","MAIN","NAV","OL","P","SECTION","UL"]);function ec(t){let e=t.cloneNode(!0);for(let n of Array.from(e.querySelectorAll("button")))n.remove();for(let n of Array.from(e.querySelectorAll(":scope > .citations, :scope > .answered-by-model")))n.remove();return{text:xO(NT(e)),html:e.innerHTML}}function NT(t){if(t.nodeType===Node.TEXT_NODE)return t.nodeValue.replace(/\s+/g," ");if(t.nodeType!==Node.ELEMENT_NODE)return"";let e=t,n=e.tagName;if(n==="BR")return`
`;if(n==="PRE")return`

${MT(e)}

`;if(n==="TABLE")return`

${EO(e)}

`;if(n==="UL"||n==="OL")return`

${wO(e,n==="OL")}

`;let r=OT(e);return yO.has(n)?`

${r}

`:r}function OT(t){let e="";for(let n of Array.from(t.childNodes))e+=NT(n);return e}function wO(t,e){return Array.from(t.children).map((n,r)=>`${e?`${r+1}. `:"- "}${OT(n).trim()}`).join(`
`)}function EO(t){return Array.from(t.querySelectorAll("tr")).map(e=>Array.from(e.children).map(n=>MT(n).replace(/\s+/g," ").trim()).join("	")).join(`
`)}function MT(t){return t.textContent}function xO(t){return t.replace(/[^\S\n]+\n/g,`
`).replace(/\n{3,}/g,`

`).trim()}var TO=1500;function jp(t,e){if(LT(t)!==null)return;let n=tc(t,e.strings),r=e.text;r!==void 0&&n.appendChild(_O(e.strings,r,e.html)),e.onFeedback!==void 0&&n.append(PT("up",e.strings.feedbackUp,e.onFeedback),PT("down",e.strings.feedbackDown,e.onFeedback))}function tc(t,e){let n=LT(t);if(n!==null)return n;let r=document.createElement("div");return r.className="message-actions",r.setAttribute("part","message-actions"),r.setAttribute("role","group"),r.setAttribute("aria-label",e.messageActions),t.after(r),r}function LT(t){let e=t.nextElementSibling;return e?.classList.contains("message-actions")===!0?e:null}function nc(t,e,n){let r=document.createElement("button");r.type="button",r.className=`message-action message-action--${t}`,r.setAttribute("part",`message-action message-action-${t}`),Bp(r,e);let o=document.createElement("span");return o.className="message-action-icon",o.setAttribute("part",`message-action-icon message-action-icon-${t}`),o.setAttribute("aria-hidden","true"),o.innerHTML=n,r.appendChild(o),r}function Bp(t,e){t.title=e,t.setAttribute("aria-label",e),t.dataset.tooltip=e}function _O(t,e,n){let r=nc("copy",t.copyMessage,Im);return r.addEventListener("click",()=>{SO(e(),n?.()).then(o=>{kO(r,o?t.copied:t.copyFailed,t.copyMessage)})}),r}async function SO(t,e){let n=navigator.clipboard;if(n===void 0)return!1;if(e!==void 0&&typeof ClipboardItem=="function")try{return await n.write([new ClipboardItem({"text/plain":new Blob([t],{type:"text/plain"}),"text/html":new Blob([e],{type:"text/html"})})]),!0}catch{}try{return await n.writeText(t),!0}catch{return!1}}function PT(t,e,n){let r=nc(t,e,t==="up"?Nm:Om);return r.addEventListener("click",()=>{let o=r.getAttribute("aria-pressed")==="true";r.setAttribute("aria-pressed",o?"false":"true"),n(t)}),r.setAttribute("aria-pressed","false"),r}function kO(t,e,n){Bp(t,e),t.classList.add("message-action--confirmed"),setTimeout(()=>{Bp(t,n),t.classList.remove("message-action--confirmed")},TO)}var rc=class{#e;#t=null;constructor(e){this.#e=e}forget(){this.#t=null}attach(e,n){let r=this.#r(),o=r.has(zn.COPY),i="messageId"in n?n:null,s=i!==null&&r.has(zn.FEEDBACK),a=this.#e.threadId();(o||s)&&jp(e,{strings:this.#e.strings(),...o?{text:()=>ec(e).text,html:()=>ec(e).html}:{},...s?{onFeedback:c=>{this.#e.element.dispatchEvent(new CustomEvent(yd,{detail:{content:ec(e).text,rating:c,messageId:i.messageId,threadId:a,...i.runId===void 0?{}:{runId:i.runId}},bubbles:!0,composed:!0}))}}:{}}),r.has(zn.RETRY)&&this.#e.retryable()&&this.#n(tc(e,this.#e.strings())),this.#e.follow()}withdrawRetry(){this.#t?.querySelector(".message-action--retry")?.remove(),this.#t=null}#n(e){this.withdrawRetry();let n=nc("retry",this.#e.strings().retryMessage,Cm);n.addEventListener("click",()=>{this.#e.retry()}),e.prepend(n),this.#t=e}#r(){let e=this.#e.element.getAttribute("data-message-actions");return e===null?new Set([zn.COPY,zn.RETRY]):new Set(Qr(e))}};function AO(t,e){this.v=t,this.k=e}function zT(t,e){(e==null||e>t.length)&&(e=t.length);for(var n=0,r=Array(e);n<e;n++)r[n]=t[n];return r}function RO(t){if(Array.isArray(t))return t}function IO(t,e){var n=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(n!=null){var r,o,i,s,a=[],c=!0,l=!1;try{if(i=(n=n.call(t)).next,e===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=i.call(n)).done)&&(a.push(r.value),a.length!==e);c=!0);}catch(d){l=!0,o=d}finally{try{if(!c&&n.return!=null&&(s=n.return(),Object(s)!==s))return}finally{if(l)throw o}}return a}}function CO(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function NO(t,e){return RO(t)||IO(t,e)||OO(t,e)||CO()}function OO(t,e){if(t){if(typeof t=="string")return zT(t,e);var n={}.toString.call(t).slice(8,-1);return n==="Object"&&t.constructor&&(n=t.constructor.name),n==="Map"||n==="Set"?Array.from(t):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?zT(t,e):void 0}}function oc(t){var e,n;function r(i,s){try{var a=t[i](s),c=a.value,l=c instanceof AO;Promise.resolve(l?c.v:c).then(function(d){if(l){var u=i==="return"&&c.k?i:"next";if(!c.k||d.done)return r(u,d);d=t[u](d).value}o(!!a.done,d)},function(d){r("throw",d)})}catch(d){o(2,d)}}function o(i,s){i===2?e.reject(s):e.resolve({value:s,done:i}),(e=e.next)?r(e.key,e.arg):n=null}this._invoke=function(i,s){return new Promise(function(a,c){var l={key:i,arg:s,resolve:a,reject:c,next:null};n?n=n.next=l:(e=n=l,r(i,s))})},typeof t.return!="function"&&(this.return=void 0)}oc.prototype[typeof Symbol=="function"&&Symbol.asyncIterator||"@@asyncIterator"]=function(){return this},oc.prototype.next=function(t){return this._invoke("next",t)},oc.prototype.throw=function(t){return this._invoke("throw",t)},oc.prototype.return=function(t){return this._invoke("return",t)};var YT=Object.entries,MO=Object.keys,DT=Object.setPrototypeOf,PO=Object.isFrozen,KT=Object.getPrototypeOf,XT=Object.getOwnPropertyDescriptor,Je=Object.freeze,je=Object.seal,Sn=Object.create,JT=typeof Reflect<"u"&&Reflect,ac=JT.apply,tf=JT.construct;Je||(Je=function(e){return e});je||(je=function(e){return e});ac||(ac=function(e,n){for(var r=arguments.length,o=new Array(r>2?r-2:0),i=2;i<r;i++)o[i-2]=arguments[i];return e.apply(n,o)});tf||(tf=function(e){for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];return new e(...r)});var cn=Pe(Array.prototype.forEach),LO=Pe(Array.prototype.lastIndexOf),$T=Pe(Array.prototype.pop),mi=Pe(Array.prototype.push),zO=Pe(Array.prototype.slice),DO=Pe(Array.prototype.splice),oo=Array.isArray,Vp=QT(Set),Zp=Pe(Set.prototype.add),gi=Pe(Set.prototype.has),dr=Pe(String.prototype.toLowerCase),Wp=Pe(String.prototype.toString),$O=Pe(String.prototype.match),ic=Pe(String.prototype.replace),qp=Pe(String.prototype.indexOf),UO=Pe(String.prototype.trim),HO=Pe(Number.prototype.toString),FO=Pe(Boolean.prototype.toString),UT=typeof BigInt>"u"?null:Pe(BigInt.prototype.toString),HT=typeof Symbol>"u"?null:Pe(Symbol.prototype.toString),lt=Pe(Object.prototype.hasOwnProperty),vi=Pe(Object.prototype.toString),GO=RegExp.prototype.test,Xe=function(e,n){return e instanceof RegExp&&(e.lastIndex=0),ac(GO,e,[n])},dn=QT(TypeError);function Pe(t){return function(e){for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];return ac(t,e,r)}}function QT(t){return function(){for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];return tf(t,n)}}function be(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:dr;if(DT&&DT(t,null),!oo(e))return t;let r=e.length;for(;r--;){let o=e[r];if(typeof o=="string"){let i=n(o);i!==o&&(PO(e)||(e[r]=i),o=i)}t[o]=!0}return t}function BO(t){for(let e=0;e<t.length;e++)lt(t,e)||(t[e]=null);return t}function lc(t){let e=Sn(null);for(let r of YT(t)){var n=NO(r,2);let o=n[0],i=n[1];lt(t,o)&&(oo(i)?e[o]=BO(i):i&&typeof i=="object"&&i.constructor===Object?e[o]=lc(i):e[o]=i)}return e}function bi(t){let e=Sn(null),n=MO(t),r=n.length;for(;r--;)e[n[r]]=t[n[r]];return e}function jO(t){switch(typeof t){case"string":return t;case"number":return HO(t);case"boolean":return FO(t);case"bigint":return UT?UT(t):"0";case"symbol":return HT?HT(t):"Symbol()";case"undefined":return vi(t);case"function":case"object":{if(t===null)return vi(t);let e=t,n=Et(e,"toString");if(typeof n=="function"){let r=n(e);return typeof r=="string"?r:vi(r)}return vi(t)}default:return vi(t)}}function Et(t,e){for(;t!==null;){let r=XT(t,e);if(r){if(r.get)return Pe(r.get);if(typeof r.value=="function")return Pe(r.value)}t=KT(t)}function n(){return null}return n}function VO(t,e){for(;t!==null;){let n=XT(t,e);if(n)return n.get?Pe(n.get):null;t=KT(t)}return null}function ZO(t){if(!t)return!1;try{return Xe(t,""),!0}catch{return!1}}var FT=Je(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Yp=Je(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Kp=Je(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),WO=Je(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Xp=Je(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),qO=Je(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),GT=Je(["#text"]),BT=Je(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Jp=Je(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),jT=Je(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),sc=Je(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),YO=je(/{{[\w\W]*|^[\w\W]*}}/g),KO=je(/<%[\w\W]*|^[\w\W]*%>/g),XO=je(/\${[\w\W]*/g),JO=je(/{{|}}|\${|<%|%>|&lt;%|%&gt;/),QO=je(/^data-[\-\w.\u00B7-\uFFFF]+$/),eM=je(/^aria-[\-\w]+$/),VT=je(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),tM=je(/^(?:\w+script|data):/i),nM=je(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),rM=je(/^html$/i),oM=je(/^[a-z][.\w]*(-[.\w]+)+$/i),Qp=je(/<[/\w!]/g),ZT=je(/<[/\w]/g),iM=je(/<\/no(script|embed|frames)/i),WT=je(/\/>/i),sM=je(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),aM=je(/^[\r\n\t ]+/),He={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},lM=Je(be({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),cM=function(){return typeof window>"u"?null:window},dM=function(e,n){if(typeof e!="object"||typeof e.createPolicy!="function")return null;let r=null,o="data-tt-policy-suffix";n&&n.hasAttribute(o)&&(r=n.getAttribute(o));let i="dompurify"+(r?"#"+r:"");try{return e.createPolicy(i,{createHTML(s){return s},createScriptURL(s){return s}})}catch{return console.warn("TrustedTypes policy "+i+" could not be created."),null}},qT=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},_n=function(e,n,r,o){return lt(e,n)&&oo(e[n])?be(o.base?bi(o.base):{},e[n],o.transform):r},ef=function(e,n,r){let o=lt(e,n)?e[n]:void 0;return o&&typeof o=="object"?lc(o):r};function e_(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:cM(),e=M=>e_(M);if(e.version="3.4.18",e.removed=[],!t||!t.document||t.document.nodeType!==He.document||!t.Element)return e.isSupported=!1,e;let n=t.document,r=n,o=r.currentScript,i=t.HTMLTemplateElement,s=t.Node,a=t.Element,c=t.NodeFilter,l=t.DOMParser,d=t.trustedTypes,u=a.prototype,h=Et(u,"cloneNode"),m=Et(u,"remove"),f=Et(u,"removeAttributeNode"),p=Et(u,"nextSibling"),v=Et(u,"childNodes"),A=Et(u,"parentNode"),x=Et(u,"shadowRoot"),P=Et(u,"attributes"),H=s&&s.prototype?Et(s.prototype,"nodeType"):null,y=s&&s.prototype?Et(s.prototype,"nodeName"):null,E=s&&s.prototype?Et(s.prototype,"ownerDocument"):null,S=function(g){return H?H(g):g.nodeType},b=function(g){return y?y(g):g.nodeName},_=VO(u,"namespaceURI"),k=function(g){return _?_(g):g.namespaceURI};if(typeof i=="function"){let M=n.createElement("template");M.content&&M.content.ownerDocument&&(n=M.content.ownerDocument)}let I,D="",G,j=!1,Q=0,V=function(){if(Q>0)throw dn('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},ge=function(g){V(),Q++;try{return I.createHTML(g)}finally{Q--}},$e=function(g){return I&&Gc?ge(g):g},Yt=function(g){V(),Q++;try{return I.createScriptURL(g)}finally{Q--}},he=function(){return j||(G=dM(d,o),j=!0),G},oe=n,Ae=oe.implementation,Mt=oe.createNodeIterator,Lc=oe.createDocumentFragment,Cn=oe.getElementsByTagName,yr=r.importNode,_e=qT();e.isSupported=typeof YT=="function"&&typeof A=="function"&&Ae&&Ae.createHTMLDocument!==void 0;let pS=YO,fS=KO,mS=XO,gS=QO,vS=eM,bS=tM,yS=nM,wS=oM,If=VT,Le=null,zc=be({},[...FT,...Yp,...Kp,...Xp,...GT]),ze=null,Dc=be({},[...BT,...Jp,...jT,...sc]),Pt=null,mo=null,Cf=null,hn=Object.seal(Sn(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),Nf=!0,$c=!0,Of=!1,Uc=!0,Kt=!1,Nn=!0,On=!1,Hc=!1,Ii=null,Ci=null,Fc=!1,wr=!1,Ni=!1,Gc=!1,Mf=!0,Pf=!1,Lf="user-content-",Bc=!0,jc=!1,Mn=null,Er=!1,Pn=null,zf=be({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]),Df=null,$f=be({},["audio","video","img","source","image","track"]),Uf=null,Hf=be({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Oi="http://www.w3.org/1998/Math/MathML",Mi="http://www.w3.org/2000/svg",Lt="http://www.w3.org/1999/xhtml",xr=Lt,Vc=!1,Ff=null,ES=be({},[Oi,Mi,Lt],Wp),xS=Je(be({},["mi","mo","mn","ms","mtext"])),Zc=null,TS=Je(be({},["annotation-xml"])),Wc=null,_S=Je(Sn(null)),SS=be({},["title","style","font","a","script"]),go=null,kS=["application/xhtml+xml","text/html"],AS="text/html",Ue=null,Pi=null,RS=n.createElement("form"),Gf=function(g){return g instanceof RegExp||g instanceof Function},qc=function(){let g=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!g||typeof g!="object")&&(g={}),g=lc(g),go=kS.indexOf(g.PARSER_MEDIA_TYPE)===-1?AS:g.PARSER_MEDIA_TYPE,Ue=go==="application/xhtml+xml"?Wp:dr,Le=_n(g,"ALLOWED_TAGS",zc,{transform:Ue}),ze=_n(g,"ALLOWED_ATTR",Dc,{transform:Ue}),Ff=_n(g,"ALLOWED_NAMESPACES",ES,{transform:Wp}),Uf=_n(g,"ADD_URI_SAFE_ATTR",Hf,{transform:Ue,base:Hf}),Df=_n(g,"ADD_DATA_URI_TAGS",$f,{transform:Ue,base:$f}),Pn=_n(g,"FORBID_CONTENTS",zf,{transform:Ue}),mo=_n(g,"FORBID_TAGS",Sn(null),{transform:Ue}),Cf=_n(g,"FORBID_ATTR",Sn(null),{transform:Ue}),Er=lt(g,"USE_PROFILES")?g.USE_PROFILES&&typeof g.USE_PROFILES=="object"?lc(g.USE_PROFILES):g.USE_PROFILES:!1,Nf=g.ALLOW_ARIA_ATTR!==!1,$c=g.ALLOW_DATA_ATTR!==!1,Of=g.ALLOW_UNKNOWN_PROTOCOLS||!1,Uc=g.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Kt=g.SAFE_FOR_TEMPLATES||!1,Nn=g.SAFE_FOR_XML!==!1,On=g.WHOLE_DOCUMENT||!1,wr=g.RETURN_DOM||!1,Ni=g.RETURN_DOM_FRAGMENT||!1,Gc=g.RETURN_TRUSTED_TYPE||!1,Fc=g.FORCE_BODY||!1,Mf=g.SANITIZE_DOM!==!1,Pf=g.SANITIZE_NAMED_PROPS||!1,Bc=g.KEEP_CONTENT!==!1,jc=g.IN_PLACE||!1,If=ZO(g.ALLOWED_URI_REGEXP)?g.ALLOWED_URI_REGEXP:VT,xr=typeof g.NAMESPACE=="string"?g.NAMESPACE:Lt,Zc=ef(g,"MATHML_TEXT_INTEGRATION_POINTS",xS),Wc=ef(g,"HTML_INTEGRATION_POINTS",TS);let T=ef(g,"CUSTOM_ELEMENT_HANDLING",_S);if(Pt=Sn(null),lt(T,"tagNameCheck")&&Gf(T.tagNameCheck)&&(Pt.tagNameCheck=T.tagNameCheck),lt(T,"attributeNameCheck")&&Gf(T.attributeNameCheck)&&(Pt.attributeNameCheck=T.attributeNameCheck),lt(T,"allowCustomizedBuiltInElements")&&typeof T.allowCustomizedBuiltInElements=="boolean"&&(Pt.allowCustomizedBuiltInElements=T.allowCustomizedBuiltInElements),je(Pt),Kt&&($c=!1),Ni&&(wr=!0),Er&&((lt(g,"ALLOWED_TAGS")||lt(g,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),Le=be({},GT),ze=Sn(null),Er.html===!0&&(be(Le,FT),be(ze,BT)),Er.svg===!0&&(be(Le,Yp),be(ze,Jp),be(ze,sc)),Er.svgFilters===!0&&(be(Le,Kp),be(ze,Jp),be(ze,sc)),Er.mathMl===!0&&(be(Le,Xp),be(ze,jT),be(ze,sc))),hn.tagCheck=null,hn.attributeCheck=null,lt(g,"ADD_TAGS")&&(typeof g.ADD_TAGS=="function"?hn.tagCheck=g.ADD_TAGS:oo(g.ADD_TAGS)&&(Le===zc&&(Le=bi(Le)),be(Le,g.ADD_TAGS,Ue))),lt(g,"ADD_ATTR")&&(typeof g.ADD_ATTR=="function"?hn.attributeCheck=g.ADD_ATTR:oo(g.ADD_ATTR)&&(ze===Dc&&(ze=bi(ze)),be(ze,g.ADD_ATTR,Ue))),lt(g,"ADD_FORBID_CONTENTS")&&oo(g.ADD_FORBID_CONTENTS)&&(Pn===zf&&(Pn=bi(Pn)),be(Pn,g.ADD_FORBID_CONTENTS,Ue)),Bc&&(Le["#text"]=!0),On&&be(Le,["html","head","body"]),Le.table&&(Le.tbody=!0,delete mo.tbody),g.TRUSTED_TYPES_POLICY){if(typeof g.TRUSTED_TYPES_POLICY.createHTML!="function")throw dn('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof g.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw dn('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');let N=I;I=g.TRUSTED_TYPES_POLICY;try{D=ge("")}catch(L){throw I=N,L}}else g.TRUSTED_TYPES_POLICY===null?(I=void 0,D=""):(I===void 0&&(I=he()),I&&typeof D=="string"&&(D=ge("")));Pi=Je(g)},Bf=be({},[...Yp,...Kp,...WO]),jf=be({},[...Xp,...qO]),IS=function(g,T,N){return T===Lt?g==="svg":T===Oi?g==="svg"&&(N==="annotation-xml"||Zc[N]):!!Bf[g]},CS=function(g,T,N){return T===Lt?g==="math":T===Mi?g==="math"&&Wc[N]:!!jf[g]},NS=function(g,T,N){return T===Mi&&!Wc[N]||T===Oi&&!Zc[N]?!1:!jf[g]&&(SS[g]||!Bf[g])},OS=function(g){let T=k(g),N=dr(b(g)),L=A(g),q=xr,J="template";return L&&S(L)===He.element&&(q=k(L),J=dr(b(L))),Ff[T]?T===Mi?IS(N,q,J):T===Oi?CS(N,q,J):T===Lt?NS(N,q,J):go==="application/xhtml+xml":!1},pn=function(g){mi(e.removed,{element:g});try{A(g).removeChild(g)}catch{if(m(g),!A(g))throw dn("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},Vf=function(g,T,N){try{f(g,T)}catch{try{g.removeAttribute(N)}catch{}}},Yc=function(g){Jc(g);let T=v(g);T&&cn(zO(T),N=>{try{m(N)}catch{}}),S(g)===He.element&&Kc(g,!1)},Tr=function(g,T,N){if(!N)try{N=T.getAttributeNode(g)}catch{N=null}if(mi(e.removed,{attribute:N||null,from:T}),N)Vf(T,N,g);else try{T.removeAttribute(g)}catch{}if(g==="is")if(wr||Ni)try{pn(T)}catch{}else try{T.setAttribute(g,"")}catch{}},Kc=function(g,T){let N=P(g);if(N)for(let L=N.length-1;L>=0;--L){let q=N[L],J=q&&q.name;typeof J=="string"&&!(T&&ze[Ue(J)])&&Vf(g,q,J)}},Xc=function(g,T){let N=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,L=[g];for(;L.length>0;){let q=L.pop();if(T(q)===!1)continue;if(N&&S(q)===He.element){let ae=x(q);_r(ae)&&L.push(ae)}let J=v(q);if(J)for(let ae=J.length-1;ae>=0;--ae)L.push(J[ae])}},Jc=function(g){Xc(g,T=>{S(T)===He.element&&Kc(T,!0)})},Qc=function(g){let T=[];return Xc(g,N=>{T.push(N)},!0),T},MS=function(g,T){let N=Vp();cn(Qc(g),L=>{S(L)===He.element&&Zp(N,L)}),cn(T,L=>{S(L)===He.element&&!gi(N,L)&&Kc(L,!0)})},Zf=function(g,T){let N=!1;return cn(e.removed,L=>{L.element&&(N=N||L.element===g,Jc(L.element))}),MS(g,T),N},PS=8,LS=function(g,T){let N=Mn,L=null,q=()=>(L||(L=Vp(),cn(T,J=>{Zp(L,J)})),L);for(let J=0;;J++){let ae=Qc(g),Ve=[g],Xt=!1;if(cn(ae,Tt=>{S(Tt)===He.documentFragment?mi(Ve,Tt):!Xt&&!gi(N,Tt)&&(Xt=gi(q(),Tt))}),!Xt)return;if(J>=PS)throw dn("the tree kept changing during in-place sanitization; refusing to return it");cn(Ve,(Tt,pt)=>{zS(Tt,pt>0,g,q())})}},zS=function(g,T,N,L){let q=Li(g),J;for(;J=q.nextNode();)!gi(L,J)||gi(Mn,J)||(T&&xt(_e.uponSanitizeShadowNode,J,null),rd(J,N))},DS=function(g){Mn&&Zp(Mn,g)},Wf=function(g,T){return Nn?g==="patchsrc"?!0:g==="for"&&T!=="label"&&T!=="output":!1},$S=function(g){Nn&&Xc(g,T=>{let N=S(T);if(N===He.processingInstruction||N===He.comment&&Xe(ZT,T.data)){try{m(T)}catch{}return!1}if(N===He.element){let L=T,q=Ue(b(T));try{L.hasAttribute&&L.hasAttribute("patchsrc")&&L.removeAttribute("patchsrc"),L.hasAttribute&&L.hasAttribute("for")&&Wf("for",q)&&L.removeAttribute("for")}catch{}}return!0})},qf=function(g){let T=null,N=null;if(Fc)g="<remove></remove>"+g;else{let J=$O(g,aM);N=J&&J[0]}go==="application/xhtml+xml"&&xr===Lt&&(g='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+g+"</body></html>");let L=I?ge(g):g;if(xr===Lt)try{T=new l().parseFromString(L,go)}catch{}if(!T||!T.documentElement){T=Ae.createDocument(xr,"template",null);try{T.documentElement.innerHTML=Vc?D:L}catch{}}let q=T.body||T.documentElement;return g&&N&&q.insertBefore(n.createTextNode(N),q.childNodes[0]||null),xr===Lt?Cn.call(T,On?"html":"body")[0]:On?T.documentElement:q},Li=function(g){let T=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,N=E?E(g):g.ownerDocument;return Mt.call(N||g,g,(T?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},ed=function(g){return g=ic(g,pS," "),g=ic(g,fS," "),g=ic(g,mS," "),g},td=function(g){var T;nd(g);let N=(T=g.querySelectorAll)===null||T===void 0?void 0:T.call(g,"template");N&&cn(N,L=>{_r(L.content)&&td(L.content)})},nd=function(g){g.normalize();let T=Li(g,!0),N=T.nextNode();for(;N;)N.data=ed(N.data),N=T.nextNode()},zi=function(g){let T=y?y(g):null;return typeof T!="string"||Ue(T)!=="form"?!1:typeof g.nodeName!="string"||typeof g.textContent!="string"||typeof g.removeChild!="function"||g.attributes!==P(g)||typeof g.removeAttribute!="function"||typeof g.removeAttributeNode!="function"||typeof g.getAttributeNode!="function"||typeof g.setAttribute!="function"||typeof g.namespaceURI!="string"||typeof g.insertBefore!="function"||typeof g.hasChildNodes!="function"||g.nodeType!==H(g)||g.childNodes!==v(g)},Yf=function(g){if(!H||typeof g!="object"||g===null)return null;try{let T=H(g);return typeof T=="number"?T:null}catch{return null}},_r=function(g){return Yf(g)===He.documentFragment},vo=function(g){return Yf(g)!==null};function xt(M,g,T){M.length!==0&&cn(M,N=>{N.call(e,g,T,Pi)})}let US=function(g,T,N){return!!(Nn&&N===He.element&&g.hasChildNodes()&&!vo(g.firstElementChild)&&Xe(Qp,g.textContent)&&Xe(Qp,g.innerHTML)||Nn&&lM[T]&&N===He.element&&k(g)===Lt&&(vo(g.firstElementChild)||typeof g.textContent=="string"&&Xe(Qp,g.textContent))||N===He.processingInstruction||Nn&&N===He.comment&&Xe(ZT,g.data))},Di=function(g,T){if(g instanceof RegExp)return Xe(g,T);if(g instanceof Function){for(var N=arguments.length,L=new Array(N>2?N-2:0),q=2;q<N;q++)L[q-2]=arguments[q];return!!g(T,...L)}return!1},HS=function(g,T,N){if(!mo[T]&&Jf(T)&&Di(Pt.tagNameCheck,T))return!1;if(Bc&&!Pn[T]&&!Pn[dr(T)]){let L=A(g),q=v(g);if(q&&L){let J=q.length;for(let ae=J-1;ae>=0;--ae){let Ve=g===N?h(q[ae],!0):q[ae];L.insertBefore(Ve,p(g))}}}return pn(g),!0},Kf=function(g,T,N,L){return g.length===0?T:T===N||T===L?bi(T):T},Sr=function(g,T){return g===T||A(g)!==null?!1:(jc&&Jc(g),!0)},FS=function(g,T){if(DS(g),xt(_e.beforeSanitizeElements,g,null),Sr(g,T))return!0;if(zi(g))return pn(g),!0;let N=Ue(b(g)),L=S(g);if(Le=Kf(_e.uponSanitizeElement,Le,zc,Ii),xt(_e.uponSanitizeElement,g,{tagName:N,allowedTags:Le}),Sr(g,T))return!0;if(US(g,N,L))return pn(g),!0;if(mo[N]||!(hn.tagCheck instanceof Function&&hn.tagCheck(N))&&!Le[N]){let q=HS(g,N,T);return q===!1&&(xt(_e.afterSanitizeElements,g,null),Sr(g,T))?!0:q}if(L===He.element&&!OS(g)||(N==="noscript"||N==="noembed"||N==="noframes")&&Xe(iM,g.innerHTML))return pn(g),!0;if(Kt&&L===He.text){let q=g.textContent,J=ed(q);q!==J&&(mi(e.removed,{element:g.cloneNode()}),g.textContent=J)}return xt(_e.afterSanitizeElements,g,null),Sr(g,T)},Xf=function(g,T,N){if(Cf[T]||Wf(T,g)||Mf&&(T==="id"||T==="name")&&(N in n||N in RS))return!1;let L=ze[T]||hn.attributeCheck instanceof Function&&hn.attributeCheck(T,g);if($c&&Xe(gS,T)||Nf&&Xe(vS,T))return!0;if(!L)return Jf(g)&&Di(Pt.tagNameCheck,g)&&Di(Pt.attributeNameCheck,T,g)||T==="is"&&Pt.allowCustomizedBuiltInElements&&Di(Pt.tagNameCheck,N);if(Uf[T])return!0;let q=ic(N,yS,"");return Xe(If,q)||(T==="src"||T==="xlink:href"||T==="href")&&g!=="script"&&qp(N,"data:")===0&&Df[g]||Of&&!Xe(bS,q)?!0:!N},GS=be({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),Jf=function(g){return!GS[dr(g)]&&Xe(wS,g)},BS=function(g,T,N,L){if(I&&typeof d=="object"&&typeof d.getAttributeType=="function"&&!N)switch(d.getAttributeType(g,T)){case"TrustedHTML":return ge(L);case"TrustedScriptURL":return Yt(L)}return L},jS=function(g,T,N,L){try{return N?g.setAttributeNS(N,T,L):g.setAttribute(T,L),zi(g)?(pn(g),!1):!0}catch{return Tr(T,g),!1}},Qf=function(g,T){return Nn&&Xe(sM,T)?!0:dr(g)==="attributename"&&qp(T,"href")!==-1},VS=function(g,T){if(xt(_e.beforeSanitizeAttributes,g,null),Sr(g,T))return;let N=g.attributes;if(!N||zi(g))return;ze=Kf(_e.uponSanitizeAttribute,ze,Dc,Ci);let L={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:ze,forceKeepAttr:void 0},q=N.length,J=Ue(b(g));for(;q--;){let ae=N[q],Ve=ae.name,Xt=ae.namespaceURI,Tt=ae.value,pt=Ue(Ve),zt=Tt,et=Ve==="value"?zt:UO(zt),em=!1;if(L.attrName=pt,L.attrValue=et,L.keepAttr=!0,L.forceKeepAttr=void 0,xt(_e.uponSanitizeAttribute,g,L),et=L.attrValue,Pf&&(pt==="id"||pt==="name")&&qp(et,Lf)!==0&&(Tr(Ve,g,ae),et=Lf+et,em=!0),Qf(Ve,et)){Tr(Ve,g,ae);continue}if(!L.forceKeepAttr){if(!L.keepAttr){Tr(Ve,g,ae);continue}if(!Uc&&Xe(WT,et)){Tr(Ve,g,ae);continue}if(Kt&&(et=ed(et)),!Xf(J,pt,et)){Tr(Ve,g,ae);continue}et=BS(J,pt,Xt,et),et!==zt&&jS(g,Ve,Xt,et)&&em&&$T(e.removed)}}xt(_e.afterSanitizeAttributes,g,null),Sr(g,T)},rd=function(g,T){FS(g,T),VS(g,T),_r(g.content)&&od(g.content)},od=function(g){let T=null,N=Li(g);for(xt(_e.beforeSanitizeShadowDOM,g,null);T=N.nextNode();)if(xt(_e.uponSanitizeShadowNode,T,null),rd(T,g),S(T)===He.element){let L=x(T);_r(L)&&(id(L),od(L))}Kt&&nd(g),xt(_e.afterSanitizeShadowDOM,g,null)},id=function(g){let T=[{node:g,shadow:null}];for(;T.length>0;){let N=T.pop();if(N.shadow){od(N.shadow);continue}let L=N.node,q=S(L)===He.element,J=v(L);if(J)for(let ae=J.length-1;ae>=0;--ae)T.push({node:J[ae],shadow:null});if(q){let ae=y?y(L):null;if(typeof ae=="string"&&Ue(ae)==="template"){let Ve=L.content;_r(Ve)&&T.push({node:Ve,shadow:null})}}if(q){let ae=x(L);_r(ae)&&T.push({node:null,shadow:ae},{node:ae,shadow:null})}}};return e.sanitize=function(M){let g=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},T=null,N=null,L=null,q=null;if(Vc=!M,Vc&&(M="<!-->"),typeof M!="string"&&!vo(M)&&(M=jO(M),typeof M!="string"))throw dn("dirty is not a string, aborting");if(!e.isSupported)return M;Hc?(Le=Ii,ze=Ci):qc(g),e.removed=[];let J=jc&&typeof M!="string"&&vo(M),ae=[],Ve=Mn;if(J){$S(M);let zt=b(M);if(typeof zt=="string"){let et=Ue(zt);if(!Le[et]||mo[et])throw Yc(M),dn("root node is forbidden and cannot be sanitized in-place")}if(zi(M))throw Yc(M),dn("root node is clobbered and cannot be sanitized in-place");ae=Qc(M),Mn=Vp()}else if(vo(M))T=qf("<!---->"),N=T.ownerDocument.importNode(M,!0),N.nodeType===He.element&&N.nodeName==="BODY"||N.nodeName==="HTML"?T=N:T.appendChild(N),id(T);else{if(!wr&&!Kt&&!On&&M.indexOf("<")===-1)return $e(M);if(T=qf(M),!T)return wr?null:Gc?D:""}T&&Fc&&pn(T.firstChild);let Xt=J?M:T;try{J&&id(M);let zt=Li(Xt);for(;L=zt.nextNode();)rd(L,Xt);J&&LS(M,ae)}catch(zt){throw J&&(Yc(M),Zf(M,ae)),zt}finally{Mn=Ve}if(J){if(Zf(M,ae))throw dn("a node selected for removal could not be safely returned; refusing to sanitize in place");return Kt&&td(M),M}if(wr){if(Kt&&td(T),Ni)for(q=Lc.call(T.ownerDocument);T.firstChild;)q.appendChild(T.firstChild);else q=T;return(ze.shadowroot||ze.shadowrootmode)&&(q=yr.call(r,q,!0)),q}let Tt=()=>On?T.outerHTML:T.innerHTML,pt=Tt();return Kt&&Xe(JO,pt)&&(nd(T),pt=Tt()),On&&Le["!doctype"]&&T.ownerDocument&&T.ownerDocument.doctype&&T.ownerDocument.doctype.name&&Xe(rM,T.ownerDocument.doctype.name)&&(pt="<!DOCTYPE "+T.ownerDocument.doctype.name+`>
`+pt),$e(pt)},e.setConfig=function(){let M=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};qc(M),Hc=!0,Ii=Le,Ci=ze},e.clearConfig=function(){Pi=null,Hc=!1,Ii=null,Ci=null,I=G,D=""},e.isValidAttribute=function(M,g,T){Pi||qc({});let N=Ue(M),L=Ue(g);return typeof T=="string"&&(Qf(g,T)||!Uc&&Xe(WT,T))?!1:Xf(N,L,T)},e.addHook=function(M,g){typeof g=="function"&&lt(_e,M)&&mi(_e[M],g)},e.removeHook=function(M,g){if(lt(_e,M)){if(g!==void 0){let T=LO(_e[M],g);return T===-1?void 0:DO(_e[M],T,1)[0]}return $T(_e[M])}},e.removeHooks=function(M){lt(_e,M)&&(_e[M]=[])},e.removeAllHooks=function(){_e=qT()},e}var t_=e_();function sf(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var mr=sf();function h_(t){mr=t}var hr={exec:()=>null};function ur(t){let e=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),o=e[r];return o||(o=t(r),e[r]=o),o}}function ne(t,e=""){let n=typeof t=="string"?t:t.source,r={replace:(o,i)=>{let s=typeof i=="string"?i:i.source;return s=s.replace(qe.caret,"$1"),n=n.replace(o,s),r},getRegex:()=>new RegExp(n,e)};return r}var p_=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),qe={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:ur(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:ur(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:ur(t=>new RegExp(`^ {0,${t}}(?:\`\`\`|~~~)`)),headingBeginRegex:ur(t=>new RegExp(`^ {0,${t}}#{1,6}(?:\\s|$)`)),pedanticHeadingBeginRegex:ur(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:ur(t=>new RegExp(`^ {0,${t}}(?:</?(?:${lf})(?:[ \\t]+|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:ur(t=>new RegExp(`^ {0,${t}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/},uM=/^(?:[ \t]*(?:\n|$))+/,hM=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,pM=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*) *(?=\n|$)|$)/,Ei=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,fM=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,af=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,lf="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",xi=ne(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",lf).getRegex(),f_=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,m_=ne(f_).replace(/bull/g,af).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,"").replace(/html/g,xi).getRegex(),mM=ne(f_).replace(/bull/g,af).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,xi).getRegex(),cf=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,gM=/^[^\n]+/,df=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,vM=ne(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",df).replace("title",/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),bM=ne(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,af).getRegex(),uf=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,yM=ne("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",uf).replace("tag",lf).replace("attribute",/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),g_=t=>ne(cf).replace("hr",Ei).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html",xi).getRegex(),wM=g_(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),EM=g_(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),xM=ne(/^( {0,3}> ?(?:(?![ \t]*(?:\n|$))(paragraph)|[^\n]*)(?:\n|$))+/).replace("paragraph",EM).getRegex(),hf={blockquote:xM,code:hM,def:vM,fences:pM,heading:fM,hr:Ei,html:yM,lheading:m_,list:bM,newline:uM,paragraph:wM,table:hr,text:gM},n_=ne("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Ei).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html",xi).getRegex(),TM={...hf,lheading:mM,table:n_,paragraph:ne(cf).replace("hr",Ei).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",n_).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html",xi).getRegex()},_M={...hf,html:ne(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",uf).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:hr,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:ne(cf).replace("hr",Ei).replace("heading",` *#{1,6} *[^
]`).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").replace("lheading",m_).getRegex()},SM=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,kM=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,v_=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,AM=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Wt=/[\p{P}\p{S}]/u,so=/[\s\p{P}\p{S}]/u,Ti=/[^\s\p{P}\p{S}]/u,RM=ne(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,so).getRegex(),IM=/[\p{Pi}\p{Ps}"']/u,b_=/(?!~)[\p{P}\p{S}]/u,CM=/(?!~)[\s\p{P}\p{S}]/u,NM=/(?:[^\s\p{P}\p{S}]|~)/u,OM=ne(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",p_?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),y_=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,MM=ne(y_,"u").replace(/punct/g,Wt).getRegex(),PM=ne(y_,"u").replace(/punct/g,b_).getRegex(),LM=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,zM=ne(LM,"u").replace(/openQuote/g,IM).replace(/punct/g,Wt).getRegex(),w_="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",DM=ne(w_,"gu").replace(/notPunctSpace/g,Ti).replace(/punctSpace/g,so).replace(/punct/g,Wt).getRegex(),$M=ne(w_,"gu").replace(/notPunctSpace/g,NM).replace(/punctSpace/g,CM).replace(/punct/g,b_).getRegex(),UM="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",HM=ne(UM,"gu").replace(/notPunctSpace/g,Ti).replace(/punctSpace/g,so).replace(/punct/g,Wt).getRegex(),FM=ne("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,Ti).replace(/punctSpace/g,so).replace(/punct/g,Wt).getRegex(),GM="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",BM=ne(GM,"gu").replace(/notPunctSpace/g,Ti).replace(/punctSpace/g,so).replace(/punct/g,Wt).getRegex(),jM=ne(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,Wt).getRegex(),VM="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",ZM=ne(VM,"gu").replace(/notPunctSpace/g,Ti).replace(/punctSpace/g,so).replace(/punct/g,Wt).getRegex(),WM=ne(/\\(punct)/,"gu").replace(/punct/g,Wt).getRegex(),qM=ne(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,Wt).getRegex(),YM=ne(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),KM=ne(uf).replace("(?:-->|$)","-->").getRegex(),XM=ne("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",KM).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),E_=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,uc=ne(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",E_).getRegex(),JM=ne(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",uc).replace("href",/<(?:\\.|[^\n<>\\])*>|(?!<)[^ \t\n\x00-\x1f]+|(?=\))/).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(),QM=ne(/^!?\[(label)\]\[(ref)\]/).replace("label",uc).replace("ref",df).getRegex(),e1=ne(/^!?\[(ref)\](?:\[\])?/).replace("ref",df).getRegex(),r_=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,t1=ne(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",E_).getRegex(),n1=ne("reflink|nolink(?!\\()","g").replace("reflink",ne(/^!?\[(label)\]\[(ref)\]/).replace("label",t1).replace("ref",r_).getRegex()).replace("nolink",ne(/^!?\[(ref)\](?:\[\])?/).replace("ref",r_).getRegex()).getRegex(),o_=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,r1=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,o1=ne(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,r1).getRegex(),pf={_backpedal:hr,anyPunctuation:WM,anyPunctuationOutsideCode:qM,autolink:YM,blockSkip:OM,br:v_,code:kM,del:hr,delLDelim:hr,delRDelim:hr,emStrongLDelim:MM,emStrongRDelimAst:DM,emStrongRDelimUnd:FM,escape:SM,link:JM,nolink:e1,punctuation:RM,reflink:QM,reflinkSearch:n1,tag:XM,text:AM,url:hr},i1={...pf,emStrongLDelim:zM,emStrongRDelimAst:HM,emStrongRDelimUnd:BM,link:ne(/^!?\[(label)\]\((.*?)\)/).replace("label",uc).getRegex(),reflink:ne(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",uc).getRegex()},nf={...pf,emStrongRDelimAst:$M,emStrongLDelim:PM,delLDelim:jM,delRDelim:ZM,url:ne(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",o1).replace("protocol",o_).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:ne(/^(?:[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol",o_).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",p_?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()},s1={...nf,br:ne(v_).replace("{2,}","*").getRegex(),text:ne(nf.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},cc={normal:hf,gfm:TM,pedantic:_M},yi={normal:pf,gfm:nf,breaks:s1,pedantic:i1},a1={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},i_=t=>a1[t];function yt(t,e){if(e){if(qe.escapeTest.test(t))return t.replace(qe.escapeReplace,i_)}else if(qe.escapeTestNoEncode.test(t))return t.replace(qe.escapeReplaceNoEncode,i_);return t}function l1(t){return qe.numericCharacterReference.test(t)?t.replace(qe.numericCharacterReferenceOrAmpersand,(e,n,r)=>{if(n===void 0&&r===void 0)return"&amp;";let o=n===void 0?Number.parseInt(r,16):Number.parseInt(n,10);return o===0||o>1114111||o>=55296&&o<=57343?"\uFFFD":o===38?"&amp;":String.fromCodePoint(o)}):t}function s_(t){try{t=encodeURI(t).replace(qe.percentDecode,"%")}catch{return null}return t}function a_(t,e){let n=t.replace(qe.findPipe,(i,s,a)=>{let c=!1,l=s;for(;--l>=0&&a[l]==="\\";)c=!c;return c?"|":" |"}),r=n.split(qe.splitPipe),o=0;if(r[0].trim()||r.shift(),r.length>0&&!r.at(-1)?.trim()&&r.pop(),e)if(r.length>e)r.splice(e);else for(;r.length<e;)r.push("");for(;o<r.length;o++)r[o]=r[o].trim().replace(qe.slashPipe,"|");return r}function un(t,e,n){let r=t.length;if(r===0)return"";let o=0;for(;o<r;){let i=t.charAt(r-o-1);if(i===e&&!n)o++;else if(i!==e&&n)o++;else break}return t.slice(0,r-o)}function l_(t){let e=t.split(`
`),n=e.length-1;for(;n>=0&&qe.blankLine.test(e[n]);)n--;return e.length-n<=2?t:e.slice(0,n+1).join(`
`)}function hc(t){return t.trim().replace(qe.multipleSpaceGlobal," ").toLowerCase().toUpperCase().toLowerCase()}function c_(t,e){if(t.indexOf(e[0])===-1&&t.indexOf(e[1])===-1)return-1;let n=0;for(let r=0;r<t.length;r++)if(t[r]==="\\")r++;else if(t[r]===e[0])n++;else if(t[r]===e[1]&&(n--,n<0))return r;return n>0?-2:-1}var io=new WeakMap;function ff(t){let e={"*":-1,_:-1},n=-1,r=t.length;for(let o=0;o<r;o++){let i=t[o];if(i!=="*"&&i!=="_"&&i!=="~")continue;let s=o===0?`
`:t[o-1],a=o+1;for(;a<r&&t[a]===i;)a++;s!==" "&&s!=="	"&&s!==`
`&&s!=="\r"&&s!=="\f"&&(i==="~"?n=o:e[i]=o),o=a-1}return{maskedSrc:t,lastPossibleEmStrongCloserIndex:e,lastPossibleDelCloserIndex:n}}function c1(t,e){let n=ff(e),r=io.get(t);r?r.push(n):io.set(t,[n])}function d1(t){let e=io.get(t);e&&(e.pop(),e.length===0&&io.delete(t))}function x_(t,e,n){let r=io.get(t)?.at(-1);return r&&r.maskedSrc===e?r.lastPossibleEmStrongCloserIndex[n]:ff(e).lastPossibleEmStrongCloserIndex[n]}function T_(t,e){let n=io.get(t)?.at(-1);return n&&n.maskedSrc===e?n.lastPossibleDelCloserIndex:ff(e).lastPossibleDelCloserIndex}function dc(t,e=0){let n=e,r="";for(let o of t)if(o==="	"){let i=4-n%4;r+=" ".repeat(i),n+=i}else r+=o,n++;return r}function u1(t,e){let n="";for(let r=0;r<t.length;r++){if(t[r]==="`"){let o=e.inline.code.exec(t.slice(r));if(o){n+=o[0],r+=o[0].length-1;continue}}if(t[r]==="\\"&&(t[r+1]==="["||t[r+1]==="]")){n+=t[r+1],r++;continue}n+=t[r]}return n}function d_(t,e,n,r,o){let i=e.href,s=e.title||null,a=u1(t[1],o),c=t[0].charAt(0)==="!",l=r.state.inLink,d=r.state.linkEmitted,u=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let h=r.inlineTokens(a),m=r.state.linkEmitted;if(r.state.linkEmitted=d,r.state.inLink=l,!c){if(m){r.state.inRawBlock=u;return}r.state.linkEmitted=!0}return{type:c?"image":"link",raw:n,href:i,title:s,text:a,tokens:h}}function h1(t,e,n){let r=t.match(n.other.indentCodeCompensation);if(r===null)return e;let o=r[1];return e.split(`
`).map(i=>{let s=i.match(n.other.beginningSpace);if(s===null)return i;let[a]=s;return i.slice(Math.min(a.length,o.length))}).join(`
`)}function u_(t,e,n,r){if(!e.includes("<"))return!1;for(let o=0;o<e.length;o++){if(e[o]==="\\"){o++;continue}if(e[o]==="`"){let a=r.inline.code.exec(e.slice(o));if(a){o+=a[0].length-1;continue}}if(e[o]!=="<")continue;let i=t.slice(n+o),s=r.inline.tag.exec(i)||r.inline.autolink.exec(i);if(s){if(s[0].length>e.length-o)return!0;o+=s[0].length-1}}return!1}var pr=class{options;rules;lexer;constructor(t){this.options=t||mr}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){let e=this.rules.block.code.exec(t);if(e){let n=this.options.pedantic?e[0]:l_(e[0]),r=n.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:n,codeBlockStyle:"indented",text:r}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let n=e[0],r=h1(n,e[3]||"",this.rules);return e[3]!==void 0&&(r===""||r.endsWith(`
`))&&(r+=`
`),{type:"code",raw:n,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:r}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let n=e[2].trim();if(this.rules.other.endingHash.test(n)){let r=un(n,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceTabChar.test(r))&&(n=r.trim())}return{type:"heading",raw:un(e[0],`
`),depth:e[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:un(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let n=un(e[0],`
`).split(`
`),r="",o="",i=[];for(;n.length>0;){let s=!1,a=[],c;for(c=0;c<n.length;c++)if(this.rules.other.blockquoteStart.test(n[c]))a.push(n[c]),s=!0;else if(!s)a.push(n[c]);else break;n=n.slice(c);let l=a.join(`
`),d=l.replace(this.rules.other.blockquoteMarkerWhitespace,(m,f,p)=>p.startsWith(" ")?f+" "+p.slice(1):f+dc(p,f.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${l}`:l,o=o?`${o}
${d}`:d;let u=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(d,i,!0),this.lexer.state.top=u,n.length===0)break;let h=i.at(-1);if(h?.type==="code"||h?.type==="heading"||h?.type==="hr"||h?.type==="html"||h?.type==="table")break;if(h?.type==="blockquote"){let m=h,f=n.join(`
`),p=m.raw+`
`+f.replace(this.rules.other.blockquoteSetextReplace2,""),v=this.blockquote(p);i[i.length-1]=v;let A=p.substring(v.raw.length).replace(/^\n/,""),x=A?A.split(`
`).length:0,P=x?n.slice(0,-x):n;if(P.length>0&&(r=`${r}
${P.join(`
`)}`),o=o.substring(0,o.length-m.text.length)+v.text,n=n.slice(P.length),n.length>0&&this.rules.other.blockquoteStart.test(n[0]))continue;break}else if(h?.type==="list"){let m=h,f=m.raw+`
`+n.join(`
`),p=this.list(f);i[i.length-1]=p;let v=p.raw.length>m.raw.length?f.slice(m.raw.length+1,p.raw.length).split(`
`).length:0;if(v>0){let A=n.slice(0,v).join(`
`);r=`${r}
${A}`,o=`${o}
${A}`}if(n=n.slice(v),n.length>0&&!this.rules.other.blockquoteStart.test(n[0]))break;continue}}return{type:"blockquote",raw:r,tokens:i,text:o}}}list(t){let e=this.rules.block.list.exec(t);if(e){if(!this.options.pedantic&&this.lexer.state.lastToken?.type==="text"&&!this.rules.other.listInterruptsParagraph.test(t))return;let n=t,r=()=>n.length-t.length,o=e[1].trim(),i=o.length>1,s={type:"list",raw:"",ordered:i,start:i?+o.slice(0,-1):"",loose:!1,items:[]};o=i?`\\d{1,9}\\${o.slice(-1)}`:`\\${o}`,this.options.pedantic&&(o=i?o:"[*+-]");let a=this.rules.other.listItemRegex(o),c=!1;for(;t;){let u=!1,h="";if(!(e=a.exec(t))||this.rules.block.hr.test(t))break;let m=r();t=t.substring(e[0].length);let f=e[2].split(`
`,1)[0],p=e[1].length,v=this.options.pedantic?dc(f,p):f.replace(this.rules.other.leadingSpaceTab,y=>dc(y,p)),A=t.split(`
`,1)[0],x=!v.trim(),P=0;if(this.options.pedantic?(P=2,h=v.trimStart()):x?P=p+1:(P=v.search(this.rules.other.nonSpaceChar),P=P>4?1:P,h=v.slice(P),P+=p),x&&this.rules.other.blankLine.test(A)&&(t=t.substring(A.length+1),u=!0),!u){let y=this.rules.other.nextBulletRegex(P),E=this.rules.other.hrRegex(P),S=this.rules.other.fencesBeginRegex(P),b=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(P):this.rules.other.headingBeginRegex(P),_=this.rules.other.htmlBeginRegex(P),k=this.rules.other.blockquoteBeginRegex(P),I=!1;for(;t;){let D=t.split(`
`,1)[0],G;if(A=D,this.options.pedantic?(A=A.replace(this.rules.other.listReplaceNesting,"  "),G=A):G=A.replace(this.rules.other.leadingSpaceTab,j=>dc(j)),S.test(A)||b.test(A)||_.test(A)||k.test(A)||y.test(A)||E.test(A))break;if(G.search(this.rules.other.nonSpaceChar)>=P||!A.trim())h+=`
`+G.slice(P),I=!1;else{if(x)break;let j=v;if(!this.options.pedantic&&!h.includes(`
`)&&!v.includes("	")){let V;for(;!E.test(j)&&(V=this.rules.other.nestedBlockMarker.exec(j));)j=j.slice(V[0].length);if(!j.trim())break}if(j.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||S.test(j)||b.test(j)||_.test(j)||E.test(j))break;if(!this.options.pedantic&&!I){let V=v.replace(this.rules.other.nestedContainerMarkers,"");if(this.rules.block.fences.test(V)||this.rules.block.heading.test(V)||this.rules.block.hr.test(V))break}let Q=!this.options.pedantic&&/^ {0,3}(?:=+|-+) *$/.test(A)&&this.rules.block.lheading.test(`${v}
${A}`)?`    ${G.replace(/^ {0,3}/,"")}`:A;h+=`
`+Q,I=!0}x=!A.trim(),t=t.substring(D.length+1),v=G.slice(P)}}let H=n.slice(m,r());s.loose||(c?s.loose=!0:this.rules.other.doubleBlankLine.test(H)&&(c=!0)),s.items.push({type:"list_item",raw:H,task:!!this.options.gfm&&this.rules.other.listIsTask.test(h),loose:!1,text:h,tokens:[]})}let l=s.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;s.raw=n.slice(0,r()).trimEnd();let d=[];for(let u of s.items)if(this.lexer.state.top=!1,d.push(this.lexer.inlineQueue.length),u.tokens=this.lexer.blockTokens(u.text,[]),!s.loose){let h=u.tokens.filter(f=>f.type==="space"),m=h.length>0&&h.some(f=>this.rules.other.anyLine.test(f.raw));s.loose=m}for(let u=0;u<s.items.length;u++){let h=s.items[u],m=h.tokens[0];if(h.task&&(m?.type==="text"||m?.type==="paragraph")){h.text=h.text.replace(this.rules.other.listReplaceTask,""),m.raw=m.raw.replace(this.rules.other.listReplaceTask,""),m.text=m.text.replace(this.rules.other.listReplaceTask,"");let f=this.lexer.inlineQueue;for(let v=d[u];v<f.length;v++)if(f[v].tokens===m.tokens){f[v].src=f[v].src.replace(this.rules.other.listReplaceTask,"");break}let p=this.rules.other.listTaskCheckbox.exec(h.raw);if(p){let v={type:"checkbox",raw:p[0]+" ",checked:p[0]!=="[ ]"};h.checked=v.checked,s.loose?h.tokens[0]&&["paragraph","text"].includes(h.tokens[0].type)&&"tokens"in h.tokens[0]&&h.tokens[0].tokens?(h.tokens[0].raw=v.raw+h.tokens[0].raw,h.tokens[0].text=v.raw+h.tokens[0].text,h.tokens[0].tokens.unshift(v)):h.tokens.unshift({type:"paragraph",raw:v.raw,text:v.raw,tokens:[v]}):h.tokens.unshift(v)}}else h.task&&(h.task=!1)}if(s.loose)for(let u of s.items){u.loose=!0;for(let h of u.tokens)h.type==="text"&&(h.type="paragraph")}return s}}html(t){let e=this.rules.block.html.exec(t);if(e){if(this.lexer.state.lastToken?.type==="paragraph"&&!this.rules.other.htmlBeginRegex(4).test(t))return;let n=l_(e[0]);return{type:"html",block:!0,raw:n,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:n}}}def(t){let e=this.rules.block.def.exec(t);if(e){if(!this.rules.other.startAngleBracket.test(e[2])&&c_(e[2],"()")!==-1)return;let n=hc(e[1]),r=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",o=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:n,raw:un(e[0],`
`),href:r,title:o}}}table(t){let e=this.rules.block.table.exec(t);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;let n=a_(e[1]),r=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),o=e[3]?.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],i={type:"table",raw:un(e[0],`
`),header:[],align:[],rows:[]};if(n.length===r.length){for(let s of r)this.rules.other.tableAlignRight.test(s)?i.align.push("right"):this.rules.other.tableAlignCenter.test(s)?i.align.push("center"):this.rules.other.tableAlignLeft.test(s)?i.align.push("left"):i.align.push(null);for(let s=0;s<n.length;s++)i.header.push({text:n[s],tokens:this.lexer.inline(n[s]),header:!0,align:i.align[s]});for(let s of o)i.rows.push(a_(s,i.header.length).map((a,c)=>({text:a,tokens:this.lexer.inline(a),header:!1,align:i.align[c]})));return i}}lheading(t){let e=this.rules.block.lheading.exec(t);if(e){let n=e[1].trim();return{type:"heading",raw:un(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:n,tokens:this.lexer.inline(n)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let n=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:n,tokens:this.lexer.inline(n)}}}text(t){let e=this.rules.block.text.exec(t);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(t){if(t.charCodeAt(0)!==92)return;let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let e=t.charCodeAt(0);if(e!==91&&e!==33)return;let n=this.rules.inline.link.exec(t);if(n){let r=n[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&u_(t,n[1],r,this.rules))return;let o=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(o)){if(!this.rules.other.endAngleBracket.test(o))return;let c=un(o.slice(0,-1),"\\");if((o.length-c.length)%2===0)return}else{let c=c_(n[2],"()");if(c===-2)return;if(c>-1){let l=(n[0].indexOf("!")===0?5:4)+n[1].length+c;n[2]=n[2].substring(0,c),n[0]=n[0].substring(0,l).trim(),n[3]=""}}let i=un(n[0].slice(0,-1),"\\");if((n[0].length-i.length)%2===0)return;let s=n[2],a="";if(this.options.pedantic){let c=this.rules.other.pedanticHrefTitle.exec(s);c&&(s=c[1],a=c[3])}else a=n[3]?n[3].slice(1,-1):"";return s=s.trim(),this.rules.other.startAngleBracket.test(s)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(o)?s=s.slice(1):s=s.slice(1,-1)),d_(n,{href:s&&s.replace(this.rules.inline.anyPunctuation,"$1"),title:a&&a.replace(this.rules.inline.anyPunctuation,"$1")},n[0],this.lexer,this.rules)}}reflink(t,e){let n=t.charCodeAt(0);if(n!==91&&n!==33)return;let r;if((r=this.rules.inline.reflink.exec(t))||(r=this.rules.inline.nolink.exec(t))){let o=r[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&u_(t,r[1],o,this.rules))return;let i=e[hc(r[2]||r[1])];if(!i){let s=r[0].charAt(0);return{type:"text",raw:s,text:s}}return d_(r,i,r[0],this.lexer,this.rules)}}emStrong(t,e,n=""){let r=this.rules.inline.emStrongLDelim.exec(t);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let o=r[0][0],i=n===o,s=e.length-t.length,a=s;for(;!this.options.pedantic&&a>0&&e[a-1]===o;)a--;let c=[...e.slice(Math.max(0,a-2),a)].at(-1)??"",l=c==="*"||c==="_"||!!this.rules.inline.punctuation.exec(c);a<s&&(n=c);let d=a<s?l:n==="*"||n==="_"||!!this.rules.inline.punctuation.exec(n);if(r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let u=r[1]||r[3]||"";if(!u||!n||d){let h=[...r[0]].length-1,m,f,p=h,v=0,A=s-a+h,x=!this.options.pedantic&&!!c.trim()&&(!!u||o==="*"&&!l);if(o!=="*"&&o!=="_")return;let P=o==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,H=x_(this,e,o),y=e.length-t.length+h;if(H<y)return;e=e.slice(-1*t.length+h);let E=H-y;for(P.lastIndex=0;(r=P.exec(e))!==null&&!(r.index>E);){if(m=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!m)continue;if(f=[...m].length,r[3]||r[4]){p+=f;continue}else if((r[5]||r[6]||x)&&A%3&&!((A+f)%3)){if(i&&(r[5]||r[6]))break;v+=f;continue}if(p-=f,p>0)continue;f=Math.min(f,f+p+v);let S=[...r[0]][0].length,b=t.slice(0,h+r.index+S+f);if(Math.min(h,f)%2){let k=b.slice(1,-1);return{type:"em",raw:b,text:k,tokens:this.lexer.inlineTokens(k)}}let _=b.slice(2,-2);return{type:"strong",raw:b,text:_,tokens:this.lexer.inlineTokens(_)}}}}codespan(t){if(t.charCodeAt(0)!==96)return;let e=this.rules.inline.code.exec(t);if(e){let n=e[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(n),o=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return r&&o&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:e[0],text:n}}}br(t){let e=t.charCodeAt(0);if(e!==32&&e!==92&&e!==10)return;let n=this.rules.inline.br.exec(t);if(n)return{type:"br",raw:n[0]}}del(t,e,n=""){if(t.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(t);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let o=[...r[0]].length-1,i,s,a=o,c=this.rules.inline.delRDelim,l=T_(this,e),d=e.length-t.length+o;if(l<d)return;e=e.slice(-1*t.length+o);let u=l-d;for(c.lastIndex=0;(r=c.exec(e))!==null&&!(r.index>u);){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(s=[...i].length,s!==o))continue;if(r[3]||r[4]){a+=s;continue}if(a-=s,a>0)continue;s=Math.min(s,s+a);let h=[...r[0]][0].length,m=t.slice(0,o+r.index+h+s),f=m.slice(o,-o);return{type:"del",raw:m,text:f,tokens:this.lexer.inlineTokens(f)}}}}autolink(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.autolink.exec(t);if(e){let n,r;return e[2]==="@"?(n=e[1],r="mailto:"+n):(n=e[1],r=n),{type:"link",raw:e[0],text:n,href:r,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}url(t){let e;if(e=this.rules.inline.url.exec(t)){let n,r;if(e[2]==="@")n=e[0],r="mailto:"+n;else{let o;do o=e[0],e[0]=this.rules.inline._backpedal.exec(e[0])?.[0]??"";while(o!==e[0]);n=e[0],e[1]==="www."?r="http://"+e[0]:r=e[0]}return{type:"link",raw:e[0],text:n,href:r,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let n=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:n?e[0]:l1(e[0]),escaped:n}}}},Ct=class rf{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||mr,this.options.tokenizer=this.options.tokenizer||new pr,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0};let n={other:qe,block:cc.normal,inline:yi.normal};this.options.pedantic?(n.block=cc.pedantic,n.inline=yi.pedantic):this.options.gfm&&(n.block=cc.gfm,this.options.breaks?n.inline=yi.breaks:n.inline=yi.gfm),this.tokenizer.rules=n}static get rules(){return{block:cc,inline:yi}}static lex(e,n){return new rf(n).lex(e)}static lexInline(e,n){return new rf(n).inlineTokens(e)}lex(e){e=e.replace(qe.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let n=0;n<this.inlineQueue.length;n++){let r=this.inlineQueue[n];this.state.inRawBlock=!1,this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,n=[],r=!1){this.tokenizer.lexer=this;let o=this.state.lastToken;this.options.pedantic&&(e=e.replace(qe.tabCharGlobal,"    ").replace(qe.spaceLine,""));let i=1/0,s,a=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===pr.prototype.paragraph;for(;e;){if(e.length<i)i=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=n.at(-1);let c;if(this.options.extensions?.block?.some(d=>(c=d.call({lexer:this},e,n))?(e=e.substring(c.raw.length),n.push(c),!0):!1))continue;if(c=this.tokenizer.space(e)){e=e.substring(c.raw.length);let d=n.at(-1);c.raw.length===1&&d!==void 0?d.raw+=`
`:n.push(c);continue}if(c=this.tokenizer.code(e)){e=e.substring(c.raw.length);let d=n.at(-1);d?.type==="paragraph"||d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.at(-1).src=d.text):n.push(c);continue}if(c=this.tokenizer.fences(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.heading(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.hr(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.blockquote(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.list(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.html(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.def(e)){e=e.substring(c.raw.length);let d=n.at(-1);d?.type==="paragraph"||d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.raw,this.inlineQueue.at(-1).src=d.text):(this.tokens.links[c.tag]||(this.tokens.links[c.tag]={href:c.href,title:c.title}),n.push(c));continue}if(c=this.tokenizer.table(e)){e=e.substring(c.raw.length),n.push(c);continue}if(c=this.tokenizer.lheading(e)){e=e.substring(c.raw.length),n.push(c);continue}let l=e;if(this.options.extensions?.startBlock){let d=1/0,u=e.slice(1),h;this.options.extensions.startBlock.forEach(m=>{h=m.call({lexer:this},u),typeof h=="number"&&h>=0&&(d=Math.min(d,h))}),d<1/0&&d>=0&&(l=e.substring(0,d+1))}if(this.state.top&&(c=this.tokenizer.paragraph(l))){let d=n.at(-1);(r||d===s&&a)&&d?.type==="paragraph"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=d.text,s=d):(n.push(c),s=c),r=l.length!==e.length,e=e.substring(c.raw.length);continue}if(c=this.tokenizer.text(e)){e=e.substring(c.raw.length);let d=n.at(-1);d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=d.text):n.push(c);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=o,n}inline(e,n=[]){return this.inlineQueue.push({src:e,tokens:n}),n}linkInText(e){if(!e.includes("["))return!1;let n=this.tokenizer.rules.inline.link;for(let r of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(n.test(r[0])&&e.charAt(r.index-1)!=="!")return!0;for(let r of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let o=r[0],i=o.lastIndexOf("[");if(!(o.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,hc(o.slice(i+1,-1))))&&!(i>1&&this.linkInText(o.slice(1,i-1))))return!0}return!1}inlineTokens(e,n=[]){this.tokenizer.lexer=this;let r=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(")");try{return this.#e(e,n)}finally{this.state.linkParenPossible=r}}#e(e,n){let r=e.includes("*")||e.includes("_")||e.includes("~"),o=r||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==pr.prototype.emStrong||this.tokenizer.del!==pr.prototype.del?this.#r(e):e;if(!r)return this.#t(e,o,n);c1(this.tokenizer,o);try{return this.#t(e,o,n)}finally{d1(this.tokenizer)}}#t(e,n,r){let o=!1,i="",s=1/0;for(;e;){if(e.length<s)s=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}o||(i=""),o=!1;let a;if(this.options.extensions?.inline?.some(d=>(a=d.call({lexer:this},e,r))?(e=e.substring(a.raw.length),r.push(a),!0):!1))continue;if(a=this.tokenizer.escape(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.tag(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.link(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(a.raw.length);let d=r.at(-1);a.type==="text"&&d?.type==="text"?(d.raw+=a.raw,d.text+=a.text):r.push(a);continue}let c=e[0];if(c==="*"||c==="_"){let d=n.length-e.length;if(x_(this.tokenizer,n,c)<=d){let u=1;for(;u<e.length&&e.charCodeAt(u)===c.charCodeAt(0);)u++;let h=e.substring(0,u),m=r.at(-1);m?.type==="text"&&!m.escaped?(m.raw+=h,m.text+=h):r.push({type:"text",raw:h,text:h,escaped:!1}),e=e.substring(u),i=c,o=!0;continue}}else if(c==="~"){let d=n.length-e.length;if(T_(this.tokenizer,n)<=d){let u=1;for(;u<e.length&&e.charCodeAt(u)===126;)u++;let h=e.substring(0,u),m=r.at(-1);m?.type==="text"&&!m.escaped?(m.raw+=h,m.text+=h):r.push({type:"text",raw:h,text:h,escaped:!1}),e=e.substring(u),i=c,o=!0;continue}}if(a=this.tokenizer.emStrong(e,n,i)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.codespan(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.br(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.del(e,n,i)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.autolink(e)){e=e.substring(a.raw.length),r.push(a);continue}if(!this.state.inLink&&(a=this.tokenizer.url(e))){e=e.substring(a.raw.length),r.push(a);continue}let l=e;if(this.options.extensions?.startInline){let d=1/0,u=e.slice(1),h;this.options.extensions.startInline.forEach(m=>{h=m.call({lexer:this},u),typeof h=="number"&&h>=0&&(d=Math.min(d,h))}),d<1/0&&d>=0&&(l=e.substring(0,d+1))}if(a=this.tokenizer.inlineText(l)){e=e.substring(a.raw.length),a.raw.slice(-1)!=="_"&&(i=a.raw.slice(-1)),o=!0;let d=r.at(-1);d?.type==="text"?(d.raw+=a.raw,d.text+=a.text):r.push(a);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return r}#n(e){let{blockSkip:n,tag:r,autolink:o}=this.tokenizer.rules.inline,i="",s=0,a;for(n.lastIndex=0;a=n.exec(e);){let c=a.index+(a[2]?a[2].length:0),l=a.index+a[0].length;if(e.charAt(c)==="<"){let d=e.slice(c),u=r.exec(d)||o.exec(d);if(!u){n.lastIndex=c+1;continue}l=c+u[0].length,n.lastIndex=l}i+=e.slice(s,c)+"["+"a".repeat(l-c-2)+"]",s=l}return i+e.slice(s)}#r(e){let n=e;if(this.tokens.links&&e.includes("[")){let r=this.tokenizer.rules.inline.reflinkSearch,o=i=>{let s=i.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,hc(i.slice(s+1,-1))))return i;if(s>1&&i.charAt(0)!=="!"){let a=i.slice(1,s-1);if(this.linkInText(a))return"["+a.replace(r,o)+"]["+"a".repeat(i.length-s-2)+"]"}return"["+"a".repeat(i.length-2)+"]"};n=n.replace(r,o)}return n=n.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(r,o,i)=>i?"+".repeat(r.length):o?o+r.slice(o.length,-o.length).replace(/`/g,"+")+o:r),n=this.#n(n),n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n,n}infiniteLoopError(e){let n="Infinite loop on byte: "+e;if(this.options.silent)console.error(n);else throw new Error(n)}},pc=class{options;parser;constructor(t){this.options=t||mr}space(t){return""}code({text:t,lang:e,escaped:n}){let r=(e||"").match(qe.notSpaceStart)?.[0],o=t?t.replace(qe.endingNewline,"")+`
`:"";return r?'<pre><code class="language-'+yt(r)+'">'+(n?o:yt(o,!0))+`</code></pre>
`:"<pre><code>"+(n?o:yt(o,!0))+`</code></pre>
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
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${yt(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,text:n,tokens:r,autolink:o}){let i=o?yt(n,!0):this.parser.parseInline(r),s=s_(t);if(s===null)return i;t=yt(s,o);let a='<a href="'+t+'"';return e&&(a+=' title="'+yt(e)+'"'),a+=">"+i+"</a>",a}image({href:t,title:e,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let o=s_(t);if(o===null)return yt(n);t=o;let i=`<img src="${yt(t)}" alt="${yt(n)}"`;return e&&(i+=` title="${yt(e)}"`),i+=">",i}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:yt(t.text)}},mf=class{parser;strong({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}em({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}codespan({text:t}){return t}del({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}html({text:t}){return t}text({text:t}){return t}link({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}image({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}br(){return`
`}checkbox({raw:t}){return t}},Nt=class of{options;renderer;textRenderer;constructor(e){this.options=e||mr,this.options.renderer=this.options.renderer||new pc,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new mf,this.textRenderer.parser=this}static parse(e,n){return new of(n).parse(e)}static parseInline(e,n){return new of(n).parseInline(e)}parse(e){this.renderer.parser=this;let n="";for(let r=0;r<e.length;r++){let o=e[r];if(this.options.extensions?.renderers?.[o.type]){let s=o,a=this.options.extensions.renderers[s.type].call({parser:this},s);if(a!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(s.type)){n+=a===!1?"":a??"";continue}}let i=o;switch(i.type){case"space":{n+=this.renderer.space(i);break}case"hr":{n+=this.renderer.hr(i);break}case"heading":{n+=this.renderer.heading(i);break}case"code":{n+=this.renderer.code(i);break}case"table":{n+=this.renderer.table(i);break}case"blockquote":{n+=this.renderer.blockquote(i);break}case"list":{n+=this.renderer.list(i);break}case"checkbox":{n+=this.renderer.checkbox(i);break}case"html":{n+=this.renderer.html(i);break}case"def":{n+=this.renderer.def(i);break}case"paragraph":{n+=this.renderer.paragraph(i);break}case"text":{n+=this.renderer.text(i);break}default:{let s='Token with "'+i.type+'" type was not found.';if(this.options.silent)return console.error(s),"";throw new Error(s)}}}return n}parseInline(e,n=this.renderer){this.renderer.parser=this;let r="";for(let o=0;o<e.length;o++){let i=e[o];if(this.options.extensions?.renderers?.[i.type]){let a=this.options.extensions.renderers[i.type].call({parser:this},i);if(a!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(i.type)){r+=a===!1?"":a??"";continue}}let s=i;switch(s.type){case"escape":{r+=n.text(s);break}case"html":{r+=n.html(s);break}case"link":{r+=n.link(s);break}case"image":{r+=n.image(s);break}case"checkbox":{r+=n.checkbox(s);break}case"strong":{r+=n.strong(s);break}case"em":{r+=n.em(s);break}case"codespan":{r+=n.codespan(s);break}case"br":{r+=n.br(s);break}case"del":{r+=n.del(s);break}case"text":{r+=n.text(s);break}default:{let a='Token with "'+s.type+'" type was not found.';if(this.options.silent)return console.error(a),"";throw new Error(a)}}}return r}},wi=class{options;block;constructor(t){this.options=t||mr}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?Ct.lex:Ct.lexInline}provideParser(t=this.block){return t?Nt.parse:Nt.parseInline}};function kn(t,e){if(Array.isArray(e))for(let n=0;n<e.length;n++)t.push(e[n]);else t.push(e)}var gf=class{defaults=sf();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=Nt;Renderer=pc;TextRenderer=mf;Lexer=Ct;Tokenizer=pr;Hooks=wi;constructor(...t){this.use(...t)}walkTokens(t,e){let n=[];for(let r of t)switch(kn(n,e.call(this,r)),r.type){case"table":{let o=r;for(let i of o.header)kn(n,this.walkTokens(i.tokens,e));for(let i of o.rows)for(let s of i)kn(n,this.walkTokens(s.tokens,e));break}case"list":{let o=r;kn(n,this.walkTokens(o.items,e));break}default:{let o=r;this.defaults.extensions?.childTokens?.[o.type]?this.defaults.extensions.childTokens[o.type].forEach(i=>{let s=o[i].flat(1/0);kn(n,this.walkTokens(s,e))}):o.tokens&&kn(n,this.walkTokens(o.tokens,e))}}return n}use(...t){let e=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return t.forEach(n=>{let r={...n};if(r.async=this.defaults.async||r.async||!1,n.extensions&&(n.extensions.forEach(o=>{if(!o.name)throw new Error("extension name required");if("renderer"in o){let i=e.renderers[o.name];i?e.renderers[o.name]=function(...s){let a=o.renderer.apply(this,s);return a===!1&&(a=i.apply(this,s)),a}:e.renderers[o.name]=o.renderer}if("tokenizer"in o){if(!o.level||o.level!=="block"&&o.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let i=e[o.level];i?i.unshift(o.tokenizer):e[o.level]=[o.tokenizer],o.start&&(o.level==="block"?e.startBlock?e.startBlock.push(o.start):e.startBlock=[o.start]:o.level==="inline"&&(e.startInline?e.startInline.push(o.start):e.startInline=[o.start]))}"childTokens"in o&&o.childTokens&&(e.childTokens[o.name]=o.childTokens)}),r.extensions=e),n.renderer){let o=this.defaults.renderer||new pc(this.defaults);for(let i in n.renderer){if(!(i in o))throw new Error(`renderer '${i}' does not exist`);if(["options","parser"].includes(i))continue;let s=i,a=n.renderer[s],c=o[s];o[s]=(...l)=>{let d=a.apply(o,l);return d===!1&&(d=c.apply(o,l)),d===!1?"":d??""}}r.renderer=o}if(n.tokenizer){let o=this.defaults.tokenizer||new pr(this.defaults);for(let i in n.tokenizer){if(!(i in o))throw new Error(`tokenizer '${i}' does not exist`);if(["options","rules","lexer"].includes(i))continue;let s=i,a=n.tokenizer[s],c=o[s];o[s]=(...l)=>{let d=a.apply(o,l);return d===!1&&(d=c.apply(o,l)),d}}r.tokenizer=o}if(n.hooks){let o=this.defaults.hooks||new wi;for(let i in n.hooks){if(!(i in o))throw new Error(`hook '${i}' does not exist`);if(["options","block"].includes(i))continue;let s=i,a=n.hooks[s],c=o[s];wi.passThroughHooks.has(i)?o[s]=l=>{if(o.options.async&&wi.passThroughHooksRespectAsync.has(i))return(async()=>{let u=await a.call(o,l);return c.call(o,u)})();let d=a.call(o,l);return c.call(o,d)}:o[s]=(...l)=>{if(o.options.async)return(async()=>{let u=await a.apply(o,l);return u===!1&&(u=await c.apply(o,l)),u})();let d=a.apply(o,l);return d===!1&&(d=c.apply(o,l)),d}}r.hooks=o}if(n.walkTokens){let o=this.defaults.walkTokens,i=n.walkTokens;r.walkTokens=function(s){let a=[];return kn(a,i.call(this,s)),o&&kn(a,o.call(this,s)),a}}this.defaults={...this.defaults,...r}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return Ct.lex(t,e??this.defaults)}parser(t,e){return Nt.parse(t,e??this.defaults)}parseMarkdown(t){return(e,n)=>{let r={...n},o={...this.defaults,...r},i=this.onError(!!o.silent,!!o.async);if(this.defaults.async===!0&&r.async===!1)return i(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return i(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return i(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(o.hooks&&(o.hooks.options=o,o.hooks.block=t),o.async)return(async()=>{let s=o.hooks?await o.hooks.preprocess(e):e,a=await(o.hooks?await o.hooks.provideLexer(t):t?Ct.lex:Ct.lexInline)(s,o),c=o.hooks?await o.hooks.processAllTokens(a):a;o.walkTokens&&await Promise.all(this.walkTokens(c,o.walkTokens));let l=await(o.hooks?await o.hooks.provideParser(t):t?Nt.parse:Nt.parseInline)(c,o);return o.hooks?await o.hooks.postprocess(l):l})().catch(i);try{o.hooks&&(e=o.hooks.preprocess(e));let s=(o.hooks?o.hooks.provideLexer(t):t?Ct.lex:Ct.lexInline)(e,o);o.hooks&&(s=o.hooks.processAllTokens(s)),o.walkTokens&&this.walkTokens(s,o.walkTokens);let a=(o.hooks?o.hooks.provideParser(t):t?Nt.parse:Nt.parseInline)(s,o);return o.hooks&&(a=o.hooks.postprocess(a)),a}catch(s){return i(s)}}}onError(t,e){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,t){let r="<p>An error occurred:</p><pre>"+yt(n.message+"",!0)+"</pre>";return e?Promise.resolve(r):r}if(e)return Promise.reject(n);throw n}}},fr=new gf;function Te(t,e){return fr.parse(t,e)}Te.options=Te.setOptions=function(t){return fr.setOptions(t),Te.defaults=fr.defaults,h_(Te.defaults),Te};Te.getDefaults=sf;Te.defaults=mr;function p1(...t){return fr.use(...t),Te.defaults=fr.defaults,h_(Te.defaults),Te}Te.use=p1;Te.walkTokens=function(t,e){return fr.walkTokens(t,e)};Te.parseInline=fr.parseInline;Te.Parser=Nt;Te.parser=Nt.parse;Te.Renderer=pc;Te.TextRenderer=mf;Te.Lexer=Ct;Te.lexer=Ct.lex;Te.Tokenizer=pr;Te.Hooks=wi;Te.parse=Te;var $5=Te.options,U5=Te.setOptions,H5=Te.walkTokens,F5=Te.parseInline;var G5=Nt.parse,B5=Ct.lex;var f1=new gf({gfm:!0,breaks:!0}),__=["a","p","br","strong","em","b","i","u","s","del","code","pre","ul","ol","li","blockquote","h1","h2","h3","h4","h5","h6","hr","span","table","thead","tbody","tr","th","td"],S_=["href","title","class","target","rel"],k_={ALLOWED_TAGS:__,ALLOWED_ATTR:S_,ALLOW_DATA_ATTR:!1,ALLOW_ARIA_ATTR:!1},m1={...k_,ALLOWED_TAGS:[...__,"img"],ALLOWED_ATTR:[...S_,"src","alt","width","height"]},g1=/^language-[A-Za-z0-9_+#.-]+$/,v1=new Set(["CODE","PRE"]);function b1(t){t.nodeName==="A"&&t.hasAttribute("href")?(t.setAttribute("target","_blank"),t.setAttribute("rel","noopener noreferrer")):(t.removeAttribute("target"),t.removeAttribute("rel"));let e=t.getAttribute("class");if(e===null)return;let n=v1.has(t.nodeName)?e.split(/\s+/).filter(r=>g1.test(r)):[];if(n.length===0){t.removeAttribute("class");return}t.setAttribute("class",n.join(" "))}var vf;function y1(){if(vf===void 0){let t=t_();t.addHook("afterSanitizeAttributes",b1),vf=t}return vf}function _i(t,e){let n=e?.allowImages===!0,r=f1.parse(t,{async:!1});return y1().sanitize(r,n?m1:k_).trim()}var fc=class{#e;#t=null;#n=0;#r="";#o=null;constructor(e){this.#e=e}get deltas(){return this.#n}countDelta(){this.#n+=1}queue(e){this.#r=e,this.#i(),this.#o===null&&(this.#o=requestAnimationFrame(()=>{this.#o=null,this.into(this.#r)}))}into(e){this.#o!==null&&(cancelAnimationFrame(this.#o),this.#o=null),this.#r=e;let n=this.#i();return n.innerHTML=_i(e,{allowImages:this.#e.allowImages()}),this.#e.follow(),n}end(){this.#o!==null&&this.into(this.#r),this.#t=null}#i(){return this.#t===null&&(this.#t=this.#e.openBubble(),this.#n=0),this.#t}};function A_(t){let{messages:e,jumpButton:n,emptyWrap:r,strings:o}=t;e.className="messages",e.setAttribute("part","messages"),e.setAttribute("role","log"),e.setAttribute("aria-live","off"),e.setAttribute("aria-label",o.conversation),n.className="jump-latest",n.type="button",n.setAttribute("part","jump-latest"),n.textContent=o.jumpToLatest,r.className="empty",r.setAttribute("part","empty");let i=document.createElement("div");i.className="greeting",i.setAttribute("part","greeting");let s=document.createElement("slot");s.name="greeting",s.append(t.greetingText),i.append(s);let a=document.createElement("slot");a.name="empty",t.starters!==null&&a.append(t.starters),r.replaceChildren(i,a)}var w1=4,E1=120;function R_(t){if(typeof t!="object"||t===null)return null;let e=t.prompts;if(!Array.isArray(e))return null;let n=e.filter(r=>typeof r=="string").map(r=>r.trim()).filter(r=>r!==""&&r.length<=120).slice(0,4);return n.length===0?null:n}function Si(t,e,n){let r=R_(t);if(r===null)return null;let o=document.createElement("div");o.className="suggestions",o.setAttribute("part","suggestions"),o.setAttribute("role","group"),o.setAttribute("aria-label",e.suggestions);for(let i of r){let s=document.createElement("button");s.type="button",s.className="suggestion-chip",s.setAttribute("part","suggestion-chip"),s.textContent=i,s.addEventListener("click",()=>n(i)),o.appendChild(s)}return o}function I_(t,e,n){let r=t.getAttribute("data-starters");if(r===null)return null;let o;try{o=JSON.parse(r)}catch{return console.warn(`<ag-ui-chat>: data-starters is not valid JSON, so no starters are shown. It takes an array of strings, e.g. data-starters='["Summarise this page"]'.`),null}return Si({prompts:o},e,n)}function mc(t,e){for(let n of Array.from(t.querySelectorAll("pre"))){let r=n.querySelector("code");r===null||n.querySelector(".code-copy")!==null||(n.classList.add("has-copy"),n.append(x1(r,e)))}}function x1(t,e){let n=t.textContent,r=document.createElement("button");return r.type="button",r.className="code-copy",r.setAttribute("part","code-copy"),r.textContent=e.copyCode,r.title=e.copyCode,r.setAttribute("aria-label",e.copyCode),r.addEventListener("click",()=>{T1(n).then(o=>{_1(r,o?e.copied:e.copyFailed,e)})}),r}async function T1(t){let e=navigator.clipboard;if(e===void 0)return!1;try{return await e.writeText(t),!0}catch{return!1}}function _1(t,e,n){t.textContent=e,t.dataset.state=e===n.copied?"copied":"failed",setTimeout(()=>{t.textContent=n.copyCode,delete t.dataset.state},1500)}var C_=/\{([^{}]*)\}/g;function N_(t,e,n){let r=!1,o=t.replace(C_,(i,s)=>{let a=Object.hasOwn(e,s)?e[s]:void 0,c=S1(a);if(c===null)return r=!0,"";let l=ll(n?.get(s),a);return l===void 0||l.trim()===""?c:l});return r||/[{}]/.test(t.replace(C_,""))?null:o}function S1(t){return typeof t=="string"?t.trim()===""?null:t:typeof t=="number"?Number.isFinite(t)?String(t):null:typeof t=="boolean"?String(t):null}var O_=1e3,gc=class{element;#e;#t;#n;#r;#o;#i;#s=0;#a=!1;#l=!1;constructor(e=Ee,n=()=>performance.now()){this.#r=e,this.#o=n,this.#i=n(),this.element=document.createElement("div"),this.element.className="thoughts",this.element.setAttribute("part","thoughts"),this.element.setAttribute("data-streaming",""),this.#n=document.createElement("button"),this.#n.type="button",this.#n.className="thoughts-toggle",this.#n.setAttribute("part","thoughts-toggle"),this.#n.setAttribute("aria-expanded","true"),this.#e=document.createElement("span"),this.#e.className="thoughts-label",this.#e.setAttribute("part","thoughts-label"),this.#e.textContent=e.thinking,this.#t=document.createElement("pre"),this.#t.className="thoughts-body",this.#t.setAttribute("part","thoughts-body"),this.#t.hidden=!0,this.#n.addEventListener("click",()=>{this.#d(!this.#a)}),this.element.append(this.#e,this.#t)}begin(){this.#i===null&&(this.#i=this.#o(),this.element.setAttribute("data-streaming",""),this.#e.textContent=this.#r.thinking)}stream(e){this.#t.textContent=e,this.#c(e.trim()!=="")}settle(){this.#i!==null&&(this.#s+=this.#o()-this.#i,this.#i=null,this.element.removeAttribute("data-streaming"),this.#e.textContent=this.#s<O_?this.#r.thoughts:F(this.#r.thoughtFor,{seconds:Math.round(this.#s/O_)}))}collapse(){this.settle(),!this.#a&&this.#d(!0)}#c(e){e!==this.#l&&(this.#l=e,e?(this.#n.append(this.#e),this.element.prepend(this.#n)):(this.#n.remove(),this.element.prepend(this.#e)),this.#d(this.#a))}#d(e){this.#a=e,this.#t.hidden=e||!this.#l,this.#n.setAttribute("aria-expanded",String(!e))}};var k1=new Set([ie.PENDING,ie.DEFERRED]),A1=`.tool-call-subagent > .subagent:is(${[Ie.STARTED,Ie.TOOL_CALL,Ie.TOOL_RESULT].map(t=>`[data-phase="${t}"]`).join(", ")})`,R1=["data-status","data-asking","data-has-result","data-decision","data-answered-by","data-phase","data-agent","data-answerable"];function I1(t,e){let n=e===en.MINIMAL;return!n&&e!==en.INLINE&&t.hasAttribute("data-has-args")||!n&&t.hasAttribute("data-has-result")||t.getAttribute("data-status")===ie.DEFERRED||t.hasAttribute("data-decision")||t.hasAttribute("data-answered-by")||t.querySelector(".tool-call-subagent > *")!==null}var vc=class{element;#e;#t;#n;#r;#o;#i;#s=[];#a=!1;#l=new Set;constructor(e,n){this.#e=e,this.#t=n,this.element=document.createElement("div"),this.element.className="tool-group",this.element.setAttribute("part","tool-group"),this.element.setAttribute("data-open","false"),this.#r=document.createElement("button"),this.#r.type="button",this.#r.className="tool-group-head",this.#r.setAttribute("part","tool-group-head"),this.#r.setAttribute("aria-expanded","false");let r=document.createElement("span");r.className="tool-group-icon",r.setAttribute("part","tool-group-icon"),r.setAttribute("aria-hidden","true"),this.#o=document.createElement("span"),this.#o.className="tool-group-label",this.#o.setAttribute("part","tool-group-label"),this.#i=document.createElement("span"),this.#i.className="tool-group-meta",this.#i.setAttribute("part","tool-group-meta");let o=document.createElement("span");o.className="tool-group-chevron",o.setAttribute("aria-hidden","true"),this.#r.append(r,this.#o,this.#i,o),this.#r.addEventListener("click",()=>{this.setOpen(this.element.getAttribute("data-open")!=="true")}),this.#n=document.createElement("div"),this.#n.className="tool-group-list",this.#n.setAttribute("part","tool-group-list"),this.element.append(this.#r,this.#n),new MutationObserver(()=>{this.refresh()}).observe(this.#n,{attributes:!0,attributeFilter:[...R1],subtree:!0})}add(e,n){let r=this.#s.filter(i=>i.name===n).length+1,o=n;if(r>1){let i=document.createElement("span");i.className="tool-call-repeat",i.setAttribute("part","tool-card-repeat"),i.textContent=F(this.#e.toolStepRepeat,{n:r}),e.querySelector(".tool-call-name")?.after(i),o=`${n} ${i.textContent}`}this.#s.push({element:e,name:n,label:o}),this.#n.append(e),this.refresh()}setOpen(e){this.element.setAttribute("data-open",String(e)),this.#r.setAttribute("aria-expanded",String(e))}#c(e){if(this.#r.disabled=!e,e){this.#r.setAttribute("aria-expanded",this.element.getAttribute("data-open"));return}this.element.setAttribute("data-open","false"),this.#r.removeAttribute("aria-expanded")}reveal(){this.#a=!0,this.setOpen(!0)}#d(){for(let{element:e}of this.#s){let n=e.getAttribute("data-status")===ie.PENDING?e.querySelector(A1):null;if(n!==null){let r=n.getAttribute("data-agent");return r===null?this.#e.subAgentWorking:F(this.#e.subAgentDelegatedTo,{agent:r})}}return null}#p(){let e=new Set;for(let{element:n}of this.#s){let r=n.querySelector(".tool-call-subagent > .subagent[data-answerable]");r!==null&&e.add(`${r.getAttribute("data-task-id")}/${r.getAttribute("data-answerable")}`)}return e}#h(e){let n=document.createElement("span");return n.className="tool-group-note",n.textContent=e,n}refresh(){let e=this.#e,n=this.#s,r=n.map(y=>y.element.getAttribute("data-status")??""),o=n.filter((y,E)=>k1.has(r[E])),i=y=>r.filter(E=>E===y).length,s=i(ie.ERROR),a=i(ie.DECLINED),c=i(ie.DEFERRED),l=n.filter(y=>y.element.hasAttribute("data-asking")).length,d=c+l,u=n.length;c>0&&!this.#a?(this.#a=!0,this.setOpen(!0)):c===0&&(this.#a=!1);let h=this.#p(),m=[...h].some(y=>!this.#l.has(y));this.#l=h,m&&this.setOpen(!0);let f="done";d>0?f="waiting":o.length>0?f="running":s>0&&(f="error"),this.element.setAttribute("data-state",f),this.element.setAttribute("part",`tool-group tool-group-${f}`),this.element.setAttribute("data-count",String(u));let p=u===1?n[0]:void 0;if(this.#c(p===void 0||I1(p.element,this.#t())),p!==void 0)this.#o.textContent=p.label;else{let y=f==="waiting"?e.toolGroupSteps:f==="running"?e.toolGroupWorking:e.toolGroupWorked;this.#o.textContent=F(y,{count:u})}let v=[],A=this.#d(),x=o[0];d>0?v.push(F(e.toolGroupWaiting,{count:d})):A!==null?v.push(A):x!==void 0&&u>1&&v.push(x.label),s>0&&v.push(F(e.toolGroupFailed,{count:s})),a>0&&v.push(F(e.toolGroupDeclined,{count:a}));let P=v.map(y=>this.#h(y)),H=n.filter(y=>y.element.hasAttribute("data-answered-by")).length;if(H>0){let y=this.#h(F(e.toolGroupPreApproved,{count:H}));y.classList.add("tool-group-note--pre-approved"),P.push(y)}this.#i.replaceChildren(...P),this.#i.hidden=P.length===0}};function M_(t){return t===Qt.GROUPED}function bc(t,e){try{return t()}catch(n){return console.warn(`ag-ui-chat: render failed for ${e}`,n),null}}function P_(t,e){for(let n of Array.from(t.childNodes))n.nodeType===Node.TEXT_NODE?e.push({node:n,parent:t}):P_(n,e)}function L_(t){let e=[];P_(t,e);let n=0;for(let{node:r,parent:o}of e){let i=document.createDocumentFragment();for(let s of r.data.split(/(\s+)/)){if(s==="")continue;if(/\s/.test(s)){i.appendChild(document.createTextNode(s));continue}let a=document.createElement("span");a.className="word",a.style.setProperty("--ag-ui-word-index",String(n)),a.textContent=s,i.appendChild(a),n+=1}o.replaceChild(i,r)}}function z_({viewport:t,onMissedContent:e}){let n=!0,r=!1,o=()=>t.scrollHeight-t.scrollTop-t.clientHeight<=4,i=d=>{d!==r&&(r=d,e(r))},s=()=>{t.scrollTop=t.scrollHeight},a=()=>{n=o(),n&&i(!1)},c=()=>{if(n){s();return}i(!0)};t.addEventListener("scroll",a,{passive:!0});let l=new ResizeObserver(()=>{n&&s()});return l.observe(t),{follow:c,jump:()=>{n=!0,i(!1),s()},following:()=>n,dispose:()=>{t.removeEventListener("scroll",a),l.disconnect()}}}var yc=class{#e;#t=new Map;#n=new Map;#r=new Map;#o=new Set;#i;#s=null;#a=null;#l=null;#c=new WeakMap;#d=new WeakMap;#p=new WeakMap;constructor(e){this.#e=e}mountScroller(e,n){e.addEventListener("click",()=>{this.jump()},{signal:n}),this.#i=z_({viewport:this.#e.messages,onMissedContent:r=>{e.dataset.missed=String(r)}})}disposeScroller(){this.#i.dispose()}follow(){this.#i.follow()}jump(){this.#i.jump()}isEmpty(){return!this.#e.emptyWrap.hidden}card(e){return this.#t.get(e)}cards(){return this.#t.values()}forgetCard(e){this.#t.delete(e)}setCardElement(e,n){this.#n.set(e,n)}markServerSettled(e){this.#o.add(e)}isServerSettled(e){return this.#o.has(e)}collapseThoughts(){this.#l?.collapse()}settleThoughts(){this.#l?.settle()}closeGroup(){this.#a!==null&&this.#a.childElementCount===0&&(this.#a.remove(),this.updateEmptyState()),this.settleThoughts(),this.#a=null,this.#l=null}releaseTurn(){this.#a=null,this.#l=null,this.hidePending(),this.#t.clear()}forgetCards(){this.#o.clear(),this.#n.clear(),this.#r.clear()}holdRunning(e,n){this.#r.set(e,n)}setAsking(e,n){this.#r.get(e)?.setAsking(n)}empty(){this.#e.messages.replaceChildren(this.#e.emptyWrap),this.updateEmptyState()}append(e,n){let r=document.createElement("div");return r.className=`message message--${e}`,r.setAttribute("part",`message message-${e}`),e===ct.ASSISTANT?(r.innerHTML=_i(n,{allowImages:this.#e.allowImages()}),mc(r,this.#e.strings()),this.ensureGroup().appendChild(r)):(this.#a=null,r.textContent=n,this.#e.messages.appendChild(r)),this.updateEmptyState(),e===ct.USER?this.jump():this.follow(),r}ensureGroup(){if(this.#a===null){let e=document.createElement("div");e.className="answer",e.setAttribute("part","answer"),this.#a=e,this.#e.messages.appendChild(e),this.updateEmptyState()}return this.#a}revealWords(e){this.#e.element.getAttribute("data-text-animation")==="word"&&L_(e)}updateEmptyState(){this.#e.emptyWrap.hidden=this.#e.messages.childElementCount>1,this.#e.element.toggleAttribute("data-empty",!this.#e.emptyWrap.hidden),this.#e.changed()}appendStoppedNote(){let e=document.createElement("div");e.className="stopped-note",e.setAttribute("part","stopped"),e.setAttribute("role","status"),e.textContent=this.#e.strings().stopped,this.ensureGroup().appendChild(e),this.updateEmptyState(),this.follow()}appendUsageLine(e){let n=document.createElement("div");n.className="usage-line",n.setAttribute("part","usage-line"),n.textContent=e,this.ensureGroup().appendChild(n),this.follow()}showPending(){if(this.#s!==null)return;let e=document.createElement("div");e.className="pending",e.setAttribute("part","pending"),e.setAttribute("role","status"),e.setAttribute("aria-label",this.#e.strings().thinking);for(let n=0;n<3;n+=1){let r=document.createElement("span");r.className="pending-dot",e.appendChild(r)}this.#s=e,this.ensureGroup().appendChild(e),this.updateEmptyState(),this.follow()}hidePending(){this.#s?.remove(),this.#s=null}showThoughts(){if(this.#l===null){this.#l=new gc(this.#e.strings());let e=this.ensureGroup();e.insertBefore(this.#l.element,e.firstChild),this.updateEmptyState(),this.follow()}return this.#l}noticeIfSkillLoad(e){let n=sl(e);return n===null?!1:(this.appendNotice("\u2728",F(this.#e.strings().usingSkill,{name:n}),"skill"),!0)}appendNotice(e,n,r,o){this.ensureGroup().appendChild(no(e,n,r,o)),this.updateEmptyState(),this.follow()}renderToolOutput(e,n){let r=bc(()=>e(n.args),`tool ${n.name}`);if(r===null)return;let o=this.#n.get(n.id),i=o?.closest(".tool-group");if(i==null)o?.after(r);else{let s=this.#d.get(i);s===void 0&&(s=document.createComment(""),i.after(s),this.#d.set(i,s));let a=r instanceof DocumentFragment?[...r.children]:[r];s.before(r);for(let c of a)this.#p.set(c,i)}this.afterGrew()}afterGrew(){this.updateEmptyState(),this.follow()}cardFor(e){let n=this.#t.get(e.id);if(n!==void 0)return n;let r=this.#h(e),o=this.#e.argumentDisplays(e.name),i=new pi(e.name,e.args,r,this.#e.strings(),{...o===void 0?{}:{display:{arguments:o}},formatPayload:s=>this.#e.formatToolPayload(s),metadata:e.metadata});return this.#t.set(e.id,i),M_(this.#e.toolDisplay())?this.#g().add(i.element,r):this.ensureGroup().appendChild(i.element),this.updateEmptyState(),this.follow(),i}#h(e){let n=this.#e.resolveTool(e.name)?.parameters,r=n?.[xd],o=typeof r=="string"?r:this.#e.serverSummaryTemplate(e.name),i=o===void 0?null:N_(o,e.args,this.#e.argumentDisplays(e.name));if(i!==null)return i;let s=n?.[Ze];return typeof s=="string"?s:this.#e.toolSummaries()[e.name]??this.#e.serverSummary(e.name)??an(e.name)}refreshStepGroups(){for(let e of this.#e.messages.querySelectorAll(".tool-group"))this.#c.get(e)?.refresh()}revealStep(e){let n=e.element.closest(".tool-group");(n===null?void 0:this.#c.get(n))?.reveal()}#g(){let e=this.ensureGroup(),n=e.lastElementChild,r=n===null?void 0:this.#c.get(this.#p.get(n)??n);if(r!==void 0)return r;let o=new vc(this.#e.strings(),this.#e.toolGroupDisplay);return this.#c.set(o.element,o),n===null?e.prepend(o.element):n.after(o.element),o}};function wc(t,e){let n=t?.resourceUri;return no("\u{1F5BC}",F(e,{uri:typeof n=="string"?n:""}),"mcp-app")}var C1="connector-",Ec=class{#e;#t=new Map;#n=new Set;#r=new Map;#o={type:Dt.MCP_APPS,render:e=>wc(e,this.#e.strings().connectorViewWithheld)};constructor(e){this.#e=e}register(e){this.#t.set(e.type,e),this.#n.delete(e.type)}has(e){return this.#t.has(e)}unhandledTypes(){return[...this.#n]}clearBlocks(){this.#r.clear()}draw(e,n,r,o){let i=O1(n,r)?this.#o:this.#t.get(n);if(i===void 0){this.#n.add(n);return}let s=this.#r.get(e)??null,a=bc(()=>i.render(r,{messageId:e,previous:s,live:o}),`activity ${n}`);if(a===null){this.#i(e,n,i.removedNotice,r);return}if(M1(a)){this.#r.get(e)?.remove(),this.#r.delete(e);return}let c=a.nodeType===Node.DOCUMENT_FRAGMENT_NODE?N1(a):a;if(c===s){this.#e.afterTranscriptGrew();return}s===null?this.#e.ensureGroup().appendChild(c):s.replaceWith(c),this.#r.set(e,c),this.#e.afterTranscriptGrew()}#i(e,n,r,o){let i=this.#r.has(e);this.#r.get(e)?.remove(),this.#r.delete(e),console.warn(`ag-ui-chat: activity ${e} (${n}) was not drawable and has been removed. A chart's points must each be a finite JSON number; a numeric column serialised as a string (a Decimal, typically) is rejected rather than coerced.`,o),i&&r!==void 0&&this.#e.appendNotice("\u{1F4C9}",r,"chart-undrawable")}};function N1(t){let e=document.createElement("div");return e.style.display="contents",e.append(t),e}function O1(t,e){let n=e?.serverId;return t===Dt.MCP_APPS&&typeof n=="string"&&n.startsWith(C1)}function M1(t){return t.nodeType===Node.DOCUMENT_FRAGMENT_NODE&&!t.hasChildNodes()}function D_(t,e,n){let r=P1(t);if(r.length===0)return document.createDocumentFragment();let o=document.createElement("div");o.className="enqueued-messages",o.setAttribute("part","enqueued-messages");let i=0;for(let s of r){if(typeof s!="string"){o.append(kl(s,n));continue}let a=document.createElement("div");a.className="message message--user",a.setAttribute("part","message message-user"),a.textContent=s,o.append(a),i+=1}if(i>0){let s=document.createElement("div");s.className="enqueued-messages-note",s.setAttribute("part","enqueued-messages-note"),s.textContent=e,o.append(s)}return o}function P1(t){let e=bf(t)?.messages;if(!Array.isArray(e))return[];let n=[];for(let r of e){let o=bf(r);if(o?.role!=="user")continue;let i=Sl(o.metadata),s=L1(o.content);i!==null?n.push(i):s.trim()!==""&&n.push(s)}return n}function L1(t){if(typeof t=="string")return t;if(!Array.isArray(t))return"";let e=[];for(let n of t){let r=bf(n),o=r?.text;r?.type==="text"&&typeof o=="string"&&e.push(o)}return e.join(`
`)}function bf(t){return typeof t=="object"&&t!==null?t:null}function $_(t){let e=()=>document.createDocumentFragment();return[{type:Dt.ENQUEUED_MESSAGES,render:n=>D_(n,t().enqueuedMessages,t())},{type:Dt.MCP_APPS,render:n=>wc(n,t().mcpAppUnsupported)},{type:Dt.COMPACTION,render:e},{type:Dt.TOOL_AVAILABILITY_DELTA,render:e},{type:Dt.MODEL_SETTINGS_DELTA,render:e},{type:Dt.CAPABILITY_LOAD_DELTA,render:e}]}var ao=class extends DE{runLog;followed=!1;constructor(e){super(e);let n=e.eventsUrl;this.runLog=typeof n=="function"?n:()=>n;let r=this.fetch,o=this;this.fetch=function(i,s){return z1(this??o,r,i,s)}}get eventsUrl(){return this.runLog()}connectAgent(e,n){return this.abortController=new AbortController,super.connectAgent(e,n)}connect(e){let n=this.eventsUrl;return n===void 0?super.connect(e):lp(ap(()=>U_(this,(r,o)=>this.fetch(r,o),n)),this.debugLogger)}clone(){let e=super.clone();return e.runLog=this.runLog,e.followed=!1,e}};function U_(t,e,n){return e(`${n}?after=0`,{method:"GET",headers:{...t.headers,Accept:"text/event-stream"},signal:t.abortController.signal})}async function z1(t,e,n,r){if(r.method!=="POST")return e(n,r);t.followed=!1;let o=await e(n,r),i=o.headers.get("Content-Type")??"";if(!o.ok||!i.includes("application/json"))return o;let s=await o.json(),a=t.eventsUrl;if(a===void 0||s.thread_id!==t.threadId)throw new Error(`The server queued the run on thread "${String(s.thread_id)}" for a worker, and this agent has no run log of that thread to follow it in: data-threads-url is unset, or the answer names another thread.`);return t.followed=!0,U_(t,e,a)}var D1=250,xc=class extends Error{constructor(e){super(e),this.name="ConnectionLostError"}},ki=class{#e;#t;#n;#r;#o;#i;#s;#a=new Set;#l;#c;#d;#p;#h;#g=null;#u=!1;constructor(e){this.#e=e.agent,this.#t=e.handlers,this.#n=e.getTools??(()=>[]),this.#r=e.getContext??(()=>[]),this.#o=e.executeTool??null,this.#i=e.resolveInterrupts??null,this.#s=e.onPersist??(()=>{}),this.#l=e.connectionLostMessage??"Connection lost",this.#c=e.unfinishedMessage??"Not finished: the run ended or moved on before this tool call returned a result.",this.#d=e.declinedMessage??"User declined the action.",this.#h=e.detach??(()=>!1);let n=e.maxToolRounds??kr;this.#p=n>=1?Math.floor(n):kr,this.#E();let r=e.onStateChanged;r!==void 0&&this.#e.subscribe({onStateChanged:({state:o})=>{r(o)}})}get state(){return this.#e.state}setState(e){this.#e.setState({...e})}get running(){return this.#e.isRunning}get canReattach(){return Reflect.get(this.#e,"connect")!==Reflect.get(hp.prototype,"connect")}get messages(){return this.#e.messages}async send(e,n=[]){this.#u=!1;let r={id:Me(),role:"user",content:e,...n.length>0?{metadata:{attachments:n}}:{}};this.#e.addMessage(r),this.#_(),await this.#m(void 0,{id:r.id,content:e,attachments:n})}async reattach(){this.#u=!1,await this.#m(void 0,null,!0)}async run(e,n){this.#u=!1,await this.#m({request:e,onStarted:n},null)}truncateToLastUser(){let e=[...this.#e.messages],n=-1;for(let[o,i]of e.entries())i.role==="user"&&(n=o);if(n===-1)return null;let r=e.slice(0,n+1);return this.#s(r),this.#e.setMessages(r),r}async resume(){this.#u=!1,await this.#m(void 0,null)}async answerParked(e){this.#u=!1;let n=this.#i,r;await this.#m({onStarted:void 0,parked:{interrupts:e,answers:()=>(r??=n===null?Promise.resolve(null):n(e),r)}},null)}addToolResult(e,n){this.#e.addMessage({id:Me(),role:"tool",content:n,toolCallId:e}),this.#_()}cancel(){this.#u=!0,this.#e.abortRun()}async#m(e,n,r=!1){try{try{await this.#A(e,r)}catch(o){if(!r&&this.#b(o))await new Promise(i=>setTimeout(i,D1)),this.#u||await this.#A(e,!1);else{if(r||!this.#v(o,n))throw o;await this.#A(void 0,!0)}}this.#u&&this.#y()}catch(o){if(this.#u||U1(o))this.#y();else{let i=o instanceof Error?o.message:String(o),s=$1(o);s===null?this.#t.onError(i):this.#t.onError(s.message??i,{code:s.code})}}finally{this.#t.onSettled()}}#v(e,n){let r=this.#x(e);return r===null||r===this.#g||!this.#h()?!1:(this.#g=r,n!==null&&(this.#e.setMessages(this.#e.messages.filter(o=>o.id!==n.id)),this.#_(),this.#t.onTurnRefused?.(n.content,n.attachments)),!0)}#b(e){return this.#g!==null&&this.#x(e)===this.#g}#x(e){if(!(e instanceof Error)||Reflect.get(e,"status")!==409)return null;let n=Reflect.get(e,"payload");if(typeof n!="object"||n===null||!this.canReattach)return null;let r=Reflect.get(n,"run_id"),o=Reflect.get(n,"thread_id");return typeof r=="string"&&o===this.#e.threadId?r:null}#y(){this.#_(),this.#t.onCancelled()}#E(){let e=this.#e.messages,n=e.map(H1);n.some((r,o)=>r!==e[o])&&this.#e.setMessages(n)}#k(e){let n=this.#e.messages,r=nl(n,o=>({id:Me(),role:"tool",content:this.#c,toolCallId:o,metadata:{outcome:dt.INTERRUPTED}}),e);r!==n&&(this.#e.setMessages([...r]),this.#_())}#f(e,n){for(let r of e){let o=r.toolCallId;o!==void 0&&n[r.id]?.status==="cancelled"&&this.#e.addMessage({id:Me(),role:"tool",content:this.#d,toolCallId:o,metadata:{outcome:dt.DENIED}})}this.#_()}#_(){this.#s(this.#e.messages)}async#A(e,n=!1){let r,o=new Set,i=e?.parked;if(i!==void 0){let s=await i.answers();if(s===null||this.#u)return;r=up([...i.interrupts],s),o=new Set(i.interrupts.flatMap(({toolCallId:a})=>a??[]))}for(let s=0;s<this.#p;s+=1){if(this.#u)return;let a=[],c={terminal:!1,errored:!1,cancelled:!1,interrupts:[]},l={tools:this.#n(),context:this.#r()};r!==void 0&&(l.resume=r);let d=s===0?e?.request:void 0,u=this.#h()?{detach:!0}:null;if((d!==void 0||u!==null)&&(l.forwardedProps={...d?.forwardedProps,...u}),d?.runId!==void 0&&(l.runId=d.runId),this.#k(o),this.#u)return;let h=d?.message,m=h===void 0?void 0:{id:h.id,role:"user",content:h.content},f=s===0?e?.onStarted:void 0,p=n&&s===0,v=this.#z(a,c,m,f,p);if(await(p?this.#e.connectAgent(l,v):this.#e.runAgent(l,v)),r=void 0,o=new Set,this.#_(),this.#u)return;if(!c.terminal)throw new xc(this.#l);if(c.errored)return;if(c.cancelled){this.#u=!0;return}if(c.interrupts.length>0){if(this.#i===null)return;let x=await this.#i(c.interrupts);if(this.#u){this.#f(c.interrupts,x);return}r=up(c.interrupts,x),o=new Set(c.interrupts.flatMap(({toolCallId:P})=>P??[]));continue}if(this.#o===null||a.length===0)return;let A=!1;for(let x of a){if(this.#u)return;let P=await this.#o(x);if(P!==null){if(P.halt===!0)return;this.#e.addMessage({id:Me(),role:"tool",content:P.content,toolCallId:x.id,...P.outcome===void 0?{}:{metadata:{outcome:P.outcome}}}),this.#_(),A=!0}}if(!A)return}}#z(e,n,r,o,i){let s=this.#t,a=this.#a,c=()=>this.#u,l=new Set,d=new Map,u,h=!i,m=i,f=this.#e;return{onRunInitialized(){s.onRunStart()},onRunStartedEvent({event:p,messages:v}){return u=p.runId,o?.(),r===void 0?void 0:{messages:[...v,r]}},onTextMessageStartEvent({event:p}){!i&&a.has(p.messageId)&&console.warn(`<ag-ui-chat>: the server reused message id "${p.messageId}", which was already closed. Its content will be appended to that earlier message rather than starting a new one, and the merged result is what gets persisted. Issue a fresh id per message.`)},onTextMessageContentEvent({textMessageBuffer:p}){s.onTextDelta(p)},onTextMessageEndEvent({event:p,textMessageBuffer:v}){a.add(p.messageId),s.onTextEnd(v,{messageId:p.messageId,...u===void 0?{}:{runId:u}},p.metadata?.citations,p.metadata)},onToolCallStartEvent({event:p}){p.metadata!==void 0&&d.set(p.toolCallId,p.metadata)},onToolCallEndEvent({event:p,toolCallName:v,toolCallArgs:A}){if(p.subagentRunId!==void 0)return;let x=d.get(p.toolCallId),P={id:p.toolCallId,name:v,args:A,...x===void 0?{}:{metadata:x}};e.push(P),s.onToolCall(P)},onToolCallResultEvent({event:p}){let v=p.metadata?.outcome;s.onToolResult(p.toolCallId,Or(p.content),v,p.metadata?.answered_by)},onActivitySnapshotEvent({event:p,messages:v}){if(v.some(x=>x.id===p.messageId&&x.role==="activity")){s.onActivityChanged(p.messageId,p.activityType,p.content);return}s.onActivity(p.activityType,p.content,p.messageId)},onActivityDeltaEvent({event:p}){l.add(p.messageId)},onCustomEvent({event:p}){s.onCustomEvent(p.name,p.value)},onSubagentStartedEvent({event:p}){s.onSubAgentStarted(p.subagentRunId,p.name,p.parentToolCallId??null)},onSubagentFinishedEvent({event:p}){s.onSubAgentFinished(p.subagentRunId)},onSubagentErrorEvent({event:p}){s.onSubAgentError(p.subagentRunId,p.message,p.code??null)},onMessagesSnapshotEvent({event:p}){let v=!m&&f instanceof ao&&f.followed;if(m=!0,v)return{stopPropagation:!0};s.onMessagesSnapshot(p.messages,!h),h=!0},onMessagesChanged({messages:p}){for(let v of l){let A=p.find(x=>x.id===v);A!==void 0&&A.role==="activity"&&s.onActivityChanged(v,A.activityType,A.content)}l.clear()},onReasoningStartEvent(){s.onReasoningStart()},onReasoningMessageContentEvent({reasoningMessageBuffer:p}){s.onReasoningDelta(p)},onReasoningMessageEndEvent({reasoningMessageBuffer:p}){s.onReasoningDelta(p)},onReasoningEndEvent(){s.onReasoningEnd()},onRunFinishedEvent(p){n.terminal=!0;let v=p.event.usage;v!==void 0&&s.onUsage?.(v),p.outcome==="interrupt"&&(n.interrupts=p.interrupts),p.outcome==="cancelled"&&(n.cancelled=!0)},onRunErrorEvent({event:p}){n.terminal=!0,n.errored=!0,!c()&&s.onError(p.message,p.code===void 0?{}:{code:p.code})},onRunFinalized(){n.terminal=!0,s.onRunEnd()}}}};function $1(t){let e=t instanceof Error?Reflect.get(t,"payload"):void 0;if(typeof e!="object"||e===null)return null;let n=Reflect.get(e,"code");if(typeof n!="string")return null;let r=Reflect.get(e,"error");return typeof r=="string"?{code:n,message:r}:{code:n}}function U1(t){return t instanceof Error?t.name==="AbortError"||t instanceof TypeError&&/abort/i.test(t.message):!1}function H1(t){let{outcome:e,attachments:n,...r}=t;if(e===void 0&&n===void 0)return t;let o=r.metadata;return{...r,metadata:{...e===void 0?{}:{outcome:e},...n===void 0?{}:{attachments:n},...typeof o=="object"?o:{}}}}var lo="thread",yf="threads",Ai="messages:",_c="checkpoint:",Ri="minted:",F1=60,G1=100,B1="New conversation",j1=/^\/([A-Za-z0-9][\w.-]*)$/;function An(t,e,n={reported:!1}){try{sessionStorage.setItem(t,e)}catch{if(n.reported)return;n.reported=!0,console.warn("<ag-ui-chat>: the browser refused a sessionStorage write \u2014 the quota is full, or storage is disabled for this context. The conversation continues, but it will not survive a page reload. Deleting a long conversation from the history drawer frees the quota.")}}function Tc(t){return t===""?_t:`${_t}@${t}`}var Qe=class{#e;#t={reported:!1};constructor(e=""){this.#e=Tc(e)}static adopt(e,n){let r=`${Tc(e)}:`,o=`${Tc(n)}:`,i={reported:!1};for(let[s,a]of H_(r)){let c=sessionStorage.getItem(s),l=o+a;c!==null&&sessionStorage.getItem(l)===null&&An(l,c,i),sessionStorage.removeItem(s)}}static purge(e){for(let[n]of H_(`${Tc(e)}:`))sessionStorage.removeItem(n)}threadId(){return sessionStorage.getItem(this.#s(lo))??this.newThread()}newThread(){let e=Me();return this.#i(this.#s(lo),e),this.#i(this.#s(Ri+e),"1"),e}isUnsent(e){return sessionStorage.getItem(this.#s(Ri+e))!==null&&sessionStorage.getItem(this.#s(Ai+e))===null}loadMessages(e){return Promise.resolve(this.#a(this.#s(Ai+e)))}saveMessages(e,n){this.#i(this.#s(Ai+e),JSON.stringify(n)),sessionStorage.removeItem(this.#s(Ri+e)),this.#n(e,n)}loadCheckpoint(e){return this.#a(this.#s(_c+e))}saveCheckpoint(e,n){let r=this.#s(_c+e);if(n===null){sessionStorage.removeItem(r);return}this.#i(r,JSON.stringify(n))}clear(e){sessionStorage.removeItem(this.#s(Ai+e)),sessionStorage.removeItem(this.#s(_c+e)),sessionStorage.removeItem(this.#s(Ri+e)),this.#o(this.#r().filter(n=>n.threadId!==e)),sessionStorage.getItem(this.#s(lo))===e&&sessionStorage.removeItem(this.#s(lo))}listThreads(){let e=this.#r().sort((n,r)=>r.updatedAt-n.updatedAt).map(({threadId:n,title:r,updatedAt:o,preview:i})=>({threadId:n,title:r,updatedAt:o,preview:i}));return Promise.resolve(e)}setActiveThread(e){this.#i(this.#s(lo),e)}renameThread(e,n){let r=this.#r(),o=r.find(i=>i.threadId===e);o!==void 0&&(o.title=n,o.titleCustom=!0,this.#o(r))}#n(e,n){let r=this.#r(),o=r.find(a=>a.threadId===e),i=Z1(n),s=Date.now();o===void 0?r.push({threadId:e,title:F_(n),titleCustom:!1,preview:i,updatedAt:s}):(o.preview=i,o.updatedAt=s,o.titleCustom||(o.title=F_(n))),this.#o(r)}#r(){return this.#a(this.#s(yf))??[]}#o(e){let n=this.#s(yf);if(e.length===0){sessionStorage.removeItem(n);return}this.#i(n,JSON.stringify(e))}#i(e,n){An(e,n,this.#t)}#s(e){return`${this.#e}:${e}`}#a(e){let n=sessionStorage.getItem(e);if(n===null)return null;try{return JSON.parse(n)}catch{return null}}};function H_(t){let e=[];for(let n=0;n<sessionStorage.length;n+=1){let r=sessionStorage.key(n);if(r===null||!r.startsWith(t))continue;let o=r.slice(t.length);V1(o)&&e.push([r,o])}return e}function V1(t){return t===lo||t===yf||t.startsWith(Ai)||t.startsWith(_c)||t.startsWith(Ri)}function F_(t){let e=co(t);return e===""?B1:e}function co(t,e=()=>{}){for(let n of t)if(n.role==="user"){let r=G_(n.content);if(r!==""){let o=j1.exec(r)?.[1],i=o===void 0?r:e(o)??an(o);return B_(i,F1)}}return""}function Z1(t){for(let e of[...t].reverse()){let n=G_(e.content);if(n!=="")return B_(n,G1)}return""}function G_(t){return typeof t=="string"?t.replace(/\s+/g," ").trim():""}function B_(t,e){return t.length<=e?t:`${t.slice(0,e-1).trimEnd()}\u2026`}function wf(t){let e=t.headers??{},n=new Set;return new ao({url:t.endpoint,headers:e,initialState:{...t.initialState??{}},fetch:(r,o)=>at(t.getHeaders?.(),()=>t.getHeaders?.(),i=>{let s=[...new Set([...Object.keys(e),...Object.keys(i??{})])].sort();if(tl(r,s,t.trustedOrigins??[],n),i===void 0)return fetch(r,We(o,t.credentials));let a=new Headers(o?.headers);for(let[c,l]of Object.entries(i))a.set(c,l);return fetch(r,We({...o,headers:a},t.credentials))},Jr(o)&&t.retryUnauthorized?.()===!0),...t.threadId!==void 0?{threadId:t.threadId}:{},...t.getEventsUrl!==void 0?{eventsUrl:t.getEventsUrl}:t.eventsUrl!==void 0?{eventsUrl:t.eventsUrl}:{},...t.initialMessages!==void 0?{initialMessages:[...t.initialMessages]}:{}})}var Sc=class{#e;#t;#n;#r;constructor(e,n,r,o=()=>!1){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n,this.#n=r,this.#r=o}eventsUrl(e){return`${this.#e}${encodeURIComponent(e)}/events/`}async probe(e){let n=`${this.eventsUrl(e)}?after=0&limit=1`;try{let r=await at(this.#t(n),()=>this.#t(n),i=>fetch(n,We({method:"GET",headers:{...i,Accept:"application/json"}},this.#n())),this.#r());if(!r.ok)return null;let o=await r.json();return{runId:String(o.run_id),status:String(o.status)}}catch{return null}}async cancel(e){let n=`${this.#e}${encodeURIComponent(e)}/cancel/`;try{await st(this.#t(n),r=>fetch(n,We({method:"POST",headers:r},this.#n())))}catch{}}};function gr(t,e){let n=t.getAttribute(e);return n!==null&&n!=="false"}function Ef(t,e){let n=t.getAttribute(e);if(n===null)return null;try{return JSON.parse(n)}catch{return console.warn(`<ag-ui-chat>: ${e} is not valid JSON, so it was ignored entirely and the built-in default is being used. Check the quoting -- JSON inside an HTML attribute needs single quotes around the attribute value, or its own double quotes escaped.`),null}}function j_(t){let e=t.getAttribute("data-max-tool-rounds");return e===null?kr:Number.parseInt(e,10)}var V_=5e3,Z_="text/event-stream",uo=class{#e;#t=new AbortController;#n;#r=null;constructor(e){this.#e=e,this.#n=e.transport}start(){return this.#o(0),()=>{this.#t.abort(),this.#r!==null&&clearTimeout(this.#r)}}#o(e){this.#r=setTimeout(()=>{this.#r=null,this.#n==="stream"?this.#s():this.#i()},e)}async#i(){let e=await this.#e.poll();this.#t.signal.aborted||(e!=null&&this.#e.changed(e),this.#o(V_))}async#s(){let e=this.#e.etag(),n=this.#e.headers();try{let r=await at(n,this.#e.headers,o=>{let i={...o,Accept:Z_,...e===null?{}:{"Last-Event-ID":e}};return fetch(this.#e.url,We({headers:i,signal:this.#t.signal},this.#e.credentials()))},this.#e.retryUnauthorized?.()===!0);r.ok&&r.body!==null&&await this.#a(r)}catch{}this.#t.signal.aborted||this.#o(V_)}async#a(e){if(!(e.headers.get("content-type")??"").startsWith(Z_)){this.#n="poll";let i=await e.json();this.#c(e.headers.get("ETag"),i.threads??[]);return}let n=e.body.getReader(),r=new TextDecoder,o="";for(;;){let{value:i,done:s}=await n.read();if(s)return;o+=r.decode(i,{stream:!0});let a=o.indexOf(`

`);for(;a!==-1;)this.#l(o.slice(0,a)),o=o.slice(a+2),a=o.indexOf(`

`)}}#l(e){let n=null,r=[];for(let i of e.split(`
`))i.startsWith("id:")?n=i.slice(3).trim():i.startsWith("data:")&&r.push(i.slice(5).trimStart());if(r.length===0)return;let o=JSON.parse(r.join(`
`));this.#c(n,o.threads??[])}#c(e,n){this.#e.seen(e,n),this.#e.changed(n)}};var W1="New conversation",vr=class{#e;#t;#n;#r;#o;#i;#s=new Set;#a=new Map;#l=new Map;#c=null;#d=null;#p=!1;#h=new Map;#g=new Set;constructor(e,n=()=>({}),r=new Qe,o=()=>{},i=!0,s=()=>!1){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n,this.#n=r,this.#r=o,this.#o=i,this.#i=s}get local(){return this.#n}threadId(){return this.#c=this.#n.threadId(),this.#c}setActiveThread(e){this.#n.setActiveThread(e),this.#c=e}newThread(){return this.#c=el(this.#n),this.#c}isUnsent(e){return this.#n.isUnsent?.(e)===!0}saveMessages(e,n){this.#n.saveMessages(e,this.#o?n:[]),this.#l.set(e,{threadId:e,title:co(n)||W1,updatedAt:Date.now(),preview:""})}loadCheckpoint(e){return this.#n.loadCheckpoint(e)}saveCheckpoint(e,n){this.#n.saveCheckpoint(e,n)}renameThread(e,n){this.#n.renameThread(e,n),this.#a.set(e,n),this.#A(e,"PATCH",{title:n})}clear(e){this.#n.clear(e),this.#s.add(e),this.#l.delete(e),this.#g.delete(e),this.#A(e,"DELETE")}async listThreads(){let e=await this.#y();return e===null?this.#n.listThreads():this.#b(e)}markRead(e){this.#v(e,this.#d?.rows),this.#p?this.#A(e,"POST",void 0,"read/"):this.#g.add(e)}watchThreads(e,n){let r;return new uo({url:this.#e,transport:n,headers:this.#t,credentials:this.#r,retryUnauthorized:this.#i,poll:async()=>{let i=await this.#y(),s=this.#d;if(i===null)return null;if(s===null)return r=null,i;if(s.etag!==r)return r=s.etag,s.rows},seen:(i,s)=>{this.#u(i,s),r=i},changed:i=>e(this.#b(i)),etag:()=>r??null}).start()}async waitingInterrupts(e){return this.#d!==null&&!this.#p?[]:(await this.#y())?.find(r=>r.thread_id===e)?.interrupts??[]}#u(e,n){this.#p=n.some(r=>r.status!==void 0),this.#d=e===null?null:{etag:e,rows:n},this.#p&&this.#m(n)}#m(e){for(let n of this.#g)this.#v(n,e),this.#A(n,"POST",void 0,"read/");this.#g.clear()}#v(e,n){let r=n?.find(o=>o.thread_id===e);r!==void 0&&this.#h.set(e,W_(r))}#b(e){let n=e.filter(o=>!this.#s.has(o.thread_id)).map(o=>this.#k(o)),r=this.#x(e);return r===null?n:[r,...n]}#x(e){for(let r of e)this.#l.delete(r.thread_id);let n=this.#c===null?void 0:this.#l.get(this.#c);return n===void 0?null:{...n,title:this.#a.get(n.threadId)??n.title}}async loadMessages(e){if(this.#n.isUnsent?.(e)===!0)return null;let n=await this.#_(`${this.#e}${encodeURIComponent(e)}/`);if(n===null||!n.ok)return this.#n.loadMessages(e);let r=await this.#E(n);return r===null?this.#n.loadMessages(e):r.messages??null}async#y(){let e=this.#d,n=await this.#_(this.#e,e===null?{}:{"If-None-Match":e.etag});if(n!==null&&n.status===304&&e!==null)return e.rows;if(n===null||!n.ok)return null;let r=await this.#E(n);if(r===null)return null;let o=r.threads??[];return this.#u(n.headers.get("ETag"),o),o}async#E(e){try{return await e.json()}catch{return null}}#k(e){let n=W_(e),r={threadId:e.thread_id,title:this.#a.get(e.thread_id)??e.title,updatedAt:n,preview:e.preview,...q1(e),...Y1(e)};return e.status===void 0?r:{...r,status:e.status,unread:this.#f(e,n),...e.status==="failed"&&typeof e.reason=="string"?{reason:e.reason}:{},...e.status==="waiting"&&e.interrupts!==void 0?{interrupts:e.interrupts}:{}}}#f(e,n){let r=e.last_read_at;if(e.status==="running"||r===void 0)return!1;let o=this.#h.get(e.thread_id);return o!==void 0&&!(n>o)?!1:r===null||n>Date.parse(r)}async#_(e,n={}){try{return await at(this.#t(),this.#t,r=>fetch(e,We({headers:{...r,...n}},this.#r())),this.#i())}catch{return null}}async#A(e,n,r,o=""){let i=this.#t(),s=a=>fetch(`${this.#e}${encodeURIComponent(e)}/${o}`,We({method:n,headers:r===void 0?a:{...a,"content-type":"application/json"},body:r===void 0?null:JSON.stringify(r)},this.#r()));try{await at(i,this.#t,s,this.#i())}catch{}}};function W_(t){return t.updated_at===null?Number.NaN:Date.parse(t.updated_at)}function q1(t){let e=t.parent;if(typeof e!="object"||e===null)return{};let{thread_id:n,scope:r}=e;return typeof n!="string"||n===""?{}:{parent:{threadId:n,scope:typeof r=="string"?r:null}}}function Y1(t){let e=t.routine;if(typeof e!="object"||e===null)return{};let{id:n,name:r}=e;return typeof n!="string"||typeof r!="string"?{}:{routine:{id:n,name:r}}}var kc=class{#e;#t=null;#n=null;#r=Promise.resolve();constructor(e){this.#e=e}listed(e){let n=this.#e.threadId(),r=e.find(o=>o.threadId===n);r===void 0||!q_(r.status)||(this.#e.idle()?this.#o(()=>this.#i(r.threadId)):this.#n=r.threadId)}ran(e,n){this.#t={threadId:e,runId:n}}idled(){let e=this.#n;this.#n=null,e!==null&&this.#o(()=>this.#i(e))}start(){let e,n=()=>{e=setTimeout(()=>{let r=this.#e.threadId();r!==null&&this.#e.idle()&&this.#o(()=>this.#i(r)),n()},5e3)};return n(),()=>clearTimeout(e)}#o(e){this.#r=this.#r.then(e)}async#i(e){let n=this.#e.runs();if(n===null)return;let r=await n.probe(e),o=r?.status;if(r===null||!q_(o))return;let i=this.#t;if(!(i!==null&&i.threadId===e&&i.runId===r.runId)&&this.#e.threadId()===e){if(!this.#e.idle()){this.#n=e;return}this.#t={threadId:e,runId:r.runId},this.#e.join(o)}}};function q_(t){return t==="running"||t==="waiting"}function Y_(t,e){let{input:n,output:r}=e;return n!==null&&r!==null?F(t.usageBoth,{input:Ac(n),output:Ac(r)}):n!==null?F(t.usageInput,{input:Ac(n)}):r!==null?F(t.usageOutput,{output:Ac(r)}):null}function Ac(t){return String(t).replace(/\B(?=(\d{3})+(?!\d))/g,",")}var K_="identifier_too_long";function X_(){return{tools:[],serverSettled:new Set,invalidated:new Set,announcedOutcome:!1,outcome:"completed",usage:{input:null,output:null}}}function J_(t,e){return e===void 0?t:(t??0)+e}function Q_(t,e){let n={};for(let[r,o]of Object.entries(t))n[r]=(...i)=>{e()&&o(...i)};return n}var Rc=class{#e;#t=X_();constructor(e){this.#e=e}detach(){this.#t=X_()}forClient(e){let n=this.#t,r=()=>n===this.#t,{onSettled:o,onError:i,onCancelled:s,...a}=this.#n(n,e),c=Q_({onError:i,onCancelled:s},r);return{...Q_(a,r),onError:(l,d)=>{n.outcome="failed",c.onError(l,d)},onCancelled:()=>{n.outcome="stopped",c.onCancelled()},onSettled:()=>{r()&&o(),n.usage={input:null,output:null},this.#e.runSettled(e),this.#i(n,e)}}}#n(e,n){return{onRunStart:()=>{this.#e.running()||(e.announcedOutcome=!1,this.#e.announcer.announce(this.#e.strings().announceResponding)),this.#e.setRunning(!0),this.#e.transcript.ensureGroup(),this.#e.transcript.showPending()},onReasoningStart:()=>{this.#e.transcript.hidePending(),this.#e.transcript.showThoughts().begin()},onReasoningDelta:r=>{this.#e.transcript.showThoughts().stream(r)},onReasoningEnd:()=>{this.#e.transcript.settleThoughts()},onTextDelta:r=>{this.#e.transcript.hidePending(),this.#e.transcript.collapseThoughts(),this.#e.stream.queue(r),this.#e.stream.countDelta()},onTextEnd:(r,o,i,s)=>{if(r===""){this.#e.stream.end();return}let a=this.#e.stream.into(r);this.#e.stream.deltas<=1&&this.#e.transcript.revealWords(a),mc(a,this.#e.strings());let c=Al(s,this.#e.strings());c!==null&&a.append(c);let l=Rl(i,r,this.#e.strings());l!==null&&a.append(l),this.#e.actions.attach(a,o),this.#e.stream.end(),this.#e.noteUnread(n)},onToolCall:r=>{this.#e.transcript.hidePending(),this.#e.transcript.settleThoughts(),!this.#e.transcript.noticeIfSkillLoad(r)&&(e.tools.push({id:r.id,name:r.name}),this.#e.transcript.cardFor(r))},onActivity:(r,o,i)=>{this.#e.activities.draw(i,r,o,!0)},onCustomEvent:(r,o)=>{if(r===Ed){this.#s(e,o);return}if(r===rm){this.#e.subagents.report(o);return}r===nm&&this.#e.skillsChanged(),this.#e.element.dispatchEvent(new CustomEvent(bo,{detail:{name:r,value:o},bubbles:!0,composed:!0}))},onSubAgentStarted:(r,o,i)=>{this.#e.subagents.start(r,o,i)},onSubAgentFinished:r=>{this.#e.subagents.finish(r)},onSubAgentError:(r,o,i)=>{this.#e.subagents.fail(r,o,i)},onMessagesSnapshot:(r,o)=>{if(o){this.#e.redraw(r);return}this.#e.transcript.appendNotice("\u{1F504}",this.#e.strings().historyReplaced,"history-replaced")},onToolResult:(r,o,i,s)=>{let a=this.#e.transcript.card(r);a!==void 0&&(a.settle(ci(i),o,s),this.#e.childSessions.attach(a,o),this.#e.transcript.markServerSettled(r),e.serverSettled.add(r),this.#e.transcript.showPending())},onTurnRefused:(r,o)=>{this.#e.park(r,o)},onActivityChanged:(r,o,i)=>{this.#e.activities.draw(r,o,i,!0)},onRunEnd:()=>{this.#e.transcript.hidePending(),this.#e.stream.end()},onUsage:r=>{e.usage=K1(e.usage,r)},onError:(r,o)=>{e.announcedOutcome=!0,this.#e.announcer.announce(this.#e.strings().announceFailed),this.#e.transcript.hidePending();let i=this.#r(r,o),s=this.#e.appendMessage(ct.ASSISTANT,`\u26A0\uFE0F ${i}`);s.classList.add("message--failed"),this.#e.actions.attach(s,{rateable:!1}),o?.code===K_&&this.#o(s),this.#e.transcript.revealWords(s),this.#e.stream.end()},onCancelled:()=>{e.announcedOutcome=!0,this.#e.announcer.announce(this.#e.strings().announceStopped),this.#e.transcript.hidePending(),this.#e.transcript.appendStoppedNote(),this.#e.stream.end()},onSettled:()=>{e.announcedOutcome||this.#e.announcer.announce(this.#e.strings().announceAnswerReady);let r=Y_(this.#e.strings(),e.usage);r!==null&&e.outcome==="completed"&&this.#e.showUsage()&&this.#e.transcript.appendUsageLine(r),this.#e.transcript.hidePending(),this.#e.setRunning(!1),this.#e.stream.end();for(let o of this.#e.transcript.cards())o.settled||o.settle(ie.INTERRUPTED,this.#e.strings().callNotFinished);this.#e.transcript.closeGroup()}}}#r(e,n){let r=n?.code;if(r===void 0||r===K_)return e;let o=this.#e.strings();switch(r){case"timed_out":return o.runErrorTimedOut;case"interrupted":return o.runErrorInterrupted;default:return o.runErrorFailed}}#o(e){let n=document.createElement("button");n.type="button",n.className="suggestion-chip run-error-offer",n.setAttribute("part","run-error-offer"),n.textContent=this.#e.strings().runErrorNewChat,n.addEventListener("click",()=>{this.#e.newChat()});let r=e.nextElementSibling;(r?.classList.contains("message-actions")===!0?r:e).after(n),this.#e.transcript.follow()}#i(e,n){let r=e.tools.map(({id:s,name:a})=>({name:a,side:e.serverSettled.has(s)?"server":"client"})),o=[...e.invalidated];e.tools.length=0,e.serverSettled.clear(),e.invalidated.clear();let i=e.outcome;e.outcome="completed",this.#e.element.dispatchEvent(new CustomEvent(md,{detail:{threadId:n,tools:r,invalidated:o,outcome:i},bubbles:!0,composed:!0}))}#s(e,n){let r=n??{},o=Array.isArray(r.keys)?r.keys.filter(i=>typeof i=="string"):[];if(o.length!==0){for(let i of o)e.invalidated.add(i);this.#e.element.dispatchEvent(new CustomEvent(bd,{detail:{keys:o,reason:typeof r.reason=="string"?r.reason:null},bubbles:!0,composed:!0}))}}};function K1(t,e){let{input:n,output:r}=t;for(let o of e)n=J_(n,o.inputTokens),r=J_(r,o.outputTokens);return{input:n,output:r}}var X1="agent:",qt=class t extends Qe{agentId;constructor(e,n=t.namespaceOf(e)){super(n),this.agentId=e}static namespaceOf(e){return`${X1}${e}`}};var xf=new Set,Ic=class{#e=null;#t="";#n="";take(e,n){return this.give(),this.#t===e?this.#n:xf.has(e)?(this.#t=e,this.#n=`${e}~${Me()}`,n(e),this.#n):(xf.add(e),this.#e=e,e)}give(){this.#e!==null&&(xf.delete(this.#e),this.#e=null)}},Cc=class{#e;#t="";#n=new Ic;#r=null;#o={reported:!1};#i=null;#s=new Ic;#a="";constructor(e){this.#e=e}claim(){this.#t=this.#l()}release(){this.#n.give(),this.#s.give()}conversationNamespace(e){let n=this.#i===null?this.#t:this.#a;return e===""?n:`${n}#${e}`}scopeStore(e,n){if(this.#i=e instanceof qt?e.agentId:null,this.#i===null?this.#s.give():this.#a=this.#s.take(qt.namespaceOf(this.#i),J1),!(e instanceof Qe))return e;let r=this.conversationNamespace(n);return this.#i!==null?(this.#r=new qt(this.#i,r),this.#r):(this.#r=r===""?e:new Qe(r),this.#r)}rescopeStore(e,n){return e!==this.#r?null:(this.#r=this.#i===null?new Qe(n):new qt(this.#i,n),this.#r)}key(e){return this.#t===""?e:`${e}:${this.#t}`}readScopedItem(e){return sessionStorage.getItem(this.key(e))}readPreference(e){try{let n=localStorage.getItem(this.key(e));if(n!==null)return n}catch{}return this.readScopedItem(e)}writePreference(e,n){let r=this.key(e);try{localStorage.setItem(r,n)}catch{}An(r,n,this.#o)}writeSession(e,n){An(this.key(e),n,this.#o)}clearPreference(e){let n=this.key(e);try{localStorage.removeItem(n)}catch{}try{sessionStorage.removeItem(n)}catch{}}#l(){let e=this.#e.id(),n=e!==""?e:this.#e.endpoint();return n===""?"":this.#n.take(n,r=>console.warn(`<ag-ui-chat>: another element on this page already stores its conversation under "${r}", so this one has been given a throwaway namespace of its own \u2014 the two would otherwise share a thread pointer, a history drawer and every message. Give each <ag-ui-chat> its own id to keep them apart and let this one restore its conversation across reloads.`))}};function J1(t){console.warn(`<ag-ui-chat>: another chat on this page already stores its conversation under "${t}", the same directory entry, so this one has been given a throwaway namespace of its own \u2014 the two would otherwise share a thread pointer, a history drawer and every message. Mount each entry in one <ag-ui-agents> to let its conversation restore across reloads.`)}var Nc=class t{#e;#t;#n;constructor(e,n,r){this.#e=e.endsWith("/")?e:`${e}/`,this.#t=n,this.#n=r}static from(e,n,r){return e===null?null:new t(e,n,r)}async send(e,n,r){let o=`${this.#e}${encodeURIComponent(e)}/tasks/${encodeURIComponent(n)}/${r.kind}/`;try{let i=await st(this.#t(o),s=>fetch(o,We({method:"POST",headers:{...s,"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Q1(r))},this.#n())));return i.ok?{ok:!0}:{ok:!1,status:i.status,reason:await eP(i)}}catch{return{ok:!1,status:0,reason:null}}}};function Q1(t){return t.kind==="steer"?{message:t.message}:t.kind==="answer"?{question_id:t.questionId,answer:t.answer}:{force:t.force}}async function eP(t){try{let n=(await t.json())?.reason;return typeof n=="string"?n:null}catch{return null}}var Mc=class{#e;#t=Object.freeze([]);constructor(e){this.#e=e}get tabs(){return this.#t}load(){this.#t=Object.freeze(tP(this.#e.read()))}has(e){return this.#t.some(n=>n.threadId===e)}open(e,n){return this.has(e)?!1:(this.#n([...this.#t,Oc(e,n)]),!0)}close(e){return this.has(e)?(this.#n(this.#t.filter(n=>n.threadId!==e)),!0):!1}retitle(e,n){return this.#t.some(r=>r.threadId===e&&r.title!==n)?(this.#n(this.#t.map(r=>r.threadId===e?Oc(e,n):r)),!0):!1}replace(e,n,r){return this.has(e)?(this.#n(this.#t.map(o=>o.threadId===e?Oc(n,r):o)),!0):!1}neighbour(e){let n=this.#t.findIndex(r=>r.threadId===e);return n===-1?null:(this.#t[n+1]??this.#t[n-1])?.threadId??null}untitled(e){return this.#t.filter(n=>n.title===""&&n.threadId!==e).map(n=>n.threadId)}#n(e){this.#t=Object.freeze(e),this.#e.write(JSON.stringify(e))}};function Oc(t,e){return Object.freeze({threadId:t,title:e})}function tP(t){let e;try{e=JSON.parse(t??"[]")}catch{return[]}if(!Array.isArray(e))return[];let n=[];for(let r of e){if(typeof r!="object"||r===null)continue;let{threadId:o,title:i}=r;typeof o=="string"&&o!==""&&typeof i=="string"&&!n.some(s=>s.threadId===o)&&n.push(Oc(o,i))}return n}var nP=["data-attachments-url","data-attachment-accept","data-attachment-max-bytes","data-transcribe-url","data-threads-url","data-threads-cache","data-tools-url","data-skills-url","data-skill-editor-url","data-skill-editor-button","data-routines-url","data-connectors-url","data-connectors-button","data-skills","data-prompt-chips","data-slash-commands","data-theme-toggle","data-strings","data-icon-url"],Sf=["omit","same-origin","include"],rP="New conversation";function eS(t){for(let e of t){let n=typeof e.content=="string"?e.content.split(/\s+/).join(" ").trim():"";if(e.role==="user"&&n!==""){let r=Array.from(n);return r.length<=60?n:`${r.slice(0,59).join("").trimEnd()}\u2026`}}return""}function Tf(t){return Sf.includes(t)}var oP="auto",_f="(max-width: 600px)",iP=320,br=8,tS=`${_t}:collapsed`,nS=`${_t}:theme`,iS=["light","dark","auto"];function sP(t){return t.split(/\s+/).filter(e=>iS.includes(e)).at(-1)}function rS(t,e){return[...t.split(/\s+/).filter(r=>r!==""&&!iS.includes(r)),e].join(" ")}function aP(t,e){try{return(t instanceof ShadowRoot?t:document).querySelector(e)??document.querySelector(e)}catch{return null}}var ho=class extends HTMLElement{agentFactory=wf;headers={};getHeaders=null;trustedOrigins=[];allowImages=!1;formatRelativeTime=null;autoConfirm=!1;askUser=!1;askUserRenderer=null;approvalRenderer=null;approveWithEdits=!1;confirmPredicate=null;getTools=()=>this.#V.defaultTools();getContext=()=>[...iu(this.getPageMap,this.autoInjectPageMap)];routeMap=[];navigate=null;getPageMap=null;autoInjectPageMap=!0;getPlace=null;conversationStore=new Qe;uploadHandler=null;transcribeHandler=null;navigationResult=()=>({navigated:!0,url:window.location.href});skillContext=()=>({});toolSummaries={};formatToolPayload=null;strings={};get uiStrings(){return this.#t}get colorScheme(){return this.#bt()}get locale(){let e=this;for(;e!==null;){let n=e.closest("[lang]");if(n!==null)return n.lang||navigator.language;let r=e.getRootNode();e=r instanceof ShadowRoot?r.host:null}return navigator.language}tokenValues(e){let n=getComputedStyle(this),r=document.createElement("span");this.#a.append(r);let o={};for(let i of e){let s=n.getPropertyValue(i).trim();s!==""&&(CSS.supports("color",s)?(r.style.color=`var(${i})`,o[i]=getComputedStyle(r).color):o[i]=s)}return r.remove(),o}resolvePageTarget=e=>au(e);#e=new Set;#t=Ee;#n=new Vl({card:e=>this.#w.card(e),strings:()=>this.#t,follow:()=>this.#w.follow(),controls:()=>Nc.from(this.getAttribute("data-threads-url"),e=>this.#ve(e),()=>this.#Le()),threadId:()=>this.#f.threadId});#r=new Fl({element:this,transcript:()=>this.#g,strings:()=>this.#t,activeThread:()=>this.#f.threadId,open:e=>this.#f.switchThread(e).catch(()=>{})});#o=[];#i=new Ec({ensureGroup:()=>this.#w.ensureGroup(),afterTranscriptGrew:()=>this.#w.afterGrew(),appendNotice:(e,n,r)=>this.#w.appendNotice(e,n,r),strings:()=>this.#t});#s=new rc({element:this,strings:()=>this.#t,retry:()=>{this.retryLastTurn()},retryable:()=>this.#ie===null||this.#ie.request!==null,threadId:()=>this.#f.threadId,follow:()=>this.#w.follow()});#a;#l=null;#c=[];#d=new Gl;#p=document.createElement("button");#h;#g=document.createElement("div");#u;#m;#v;#b;#x;#y;#E;#k;#f;#_;#A;#z;#$;#U;#C;#I;#R=document.createElement("span");#M=document.createElement("div");#ke=document.createElement("button");#q=document.createElement("div");#B=null;#H=0;#Y=0;#ye="right";#F=null;#Ae=!1;#K=new Map;#he=new Set;#we;#w;#S;#N;#ne=document.createElement("span");#j;#T;#J=!1;#He=!1;#Fe=null;#pe=null;#qe=null;#se=[];#Q=[];#fe=document.createElement("div");#re=null;#Ge="";#ae=()=>{this.#Be()&&this.#T.restoreLauncherPosition()};#Re=()=>{this.#Be()&&this.#T.settleLauncherPosition()};#Be(){return this.#T.publishVisualViewport(),this.#te(),!this.#T.dragging()&&this.#Ee()}#Ee(){return this.getClientRects().length>0}#Ye(){this.#Ee()&&this.#T.restoreLauncherPosition()}#Ie;#le;#P=!1;#Ce=null;#xe=null;#me=new kc({threadId:()=>{let e=this.#f.threadId;return this.conversationStore.isUnsent?.(e)===!0?null:e},runs:()=>this.#nt(),idle:()=>!this.#rt()&&this.#ge===null,join:e=>this.#bn(e)});#it=!1;#ce=new AbortController;#st=!1;#at=null;#Ne={};#Ot={};#lt=null;#de=null;#Te={};#oe=!1;#O=null;#ie=null;#Ke=null;#ge=null;#Xe=null;#Oe=[];#ct=new Map;#ee={threadId:"",title:""};#dt=new Nl;#_e=new Ml;#V=new il({element:this,routeMap:()=>this.routeMap,navigate:()=>this.navigate,getPageMap:()=>this.getPageMap,pageWithheld:()=>this.#_e.withheld,resolvePageTarget:e=>this.resolvePageTarget(e),getTools:()=>this.getTools(),askUser:()=>this.askUser,askUserRenderer:()=>this.askUserRenderer,decision:this.#dt,setAsking:(e,n)=>this.#w.setAsking(e,n),ensureGroup:()=>this.#w.ensureGroup(),strings:()=>this.#t,hidePending:()=>this.#w.hidePending(),updateEmptyState:()=>this.#w.updateEmptyState(),follow:()=>this.#w.follow(),request:e=>this.request(e)});#Mt=new fc({openBubble:()=>this.appendMessage(ct.ASSISTANT,""),allowImages:()=>this.allowImages,follow:()=>this.#w.follow()});#Pt=new Ir(this);#L=new Cc({id:()=>this.id,endpoint:()=>this.endpoint});#D=new Mc({read:()=>sessionStorage.getItem(this.#De(this.userKey)),write:e=>An(this.#De(this.userKey),e,this.#Lt)});#Lt={reported:!1};#ut=null;#je=!1;#Z;#Me;#Pe;#Se;#ue;constructor(){super(),this.#a=this.attachShadow({mode:"open"}),this.#u=document.createElement("div"),this.#m=document.createElement("div"),this.#v=document.createElement("textarea"),this.#b=document.createElement("button"),this.#x=document.createElement("span"),this.#_=document.createElement("div"),this.#A=document.createElement("button"),this.#z=document.createElement("input"),this.#$=document.createElement("div"),this.#Ie=document.createElement("span"),this.#U=document.createElement("button"),this.#C=document.createElement("button"),this.#I=document.createElement("span"),this.#we=document.createElement("div"),this.#w=new yc({element:this,messages:this.#m,emptyWrap:this.#we,changed:()=>this.#mt(),strings:()=>this.#t,allowImages:()=>this.allowImages,resolveTool:e=>this.#V.resolve(e),toolSummaries:()=>this.toolSummaries,serverSummary:e=>this.#V.summary(e),serverSummaryTemplate:e=>this.#V.summaryTemplate(e),argumentDisplays:e=>this.#V.argumentDisplays(e),toolDisplay:()=>this.toolDisplay,toolGroupDisplay:()=>this.toolGroupDisplay,formatToolPayload:e=>this.formatToolPayload?.(e)??null}),this.#S=new hl({element:this,transcript:this.#w,tools:this.#V,decision:this.#dt,strings:()=>this.#t,announce:e=>this.#d.announce(e),autoConfirm:()=>this.autoConfirm,confirmPredicate:()=>this.confirmPredicate,navigate:()=>this.navigate,approveWithEdits:()=>this.approveWithEdits,approvalRenderer:()=>this.approvalRenderer,alwaysAllow:()=>{let e=this.#ft();return e===null?null:(n,r)=>this.#ue.alwaysAllow(e,n,r)},getContext:()=>this.#yn(),conversationStore:()=>this.conversationStore,threadId:()=>this.#f.threadId,tenure:()=>this.#Ne,conversation:()=>this.#Ot}),this.#N=new Rc({element:this,transcript:this.#w,stream:this.#Mt,actions:this.#s,activities:this.#i,subagents:this.#n,childSessions:this.#r,announcer:this.#d,strings:()=>this.#t,running:()=>this.#oe,setRunning:e=>this.#be(e),appendMessage:(e,n)=>this.appendMessage(e,n),noteUnread:e=>this.#kn(e),runSettled:e=>{this.#he.delete(e)&&this.conversationStore.markRead?.(e)},newChat:()=>this.newChat(),showUsage:()=>gr(this,"show-usage"),skillsChanged:()=>{this.#Z.fetch(),this.#Pe.refresh()},redraw:e=>{this.#tt();for(let n of e)this.#f.replay(n);this.#w.ensureGroup(),this.#w.showPending()},park:(e,n)=>{this.#Q.push({content:e,attachments:n}),this.#We()}}),this.#T=new $l({element:this,launcher:this.#C,root:this.#a,connected:()=>this.#P,collapsed:()=>this.collapsed,collapsible:()=>this.#G().collapseTo!==null,strings:()=>this.#t,readPreference:e=>this.#L.readPreference(e),writePreference:(e,n)=>this.#L.writePreference(e,n),clearPreference:e=>this.#L.clearPreference(e),announceSurfaceChange:(e,n)=>this.#fn(e,n)}),this.#h=new Tl({element:this,root:this.#a,messages:this.#m,messagesWrap:this.#g,input:this.#v,strings:()=>this.#t,autoGrow:()=>Tn(this.#v),quote:e=>this.quote(e)}),this.#j=new bl({element:this,chat:this.#u,slot:this.#$,fileInput:this.#z,button:this.#A,strings:()=>this.#t,uploadHandler:()=>this.uploadHandler,headersFor:e=>this.#ve(e),credentialsOption:()=>this.#pt()}),this.#le=new wl({element:this,slot:this.#Ie,input:this.#v,strings:()=>this.#t,transcribeHandler:()=>this.transcribeHandler,headersFor:e=>this.#ve(e),credentialsOption:()=>this.#pt(),onInput:()=>this.#_t()}),this.registerActivityRenderer({type:kd,render:e=>{let n=lP(e);return n===null?null:no("\u{1F5DC}",F(this.#t.historyCompacted,{count:n}),"compaction")}}),this.registerActivityRenderer({type:wd,render:e=>Si(e,this.#t,n=>{this.sendMessage(n)})});for(let e of $_(()=>this.#t))this.registerActivityRenderer(e);this.#y=new El(e=>this.#Z.apply(e)),this.#Z=new qi({element:this,menu:this.#y,input:this.#v,hint:this.#_,strings:()=>this.#t,context:()=>this.skillContext(),flag:e=>gr(this,e),readJsonAttribute:e=>Ef(this,e),request:e=>this.request(e),send:e=>{this.sendMessage(e)},submit:()=>{this.#Nt()},autoGrow:()=>Tn(this.#v)}),this.#Me=new Jl(()=>this.#t.backToConversation,()=>{this.#Se.isOpen?this.#Se.back():this.#ue.isOpen?this.#ue.back():this.#Pe.back()}),this.#Pe=new Ql({view:this.#Me,strings:()=>this.#t,onDraft:()=>{this.closeSkillEditor(),this.sendMessage("/create-skill")},onChanged:()=>{this.#Z.fetch()},onClose:()=>this.closeSkillEditor()}),this.#Se=new Yl({view:this.#Me,element:this,strings:()=>this.#t,fromConversation:()=>this.routineSeed(),onOpenThread:e=>{this.closeRoutines(),this.switchThread(e).catch(()=>{})},onClose:()=>this.closeRoutines()}),this.#ue=new Vi({view:this.#Me,strings:()=>this.#t,request:(e,n)=>this.request(e,n),presets:()=>this.getAttribute("data-connector-presets"),onClose:()=>this.closeConnectors()}),this.addEventListener(bo,e=>{e.detail.name===Hm&&this.#ue.refresh()}),this.#E=new Cl({onSelect:e=>{this.#f.switchThread(e).catch(()=>{})},onNew:()=>{this.newChat(),this.#f.refreshDrawer()},onRename:(e,n)=>{this.#an(e,n),this.#ct.set(e,n),this.#Rt(),this.#f.renameThread(e,n)},onDelete:e=>{this.#sn(e)}}),this.#k=new ai((e,n)=>{this.#f.continueRun(e,n).catch(r=>{console.warn("<ag-ui-chat>: continuing a run failed",r)})}),this.#f=new Il({element:this,drawer:this.#E,checkpoints:this.#k,transcript:this.#w,actions:this.#s,activities:this.#i,tools:this.#V,childSessions:this.#r,input:this.#v,hint:this.#_,strings:()=>this.#t,conversationStore:()=>this.conversationStore,formatRelativeTime:()=>this.formatRelativeTime,navigationResult:()=>this.navigationResult,headersFor:e=>this.#ve(e),requestCredentials:()=>this.#Le(),retryUnauthorized:()=>this.retryUnauthorized,appendMessage:(e,n)=>this.appendMessage(e,n),announceTurn:e=>this.#hn(e,[]),recordTurn:e=>this.#dn(e),autoGrow:()=>Tn(this.#v),continuationEnded:()=>this.#Ct(),client:()=>this.#de,ensureClient:()=>this.#Ue(),buildClient:e=>(this.#ie=null,this.#pn(e)),releaseClient:()=>{this.#de=null},running:()=>this.#oe||this.#O!==null,holdRun:e=>{let n={};return this.#O=n,this.#Ke=e===null?null:{hold:n,restored:e},{release:()=>this.#It(n)}},cancelRun:()=>this.#ze(),stopRun:()=>this.#St(),runningOnServer:e=>this.#nt()?.probe(e)?.then(r=>(r?.status==="waiting"&&this.#me.ran(e,r.runId),r?.status==="running"))??null,reattach:()=>{let e=this.#Ue();if(e.canReattach){let n=this.#O!==this.#Ke?.hold;this.#be(!0);let r=e.reattach();this.#ge=n?r:null}},answerParked:e=>{let n=this.#O!==this.#Ke?.hold;this.#be(!0);let r=this.#Ue().answerParked(e);this.#ge=n?r:null},resetState:()=>this.#et(),setRunning:e=>this.#be(e),threadChanged:(e,n)=>this.#en(e,n),threadsListed:e=>{this.#Nn(e),this.#Qt(e),this.#r.listed(e)},listedStatus:e=>this.#r.status(e),threadDeleted:e=>{this.#Jt([e]),this.#r.deleted(e)}})}static get observedAttributes(){return["title-text","placement","collapse-to","anchor","anchor-side","maximized","data-side","data-small-viewport","data-threads-search","data-thread-status","data-poll-runs","credentials","user-key","user-name","data-tool-group-display","data-collapse-icon","theme",...nP]}attributeChangedCallback(e,n,r){if(e==="credentials"){r!==null&&!Tf(r)&&console.error(`<ag-ui-chat>: credentials="${r}" is not a fetch credentials mode (${Sf.join(" / ")}) \u2014 it is being ignored, so requests use the browser default and cross-origin cookies will not be sent.`);return}if(e==="data-tool-group-display"){this.#w.refreshStepGroups();return}if(e==="data-thread-status"||e==="data-poll-runs"){this.#Ut();return}if(e==="data-threads-search"){let o=this.getAttribute("data-threads-search");this.#E.setSearchMode(o==="always"||o==="never"?o:"auto");return}if(e==="anchor"){this.#Ae=!1,this.#te();return}if(e==="maximized"){this.#Tn(r!==null);return}if(e==="data-collapse-icon"){this.#Qe();return}if(e==="theme"){this.#U.isConnected&&this.#yt(),this.#W(hd,{scheme:this.colorScheme});return}if(e==="anchor-side"||e==="data-side"||e==="data-small-viewport"){this.#Qe(),this.#te();return}if(e==="placement"||e==="collapse-to"){this.#vt(),this.#T.releaseOwnedAxes(),e==="placement"&&this.#T.switchPlacement(n),this.#T.releaseLauncherPosition(),this.#G().collapseTo===null&&this.collapsed&&this.setCollapsed(!1),this.#Bt(),this.#Qe(),e==="collapse-to"&&(this.#xt(),this.#wt(this.#G().collapseTo==="bar"?this.#M:null)),this.#te(),requestAnimationFrame(()=>this.#T.syncResizeAnchor());return}if(e==="title-text"){this.#nn();return}if(e==="user-name"){this.#Dt();return}if(e==="user-key"){this.#P&&(n??"")!==(r??"")&&this.#qt(n??"",r??"");return}if(e==="data-threads-url"){this.#P&&n!==r&&console.warn('<ag-ui-chat>: "data-threads-url" was changed after the element connected. The next run replay and cancel go to the new URL, but the thread list and its store keep the one read while connecting. To move them too, remove and re-insert the element.');return}n===r||!this.#P||console.warn(`<ag-ui-chat>: "${e}" was changed after the element connected, and is read only while connecting \u2014 this assignment has no effect. Set it before the element enters the DOM (in the markup, or on the element before appending it); frameworks that patch attributes after mount should bind it at creation. To apply a new value now, remove and re-insert the element.`)}registerTool(e){this.#V.register(e)}get sharedState(){return this.#zt()?.state??this.#Te}set sharedState(e){this.#Te={...e},this.#zt()?.setState(this.#Te)}#zt(){return this.#f.continuation??this.#de}registerPageState(e){this.#V.registerPageState(e)}registerContext(e){let n={read:e};return this.#o=[...this.#o,n],()=>{this.#o=this.#o.filter(r=>r!==n)}}get endpoint(){return this.getAttribute("endpoint")??""}set endpoint(e){this.setAttribute("endpoint",e)}get userKey(){return this.getAttribute("user-key")??""}set userKey(e){this.setAttribute("user-key",e)}get userName(){return this.getAttribute("user-name")??""}set userName(e){this.setAttribute("user-name",e)}#Dt(){let e=this.userName.trim();this.#ne.textContent=e===""?this.#t.greetingNoName:F(this.#t.greeting,{name:e})}get credentials(){let e=this.getAttribute("credentials");return e!==null&&Tf(e)?e:null}set credentials(e){if(e===null){this.removeAttribute("credentials");return}if(!Tf(e))throw new TypeError(`<ag-ui-chat>: credentials must be one of ${Sf.map(n=>`"${n}"`).join(", ")} (got ${JSON.stringify(e)}).`);this.setAttribute("credentials",e)}#ht(){return st(this.getHeaders?.(),e=>({...this.headers,...e}))}#ve(e){return st(this.#ht(),n=>(tl(e,Object.keys(n),this.trustedOrigins,this.#e),n))}#mn(){let e=this.#ht();return e instanceof Promise?(e.catch(()=>{}),{...this.headers}):e}#Le(){return this.credentials??void 0}#pt(){let e=this.#Le();return e===void 0?{}:{credentials:e}}request(e,n={}){return at(this.#ve(e),()=>this.#ve(e),r=>{let o=new Headers(r);new Headers(n.headers).forEach((s,a)=>{o.set(a,s)});let i=n.credentials??this.#Le();return fetch(e,{...n,headers:o,...i===void 0?{}:{credentials:i}})},Jr(n)&&this.retryUnauthorized)}get toolDisplay(){let e=this.getAttribute("data-tool-display");return e===Qt.INLINE||e===Qt.MINIMAL||e===Qt.COMPACT||e===Qt.FULL?e:Qt.GROUPED}set toolDisplay(e){this.setAttribute("data-tool-display",e)}get toolGroupDisplay(){let e=this.getAttribute("data-tool-group-display");return e===en.INLINE||e===en.MINIMAL||e===en.FULL?e:en.COMPACT}set toolGroupDisplay(e){this.setAttribute("data-tool-group-display",e)}get extraStyles(){return this.#c}set extraStyles(e){this.#c=[...e],this.#l!==null&&(this.#a.adoptedStyleSheets=[this.#l,...this.#c])}connectedCallback(){this.#ce=new AbortController,this.#st&&this.#Et();let e=this.#st?this.#L.conversationNamespace(""):null;if(this.#st=!0,this.#L.claim(),this.#Pt.join(),this.#T.restoreSize(),requestAnimationFrame(()=>{this.#Ye(),this.#T.syncResizeAnchor()}),this.#t=pp({...this.#vn(),...this.strings}),this.getAttribute("data-theme-toggle")!==null){let a=this.#L.readPreference(nS),c=a===null?void 0:sP(a);c!==void 0&&this.setAttribute("theme",rS(this.getAttribute("theme")??"",c))}this.#Sn(),this.#E.setStrings(this.#t),this.#r.relocalize(),this.#k.setStrings(this.#t),this.#G().collapseTo!==null&&this.#xn()&&this.setAttribute("collapsed",""),this.#xt(),this.#Bt();let n=new ResizeObserver(()=>this.#te());n.observe(this.#M),this.#ce.signal.addEventListener("abort",()=>n.disconnect());let r=new ResizeObserver(this.#Re);r.observe(this.#m),this.#ce.signal.addEventListener("abort",()=>r.disconnect()),this.#T.probe.addEventListener("transitionrun",this.#Re,{signal:this.#ce.signal});let o=()=>{requestAnimationFrame(()=>this.#te())};window.addEventListener("pointerup",o,{signal:this.#ce.signal}),window.addEventListener("keyup",o,{signal:this.#ce.signal}),this.#te(),this.collapsed&&this.setMaximized(!1),this.#G().collapseTo==="none"&&this.#W($i,{collapsed:this.collapsed}),this.#Z.init(),this.#y.setManage(this.#gt()===null?null:this.#t.manageSkills,()=>this.#Ve("skills",!1,()=>this.openSkillEditor()));let i=this.#at,s=i!==null&&i!==this.userKey;s&&this.#qt(i,this.userKey),this.#at=this.userKey,this.conversationStore=this.#L.scopeStore(this.#Ft(),this.userKey),e!==null&&e!==this.#L.conversationNamespace("")&&(this.#Ne={}),this.#At(),window.addEventListener("resize",this.#ae),window.visualViewport?.addEventListener("resize",this.#ae),window.visualViewport?.addEventListener("scroll",this.#ae),this.#T.publishVisualViewport(),this.#$t(),this.#j.wire(this.#ce.signal),this.#le.wire(),this.#f.adoptActiveThread(),queueMicrotask(()=>this.#gn()),this.#f.rehydrate(s&&i!==""?"rescope":"restore"),s&&this.#f.refreshDrawer(),this.#P=!0,this.#Zt(),this.#it&&(this.#it=!1,this.newChat())}#gn(){this.#P&&(this.#V.fetchCatalog(),this.#Z.fetch())}async reload(){this.#ze(),this.#et(),this.#be(!1),await Promise.all([this.#V.fetchCatalog(),this.#Z.fetch(),this.#f.rehydrate("restore")])}disconnectedCallback(){this.#P=!1,this.#ce.abort(),window.removeEventListener("resize",this.#ae),window.visualViewport?.removeEventListener("resize",this.#ae),window.visualViewport?.removeEventListener("scroll",this.#ae),this.#L.release(),this.#Pt.leave(),this.#Ht(),this.#ze(),this.#h.detachPageOffer(),this.#j.tray?.dispose(),this.#le.dispose(),this.#w.disposeScroller(),this.#d.dispose(),this.#ue.isOpen&&this.#X()}#vn(){let e=Ef(this,"data-strings");return typeof e=="object"&&e!==null?e:{}}quote(e){this.#h.insert(e)}offerQuoteInPage(e=document.body){return this.#h.offerInPage(e)}#$t(){this.#lt=null;let e=this.getAttribute("data-threads-url");if(e!==null){let n=this.conversationStore,r=new vr(e,()=>this.#ve(e),n,()=>this.#Le(),this.getAttribute("data-threads-cache")!=="false",()=>this.retryUnauthorized);this.#lt={remote:r,inner:n},this.conversationStore=r}this.#Ut()}#Ut(){if(this.#Ht(),!this.isConnected)return;this.hasAttribute("data-poll-runs")&&(this.#xe=this.#me.start());let e=this.getAttribute("data-thread-status"),n=this.conversationStore;e!=="poll"&&e!=="stream"||(this.#Ce=n.watchThreads?.(r=>{this.#Qt(r),this.#r.listed(r),this.#cn(r),this.#me.listed(r),this.#W(Id,{threads:r})},e)??null)}#Ht(){this.#Ce?.(),this.#Ce=null,this.#xe?.(),this.#xe=null}#bn(e){if(e==="waiting"){this.#Et(),this.#f.rehydrate(null);return}let n=this.#Ue();n.canReattach&&(this.#be(!0),n.reattach())}#Ft(){let e=this.#lt;return e!==null&&this.conversationStore===e.remote?e.inner:this.conversationStore}setSkills(e){this.#Z.setClientSkills(e)}openSkillEditor(){let e=this.#gt();e!==null&&(this.#y.close(),this.#X(),this.#u.toggleAttribute("data-panel-view",!0),this.#Pe.open(new Yi(e,(n,r)=>this.request(n,r))))}refreshSkills(){return this.#Z.fetch()}#Ve(e,n,r){if(this.getAttribute("data-editors")!=="external"){r();return}this.#y.close(),this.dispatchEvent(new CustomEvent(Ld,{detail:{editor:e,fromConversation:n},bubbles:!0,composed:!0,cancelable:!0}))}closeSkillEditor(){this.#Pe.isOpen&&(this.#X(),this.#v.focus())}#X(){this.#Pe.reset(),this.#Se.reset(),this.#ue.reset(),this.#Me.close(),this.#u.toggleAttribute("data-panel-view",!1)}openRoutines(){this.#Gt(!1)}makeRoutine(){this.#Gt(!0)}closeRoutines(){this.#Se.isOpen&&(this.#X(),this.#v.focus())}#Gt(e){let n=this.#Je();if(n===null)return;this.#y.close(),this.#X(),this.#u.toggleAttribute("data-panel-view",!0);let r=new Wl(n,(o,i)=>this.request(o,i));e?this.#Se.openFromConversation(r):this.#Se.open(r)}openConnectors(){let e=this.#ft();e!==null&&(this.#y.close(),this.#X(),this.#u.toggleAttribute("data-panel-view",!0),this.#ue.open(e))}closeConnectors(){this.#ue.isOpen&&(this.#X(),this.#v.focus())}#ft(){let e=this.getAttribute("data-connectors-url");return e===null||e===""?null:e}#Je(){let e=this.getAttribute("data-routines-url");return e===null||e===""?null:e}#mt(){this.#Je()!==null&&this.#Fe?.offer(this.routineSeed()!==null)}routineSeed(){let e=this.#de?.messages??this.#f.restored,n=e.flatMap(r=>r.role==="user"&&typeof r.content=="string"&&r.content.trim()?[r.content.trim()]:[]);return n.length===0?null:{prompt:n.join(`

`),name:eS(e)}}#gt(){let e=this.getAttribute("data-skill-editor-url");return e===null||e===""?null:e}get collapsed(){return this.hasAttribute("collapsed")}set collapsed(e){this.setCollapsed(e)}refreshPlace(){this.isConnected&&this.#_e.update(this.getPlace===null?ix(this.routeMap,window.location.pathname):this.getPlace())}#yn(){let e=[...this.getContext(),...this.#o.flatMap(r=>r.read())];return[...this.#_e.withheld?e.filter(r=>r.description!==Ui):e,...this.#_e.context()]}setCollapsed(e,n={}){e&&this.#G().collapseTo===null||(e&&this.setMaximized(!1),n.announce===!0&&e&&!this.collapsed&&this.#fn(this.#t.chatMinimised,null),e||(this.refreshPlace(),this.#Ye()),e?this.setAttribute("collapsed",""):(this.#wt(),this.removeAttribute("collapsed")),this.#te(),this.#L.writeSession(tS,e?"1":"0"),this.#Ze(this.#Xt()),this.#W($i,{collapsed:e}))}get unread(){let e=0;for(let n of this.#K.values())e+=n;return e}get threadId(){let e=this.#f.threadId;return e===""?null:e}get threadTitle(){return this.#ee.title}get running(){return this.#oe}get detachRuns(){return gr(this,"data-detach-runs")}set detachRuns(e){this.toggleAttribute("data-detach-runs",e)}get retryUnauthorized(){return gr(this,"data-retry-unauthorized")}set retryUnauthorized(e){this.toggleAttribute("data-retry-unauthorized",e)}get barHeight(){return this.#H}get dockWidth(){return this.#Y}get anchor(){return this.#F}set anchor(e){this.#F=e,this.#Ae=!1,this.#te()}#G(){return ui(this.getAttribute("placement"),this.getAttribute("collapse-to"))}#Bt(){let e=this.#G().collapseTo;e===null?this.removeAttribute("data-collapsed-to"):this.setAttribute("data-collapsed-to",e)}#wn(){let e=this.getAttribute("placement");return e!=="sidebar"&&e!=="side"||!this.#Ee()||getComputedStyle(this).position==="static"?0:this.collapsed?this.#G().collapseTo==="rail"?this.#C.offsetWidth:0:this.getAttribute("data-small-viewport")!=="off"&&window.matchMedia(_f).matches?0:this.#u.offsetWidth}#En(){if(this.#T.dragging())return;let e=this.#wn(),n=this.getAttribute("data-side")==="left"?"left":"right";e===this.#Y&&(e===0||n===this.#ye)||(this.#Y=e,this.#ye=n,this.#W(dd,{width:e,side:n}))}#te(){if(!this.isConnected)return;let e=this.#Ee()?this.#T.syncDock(this.#M,this.#jt()):0;this.#En(),e!==this.#H&&(this.#H=e,this.#W(cd,{height:e}))}#jt(){if(this.#G().collapseTo!=="none")return null;let e=this.getAttribute("anchor")??"";if(this.#F===null&&e==="")return null;let n=this.#F??aP(this.getRootNode(),e);return n?.isConnected===!0?n:(this.#Ae||(this.#Ae=!0,console.warn(`<ag-ui-chat>: the anchor ${this.#F===null?`"${e}"`:"element"} is not in the document, so the panel opens from its placement's own corner.`)),null)}#xn(){let e=this.#L.readScopedItem(tS);return e!==null?e==="1":this.#G().startsCollapsed&&!this.hasAttribute("data-start-open")}describeSurface(){return this.#T.describeSurface()}moveTo(e,n={}){return this.#T.moveTo(e,n)}resetSize(){this.#T.resetSize(),this.#te()}get maximized(){return this.#J}set maximized(e){this.setMaximized(e)}setMaximized(e){e?this.setAttribute("maximized",""):this.removeAttribute("maximized")}toggleMaximized(){this.setMaximized(!this.#J)}#Vt(){return this.#G().maximizes!==null&&!window.matchMedia(_f).matches}#Tn(e){let n=e&&this.#Vt()&&!this.collapsed;if(e&&!n){this.removeAttribute("maximized");return}n!==this.#J&&(this.#J=n,this.#P&&(n?this.#T.enterMaximized():this.#T.leaveMaximized(),this.#te()),this.#Wt(),this.#Zt())}#Zt(){!this.#P||this.#J===this.#He||(this.#He=this.#J,this.#W(ld,{maximized:this.#J}))}#vt(){let e=this.#Vt();e||this.setMaximized(!1);let n=this.#pe;n!==null&&(e?n.button.isConnected||n.before.before(n.button):n.button.remove(),this.#Fe?.fit())}#Wt(){let e=this.#pe?.button;if(e===void 0)return;let n=this.#J?this.#t.restore:this.#t.maximize;e.title=n,e.setAttribute("aria-label",n),oS(e,this.#J?gm:Fi)}#Qe(){let e=this.#qe;if(e===null)return;let n=AT(this.getAttribute("data-collapse-icon"),this.getAttribute("placement"),this.getAttribute("data-side"));oS(e,n)}toggleCollapsed(){this.setCollapsed(!this.collapsed)}toggleTheme(){let e=this.getAttribute("theme")??"",n=this.#bt()==="dark"?"light":"dark";this.setAttribute("theme",rS(e,n)),this.#L.writePreference(nS,n)}#qt(e,n){this.#at=n;let r=this.#P,o=this.#L.conversationNamespace(e),i=this.#L.conversationNamespace(n);if(e===""){Qe.adopt(o,i),this.#In(e,n),r&&(this.#Yt(i),this.#Z.fetch());return}this.#Ne={},Qe.purge(o),sessionStorage.removeItem(this.#De(e)),this.#At(),r&&this.#Yt(i),this.#S.forgetWaivers(),this.#ze(),this.#et(),this.#Te={},this.#v.value="",this.#_t(),this.#be(!1),this.#Jt([...this.#K.keys()],!0),this.#Z.forget(),this.#X(),r&&(this.#le.dispose(),this.#le.wire(),this.#f.adoptActiveThread(),this.#f.rehydrate("rescope"),this.#f.refreshDrawer(),this.#Z.fetch())}#Yt(e){let n=this.#L.rescopeStore(this.#Ft(),e);n!==null&&(this.conversationStore=n,this.#$t())}#bt(){let e=(this.getAttribute("theme")??"").split(/\s+/);if(e.includes("dark"))return"dark";if(e.includes("light"))return"light";let n=getComputedStyle(this).colorScheme.split(/\s+/),r=n.includes("dark");return r!==n.includes("light")?r?"dark":"light":(r||e.includes("auto"))&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}#yt(){let e=this.#bt()==="dark";this.#U.replaceChildren(ro("theme","theme-icon",e?mm:fm,null))}openThreads(e={}){this.#X();let n=this.#G().collapseTo,r=e.anchor??this.#jt(),o=this.getAttribute("placement")!=="embedded";this.collapsed&&n==="bar"?this.#M.append(this.#E.element):this.collapsed&&n==="none"&&r!==null&&o?(this.#B=r,this.#q.append(this.#E.element),this.#Kt()):(this.collapsed&&n==="none"&&console.warn(o?'<ag-ui-chat>: openThreads() under collapse-to="none" needs an anchor to open beside; pass openThreads({ anchor }) or set the anchor attribute.':'<ag-ui-chat>: openThreads() under placement="embedded" and collapse-to="none" has no popover: the collapsed chat is not drawn. Expand it first.'),this.#wt()),this.#f.openThreads()}#Kt(){let e=this.#B;if(e===null||this.#E.element.parentNode!==this.#q)return;let n=e.getBoundingClientRect(),r=document.documentElement.clientWidth,o=document.documentElement.clientHeight,i=n.top+n.height/2<o/2,s=Math.min(iP,r-2*br),a=Math.min(Math.max(br,r-n.right),r-br-s),c=(i?o-n.bottom:n.top)-2*br;this.style.setProperty("--_threads-top",i?`${n.bottom+br}px`:"auto"),this.style.setProperty("--_threads-bottom",i?"auto":`${o-n.top+br}px`),this.style.setProperty("--_threads-right",`${Math.max(br,a)}px`),this.style.setProperty("--_threads-room",`${Math.max(0,c)}px`)}#wt(e=null){let n=this.#E.element.parentNode;if(n!==e&&(n===this.#M||n===this.#q)){this.#E.close(),this.#u.insertBefore(this.#E.element,this.#k.element),this.#B=null;for(let r of["top","bottom","right","room"])this.style.removeProperty(`--_threads-${r}`)}}openCheckpoints(){this.#X(),this.#f.openCheckpoints()}closeThreads(){this.#E.close()}closeCheckpoints(){this.#k.close()}switchThread(e){return this.#P?this.#f.switchThread(e):Promise.resolve()}deleteThread(e){this.#P&&this.#sn(e)}get tabs(){return this.#D.tabs}openTab(e,n){if(!this.#P)return;let r=n??this.#in(e),o=!1;if(!this.#je){this.#je=!0;let i=this.#f.threadId;o=this.#D.open(i,this.#in(i))}o=this.#D.open(e,r)||o,o&&(this.#$e("open"),r===""&&this.#ln())}closeTab(e){if(!this.#P)return;let n=this.#D.neighbour(e);if(this.#D.close(e)&&(this.#$e("close"),e===this.#f.threadId)){if(n===null){this.newChat();return}this.switchThread(n).catch(()=>{})}}toggleCheckpoints(){if(this.#k.open_){this.#k.close();return}this.openCheckpoints()}newChat(){if(!this.#P){this.#it=!0;return}this.#ze(),this.#X();let e=this.#f.threadId;this.#ut=this.conversationStore.isUnsent?.(e)===!0?e:null,this.#f.reapUnsent(),this.#et(),this.#f.startThread(),this.#be(!1),this.#en(this.#f.threadId,"new"),this.collapsed||this.#v.focus({preventScroll:!0})}#et(){this.#Et(),this.#se.length=0,this.#re=null}#Et(){this.#de=null,this.#ie=null,this.#N.detach(),this.#Ot={},this.#tt(),this.#f.forgetRestored()}#tt(){this.#Mt.end(),this.#w.releaseTurn(),this.#n.clear(),this.#w.forgetCards(),this.#i.clearBlocks(),this.#s.forget(),this.#j.tray?.clear(),this.removeAttribute("data-composer-settling"),this.removeAttribute("data-restoring"),this.#w.empty()}async retryLastTurn(){if(this.#rt())return!1;let e={};this.#O=e;try{let n=this.#Ue(),r=this.#ie;if(r!==null)return await this.#_n(n,r.request,e);let o=n.truncateToLastUser();if(o===null||this.#O!==e)return!1;this.#tt();for(let i of o)if(this.#f.replay(i),this.#O!==e)return!1;return await n.resume(),!0}finally{this.#It(e)}}async#_n(e,n,r){if(n===null)return!1;let{message:o}=n,i=o===void 0?[]:[{id:o.id,role:"user",content:o.content}];this.#tt();for(let s of[...e.messages,...i])if(this.#f.replay(s),this.#O!==r)return!1;return await this.#un(e,n),!0}appendMessage(e,n){return this.#w.append(e,n)}#Sn(){let{signal:e}=this.#ce;this.#u.className="chat",this.#u.setAttribute("part","panel");let n=this.#tn(),r=this.getAttribute("data-theme-toggle")!==null,{header:o,checkpoints:i,maximize:s,collapse:a,overflow:c}=ST({host:this,title:this.#x,titleText:n,iconUrl:this.getAttribute("data-icon-url"),strings:this.#t,withCheckpoints:this.#f.runs()!==null,themeToggle:r?this.#U:null,signal:e,onSkills:this.#gt()===null||!this.hasAttribute("data-skill-editor-button")?null:()=>this.#Ve("skills",!1,()=>this.openSkillEditor()),onRoutines:this.#Je()===null?null:()=>this.#Ve("routines",!1,()=>this.openRoutines()),onMakeRoutine:this.#Je()===null?null:()=>this.#Ve("routines",!0,()=>this.makeRoutine()),onConnectors:this.#ft()===null?null:()=>this.#Ve("connectors",!1,()=>this.openConnectors()),connectorsButton:this.hasAttribute("data-connectors-button"),onHistory:()=>this.openThreads(),onCheckpoints:()=>this.toggleCheckpoints(),onNewChat:()=>this.newChat(),onCollapse:()=>this.toggleCollapsed(),onMaximize:()=>this.toggleMaximized(),onToggleTheme:()=>this.toggleTheme()});r&&(this.#yt(),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>this.#yt(),{signal:e})),this.#T.enablePanelDrag(o),this.#Fe=c,this.#mt(),this.#pe={button:s,before:a},this.#qe=a,this.#Qe(),this.#vt(),this.#Wt(),window.matchMedia(_f).addEventListener("change",()=>this.#vt(),{signal:e}),A_({messages:this.#m,jumpButton:this.#p,emptyWrap:this.#we,greetingText:this.#ne,starters:I_(this,this.#t,m=>{this.sendMessage(m)}),strings:this.#t}),this.#Dt(),this.#h.mount(e),this.#w.mountScroller(this.#p,e),this.#d.mount(),this.#m.append(this.#we),this.#w.updateEmptyState();let l=XE({input:this.#v,send:this.#b,attachButton:this.#A,fileInput:this.#z,voiceSlot:this.#Ie,place:this.#_e.element,hint:this.#_,queuedRow:this.#fe,attachSlot:this.#$,strings:this.#t,signal:e,onKeydown:m=>this.#An(m),onInput:()=>this.#_t(),onSend:()=>{if(this.#oe){this.#St();return}this.#Nt()},onFilesPicked:()=>this.#j.onFilesPicked()});this.#_e.mount(e,this.#t),this.#v.addEventListener("focus",()=>this.refreshPlace(),{signal:e}),window.addEventListener("popstate",()=>this.refreshPlace(),{signal:e}),window.addEventListener("hashchange",()=>this.refreshPlace(),{signal:e}),window.navigation?.addEventListener("currententrychange",()=>this.refreshPlace(),{signal:e}),this.refreshPlace();let d=document.createElement("slot");d.name="above-composer";let u=document.createElement("slot");u.name="footer",this.#g.className="messages-wrap",this.#g.replaceChildren(this.#m,this.#p,this.#h.button),this.#X(),this.#u.replaceChildren(o,c.menu,this.#r.breadcrumb,this.#Me.element,this.#g,this.#y.palette,this.#y.chips,this.#_,this.#fe,this.#$,d,l,u,this.#E.element,this.#k.element),this.#u.addEventListener("pointerdown",m=>{if(!this.#k.open_)return;let f=m.composedPath();f.includes(this.#k.element)||f.includes(i)||this.#k.close()},{signal:e}),kT({launcher:this.#C,badge:this.#I,railLabel:this.#R,bar:this.#M,barHistory:this.#ke,barPlace:this.#_e.barElement,titleText:n,iconUrl:IT(this),strings:this.#t,signal:e,onOpen:()=>this.setCollapsed(this.#G().collapseTo==="bar"&&!this.collapsed),onHistory:()=>{this.#E.isOpen()?this.#E.close():this.openThreads()}}),document.addEventListener("pointerdown",m=>{let f=this.#E.element.parentNode;if(!this.#E.isOpen()||f!==this.#M&&f!==this.#q)return;let p=m.composedPath(),v=f===this.#M?[f]:[f,this.#B];p.some(A=>v.includes(A))||this.#E.close()},{signal:e}),window.addEventListener("resize",()=>this.#Kt(),{signal:e}),this.#T.enableLauncherDrag(e),this.#T.mountResizeGrips(this.#u),this.#l=TT(this.#a,this.#c,tm);let h=this.#T.probe;h.className="viewport-probe",h.setAttribute("aria-hidden","true"),h.style.borderRadius="var(--_viewport-inset-top) var(--_viewport-inset-right) var(--_viewport-inset-bottom) var(--_viewport-inset-left)",h.style.transition="border-radius 1ms",this.#q.className="threads-popover",this.#a.replaceChildren(h,this.#d.region,this.#u,this.#M,this.#q)}#xt(){this.#C.setAttribute("aria-expanded",String(!this.collapsed));let e=this.unread;this.#I.textContent=e>9?"9+":String(e),this.#I.hidden=e===0||!this.collapsed||!RT(this);let n=!this.collapsed&&this.#G().collapseTo==="bar"?this.#t.collapse:this.#I.hidden?this.#t.expand:F(this.#t.expandUnread,{count:e});this.#C.setAttribute("aria-label",n),this.#C.title=n}#W(e,n){this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}#Ze(e){this.#xt(),this.#W(ud,{unread:this.unread,threadIds:e})}#kn(e){if(this.#Tt(e)){this.#he.add(e);return}this.#K.set(e,(this.#K.get(e)??0)+1),this.#Ze([e])}#Tt(e){return!this.collapsed&&e===this.#Xe&&e===this.#f.threadId}#Xt(){let e=this.#Xe;return e===null||!this.#Tt(e)||!this.#K.delete(e)?[]:(this.conversationStore.markRead?.(e),[e])}#Jt(e,n=!1){let r=e.filter(o=>this.#K.delete(o));(r.length>0||n)&&this.#Ze(r)}#Qt(e){let n=[];for(let{threadId:r,unread:o}of e)o!==!0||this.#K.has(r)||(this.#Tt(r)?this.conversationStore.markRead?.(r):(this.#K.set(r,1),n.push(r)));n.length>0&&this.#Ze(n)}#_t(){this.#y.onInput(this.#v.value),this.#_.hidden=!0,Tn(this.#v),this.#re=null}#An(e){if(this.#y.onKeydown(e)){e.preventDefault();return}if(e.key==="Escape"&&this.#oe){e.preventDefault(),this.#St();return}if(e.key==="Enter"&&!e.shiftKey){e.preventDefault(),this.#Nt();return}this.#Rn(e)}#Rn(e){let n=e.key==="ArrowUp";if(!n&&e.key!=="ArrowDown"||this.#y.isOpen())return;let r=this.#se;if(r.length===0||(this.#v.value!==this.#Ge&&(this.#re=null),this.#re===null&&(!n||this.#v.value!=="")))return;let o=this.#re===null?0:this.#re+(n?1:-1);o>=r.length||(e.preventDefault(),this.#re=o<0?null:o,this.#v.value=o<0?"":r[o],this.#Ge=this.#v.value,this.#v.setSelectionRange(this.#v.value.length,this.#v.value.length),Tn(this.#v))}#ze(){this.#Q.length=0,this.#We(),this.#dt.abort(),this.#de?.cancel(),this.#ie!==null&&(this.#ie.request=null,this.#s.withdrawRetry()),this.#O=null,this.#ge=null,this.#f.stopContinuation()}#St(){let e=this.#nt();e!==null&&this.#oe&&e.cancel(this.#f.threadId),this.#ze()}#nt(){return this.detachRuns?this.#kt():null}#kt(){let e=this.getAttribute("data-threads-url");return e===null?null:new Sc(e,n=>this.#ve(n),()=>this.#Le(),()=>this.retryUnauthorized)}#en(e,n){let r={threadId:e,previousThreadId:this.#Xe,reason:n};this.#Xe=e,this.#r.shown();let o=this.#Xt();o.length>0&&this.#Ze(o),this.refreshPlace(),this.#Oe=this.#f.restored;let i=this.#rn(),s=this.#Cn(e,n);this.#W(gd,r),s!==null&&this.#$e(s),i&&this.#on(),(n==="switch"||n==="restore"&&this.conversationStore instanceof Qe)&&this.#f.refreshDrawer()}#tn(){let e=this.getAttribute("title-text");return e!==oP?e??this.#t.title:this.#ee.title===""?this.#t.title:this.#ee.title}#nn(){this.#x.textContent=this.#tn(),this.#R.textContent=this.#x.textContent}#rn(){let e=this.#f.threadId,n=this.#ct.get(e)??co(this.#Oe,o=>this.#Z.title(o)),r=this.#ee;return n===r.title&&(e===r.threadId||n==="")?!1:(this.#ee={threadId:e,title:n},this.#nn(),!0)}#on(){this.#W(vd,{...this.#ee}),this.#an(this.#ee.threadId,this.#ee.title)}#De(e){let n=this.#L.conversationNamespace(e);return n===""?Pd:`${Pd}@${n}`}#In(e,n){let r=sessionStorage.getItem(this.#De(e));r!==null&&(An(this.#De(n),r,this.#Lt),sessionStorage.removeItem(this.#De(e)))}#in(e){return e===this.#ee.threadId?this.#ee.title:""}#At(){this.#D.load(),this.#je||=this.#D.tabs.length>0}#$e(e){this.#W(Md,{tabs:this.#D.tabs,reason:e})}#sn(e){this.#D.close(e)&&this.#$e("delete"),this.#f.deleteThread(e)}#Cn(e,n){let r=this.#ee.title,o=n==="new"?this.#ut:null;return this.#ut=null,n==="restore"||n==="rescope"?(this.#At(),this.#je?(this.#D.open(e,r),this.#ln(),n):null):this.#je&&(o!==null&&this.#D.replace(o,e,r)||this.#D.open(e,r))?"open":null}#an(e,n){this.#D.retitle(e,n)&&this.#$e("title")}async#ln(){if(this.#D.untitled(this.#f.threadId).length!==0)try{this.#cn(await this.conversationStore.listThreads())}catch{}}#cn(e){let n=this.#f.threadId,r=!1;for(let{threadId:o,title:i}of e)o!==n&&this.#D.retitle(o,i)&&(r=!0);r&&this.#$e("title")}#Rt(){this.#rn()&&this.#on()}#Nn(e){let n=this.#f.threadId,r=e.find(i=>i.threadId===n);r===void 0||this.#Oe.length===0||[co(this.#Oe),eS(this.#Oe),rP].includes(r.title)||(this.#ct.set(n,r.title),this.#Rt())}#be(e){let n=this.#oe&&!e;this.#oe=e,this.#mt(),e&&(this.#O=null);let r=e?this.#t.stop:this.#t.send;this.#b.title=r,this.#b.setAttribute("aria-label",r),this.#b.dataset.state=e?"running":"idle",this.toggleAttribute("data-running",e),n&&this.#Ct()}#It(e){this.#O===e&&(this.#O=null,this.#Ct())}#rt(){return this.#oe||this.#O!==null||this.#f.continuation!==null}#Ct(){if(this.#oe||this.#ge!==null||this.#f.continuation!==null)return;this.#me.idled();let e=this.#Q.shift();this.#We(),e!==void 0&&this.sendMessage(e.content,e.attachments)}#We(){this.#fe.replaceChildren(),this.#fe.hidden=this.#Q.length===0;for(let[e,n]of this.#Q.entries()){let r=n.content||n.attachments.map(i=>i.name).join(", "),o=document.createElement("button");o.type="button",o.className="queued-chip",o.setAttribute("part","queued-chip"),o.textContent=r,o.title=F(this.#t.removeQueued,{text:r}),o.setAttribute("aria-label",o.title),o.addEventListener("click",()=>{this.#Q.splice(e,1),this.#We()}),this.#fe.appendChild(o)}}#dn(e){e!==""&&this.#se[0]!==e&&this.#se.unshift(e),this.#re=null}async#Nt(){let e=this.#v.value.trim(),n=this.#j.tray?.readyRefs()??[];if(!(e===""&&n.length===0)){if(this.#dn(e),this.#rt()){e!==""&&(this.#Q.push({content:e,attachments:[]}),this.#We(),this.#v.value="",Tn(this.#v));return}this.#v.value="",Tn(this.#v),this.#j.tray?.hasPending()===!0&&this.#w.appendNotice("\u{1F4CE}",F(this.#t.attachmentsStillUploading,{n:this.#j.tray.pendingCount()}),"attachment-pending"),this.#j.tray?.clearReady(),await this.sendMessage(e,n)}}async sendMessage(e,n=[]){return this.#ot({content:e,attachments:n},r=>(this.#ie=null,r.send(e,n)))}run(e){let{message:n}=e;return this.#ot(n===void 0?null:{content:n.content,attachments:[]},r=>this.#un(r,e))}#un(e,n){let r={request:n};return this.#ie=r,e.run(n,()=>{this.#ie===r&&(r.request=null,this.#s.withdrawRetry())})}async#ot(e,n){if(e!==null&&e.content===""&&e.attachments.length===0)return!1;let r=this.#Ke;if(r!==null&&this.#O===r.hold){let i={};this.#O=i,await r.restored;let s=this.#ge;return s!==null?(await Promise.allSettled([s]),this.#ge!==s?!1:(this.#ge=null,this.#ot(e,n))):this.#O!==i?!1:(this.#O=null,this.#ot(e,n))}if(this.#rt())return!1;let o={};this.#O=o;try{if(e!==null&&(this.#w.isEmpty()&&this.setAttribute("data-composer-settling",""),this.#hn(e.content,e.attachments)),this.#O!==o)return!1;let i=this.endpoint!=="";return await this.#On(n),i}finally{this.#It(o)}}#hn(e,n){let r=this.appendMessage(ct.USER,e);n.length>0&&r.appendChild(ml(n)),this.#W(ad,{content:e,attachments:n})}attachFile(e){return this.#j.attach(e)}async#On(e){if(this.endpoint===""){console.error('<ag-ui-chat>: no endpoint is set, so nothing was sent and no request was made. Point the element at your AG-UI mount with the endpoint attribute (endpoint="/agent/"), or assign chat.endpoint before sending.'),this.#w.appendNotice("\u26A0",this.#t.notConnected,"not-connected");return}await e(this.#Ue())}#Ue(){return this.#de===null&&(this.#de=this.#pn({endpoint:this.endpoint,initialMessages:this.#f.restored,follows:[]})),this.#de}#pn(e){let n=this.#f.threadId,r=this.#Ne,o=this.#kt(),i=this.agentFactory({endpoint:e.endpoint,headers:this.#mn(),getHeaders:()=>this.#ht(),retryUnauthorized:()=>this.retryUnauthorized,trustedOrigins:this.trustedOrigins,...this.#pt(),threadId:n,initialMessages:e.initialMessages,initialState:this.#Te,...o===null?{}:{eventsUrl:o.eventsUrl(n)},getEventsUrl:()=>this.#kt()?.eventsUrl(n)});return i.subscribe({onRunStartedEvent:({event:s})=>{this.#me.ran(n,s.runId)}}),new ki({agent:i,handlers:this.#N.forClient(n),getTools:()=>(this.refreshPlace(),this.#V.advertise()),getContext:()=>this.#S.buildContext(),executeTool:s=>this.#S.execute(s),resolveInterrupts:s=>this.#S.resolveInterrupts(s),onPersist:s=>{if(r!==this.#Ne)return;let a=[...e.follows,...s];this.conversationStore.saveMessages(n,a),n===this.#f.threadId&&(this.#Oe=a,this.#Rt()),e.onSaved?.(a)},onStateChanged:s=>{r===this.#Ne&&this.#Mn(s)},connectionLostMessage:this.#t.connectionLost,unfinishedMessage:this.#t.callNotFinished,declinedMessage:this.#t.declinedAction,maxToolRounds:j_(this),detach:()=>this.#nt()!==null})}#Mn(e){this.#Te={...e},this.#W(pd,{state:this.#Te})}#fn(e,n){this.#w.appendNotice("\u2922",e,"surface",n===null?void 0:{label:this.#t.undo,onActivate:n})}enableCharts(e=["tool","activity"]){let n=!this.#i.has(Gi)&&!this.#V.has(pl);e.includes("activity")&&this.registerActivityRenderer({type:Gi,render:r=>{let o=eo(r);return o===null?null:oi(o)},removedNotice:this.#t.chartUndrawable}),e.includes("tool")&&this.registerTool(KE()),n&&this.isConnected&&this.reload()}registerActivityRenderer(e){this.#i.register(e)}get unhandledActivityTypes(){return this.#i.unhandledTypes()}};function oS(t,e){for(let n of t.querySelectorAll("slot"))n.innerHTML=e}function lP(t){let e=t?.removed;return typeof e=="number"?e:null}function cP(){let t=customElements.get(Ln);if(t===void 0)customElements.define(Ln,ho);else if(t!==ho)throw new Error(`<${Ln}> is already defined by another class: a second copy of this package, or another package, is on the page`)}var sS=[["endpoint","endpoint"],["tools_url","data-tools-url"],["threads_url","data-threads-url"],["runs_url","data-runs-url"],["skills_url","data-skills-url"],["skill_editor_url","data-skill-editor-url"],["routines_url","data-routines-url"],["attachments_url","data-attachments-url"],["transcribe_url","data-transcribe-url"]],dP=["omit","same-origin","include"],po=class extends HTMLElement{static observedAttributes=["agent","data-agents-url","data-inbox-url","data-inbox-transport"];headers={};getHeaders=null;#e=[];#t=[];#n=null;#r=null;#o=null;#i=null;#s=null;#a=0;#l=null;#c=null;get agents(){return this.#e}get inbox(){return this.#t}get agent(){return this.#r?.id??null}set agent(e){this.setAttribute("agent",e)}get chat(){return this.#n??this.querySelector(Ln)}set chat(e){this.#n=e,this.#h()}get retryUnauthorized(){return gr(this,"data-retry-unauthorized")}set retryUnauthorized(e){this.toggleAttribute("data-retry-unauthorized",e)}get credentials(){let e=this.getAttribute("credentials");return e!==null&&dP.includes(e)?e:null}connectedCallback(){this.#d(),this.refresh(),this.#u()}disconnectedCallback(){this.#a+=1,this.#m(),this.#d()}attributeChangedCallback(e){e==="agent"?this.#h():e==="data-agents-url"?(this.#i=null,this.isConnected&&this.refresh()):this.#u()}async refresh(){let e=this.getAttribute("data-agents-url");if(e===null||e==="")return;this.#a+=1;let n=this.#a,r=await this.#b(e,this.#i),o=null;if(r?.ok===!0)try{o=(await r.json()).agents??[]}catch{o=null}o===null||n!==this.#a||(this.#i=r.headers.get("ETag"),this.#e=o,this.#y(Cd,{agents:o}),this.#h())}async openThread(e,n){this.agent=e,this.agent===e&&await this.chat?.switchThread(n)}request(e,n={}){return at(this.#x(),()=>this.#x(),r=>{let o=new Headers(r);new Headers(n.headers).forEach((s,a)=>{o.set(a,s)});let i=n.credentials??this.credentials??void 0;return fetch(e,{...n,headers:o,...i===void 0?{}:{credentials:i}})},Jr(n)&&this.retryUnauthorized)}async getCapabilities(){return this.#r?.capabilities}#d(){let e=this.isConnected?this.chat:null;e!==this.#c&&(this.#c?.removeEventListener(Rr,this.#p),e?.addEventListener(Rr,this.#p),this.#c=e)}#p=e=>{let{agentId:n,threadId:r}=e.detail,o=this.#e.find(i=>i.id===n);!e.defaultPrevented&&o!==void 0&&o.id!==this.#r?.id&&(e.preventDefault(),this.openThread(o.id,r))};#h(){this.#d();let e=this.getAttribute("agent"),n=e===null?this.#e[0]:this.#e.find(i=>i.id===e);if(n===void 0){e!==null&&this.#e.length>0&&console.warn(`<ag-ui-agents>: agent="${e}" is not in the directory.`);return}let r=this.chat,o=!uP(n,this.#r)||r!==this.#o;this.#r=n,o&&(this.#o=r,r!==null&&this.#g(r,n),this.#y(Od,{agent:n}))}#g(e,n){let r=e.parentNode,o=e.nextSibling;e.remove();for(let[i,s]of sS){let a=n[i];a==null?e.removeAttribute(s):e.setAttribute(s,a)}hP(e.conversationStore)&&(e.conversationStore=new qt(n.id)),r?.insertBefore(e,o)}#u(){this.#m();let e=this.getAttribute("data-inbox-url");if(!this.isConnected||e===null||e==="")return;let n=this.getAttribute("data-inbox-transport")==="stream"?"stream":"poll";this.#l=new uo({url:e,transport:n,headers:()=>this.#x(),credentials:()=>this.credentials??void 0,retryUnauthorized:()=>this.retryUnauthorized,poll:()=>this.#v(e),seen:r=>{this.#s=r},changed:r=>{this.#t=r.map(pP),this.#y(Nd,{threads:this.#t})},etag:()=>this.#s}).start()}#m(){this.#l?.(),this.#l=null}async#v(e){let n=await this.#b(e,this.#s);if(n?.status!==304){if(n?.ok!==!0)return null;try{let r=await n.json();return this.#s=n.headers.get("ETag"),r.threads??[]}catch{return null}}}async#b(e,n){let r=this.#x();try{return await at(r,()=>this.#x(),o=>{let i={...o,...n===null?{}:{"If-None-Match":n}};return fetch(e,We({headers:i},this.credentials??void 0))},this.retryUnauthorized)}catch{return null}}#x(){return st(this.getHeaders?.(),e=>({...this.headers,...e}))}#y(e,n){this.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0}))}};function uP(t,e){return e!==null&&t.id===e.id&&sS.every(([n])=>t[n]===e[n])}function hP(t){return t instanceof Qe||t instanceof vr&&t.local instanceof qt}function pP(t){let e=t.updated_at===null?Number.NaN:Date.parse(t.updated_at),n={threadId:t.thread_id,agentId:t.agent_id,title:t.title,updatedAt:e,preview:t.preview};if(t.status===void 0)return n;let r=t.last_read_at,o=t.status!=="running"&&r!==void 0&&(r===null||e>Date.parse(r));return{...n,status:t.status,unread:o,...t.status==="failed"&&typeof t.reason=="string"?{reason:t.reason}:{},...t.status==="waiting"&&t.interrupts!==void 0?{interrupts:t.interrupts}:{},...t.status==="waiting"&&typeof t.run_id=="string"?{runId:t.run_id}:{}}}function fP(){let t=customElements.get(So);if(t===void 0)customElements.define(So,po);else if(t!==po)throw new Error(`<${So}> is already defined by another class: a second copy of this package, or another package, is on the page`)}async function mP(t,e,n={}){await nn(t),await eu(t,{...n,flashMs:n.flashMs??0}),await Jd(t,e,n)}async function gP(t,e={}){await nn(t),await Qd(t,e)}async function vP(t,e={}){await nn(t),await tu(t,e)}async function bP(t,e,n={}){await nn(t),await nu(t,e,n)}async function yP(t,e,n={}){await nn(t),await ru(t,e,n)}function wP(t,e){t instanceof HTMLInputElement&&t.type==="checkbox"?Io(t,!!e):Dn(t,String(e)),Co(t)}var EP=new Set(["banner","complementary","contentinfo","form","main","navigation","region","search"]),xP=new Set(["checkbox","combobox","listbox","radio","searchbox","slider","spinbutton","switch","textbox"]),Rf={button:"",image:"",reset:"Reset",submit:"Submit"},TP=new Set(["hidden","password"]),_P=new Set(["input","noscript","output","script","select","style","template","textarea"]),aS=/^\d+$/,SP="http://www.w3.org/1999/xlink",lS="article, aside, main, nav, section",cS=Symbol.for("agents-web-components.page-map.next-handle");function kP(t=document,e={}){let n={...Td,...e.limits},r=[],o={},i={},s=l=>{let d=i[l.kind]??0;i[l.kind]=d+1,d<n[l.kind]?r.push(l):o[l.kind]=(o[l.kind]??0)+1},a=t instanceof Element?[t]:Array.from(t.children);for(let l of a)Af(l,s);let c={};for(let{item:l,handle:d}of DP(r)){let u=c[l.kind]??[];u.push({handle:d,...l.fields}),c[l.kind]=u}return Object.keys(o).length===0?c:{...c,truncated:o}}function Af(t,e){if(!(!(t instanceof HTMLElement||t instanceof SVGElement)||t.localName.startsWith(To)||t.hasAttribute(Hi)||t instanceof HTMLElement&&t.inert||t.getAttribute("aria-hidden")==="true")){if(uS(t)){if(t.checkVisibility({visibilityProperty:!0})){let n=t instanceof HTMLElement?AP(t):RP(t);if(n!==null&&(e(n),n.kind==="fields"))return}}else if(getComputedStyle(t).display!=="contents")return;for(let n of t.shadowRoot?.children??[])Af(n,e);for(let n of t.children)Af(n,e)}}function AP(t){let e=dS(t),n=t.localName,r=(s,a)=>({kind:s,element:t,fields:a}),o=CP(t,e);if(o!==null){let s=t.getAttribute("name");return r("fields",{...s===null?{}:{name:s},type:o,...Ot("label",MP(t)),...kf(t)})}if(e==="heading"||e===null&&/^h[1-6]$/.test(n)){let s=Number(t.getAttribute("aria-level")??(e===null?n.slice(1):"2"));return r("headings",{level:s,...Ot("text",fo(t))})}if(e==="tab")return r("tabs",{...Ot("name",Pc(t)),selected:t.getAttribute("aria-selected")==="true",...kf(t)});if(e==="dialog"||e==="alertdialog"||e===null&&n==="dialog"){let s=t.matches(":modal")||t.getAttribute("aria-modal")==="true";return r("dialogs",{...Ot("name",Rn(t)),modal:s})}let i=IP(t,e);if(i!==null)return r("landmarks",{role:i,...Ot("name",Rn(t))});if(e==="table"||e==="grid"||e===null&&n==="table")return r("tables",{...Ot("name",Rn(t)),headers:PP(t)});if(e==="button"||e===null&&NP(t))return r("buttons",{...Ot("name",OP(t)),...kf(t)});if(e==="link"||e===null&&n==="a"&&t.hasAttribute("href")){let s=t instanceof HTMLAnchorElement&&t.hasAttribute("href")?hS(t.href):"";return r("links",{...Ot("name",Pc(t)),...Ot("href",s)})}return null}function RP(t){let e=t.getAttribute("href")??t.getAttributeNS(SP,"href"),n=dS(t);if(t.localName!=="a"||(n===null?e===null:n!=="link"))return null;let r=e!==null&&URL.canParse(e,t.baseURI)?hS(new URL(e,t.baseURI).href):"",o={...Ot("name",Pc(t)),...Ot("href",r)};return{kind:"links",element:t,fields:o}}function dS(t){let[e]=(t.getAttribute("role")??"").trim().split(/\s+/);return e||null}function IP(t,e){if(e!==null)return EP.has(e)?e:null;switch(t.localName){case"main":return"main";case"nav":return"navigation";case"aside":return"complementary";case"search":return"search";case"header":return t.parentElement?.closest(lS)?null:"banner";case"footer":return t.parentElement?.closest(lS)?null:"contentinfo";case"form":return Rn(t)===""?null:"form";case"section":return Rn(t)===""?null:"region";default:return null}}function CP(t,e){return t instanceof HTMLInputElement?TP.has(t.type)||t.type in Rf?null:t.type:t instanceof HTMLTextAreaElement?"textarea":t instanceof HTMLSelectElement?t.multiple?"select-multiple":"select":e!==null&&xP.has(e)?e:t.isContentEditable?"contenteditable":null}function NP(t){return t instanceof HTMLButtonElement||t instanceof HTMLInputElement&&t.type in Rf}function kf(t){let e=t.matches(":required")||t.getAttribute("aria-required")==="true",n=t.matches(":disabled")||t.getAttribute("aria-disabled")==="true";return{...e?{required:e}:{},...n?{disabled:n}:{}}}function Ot(t,e){return e===""?{}:{[t]:e}}function Rn(t){let e=t.getAttribute("aria-labelledby");if(e!==null){let o=t.getRootNode(),i=e.split(/\s+/).map(s=>o.getElementById(s)).map(s=>s===null?"":fo(s)).join(" ");if(i.trim()!=="")return In(i)}let n=t.getAttribute("aria-label")?.trim()??"";if(n!=="")return In(n);let r=t instanceof HTMLTableElement?t.caption:null;return In(r===null?t.getAttribute("title")??"":fo(r))}function Pc(t){return Rn(t)||fo(t)}function OP(t){if(t instanceof HTMLInputElement){let e=Rn(t);if(e!=="")return e;let n=t.type==="image"?t.getAttribute("alt")??"":Rf[t.type];return In(t.getAttribute("value")??n)}return Pc(t)}function MP(t){let e=Rn(t);if(e!=="")return e;let n="labels"in t?t.labels:null;return In(Array.from(n??[],o=>fo(o)).join(" "))||In(t.getAttribute("placeholder")??"")}function PP(t){let e=t.querySelectorAll(":scope > thead th, [role=columnheader]");return(e.length>0?Array.from(e):Array.from(t.querySelector(":scope > tbody > tr, :scope > tr")?.children??[]).filter(r=>r.localName==="th")).map(r=>fo(r)).filter(r=>r!=="").slice(0,im)}function fo(t){let e=[],n=r=>{if(r.nodeType===Node.TEXT_NODE){e.push(r.nodeValue);return}if(!(r instanceof Element)||LP(r))return;if(r.localName==="img"){e.push(` ${r.getAttribute("alt")??""} `);return}let o=r instanceof HTMLSlotElement?r.assignedNodes({flatten:!0}):zP(r);for(let i of o)n(i)};return n(t),In(e.join(""))}function LP(t){return _P.has(t.localName)||t.localName.startsWith(To)||t.hasAttribute(Hi)||t.getAttribute("aria-hidden")==="true"||t instanceof HTMLElement&&t.isContentEditable||!(t.checkVisibility({visibilityProperty:!0})&&uS(t))&&getComputedStyle(t).display!=="contents"}function uS(t){return t.checkVisibility()&&(!(t instanceof SVGElement)||t.getClientRects().length>0)}function zP(t){return(t instanceof Element&&t.shadowRoot!==null?t.shadowRoot:t).childNodes}function In(t){let e=t.replace(/\s+/g," ").trim();return e.length>_d?`${e.slice(0,_d-1)}\u2026`:e}function hS(t){let e=new URL(t,location.href);return e.protocol!=="http:"&&e.protocol!=="https:"?e.protocol:In(e.origin===location.origin?e.pathname:`${e.origin}${e.pathname}`)}function DP(t){let e=o=>`[${Jt}="${o}"]`,n=Reflect.get(document,cS)??0;for(let o of[...document.querySelectorAll(`[${Jt}]`),...t.map(({element:i})=>i)]){let i=o.getAttribute(Jt)??"";aS.test(i)&&(n=Math.max(n,Number(i)+1))}let r=t.map(o=>{let{element:i}=o,s=i.getAttribute(Jt)??"",a=i.getRootNode(),l=aS.test(s)&&a.querySelector(e(s))===i&&(a===document||document.querySelector(e(s))===null)?s:String(n++);return i.setAttribute(Jt,l),{item:o,handle:e(l)}});return Reflect.set(document,cS,n),r}var $P="0.22.0";export{Cd as AGENTS_CHANGE_EVENT,So as AGENTS_TAG,Od as AGENT_CHANGE_EVENT,fd as ATTACHMENT_EVENT,po as AgUiAgents,ho as AgUiChat,ki as AgUiClient,cd as BAR_HEIGHT_EVENT,Gi as CHART_ACTIVITY_TYPE,pl as CHART_TOOL_NAME,Ki as CHAT_CORNERS,kd as COMPACTION_ACTIVITY_TYPE,bo as CUSTOM_AGENT_EVENT,ai as CheckpointMenu,Ao as ClientToolRegistry,xc as ConnectionLostError,Ee as DEFAULT_UI_STRINGS,dd as DOCK_WIDTH_EVENT,Ln as ELEMENT_TAG,yd as FEEDBACK_EVENT,Nd as INBOX_CHANGE_EVENT,Ed as INVALIDATE_CUSTOM_NAME,bd as INVALIDATE_EVENT,Ad as LOAD_CAPABILITY_TOOL,ld as MAXIMIZE_EVENT,hN as MAX_QUOTE_CHARS,w1 as MAX_SUGGESTIONS,E1 as MAX_SUGGESTION_CHARS,kr as MAX_TOOL_ROUNDS,zn as MESSAGE_ACTIONS,ct as MESSAGE_ROLE,Ld as OPEN_EDITOR_EVENT,Rr as OPEN_THREAD_EVENT,Oo as PAGE_ACTIONS,Jt as PAGE_MAP_HANDLE_ATTRIBUTE,Hi as PAGE_MAP_IGNORE_ATTRIBUTE,Td as PAGE_MAP_LIMITS,md as RUN_FINISHED_EVENT,vr as RemoteConversationStore,li as RunIndex,pd as STATE_EVENT,ad as SUBMIT_EVENT,wd as SUGGESTIONS_ACTIVITY_TYPE,Qe as SessionStorageStore,Md as TABS_EVENT,hd as THEME_EVENT,Id as THREADS_CHANGE_EVENT,gd as THREAD_EVENT,vd as THREAD_TITLE_EVENT,$i as TOGGLE_EVENT,ie as TOOL_CALL_STATUS,Qt as TOOL_DISPLAY,en as TOOL_GROUP_DISPLAY,dt as TOOL_OUTCOME,pi as ToolCallCard,ud as UNREAD_EVENT,$P as VERSION,wo as X_CONFIRM_KEY,yo as X_DESTRUCTIVE_KEY,Eo as X_NAVIGATES_KEY,Ze as X_SUMMARY_KEY,xd as X_SUMMARY_TEMPLATE_KEY,kp as asQuote,jp as attachMessageActions,Ap as attachQuoteOffer,eo as chartSpecFrom,gP as clickElement,Bd as createChatSurfaceTools,wf as createHttpAgent,ou as createPageActionTools,iu as createPageMapContext,su as createPageStateTools,lu as createRouteTools,fP as defineAgents,cP as defineChat,mP as fillField,vk as flash,eu as focusWithFlash,Qd as highlightThenClick,Zm as isChatCorner,Ep as isDestructive,ul as isNavigates,pp as mergeUiStrings,tc as messageActionBar,Rp as messageAttachments,kP as pageMapFrom,gp as parseToolCatalog,Qi as prefersReducedMotion,vP as pressButton,tu as pressThenClick,an as prettifyToolName,ii as quotableSelection,si as relativeTime,oi as renderChart,_i as renderMarkdown,Si as renderSuggestionChips,bp as requestApproval,wp as requestConfirmation,fp as requestQuestion,au as resolvePageMapHandle,nn as scrollIntoCenterView,bP as selectControl,nu as selectOption,wP as setControlValue,Io as setNativeChecked,Dn as setNativeValue,Kd as showHighlightOverlay,R_ as suggestionPrompts,yP as toggleCheckbox,ru as toggleControl,ci as toolStatusFromOutcome,Sp as transcribeAudio,Jd as typeInto,Tp as uploadAttachment};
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
  (*! @license DOMPurify 3.4.18 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.4.18/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
