


const Startbtn = document.getElementById("startbtn");
const startquizz= document.querySelector(".startquizz");
const Level= document.getElementById("level");
const Qestion=document.getElementById("quizzquestion");
const result=document.getElementById("resultat");
const easy=document.getElementById("easybtn");
const hard=document.getElementById("hardbtn");
const expert=document.getElementById("expertbtn");
const question1=document.getElementById("question1");
const question2=document.getElementById("question2");
const question3=document.getElementById("question3");
const question4=document.getElementById("question4");
const next1=document.getElementById("next1");
const next2=document.getElementById("next2");
const next3=document.getElementById("next3");
const next4=document.getElementById("next4");
const otherlevel=document.getElementById("otherlevel");
const restart=document.getElementById("restart");
let score=0;
let name =document.getElementById("name");

Level.style.display="none";
question1.style.display="none";
question2.style.display="none";
question3.style.display="none";
question4.style.display="none";
result.style.display="none";

const questionsEasy = [
    {
        question: "Wie viele Spieler stehen gleichzeitig auf dem Platz pro Mannschaft?",
        answer: ["9", "11", "13", "15"],
        correct: "11"
    },
    {
        question:"Welcher Spieler wird als „GOAT” des Fußballs am häufigsten genannt?",
        answer: ["Ronaldo","Neymar","Mbappe","Lionel Messi"],
        correct: "Lionel Messi"
    },
    {
        question:"Wie lange dauert ein reguläres Fußballspiel?",
        answer:["80 Minuten","100 Minuten","90 Minuten","120 Minuten"],
        correct:"90 Minuten"
    },
    {
        question:" Welcher deutsche Verein hat die meisten Bundesliga-Titel gewonnen?",
        answer:["Borussia Dortmund","Bayer Leverkusen"," Bayern München", "Schalke 04"],
        correct:"Bayern München"
    }


];

const questionshard = [
    {
        question: "Welches Land hat die meisten FIFA-Weltmeistertitel?",
        answer: ["Deutschland", "Argentinien", "Brasilien", "Frankreich"],
        correct: "Brasilien"
    },
    {
        question:" In welchem Jahr wurde die UEFA Champions League unter diesem Namen eingeführt?",
        answer: ["1985","1988","1992","1995"],
        correct: "1995"
    },
    {
        question:"Wer ist der alleinige Rekordtorschütze der FIFA-Weltmeisterschaften?",
        answer:["Ronaldo","Leonel Messi","Gerd Müller","Miroslav Klose"],
        correct:"Leonel Messi"
    },
    {
        question:" In welchem Jahr erzielte Deutschland seinen letzten Weltmeistertitel?",
        answer:["2006","2010","2014","2018"],
        correct:"2014"
    }


];


const questionsexpert = [
    {
        question: "Das Estadio Azteca hat WM-Spiele in welchen beiden Jahren ausgetragen?",
        answer: [ "1962 und 1978","1966 und 1990","1970 und 1986","1974 und 1982"],
        correct: "1970 und 1986"
    },
    {
        question:"Wer erzielte beim WM 1986 das berühmte “Tor des Jahrhunderts” im Azteca?",
        answer: ["Pelé","Ronaldo","Zidane","Maradona"],
        correct: "Maradona"
    },
    {
        question:"Welcher Verein hat die meisten UEFA Champions League Titel gewonnen?",
        answer:["FC Barcelona","AC Milan","Bayern München","Real Madrid"],
        correct:"Real Madrid"
    },
    {
        question:"Wie heißt das legendäre WM-Finale 1954, bei dem Deutschland den Favoriten Ungarn besiegte?",
        answer:["Das Wunder von Berlin","Das Finale der Finales","Das Wunder von Bern","Der Triumph von Basel"],
        correct:"Das Wunder von Bern"
    }


];



Startbtn.addEventListener("click",function(){
    startquizz.style.display="none";
    Level.style.display="block";
    document.getElementById("levelwahl").innerText=  "Wilkommen "+name.value+",\n whälen Sie Ihr Niveau";
});


