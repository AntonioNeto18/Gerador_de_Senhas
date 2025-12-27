const Result = ({ senha }) => {
  return (
    <div
      className="px-10"
    >
      <span className="text-white text-lg flex items-center justify-center bg-slate-900 rounded-lg h-10 mt-5">
        {senha || "CLIQUE EM GERAR"}
      </span>
    </div>
  )
}

export default Result