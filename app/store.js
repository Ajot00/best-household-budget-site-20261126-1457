import {SEED} from './data.js';
const KEY='hearth-ledger-v1';
const clone=value=>JSON.parse(JSON.stringify(value));
export function loadState(){try{const raw=localStorage.getItem(KEY);return raw?JSON.parse(raw):clone(SEED)}catch{return clone(SEED)}}
let state=loadState();
function persist(){localStorage.setItem(KEY,JSON.stringify(state));window.dispatchEvent(new Event('budgetchange'))}
export function getState(){return state}
export function totals(){const income=state.income.reduce((s,x)=>s+x.amount,0),planned=state.categories.reduce((s,x)=>s+x.planned,0),spent=state.categories.reduce((s,x)=>s+x.spent,0);return{income,planned,spent,left:income-spent,safePerDay:Math.max(0,Math.floor((income-spent)/28))}}
export function groups(){return ['Needs','Wants','Savings','Buffer'].map(name=>{const items=state.categories.filter(x=>x.group===name);return{name,planned:items.reduce((s,x)=>s+x.planned,0),spent:items.reduce((s,x)=>s+x.spent,0)}})}
export function addTransaction(item){const entry={...item,id:crypto.randomUUID()};state.transactions.unshift(entry);if(entry.type==='expense'){const category=state.categories.find(x=>x.name===entry.category);if(category)category.spent+=Number(entry.amount)||0}persist()}
export function deleteTransaction(id){const entry=state.transactions.find(x=>x.id===id);if(entry?.type==='expense'){const category=state.categories.find(x=>x.name===entry.category);if(category)category.spent=Math.max(0,category.spent-entry.amount)}state.transactions=state.transactions.filter(x=>x.id!==id);persist()}
export function setPlan(name,amount){const item=state.categories.find(x=>x.name===name);if(item)item.planned=Math.max(0,Number(amount)||0);persist()}
export function payBill(id){const item=state.bills.find(x=>x.id===id);if(item)item.paid=true;persist()}
export function addGoalFunds(id,amount){const item=state.goals.find(x=>x.id===id);if(item)item.saved+=Math.max(0,Number(amount)||0);persist()}
export function resetState(){state=clone(SEED);persist()}
export function replaceForRevision(patch){state={...state,...patch};persist()}
// Keep new ledger entries and goal changes in the same persisted household snapshot.
export function stateSnapshot(){return clone(state)}
