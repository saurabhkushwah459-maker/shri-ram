import{suchi}from'./_suchi.js';
export const onRequestGet=async ctx=>new Response(JSON.stringify({din:await suchi(ctx)}),{headers:{'content-type':'application/json','cache-control':'no-store'}});
