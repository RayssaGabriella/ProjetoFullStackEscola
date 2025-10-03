// Promise
// then catch
// async await

const { reject } = require("assert")
const { resolve } = require("path")

function log(etapa){
    return console.log(etapa + new Date().toLocaleTimeString())
}

function requisicaoSimulada(nome, tempoMs = 1500,deveFalhar= false) {
    return new Promise((resolve,reject) => {
        setTimeout(()=>{
            if(deveFalhar){
                reject(new Error(`Falha em ${nome}`))
            }else{
                resolve(`${nome} concluída em ${tempoMs}`)
            }
        },tempoMs)
    })
}

function exemploThenCatch(){
    log("1. Início (sem await)");

    requisicaoSimulada("Buscar Usuário", 2000)
        .then((resultado) => { 
            log(`3. Then ${resultado}`)
        })
        .catch((erro) => {
            console.log("Erro capturando com .catch" + erro.message)
        })

    log("2. Continuou o fluxo sem esperar a promise ")
}

// exemploThenCatch()

async function exemploTryCatch(){
    log("1. Etapa com Async Await");
    try {
        const resultado = await requisicaoSimulada("Buscar Usuário", 2000);
        log("2. Resultado obtido com await" + resultado)
    } catch (error) {
        console.error(error.message)
    }
    log("3 So roda depois do Await")
}

exemploTryCatch()