function frage(tag){
     Level.style.display="none";
    question1.style.display="block";
    const text1=document.querySelector(".frage1");
    const q1btn1=document.getElementById("question1btn1");
    const q1btn2=document.getElementById("question1btn2");
    const q1btn3=document.getElementById("question1btn3");
    const q1btn4=document.getElementById("question1btn4");
    text1.innerText=tag[0].question;
    q1btn1.innerText=tag[0].answer[0];
    q1btn2.innerText=tag[0].answer[1];
    q1btn3.innerText=tag[0].answer[2];
    q1btn4.innerText=tag[0].answer[3];
    
    function pruefen1(current){
        const currentbtn=current.target;
        

        if(currentbtn.innerText===tag[0].correct){
            currentbtn.classList.add("true");
            score++;
        }
        else{
            currentbtn.classList.add("false");
            
            if(q1btn1.innerText===tag[0].correct){
                q1btn1.classList.add("true");
            }
            else{
                q1btn1.classList.add("false");
            }

            if(q1btn2.innerText===tag[0].correct){
                q1btn2.classList.add("true");
            }
            else{
                q1btn2.classList.add("false");
            }

            if(q1btn3.innerText===tag[0].correct){
                q1btn3.classList.add("true");
            }
            else{
                q1btn3.classList.add("false");
            }

            if(q1btn4.innerText===tag[0].correct){
                q1btn4.classList.add("true");
            }
            else{
                q1btn4.classList.add("false");
            }
        }
    };

    q1btn1.onclick=pruefen1;
    q1btn2.onclick=pruefen1;
    q1btn3.onclick=pruefen1;
    q1btn4.onclick=pruefen1;


    next1.addEventListener("click",function(){
    question1.style.display="none";
     question2.style.display="block";
    const text2=document.querySelector(".frage2");
    const q2btn1=document.getElementById("question2btn1");
    const q2btn2=document.getElementById("question2btn2");
    const q2btn3=document.getElementById("question2btn3");
    const q2btn4=document.getElementById("question2btn4");
    text2.innerText=tag[1].question;
    q2btn1.innerText=tag[1].answer[0];
    q2btn2.innerText=tag[1].answer[1];
    q2btn3.innerText=tag[1].answer[2];       
    q2btn4.innerText=tag[1].answer[3];
    

     function pruefen2(current){
        const currentbtn=current.target;

        if(currentbtn.innerText===tag[1].correct){
            currentbtn.classList.add("true");
            score++;
        }
        else{
            currentbtn.classList.add("false");

             if(q2btn1.innerText===tag[1].correct){
                q2btn1.classList.add("true");
            }
            else{
                q2btn1.classList.add("false");
            }

            if(q2btn2.innerText===tag[1].correct){
                q2btn2.classList.add("true");
            }
            else{
                q2btn2.classList.add("false");
            }

            if(q2btn3.innerText===tag[1].correct){
                q2btn3.classList.add("true");
            }
            else{
                q2btn3.classList.add("false");
            }

            if(q2btn4.innerText===tag[1].correct){
                q2btn4.classList.add("true");
            }
            else{
                q2btn4.classList.add("false");
            }
        }
      };

    q2btn1.onclick=pruefen2;
    q2btn2.onclick=pruefen2;
    q2btn3.onclick=pruefen2;
    q2btn4.onclick=pruefen2;
    });



    next2.addEventListener("click",function(){
        question2.style.display="none";
        question3.style.display="block";
        const text3=document.querySelector(".frage3");
        const q3btn1=document.getElementById("question3btn1");
        const q3btn2=document.getElementById("question3btn2");
        const q3btn3=document.getElementById("question3btn3");
        const q3btn4=document.getElementById("question3btn4");
        text3.innerText=tag[2].question;
        q3btn1.innerText=tag[2].answer[0];
        q3btn2.innerText=tag[2].answer[1];
        q3btn3.innerText=tag[2].answer[2];      
        q3btn4.innerText=tag[2].answer[3];

         function pruefen3(current){
        const currentbtn=current.target;

        if(currentbtn.innerText===tag[2].correct){
            currentbtn.classList.add("true");
            score++;
        }
        else{
            currentbtn.classList.add("false");

             if(q3btn1.innerText===tag[2].correct){
                q3btn1.classList.add("true");
            }
            else{
                q3btn1.classList.add("false");
            }

            if(q3btn2.innerText===tag[2].correct){
                q3btn2.classList.add("true");
            }
            else{
                q3btn2.classList.add("false");
            }

            if(q3btn3.innerText===tag[2].correct){
                q3btn3.classList.add("true");
            }
            else{
                q3btn3.classList.add("false");
            }

            if(q3btn4.innerText===tag[2].correct){
                q3btn4.classList.add("true");
            }
            else{
                q3btn4.classList.add("false");
            }
        }
    };

    q3btn1.onclick=pruefen3;
    q3btn2.onclick=pruefen3;
    q3btn3.onclick=pruefen3;
    q3btn4.onclick=pruefen3;
        
    });

    next3.addEventListener("click",function(){
        question3.style.display="none";
        question4.style.display="block";
        const text4=document.querySelector(".frage4");
        const q4btn1=document.getElementById("question4btn1");
        const q4btn2=document.getElementById("question4btn2");
        const q4btn3=document.getElementById("question4btn3");
        const q4btn4=document.getElementById("question4btn4");
        text4.innerText=tag[3].question;
        q4btn1.innerText=tag[3].answer[0];
        q4btn2.innerText=tag[3].answer[1];
        q4btn3.innerText=tag[3].answer[2];
        q4btn4.innerText=tag[3].answer[3];


         function pruefen4(current){
        const currentbtn=current.target;

        if(currentbtn.innerText===tag[3].correct){
            currentbtn.classList.add("true");
            score++;
        }
        else{
            currentbtn.classList.add("false");
             if(q4btn1.innerText===tag[3].correct){
                q4btn1.classList.add("true");
            }
            else{
                q4btn1.classList.add("false");
            }

            if(q4btn2.innerText===tag[3].correct){
                q4btn2.classList.add("true");
            }
            else{
                q4btn2.classList.add("false");
            }

            if(q4btn3.innerText===tag[3].correct){
                q4btn3.classList.add("true");
            }
            else{
                q4btn3.classList.add("false");
            }

            if(q4btn4.innerText===tag[3].correct){
                q4btn4.classList.add("true");
            }
            else{
                q4btn4.classList.add("false");
            }
        }
    }

    q4btn1.onclick=pruefen4;
    q4btn2.onclick=pruefen4;
    q4btn3.onclick=pruefen4;
    q4btn4.onclick=pruefen4;
        
    });


    next4.addEventListener("click",function(){
        question4.style.display="none";
        result.style.display="block";
        const result_text=document.querySelector(".result");
        result_text.innerText="Ihre Punktzahl beträgt "+score+"/4";
       

    });

    restart.addEventListener("click",function(){
        const allbuttons= document.querySelectorAll("button");
        
        allbuttons.forEach(function(btn){
            btn.classList.remove("false");
            btn.classList.remove("true");
            
        });
        score=0;
        name.value="";
        resultat.style.display="none";
        startquizz.style.display="block";
    });

    otherlevel.addEventListener("click",function(){
         const allbuttons= document.querySelectorAll("button");
        
        allbuttons.forEach(function(btn){
            btn.classList.remove("false");
            btn.classList.remove("true");
            
        });
        score=0;
        result.style.display="none";
        Level.style.display="block";
      
    });
}

easy.addEventListener("click",function (){  
    frage(questionsEasy);
});

hard.addEventListener("click",function (){  
    frage(questionshard);
});

expert.addEventListener("click",function (){  
    frage(questionsexpert);
});