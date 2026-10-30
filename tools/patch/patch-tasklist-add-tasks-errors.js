#!/usr/bin/env node
"use strict";

const path = require("path");

const { replaceOnceRegex } = require("../lib/patch");
const { loadPatchText, savePatchText } = require("./patch-target");
const { requireCapture, buildTaskFailuresSummarySnippet } = require("./tasklist-common");

const MARKER = "__augment_byok_tasklist_add_tasks_errors_patched_v1";

// 0.905.0 起上游 handleBatchCreation 改为 early-return 形状：
//   async handleBatchCreation(conv,tasks){PREFIX const results=[];LOOP
//     const plan=await this._taskManager.getHydratedTask(root);
//     if(!plan)return errFn("Failed to retrieve updated task tree.");
//     const text=formatter.formatBulkUpdateResponse(diffFn(before,plan));
//     return{...okFn(text),plan:plan}}
// 其中 PREFIX 还包含 getOrCreateTaskListId 守卫与 before 快照（首个 getHydratedTask），
// 因此 prefix/loopAndMiddle 用惰性捕获吸收漂移，只钉住结构性骨架。
function buildReplacement(m) {
  const label = "tasklist add_tasks errors current";
  const convVar = requireCapture(m, 1, `${label} convVar`);
  const tasksVar = requireCapture(m, 2, `${label} tasksVar`);
  const prefix = requireCapture(m, 3, `${label} prefix`);
  const resultsVar = requireCapture(m, 4, `${label} resultsVar`);
  const loopAndMiddle = requireCapture(m, 5, `${label} loopAndMiddle`);
  const planVar = requireCapture(m, 6, `${label} planVar`);
  const rootVar = requireCapture(m, 7, `${label} rootVar`);
  const errFnVar = requireCapture(m, 8, `${label} errFnVar`);
  const formatterVar = requireCapture(m, 10, `${label} formatterVar`);
  const diffFnVar = requireCapture(m, 11, `${label} diffFnVar`);
  const beforeVar = requireCapture(m, 12, `${label} beforeVar`);
  const okFnVar = requireCapture(m, 13, `${label} okFnVar`);
  const textVar = "__byok_add_tasks_text";
  const insertion = buildTaskFailuresSummarySnippet({ resultsVar, errorFnVar: errFnVar, textVar, planVar });
  return (
    `async handleBatchCreation(${convVar},${tasksVar}){${prefix}const ${resultsVar}=[];${loopAndMiddle}` +
    `const ${planVar}=await this._taskManager.getHydratedTask(${rootVar});` +
    `if(!${planVar})return ${errFnVar}("Failed to retrieve updated task tree.");` +
    `let ${textVar}=${formatterVar}.formatBulkUpdateResponse(${diffFnVar}(${beforeVar},${planVar}));` +
    `${insertion}return{...${okFnVar}(${textVar}),plan:${planVar}}`
  );
}

function patchTasklistAddTasksErrors(filePath) {
  const { original, alreadyPatched } = loadPatchText(filePath, { marker: MARKER });
  if (alreadyPatched) return { changed: false, reason: "already_patched" };

  let next = original;

  // Upstream add_tasks collects per-task creation errors but still returns
  // "Created: 0, Updated: 0, Deleted: 0" with no error details.
  // Patch: if any tasks fail, append failure summary; if all fail, return isError=true with details.
  next = replaceOnceRegex(
    next,
    /async handleBatchCreation\(([A-Za-z_$][\w$]*),([A-Za-z_$][\w$]*)\)\{([\s\S]*?)(?:let|const)\s+([A-Za-z_$][\w$]*)=\[\];([\s\S]*?)(?:let|const)\s+([A-Za-z_$][\w$]*)=await this\._taskManager\.getHydratedTask\(([A-Za-z_$][\w$]*)\);if\(!\6\)return ([A-Za-z_$][\w$]*)\("Failed to retrieve updated task tree\."\);(?:let|const)\s+([A-Za-z_$][\w$]*)=([A-Za-z_$][\w$]*)\.formatBulkUpdateResponse\(([A-Za-z_$][\w$]*)\(([A-Za-z_$][\w$]*),\6\)\);return\{\.\.\.([A-Za-z_$][\w$]*)\(\9\),plan:\6\}/g,
    buildReplacement,
    "tasklist add_tasks errors: handleBatchCreation"
  );

  savePatchText(filePath, next, { marker: MARKER });
  return { changed: true, reason: "patched" };
}

module.exports = { patchTasklistAddTasksErrors };

if (require.main === module) {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error(`usage: ${path.basename(process.argv[1])} <extension/out/extension.js>`);
    process.exit(2);
  }
  patchTasklistAddTasksErrors(filePath);
}
