const DS_HOST="https://ds-international.YOUR-SUBDOMAIN.workers.dev";
function enter(path){if(DS_HOST.includes("YOUR-SUBDOMAIN")){alert("Member access is being set up. Please contact us on WhatsApp.");return}location.assign(DS_HOST+path)}
function locked(){enter('/'+location.pathname.split('/').pop()+location.search+location.hash)}