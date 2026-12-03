
import { useEffect, useState } from "react";
import { Link } from "react-router";

type UsuarioLogado = {
  id: number;
  nome: string;
  email: string;
  tipoUsuario: string;
};

type Emprestimo = {
  id: number;
  nomeAluno: string;
  tituloLivro: string;
  dataEmprestimo: string;
  dataDevolucaoPrevista: string | null;
  dataDevolucao: string | null;
  status: string;
};

export default function MinhaConta() {
  const [usuario, setUsuario] = useState<UsuarioLogado | null>(null);
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([]);
  const [abaAtiva, setAbaAtiva] = useState("ativos");
  const [carregando, setCarregando] = useState(true);
  const [devolvendo, setDevolvendo] = useState<number | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const dadosSalvos = localStorage.getItem("bibliotecaUsuario");

    if (!dadosSalvos) {
      setErro("Você precisa entrar na sua conta para acessar esta página.");
      setCarregando(false);
      return;
    }

    try {
      const usuarioSalvo = JSON.parse(dadosSalvos) as UsuarioLogado;
      setUsuario(usuarioSalvo);

      if (usuarioSalvo.tipoUsuario !== "ALUNO") {
        setErro("Esta área é exclusiva para alunos.");
        setCarregando(false);
        return;
      }

      buscarEmprestimos(usuarioSalvo.id);
    } catch {
      localStorage.removeItem("bibliotecaUsuario");
      setErro("Não foi possível identificar o usuário. Faça login novamente.");
      setCarregando(false);
    }
  }, []);

  async function buscarEmprestimos(alunoId: number) {
    try {
      setCarregando(true);
      setErro("");

      const resposta = await fetch(
        `http://localhost:8080/api/emprestimos/aluno/${alunoId}`
      );

      if (!resposta.ok) {
        throw new Error("Não foi possível carregar seus empréstimos.");
      }

      const dados: Emprestimo[] = await resposta.json();
      setEmprestimos(dados);
    } catch (erro) {
      console.error("Erro ao buscar empréstimos:", erro);

      setErro(
        erro instanceof Error
          ? erro.message
          : "Ocorreu um erro ao carregar os empréstimos."
      );
    } finally {
      setCarregando(false);
    }
  }

  async function registrarDevolucao(emprestimoId: number) {
    if (!usuario) return;

    const confirmar = window.confirm(
      "Deseja realmente informar a devolução deste livro?"
    );

    if (!confirmar) return;

    try {
      setDevolvendo(emprestimoId);
      setErro("");

      const resposta = await fetch(
        `http://localhost:8080/api/emprestimos/${emprestimoId}/devolucao`,
        {
          method: "PUT",
        }
      );

      if (!resposta.ok) {
        throw new Error("Não foi possível registrar a devolução.");
      }

      await buscarEmprestimos(usuario.id);
      setAbaAtiva("devolvidos");
    } catch (erro) {
      setErro(
        erro instanceof Error
          ? erro.message
          : "Erro ao registrar a devolução."
      );
    } finally {
      setDevolvendo(null);
    }
  }

  function formatarData(data: string | null | undefined) {
    if (!data) return "Não informada";

    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
  }

  const livrosAtivos = emprestimos.filter(
    (emprestimo) => emprestimo.status?.toUpperCase() === "ATIVO"
  );

  const livrosDevolvidos = emprestimos.filter(
    (emprestimo) => emprestimo.status?.toUpperCase() === "DEVOLVIDO"
  );

  function handleSair() {
    localStorage.removeItem("bibliotecaUsuario");
    window.location.href = "/login";
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-gray-800 bg-[#333333] px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/" className="font-serif text-lg hover:text-red-400">
            Biblioteca Virtual Sanico Teles
          </Link>

          <Link
            to="/"
            className="text-sm text-gray-300 transition hover:text-white"
          >
            Voltar para a biblioteca
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-10">
          <p className="mb-2 text-sm uppercase tracking-widest text-red-400">
            Área do aluno
          </p>

          <h1 className="font-serif text-3xl">Minha conta</h1>

          {usuario && (
            <p className="mt-3 text-gray-400">
              Olá, {usuario.nome}! Aqui você pode acompanhar seus empréstimos.
            </p>
          )}
        </div>

        {erro && (
          <div className="mb-6 rounded-lg border border-red-800 bg-red-950/40 p-4 text-sm text-red-300">
            {erro}

            {!usuario && (
              <div className="mt-3">
                <Link to="/login" className="font-bold underline">
                  Ir para o login
                </Link>
              </div>
            )}
          </div>
        )}

        {usuario && usuario.tipoUsuario === "ALUNO" && (
          <>
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setAbaAtiva("ativos")}
                className={`rounded-xl border p-5 text-left transition ${
                  abaAtiva === "ativos"
                    ? "border-red-600 bg-[#35131f]"
                    : "border-gray-800 bg-[#151515] hover:border-gray-600"
                }`}
              >
                <p className="text-sm text-gray-400">
                  Livros para devolver
                </p>
                <p className="mt-2 text-3xl font-bold">
                  {livrosAtivos.length}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setAbaAtiva("devolvidos")}
                className={`rounded-xl border p-5 text-left transition ${
                  abaAtiva === "devolvidos"
                    ? "border-red-600 bg-[#35131f]"
                    : "border-gray-800 bg-[#151515] hover:border-gray-600"
                }`}
              >
                <p className="text-sm text-gray-400">
                  Livros devolvidos
                </p>
                <p className="mt-2 text-3xl font-bold">
                  {livrosDevolvidos.length}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setAbaAtiva("dados")}
                className={`rounded-xl border p-5 text-left transition ${
                  abaAtiva === "dados"
                    ? "border-red-600 bg-[#35131f]"
                    : "border-gray-800 bg-[#151515] hover:border-gray-600"
                }`}
              >
                <p className="text-sm text-gray-400">Meus dados</p>
                <p className="mt-2 text-lg font-bold">
                  Consultar cadastro
                </p>
              </button>
            </div>

            {carregando ? (
              <p className="py-10 text-center text-gray-400">
                Carregando informações...
              </p>
            ) : (
              <>
                {abaAtiva === "ativos" && (
                  <section>
                    <h2 className="mb-5 font-serif text-2xl">
                      Livros para devolver
                    </h2>

                    {livrosAtivos.length === 0 ? (
                      <p className="rounded-xl border border-gray-800 bg-[#151515] p-6 text-gray-400">
                        Você não possui livros emprestados no momento.
                      </p>
                    ) : (
                      <div className="grid gap-4 md:grid-cols-2">
                        {livrosAtivos.map((livro) => (
                          <div
                            key={livro.id}
                            className="rounded-xl border border-gray-800 bg-[#151515] p-5"
                          >
                            <h3 className="mb-3 text-lg font-serif">
                              {livro.tituloLivro}
                            </h3>

                            <p className="mb-2 text-sm text-gray-400">
                              Data do empréstimo:{" "}
                              <span className="text-white">
                                {formatarData(livro.dataEmprestimo)}
                              </span>
                            </p>

                            <p className="text-sm text-gray-400">
                              Data prevista para devolução:{" "}
                              <span className="font-semibold text-white">
                                {formatarData(livro.dataDevolucaoPrevista)}
                              </span>
                            </p>

                            <span className="mt-4 inline-block rounded-full bg-green-900/40 px-3 py-1 text-xs text-green-300">
                              Empréstimo ativo
                            </span>

                            <button
                              type="button"
                              onClick={() => registrarDevolucao(livro.id)}
                              disabled={devolvendo !== null}
                              className="mt-5 block w-full rounded-lg bg-[#a2234e] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#851b3f] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {devolvendo === livro.id
                                ? "Registrando devolução..."
                                : "Informar devolução"}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                )}

                {abaAtiva === "devolvidos" && (
                  <section>
                    <h2 className="mb-5 font-serif text-2xl">
                      Livros devolvidos
                    </h2>

                    {livrosDevolvidos.length === 0 ? (
                      <p className="rounded-xl border border-gray-800 bg-[#151515] p-6 text-gray-400">
                        Você ainda não possui livros devolvidos.
                      </p>
                    ) : (
                      <div className="grid gap-4 md:grid-cols-2">
                        {livrosDevolvidos.map((livro) => (
                          <div
                            key={livro.id}
                            className="rounded-xl border border-gray-800 bg-[#151515] p-5"
                          >
                            <h3 className="mb-3 text-lg font-serif">
                              {livro.tituloLivro}
                            </h3>

                            <p className="mb-2 text-sm text-gray-400">
                              Data do empréstimo:{" "}
                              <span className="text-white">
                                {formatarData(livro.dataEmprestimo)}
                              </span>
                            </p>

                            <p className="mb-2 text-sm text-gray-400">
                              Data prevista para devolução:{" "}
                              <span className="text-white">
                                {formatarData(livro.dataDevolucaoPrevista)}
                              </span>
                            </p>

                            <p className="text-sm text-gray-400">
                              Data da devolução realizada:{" "}
                              <span className="text-white">
                                {formatarData(livro.dataDevolucao)}
                              </span>
                            </p>

                            <span className="mt-4 inline-block rounded-full bg-blue-900/40 px-3 py-1 text-xs text-blue-300">
                              Livro devolvido
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                )}

                {abaAtiva === "dados" && usuario && (
                  <section>
                    <h2 className="mb-5 font-serif text-2xl">
                      Meus dados
                    </h2>

                    <div className="max-w-xl rounded-xl border border-gray-800 bg-[#151515] p-6">
                      <div className="mb-5">
                        <p className="mb-1 text-sm text-gray-400">Nome</p>
                        <p>{usuario.nome}</p>
                      </div>

                      <div className="mb-5">
                        <p className="mb-1 text-sm text-gray-400">
                          E-mail cadastrado
                        </p>
                        <p>{usuario.email}</p>
                      </div>

                      <div>
                        <p className="mb-1 text-sm text-gray-400">
                          Tipo de usuário
                        </p>
                        <p>Aluno</p>
                      </div>
                    </div>
                  </section>
                )}
              </>
            )}

            <div className="mt-12 border-t border-gray-800 pt-6">
              <button
                type="button"
                onClick={handleSair}
                className="rounded bg-[#a2234e] px-5 py-2 text-sm font-semibold transition hover:bg-[#851b3f]"
              >
                Sair da conta
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
