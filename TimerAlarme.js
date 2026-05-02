const div_relogio=document.getElementById("relogio")
const div_data=document.getElementById("data")
const btn_ativar=document.getElementById("btn_ativar")
const btn_parar=document.getElementById("btn_parar")
const tmp_alarme=document.getElementById("tmp_alarme")
const hora_alarme=document.getElementById("hora_alarme")
const timer=document.getElementById("timer")


let som_alarme = new Audio("6.mp3") // coloque a musica que deseja usar
som_alarme.loop=1

let ts_atual=null
let ts_alarme=null
let alarme_ativado=false
let alarme_tocando=false

btn_ativar.addEventListener("click",()=>{
    ts_atual=Date.now()
    ts_alarme=ts_atual+(tmp_alarme.value*1000)
    alarme_ativado=true
    const dt_alarme=new Date(ts_alarme)
    hora_alarme.innerHTML="Hora do Alarme: "+dt_alarme.getHours()+":"+dt_alarme.getMinutes()+":"+dt_alarme.getSeconds()

})
btn_parar.addEventListener("click",(evt)=>{
    alarme_ativado=false
    alarme_tocando=false
    hora_alarme.innerHTML="Hora do Alarme:"
    timer.classList.remove("alarme")
    som_alarme.pause()
    som_alarme.currentTime = 0;
})


const data=()=>{
    const data=new Date()
    const data_completa=data.toLocaleDateString()
    div_data.innerHTML=data_completa
}
data()


const relogio=()=>{
    const data= new Date()
    const hora_completa= data.toLocaleTimeString()
    div_relogio.innerHTML=hora_completa
    if(alarme_ativado && !alarme_tocando){
        if(data.getTime()>= ts_alarme){
            alarme_tocando=true
            som_alarme.play()
            timer.classList.add("alarme")
        }
    }
}

const intervalo=setInterval(relogio,1000)