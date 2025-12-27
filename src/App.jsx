import { useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Form from "./components/Form"

function App() {

  const [incluiLetraMaiuscula, setIncluiLetraMaiuscula] = useState(false)
  const [incluiLetraMinuscula, setIncluiLetraMinuscula] = useState(false)
  const [incluiNumeros, setIncluiNumeros] = useState(false)
  const [incluiSimbolos, setIncluiSimbolos] = useState(false)
  const [length, setLegth] = useState()
  const [senha, setSenha] = useState("")

  const opcoes = [
    { label: "Letra Maiúscula?", state: incluiLetraMaiuscula, setter: setIncluiLetraMaiuscula },
    { label: "Letra Minúscula?", state: incluiLetraMinuscula, setter: setIncluiLetraMinuscula },
    { label: "Números?", state: incluiNumeros, setter: setIncluiNumeros },
    { label: "Simbolos?", state: incluiSimbolos, setter: setIncluiSimbolos }
  ]


  function gerarSenha() {
    let caracteres = "";
    let novaSenha = "";

    if (length === 0) return null;

    if (incluiLetraMaiuscula) caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (incluiLetraMinuscula) caracteres += "abcdefghijklmnopqrstuvwxyz";
    if (incluiNumeros) caracteres += "0123456789";
    if (incluiSimbolos) caracteres += "!@#$%&";

    if (caracteres.length === 0) return null;

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * caracteres.length);
      novaSenha += caracteres[index];
    }

    setSenha(novaSenha);
  }


  return (
    <section className="bg-slate-800 h-screen">
      <Header />
      <main className="flex justify-center items-center py-10 h-10/12 w-full">
        <section className="relative md:w-3/5 h-fit pb-5 md:border border-white rounded-2xl">

          <Form 
            incluiLetraMaiuscula={incluiLetraMaiuscula} setIncluiLetraMaiuscula={setIncluiLetraMaiuscula}
            incluiLetraMinuscula={incluiLetraMinuscula} setIncluiLetraMinuscula={setIncluiLetraMinuscula}
            incluiNumeros={incluiNumeros} setIncluiNumeros={setIncluiNumeros}
            incluiSimbolos={incluiSimbolos} setIncluiSimbolos={setIncluiSimbolos}
            length={length} setLegth={setLegth}
            gerarSenha={gerarSenha}
            opcoes={opcoes}
          />
          
          <div
            className="px-10"
          >
            <span className="text-white text-lg flex items-center justify-center bg-slate-900 rounded-lg h-10 mt-5">
              {senha || "SENHA"}
            </span>
          </div>
        </section>
      </main>
      <Footer />
    </section>
  )
}

export default App
