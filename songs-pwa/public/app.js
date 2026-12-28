const listView=document.querySelector('#listView');
const readerView=document.querySelector('#readerView');
const songList=document.querySelector('#songList');
const searchInput=document.querySelector('#searchInput');
const songCount=document.querySelector('#songCount');
const emptyMessage=document.querySelector('#emptyMessage');
const backButton=document.querySelector('#backButton');
const songTitle=document.querySelector('#songTitle');
const songText=document.querySelector('#songText');
const fontSize=document.querySelector('#fontSize');
let songs=[];
let currentSong='';
function titleOf(filename){return filename.replace(/\.txt$/i,'')}
function renderSongs(){
  const query=searchInput.value.trim().toLocaleLowerCase('kn');
  const visible=songs.filter(name=>titleOf(name).toLocaleLowerCase('kn').includes(query));
  songList.replaceChildren();
  songCount.textContent=`${visible.length} ಹಾಡುಗಳು`;
  emptyMessage.hidden=visible.length!==0;
  visible.forEach((filename,index)=>{
    const button=document.createElement('button');button.className='song-card';button.type='button';
    const number=document.createElement('span');number.className='song-number';number.textContent=String(index+1).padStart(2,'0');
    const name=document.createElement('span');name.className='song-name';name.textContent=titleOf(filename);
    const arrow=document.createElement('span');arrow.className='chevron';arrow.setAttribute('aria-hidden','true');arrow.textContent='›';
    button.append(number,name,arrow);button.addEventListener('click',()=>openSong(filename));songList.append(button);
  });
}
async function openSong(filename){
  try{
    const response=await fetch(`./songs/${encodeURIComponent(filename)}`);
    if(!response.ok)throw new Error('Song could not be loaded');
    currentSong=filename;songTitle.textContent=titleOf(filename);songText.textContent=await response.text();
    listView.hidden=true;readerView.hidden=false;backButton.hidden=false;history.pushState({song:filename},'','#song');window.scrollTo(0,0);
  }catch(error){songText.textContent='ಈ ಹಾಡನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.';readerView.hidden=false;listView.hidden=true;backButton.hidden=false}
}
function showList(){readerView.hidden=true;listView.hidden=false;backButton.hidden=true;currentSong='';window.scrollTo(0,0)}
backButton.addEventListener('click',()=>{if(location.hash==='#song')history.back();else showList()});
window.addEventListener('popstate',showList);
searchInput.addEventListener('input',renderSongs);
fontSize.addEventListener('input',()=>songText.style.fontSize=`${fontSize.value}px`);
document.querySelector('#smaller').addEventListener('click',()=>{fontSize.value=Math.max(18,Number(fontSize.value)-2);fontSize.dispatchEvent(new Event('input'))});
document.querySelector('#larger').addEventListener('click',()=>{fontSize.value=Math.min(38,Number(fontSize.value)+2);fontSize.dispatchEvent(new Event('input'))});
fetch('./songs.json').then(response=>{if(!response.ok)throw new Error('Song list unavailable');return response.json()}).then(items=>{songs=items;renderSongs()}).catch(()=>{songCount.textContent='ಹಾಡುಗಳ ಪಟ್ಟಿಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
let installPrompt;
const installButton=document.querySelector('#installButton');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installButton.hidden=false});
installButton.addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installButton.hidden=true});
