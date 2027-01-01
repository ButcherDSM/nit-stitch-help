// Icons and order follow StitchWorkspace._workRail. Some buttons appear only
// when a thread is selected, a mini-map is enabled or a project is complete.
const workspaceTools = [
 ["lock",0xe3b1,"Блокування редагування","Editing lock","Блокує редагування, щоб ви могли переглядати схему без випадкових позначок. Натисніть ще раз, щоб розблокувати. Коли вибрано нитку, на цьому місці з’являється скидання вибору кольору.","Locks editing to prevent accidental marks while browsing. Tap again to unlock. When a thread is selected, this position shows Clear color selection.","mark"],
 ["pencil",0xf00d,"Олівець і гумка","Pencil and eraser","Увімкніть олівець і позначайте виконані стібки. Повторне натискання перемикає на гумку для стирання позначок.","Enable the pencil to mark completed stitches. Tap it again to switch to the eraser and remove marks.","mark"],
 ["fit",0xe28c,"Вписати схему","Fit pattern","Натисніть, щоб показати всю схему в межах робочого поля. Збільшуйте її двома пальцями.","Tap to fit the entire chart in the workspace. Use two fingers to zoom in again.","canvas"],
 ["find",0xf1fe,"Знайти невишитий стібок","Find uncompleted stitch","Виберіть нитку в легенді й натисніть кнопку пошуку. Утримуйте кнопку, щоб прибрати підказку пошуку.","Select a thread in the legend and tap Find. Hold the button to dismiss the stitch finder.","finder"],
 ["undo",0xf46f,"Скасувати","Undo","Розблокуйте редагування та натисніть, щоб скасувати останню дію. Кнопка доступна, коли є дія для скасування.","Unlock editing and tap to undo the last action. The button is available when an action can be undone.","history"],
 ["redo",0xf2f5,"Повторити","Redo","Після скасування натисніть «Повторити», щоб повернути дію.","After undoing an action, tap Redo to restore it.","history"],
 ["area",0xf351,"Робоча область","Working area","Розблокуйте редагування, натисніть кнопку й протягніть рамку по потрібній ділянці. Повторне натискання очищає область.","Unlock editing, tap the button and drag a frame over the desired area. Tap again to clear the area.","area"],
 ["color",0xef6b,"Колір готових стібків","Completed stitch color","Натисніть, щоб вибрати колір позначок виконаних стібків.","Tap to choose the color used for completed stitch marks.","view"],
 ["map",0xf1ae,"Розгорнути мінікарту","Expand mini-map","Якщо мінікарту ввімкнено, натисніть кнопку й виберіть ділянку для переходу.","When the mini-map is enabled, tap the button and select an area to move there.","minimap"],
 ["warning",0xf4ae,"Схему імпортовано частково","Pattern imported partially","Кнопка з’являється для імпорту з пропущеними даними. Відкрийте попередження та перевірте результат за оригіналом.","This button appears for imports with omissions. Open the warning and check the result against the original.","warnings"],
 ["materials",0xf134,"Матеріали","Materials","Відкрийте список ниток і дані про матеріали для схеми.","Open the thread list and material information for the chart.","preview"],
 ["complete",0xf120,"Роботу завершено","Project complete","Коли всі стібки виконані, натисніть кнопку, щоб знову відкрити підсумок завершеної роботи.","When all stitches are complete, tap to reopen the completion view.","preview"],
 ["rollback",0xe314,"Відкотити прогрес","Roll back progress","Відкрийте відкат прогресу, перевірте вибраний період і підтвердьте лише потрібні зміни.","Open progress rollback, review the selected period and confirm only the changes you intend.","history"],
 ["rotate",0xe540,"Повернути схему","Rotate chart","Натискайте, щоб повертати вигляд схеми на чверть оберту.","Tap to rotate the chart view by a quarter turn.","canvas"],
 ["mirror",0xe29a,"Віддзеркалити схему","Mirror chart","Натисніть, щоб віддзеркалити вигляд схеми. Натисніть ще раз, щоб вимкнути віддзеркалення.","Tap to mirror the chart view. Tap again to turn mirroring off.","canvas"],
 ["stats",0xeebc,"Статистика","Statistics","Відкрийте статистику, щоб переглянути виконані й невиконані стібки.","Open statistics to review completed and remaining stitches.","history"]
];

function railIcon(code) {
 const icon=document.createElement("span");
 icon.className="rail-icon";
 icon.setAttribute("aria-hidden","true");
 icon.textContent=String.fromCodePoint(code);
 return icon;
}
function renderWorkspaceRail() {
 const uk=lang==="uk";
 const home=el("homeLink");
 const homeName=uk?"На головну":"Home";
 const homeLabel=document.createElement("span");
 homeLabel.className="rail-label";
 homeLabel.textContent=homeName;
 home.replaceChildren(railIcon(0xf107),homeLabel);
 home.title=homeName;
 home.setAttribute("aria-label",homeName);
 home.onclick=()=>{
  if (location.hash==="#top") window.scrollTo({top:0});
 };
 el("railTitle").textContent=uk?"Панель робочого поля":"Workspace toolbar";
 const rail=el("workspaceTools");
 rail.replaceChildren();
 for (const [id,icon,ukName,enName] of workspaceTools) {
  const a=link("tool/"+id,"");
  a.append(railIcon(icon));
  const label=document.createElement("span");
  label.className="rail-label";
  label.textContent=uk?ukName:enName;
  a.append(label);
  a.title=label.textContent;
  a.setAttribute("aria-label",label.textContent);
  a.addEventListener("click",()=>{
   if (location.hash===a.hash) showWorkspaceTool(true);
  });
  rail.append(a);
 }
 showWorkspaceTool(false);
}
function showWorkspaceTool(scroll) {
 const id=location.hash.startsWith("#tool/")?location.hash.slice(6):"";
 const tool=workspaceTools.find(t=>t[0]===id);
 const panel=el("toolDetail");
 panel.hidden=!tool;
 for (const a of el("workspaceTools").querySelectorAll("a")) {
  if (a.hash==="#tool/"+id && tool) a.setAttribute("aria-current","true");
  else a.removeAttribute("aria-current");
 }
 if (!tool) return;
 const uk=lang==="uk";
 el("toolTitle").replaceChildren(railIcon(tool[1]),document.createTextNode(tool[uk?2:3]));
 el("toolDescription").textContent=tool[uk?4:5];
 const guide=el("toolGuide");
 guide.href="#"+tool[6];
 guide.textContent=uk?"Відкрити розділ посібника":"Open the guide section";
 localizeHelp(panel);
 if (scroll) panel.scrollIntoView({block:"start"});
}
window.addEventListener("hashchange",()=>showWorkspaceTool(true));
window.addEventListener("load",()=>{
 if (location.hash.startsWith("#tool/")) showWorkspaceTool(true);
});
