const Country= document.querySelector('#country');
const nb_slide = 12;
const nb_bloc = 4;
let blc_counter = 1;
const alpha = "ABCDEFGHIJKL" ;

const Players_image = [
//GROUP A
'img/GROUP A/Son-Heung-min_.png',
'img/GROUP A/Raúl-Jiménez_.png',
'img/GROUP A/Tomáš-Souček_Czechia_.png',
'img/GROUP A/Lyle-Foster_South-Africa_.png',

//GROUP B
'img/GROUP B/Manuel-Akanji_Switzerland_.png',
'img/GROUP B/almoez-ali-qatar-national-football-team-afc-qatar-qatas.com.png',
'img/GROUP B/Esmir-Bajraktarević_Bosnia-and-Herzegovina_.png',
'img/GROUP B/Ismaël-Koné_CANADA_.png',

//GROUP C
'img/GROUP C/Raphinha_Brazil_.png',
'img/GROUP C/Scott-McTominay_Scottland_.png',
'img/GROUP C/Brahim-Díaz_Maroc_.png',
'img/GROUP C/Johny-Placide_Haiti_.png',

//GROUP D
'img/GROUP D/Jordan-Bos_Australie_.png',
'img/GROUP D/Miguel-Almirón_Paraguay_.png',
'img/GROUP D/Kenan-Yıldız_Turkiye_.png',
'img/GROUP D/Weston-McKennie_USA_.png',

//GROUP E
'img/GROUP E/Florian-Wirtz_Deutsch_.png',
'img/GROUP E/moises-caicedo-ol-ec-ecuadori.png',
'img/GROUP E/Franck-Kessié_Ivory-Coast_.png',
'img/GROUP E/eloyroom_Curaçao_.png',

//GROUP F
'img/GROUP F/virgil-van-dijk-netherlands_.png',
'img/GROUP F/mohamed-ali-ben-romdhane-tunisie_.png',
'img/GROUP F/viktor-gyokeres-sweden-national-football-team-uefaom.png',
'img/GROUP F/Takefusa-Kubo-Japan_.png',

//GROUP G
'img/GROUP G/jeremy-doku-belgium_.png',
'img/GROUP G/mehdi-taremi-iran_.png',
'img/GROUP G/Mohamed-Salah-egypt_.png',
'img/GROUP G/Chris-Wood_-New-Zealand.png',

//GROUP H
'img/GROUP H/federico-valverde-uruguay_.png',
'img/GROUP H/salem-al-ll-team-afc-saudrenders.com.png',
'img/GROUP H/dailon-livramento-_cape-verde_.png',
'img/GROUP H/lamine-yamal-espagne_.png',

//GROUP I
'img/GROUP I/erling-haaland-norvege_.png',
'img/GROUP I/Ali-Al-Hamadi-iraq_.png',
'img/GROUP I/Sadio-Mane_Senegal_.png',
'img/GROUP I/kylian-mbappe_france_.png',

//GROUP J
'img/GROUP J/Musa-Al-Taamari-jordan_.png',
'img/GROUP J/marcel-sabitzer-austria_.png',
'img/GROUP J/Riyad-Mahrez-Algeria_.png',
'img/GROUP J/lionel-messi-argentina_.png',

//GROUP K
'img/GROUP K/james-rodriguez-colombie_.png',
'img/GROUP K/abdukodir-khusanov-uzbekistan_.png',
'img/GROUP K/Chancel-Mbemba-Congo_.png',
'img/GROUP K/cristiano-ronaldo-portugal_.png',

//GROUP L
'img/GROUP L/Adalberto-Carrasquilla-Panama_.png',
'img/GROUP L/Antoine-Semenyo-Ghana_.png',
'img/GROUP L/Luka-Modrić-Croatia_.png',
'img/GROUP L/Harry-Kane-England_.png',

];

for(let i=0; i<nb_slide;i++){
    const slide = document.createElement('div');
    slide.className= `slide`;

    const group_name = document.createElement('a');
    group_name.className= 'gp_name';
    group_name.href= 'spiel.html';
    group_name.textContent= `GROUPE ${alpha[i]}`;



 
    const wrap = document.createElement('div');
    wrap.className= 'wrapper';

    for(let j=0; j<nb_bloc; j++){
        const block = document.createElement('div');
        block.className = `block`;

        const img = Players_image[blc_counter-1];
        if(img) block.style.backgroundImage = `url('${img}')`;
        wrap.appendChild(block);
        blc_counter++;
    }
    
    slide.appendChild(group_name);
    slide.appendChild(wrap);
    Country.appendChild(slide);
}