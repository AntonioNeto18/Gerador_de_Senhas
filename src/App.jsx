import { useState } from "react"
import Header from "./components/Header"

function App() {

  const [incluiLetraMaiuscula, setIncluiLetraMaiuscula] = useState(false)
  const [incluiLetraMinuscula, setIncluiLetraMinuscula] = useState(false)
  const [incluiNumeros, setIncluiNumeros] = useState(false)
  const [incluiSimbolos, setIncluiSimbolos] = useState(false)
  const [length, setLegth] = useState()
  const [senha, setSenha] = useState("")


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
        <section className="relative w-3/5 h-fit pb-5 border border-white rounded-2xl">
          <div className="w-full h-full absolute top-0 left-0 bg-white opacity-10 blur-3xl rounded-2xl"></div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              gerarSenha()
            }}
            className="flex flex-col gap-5 mt-5 px-10"
          >
            <div className="flex flex-col gap-2 pb-2 border-b-2 border-gray-500 w-full">
              <label
                className="text-white text-xl"
              >
                Quantos caracteres a senha deve conter?
              </label>
              <input
                type="number"
                className="bg-white text-black text-lg pl-1 z-10"
                placeholder="Quantos caracteres a senha deve conter"
                value={length}
                onChange={(e) => {
                  setLegth(e.target.value)
                }}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">

              {[
                { label: "Letra Maiúscula?", state: incluiLetraMaiuscula, setter: setIncluiLetraMaiuscula },
                { label: "Letra Minúscula?", state: incluiLetraMinuscula, setter: setIncluiLetraMinuscula },
                { label: "Números?", state: incluiNumeros, setter: setIncluiNumeros },
                { label: "Simbolos?", state: incluiSimbolos, setter: setIncluiSimbolos }
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 pb-2 border-b-2 border-gray-500"
                >
                  <label
                    className="text-white text-lg"
                  >
                    {item.label}
                  </label>
                  <input
                    className="w-5 h-5 z-10 cursor-pointer"
                    type="checkbox"
                    value={item.state}
                    onChange={(e) => {
                      item.setter(e.target.checked)
                    }}
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-green-500 text-xl uppercase text-white cursor-pointer transition-all duration-300 hover:bg-green-600 z-10"
            >
              Gerar
            </button>
          </form>
          <div
            className="px-10"
          >
            <span className="text-white text-lg flex items-center justify-center bg-slate-900 rounded-lg h-10 mt-5">
              {senha || "SENHA"}
            </span>
          </div>
        </section>
      </main>
    </section>
  )
}

export default App
