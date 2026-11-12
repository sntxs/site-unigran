type StudentBadgeProps = {
  nome: string;
  semestre: number;
  areaDeInteresse: string;
  destaque?: boolean;
};

function StudentBadge({
  nome,
  semestre,
  areaDeInteresse,
  destaque = false,
}: StudentBadgeProps) {
  return (
    <article
      className={`grid max-w-sm gap-2 rounded-lg border p-4 md:p-6 ${
        destaque == true
          ? "border-blue-800 bg-blue-600 text-white"
          : "border-black-300 bg-white text-black"
      }`}
    >
      <header>
        <h2 className="text-xl font-bold">{nome}</h2>
      </header>

      <p className="text-sm font-medium">Semestre: {semestre}</p>
      <p className="text-sm font-medium">Area de interesse: {areaDeInteresse}</p>
    </article>
  );
}

export default StudentBadge;


//se for chamar é desse jeito


//<StudentBadge nome="Enzao" semestre={2} areaDeInteresse="Back-end" />
//<StudentBadge nome="Marcao" semestre={2} areaDeInteresse="Front-end" destaque />