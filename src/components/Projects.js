<<<<<<< HEAD
function Projects() {
  const projetos = [
    {
      nome: "Portfólio Pessoal",
      descricao: "Site desenvolvido e publicado no GitHub Pages.",
      link: "https://raiomara.github.io/Portif-lio-Raiomara/"
    }
  ];

  return (
    <section>
      <h2>Meu Projeto</h2>

      {projetos.map((proj, index) => (
        <div className="card" key={index}>
          <h3>{proj.nome}</h3>
          <p>{proj.descricao}</p>

          <a href={proj.link} target="_blank" rel="noreferrer">
             Acessar projeto
          </a>
        </div>
      ))}
    </section>
  );
}

export default Projects;
=======
function Projects() {
  const projetos = [
    {
      nome: "Portfólio Pessoal",
      descricao: "Site desenvolvido e publicado no GitHub Pages.",
      link: "https://raiomara.github.io/Portif-lio-Raiomara/"
    }
  ];

  return (
    <section>
      <h2>Meu Projeto</h2>

      {projetos.map((proj, index) => (
        <div className="card" key={index}>
          <h3>{proj.nome}</h3>
          <p>{proj.descricao}</p>

          <a href={proj.link} target="_blank" rel="noreferrer">
             Acessar projeto
          </a>
        </div>
      ))}
    </section>
  );
}

export default Projects;
>>>>>>> eaffdba9a51f7e2e4f7730e2c45309f664788657
