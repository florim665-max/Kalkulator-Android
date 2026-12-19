const html = require('fs').readFileSync('assets/Kalkulator.html','utf8');
const display = {};
const document = {querySelector:()=>display,querySelectorAll:()=>[],addEventListener(){}};
eval(html.split('<script>')[1].split('</script>')[0] + `
for (let [keys,value] of [['15+7=','22'],['9−14=','-5'],['6×8=','48'],['9÷4=','2.25'],['10%','0.1'],['8÷0=','Gabim'],['5±','-5'],['0.1+0.2=','0.3']]){
 press("AC"); for(let key of keys) press(key);
 require("assert").strictEqual(display.textContent,value);
}`);
