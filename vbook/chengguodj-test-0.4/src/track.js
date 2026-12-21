load('helper.js');
function execute(input){var p=null;try{p=JSON.parse(String(input||""));}catch(e){p=null;}if(!p||!p.page||!/^https:\/\/chengguodj\.com\/play\/[A-Za-z0-9_-]+\/\d+/i.test(p.page))return Response.error("Không xác định được trang phát ChengGuoDJ.");return Response.success({type:"webview",data:p.page,host:CG_SITE,headers:{"Referer":CG_SITE+"/","User-Agent":UserAgent.chrome()}});}
