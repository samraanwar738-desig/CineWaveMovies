const movies=[
{id:'midnight',title:'Midnight Horizons',genre:'Sci-Fi',year:2026,rating:8.9,img:'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80'},
{id:'neon',title:'Neon City',genre:'Action',year:2026,rating:8.4,img:'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80'},
{id:'lastframe',title:'The Last Frame',genre:'Drama',year:2025,rating:8.7,img:'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80'},
{id:'velocity',title:'Velocity',genre:'Action',year:2026,rating:8.1,img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=600&q=80'},
{id:'afterlight',title:'Afterlight',genre:'Romance',year:2025,rating:8.3,img:'https://images.unsplash.com/photo-1517840901100-8179e982acb7?auto=format&fit=crop&w=600&q=80'},
{id:'darkroom',title:'Dark Room',genre:'Thriller',year:2025,rating:8.6,img:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80'},
{id:'orbit',title:'Orbit Zero',genre:'Sci-Fi',year:2026,rating:8.8,img:'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80'},
{id:'weekend',title:'Weekend Theory',genre:'Comedy',year:2025,rating:7.9,img:'https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=600&q=80'},
{id:'redline',title:'Red Line',genre:'Thriller',year:2026,rating:8.2,img:'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=600&q=80'},
{id:'echoes',title:'Echoes of Home',genre:'Drama',year:2025,rating:8.5,img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=600&q=80'}
];
const shows=[
{id:'north',title:'Northbound',genre:'Drama',year:2026,rating:9.0,img:'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80'},
{id:'signal',title:'Signal House',genre:'Thriller',year:2026,rating:8.7,img:'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80'},
{id:'district',title:'District 9 PM',genre:'Comedy',year:2025,rating:8.2,img:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=600&q=80'},
{id:'meridian',title:'Meridian',genre:'Sci-Fi',year:2025,rating:8.8,img:'https://images.unsplash.com/photo-1534791547706-5b5e4b7e1f87?auto=format&fit=crop&w=600&q=80'},
{id:'bluehour',title:'Blue Hour',genre:'Romance',year:2026,rating:8.4,img:'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=600&q=80'},
{id:'thevault',title:'The Vault',genre:'Action',year:2025,rating:8.6,img:'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'}
];
function toast(msg){const t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
function card(item){return `<article class="card"><div class="card-actions"><button class="icon-btn add-list" data-id="${item.id}" title="Add to list">＋</button><button class="icon-btn" onclick="location.href='movie-details.html'">▶</button></div><img class="poster" src="${item.img}" alt="${item.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80'"><div class="card-info"><div class="card-title">${item.title}</div><div class="card-meta">⭐ ${item.rating} • ${item.year} • ${item.genre}</div></div></article>`}
function renderRow(selector,arr){const el=document.querySelector(selector);if(el)el.innerHTML=arr.map(card).join('')}
function list(){return JSON.parse(localStorage.getItem('cinewaveList')||'[]')}
function toggleList(id){let l=list();if(l.includes(id)){l=l.filter(x=>x!==id);toast('Removed from My List')}else{l.push(id);toast('Added to My List')}localStorage.setItem('cinewaveList',JSON.stringify(l));renderMyList()}
function renderMyList(){const el=document.getElementById('myListGrid');if(!el)return;const all=[...movies,...shows],saved=list().map(id=>all.find(x=>x.id===id)).filter(Boolean);el.innerHTML=saved.length?saved.map(card).join(''):'<div class="empty"><h2>Your list is empty</h2><p>Add movies and shows you want to watch later.</p></div>'}
document.addEventListener('click',e=>{const add=e.target.closest('.add-list');if(add)toggleList(add.dataset.id)})
document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('.nav-links')?.classList.toggle('open'));
document.addEventListener('click',e=>{const btn=e.target.closest('.show-pass');if(btn){const i=document.getElementById(btn.dataset.target);i.type=i.type==='password'?'text':'password';btn.textContent=i.type==='password'?'Show':'Hide'}})
renderRow('[data-row="trending"]',movies.slice(0,6));renderRow('[data-row="popular"]',movies.slice(2,8));renderRow('[data-row="new"]',[...movies].sort((a,b)=>b.year-a.year).slice(0,6));renderRow('[data-row="recommended"]',movies.slice(4).concat(movies.slice(0,2)));
const grid=document.getElementById('movieGrid');const showGrid=document.getElementById('showGrid');
function filterMovies(){if(!grid)return;let q=(document.getElementById('movieSearch')?.value||'').toLowerCase(),g=document.getElementById('genreFilter')?.value||'all',sort=document.getElementById('sortMovies')?.value||'popular';let a=movies.filter(x=>(x.title+x.genre).toLowerCase().includes(q)&&(g==='all'||x.genre===g));if(sort==='rating')a.sort((x,y)=>y.rating-x.rating);if(sort==='year')a.sort((x,y)=>y.year-x.year);if(sort==='low')a.sort((x,y)=>x.title.localeCompare(y.title));grid.innerHTML=a.length?a.map(card).join(''):'<p>No movies found.</p>'}
['movieSearch','genreFilter','sortMovies'].forEach(id=>document.getElementById(id)?.addEventListener('input',filterMovies));filterMovies();
if(showGrid)showGrid.innerHTML=shows.map(card).join('');
renderMyList();
const sg=document.getElementById('searchGrid'),si=document.getElementById('globalSearch'),sl=document.getElementById('searchLabel');
function doSearch(){if(!sg)return;let q=(si.value||'').toLowerCase();let all=[...movies,...shows].filter(x=>(x.title+' '+x.genre).toLowerCase().includes(q));sg.innerHTML=q?(all.length?all.map(card).join(''):'<p>No results found. Try another search.</p>'):'';sl.textContent=q?`Results for "${si.value}"`:'Start typing to discover something new.'}
si?.addEventListener('input',doSearch);
document.getElementById('loginForm')?.addEventListener('submit',e=>{e.preventDefault();toast('Demo login successful');setTimeout(()=>location.href='index.html',800)});
document.getElementById('signupForm')?.addEventListener('submit',e=>{e.preventDefault();if(document.getElementById('signupPass').value!==document.getElementById('confirmPass').value)return toast('Passwords do not match');toast('Account created successfully');setTimeout(()=>location.href='index.html',900)});
document.getElementById('contactForm')?.addEventListener('submit',e=>{e.preventDefault();toast('Message sent successfully')});

const video=document.querySelector('.video-wrap video');
if(video){
  video.addEventListener('error',()=>toast('Video could not load. Check your internet connection.'));
  video.addEventListener('loadeddata',()=>document.querySelector('.video-placeholder')?.remove());
}
