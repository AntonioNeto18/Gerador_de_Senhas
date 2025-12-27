const Form = ({ incluiLetraMaiuscula, setIncluiLetraMaiuscula, incluiLetraMinuscula, setIncluiLetraMinuscula, incluiNumeros, setIncluiNumeros, incluiSimbolos, setIncluiSimbolos, length, setLegth, gerarSenha, opcoes }) => {
  return (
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

        {opcoes.map((item, index) => (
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
  )
}

export default Form