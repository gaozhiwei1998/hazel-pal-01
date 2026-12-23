const fs=require('fs');
const name=fs.readdirSync('/input')[0];
const text=fs.readFileSync('/input/'+name,'utf8');
const lines=text.split('\n');
if(lines.length&&lines[lines.length-1]==='')lines.pop();
function longest(s){
  const n=s.length;
  if(n<2)return n;
  // Manacher on a separator-padded copy: each radius in padded
  // coordinates is exactly a palindrome length in the original.
  const t='#'+s.split('').join('#')+'#';
  const m=t.length, rad=new Int32Array(m);
  let center=0,right=0,best=1;
  for(let i=0;i<m;i++){
    let k=i<right?Math.min(rad[2*center-i],right-i):0;
    while(i-k-1>=0&&i+k+1<m&&t[i-k-1]===t[i+k+1])k++;
    rad[i]=k;
    if(i+k>right){center=i;right=i+k;}
    if(k>best)best=k;
  }
  return best;
}
fs.writeFileSync('/output/'+name.slice(0,-2)+'out',lines.map(longest).join('\n')+'\n');
