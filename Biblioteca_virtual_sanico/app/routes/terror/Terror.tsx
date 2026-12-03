
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import type { Route } from "../+types/terror";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Livros de Terror - Biblioteca Virtual Sanico Teles" },
    { name: "description", content: "Confira a lista de livros da categoria Terror." },
  ];
}

const logoImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9WQGkk_VfPS_e3Nmeilj9g3MXf5cEIHZvCO3CPi8x7i5a674E1rj1Oxw&s=10";

const contentImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVu9IctVB20ko_5Wt7d1T4IbE0EnitIezWYPBeZHAJipKDD5ir2rIGJpxr&s=10";

const livrosTerror = [
  {
    id: 1,
    titulo: "A rainha vermelha",
    descricao:
      "A Rainha Vermelha conta a história de Mare Barrow, uma garota pobre que vive em um mundo dividido entre Vermelhos e Prateados. Mesmo sendo Vermelha, ela descobre possuir poderes especiais e passa a viver entre a elite, entrando em um perigoso jogo de segredos, traições e luta pelo poder.",
    img: contentImage,
  },
  {
    id: 2,
    titulo: "A rainha vermelha",
    descricao:
      "A Rainha Vermelha conta a história de Mare Barrow, uma garota pobre que vive em um mundo dividido entre Vermelhos e Prateados. Mesmo sendo Vermelha, ela descobre possuir poderes especiais e passa a viver entre a elite, entrando em um perigoso jogo de segredos, traições e luta pelo poder.",
    img: contentImage,
  },
];

type UsuarioLogado = {
  id: number;
  nome: string;
  email: string;
  tipoUsuario: string;
};

type Livro = {
  id: number;
  titulo: string;
  autor?: string;
};

export default function Terror() {
  const [usuario, setUsuario] = useState<UsuarioLogado | null>(null);
  const navigate = useNavigate();

  // Estados do empréstimo
  const [livroSelecionado, setLivroSelecionado] = useState<Livro | null>(null);
  const [dataDevolucao, setDataDevolucao] = useState("");
  const [enviandoEmprestimo, setEnviandoEmprestimo] = useState(false);
  const [erroEmprestimo, setErroEmprestimo] = useState("");
  const [emprestimoConcluido, setEmprestimoConcluido] = useState(false);

  // Data mínima para devolução: amanhã
  const amanha = new Date();
  amanha.setDate(amanha.getDate() + 1);

  const dataMinima = [
    amanha.getFullYear(),
    String(amanha.getMonth() + 1).padStart(2, "0"),
    String(amanha.getDate()).padStart(2, "0"),
  ].join("-");

  useEffect(() => {
    const usuarioSalvo = localStorage.getItem("bibliotecaUsuario");

    if (usuarioSalvo) {
      try {
        setUsuario(JSON.parse(usuarioSalvo));
      } catch {
        localStorage.removeItem("bibliotecaUsuario");
      }
    }
  }, []);

  function sair() {
    localStorage.removeItem("bibliotecaUsuario");
    setUsuario(null);
    navigate("/");
  }

  // Abre a janela de empréstimo
  const handleAbrirEmprestimo = (livro: Livro) => {
    if (!usuario || usuario.tipoUsuario !== "ALUNO") {
      navigate("/login");
      return;
    }

    setLivroSelecionado(livro);
    setDataDevolucao("");
    setErroEmprestimo("");
    setEmprestimoConcluido(false);
  };

  // Fecha a janela de empréstimo
  const handleFecharEmprestimo = () => {
    setLivroSelecionado(null);
    setDataDevolucao("");
    setErroEmprestimo("");
    setEmprestimoConcluido(false);
  };

  // Envia a solicitação de empréstimo ao backend
  const handleConfirmarEmprestimo = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!usuario || !livroSelecionado) {
      setErroEmprestimo("Não foi possível identificar o aluno ou o livro.");
      return;
    }

    if (!dataDevolucao) {
      setErroEmprestimo("Selecione a data de devolução.");
      return;
    }

    setEnviandoEmprestimo(true);
    setErroEmprestimo("");

    try {
      const resposta = await fetch("http://localhost:8080/api/emprestimos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          alunoId: usuario.id,
          livroId: livroSelecionado.id,
          dataDevolucao: dataDevolucao,
        }),
      });

      const textoResposta = await resposta.text();

      if (!resposta.ok) {
        let mensagem = "Não foi possível realizar o empréstimo.";

        if (textoResposta) {
          try {
            const dadosErro = JSON.parse(textoResposta);
            mensagem =
              dadosErro.mensagem ||
              dadosErro.message ||
              dadosErro.erro ||
              mensagem;
          } catch {
            mensagem = textoResposta;
          }
        }

        throw new Error(mensagem);
      }

      setEmprestimoConcluido(true);
    } catch (erro: unknown) {
      console.error("Erro ao realizar empréstimo:", erro);

      setErroEmprestimo(
        erro instanceof Error
          ? erro.message
          : "Ocorreu um erro ao realizar o empréstimo."
      );
    } finally {
      setEnviandoEmprestimo(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-serif">
      {/* HEADER PRINCIPAL */}
      <header className="border-b border-gray-800 bg-[#333333] px-6 py-3 font-sans">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {/* LOGO E NOME */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gray-500 bg-white">
              <img src={logoImage} alt="Logo" className="h-full w-full object-cover" />
            </div>
            <span className="text-sm font-serif tracking-wide text-white">
              Biblioteca Virtual Sanico Teles
            </span>
          </Link>

          {/* BARRA DE PESQUISA */}
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Pesquisa de livros"
              className="w-full rounded-full bg-white px-9 py-1 text-sm text-black placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-600"
            />
            <svg
              className="absolute left-3 top-2.5 h-4 w-4 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* ÁREA DO USUÁRIO */}
          <div className="flex items-center gap-3 text-xs">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-600 text-white">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>

            <div className="leading-tight">
              {usuario ? (
                <>
                  <p className="text-gray-300">
                    Olá, {usuario.nome.split(" ")[0]}!
                  </p>
                  <p className="text-white">
                    {usuario.tipoUsuario === "BIBLIOTECARIA"
                      ? "Bibliotecária"
                      : "Aluno"}
                  </p>
                  <button
                    type="button"
                    onClick={sair}
                    className="font-bold text-red-500 hover:underline"
                  >
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <p className="text-gray-300">Olá, visitante</p>
                  <Link to="/login" className="font-bold hover:underline">
                    Entre ou Cadastre-se
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* SUB-HEADER / CATEGORIAS */}
      <nav className="border-b border-gray-900 bg-black px-6 py-3 font-serif">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-10 text-sm">
          <Link to="/" className="flex items-center gap-2 hover:text-red-500">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Todas as categorias
          </Link>
          <Link to="/capa-dura" className="hover:text-red-500">Capa dura</Link>
          <Link to="/fantasia" className="hover:text-red-500">Fantasia</Link>
          <Link to="/romance" className="hover:text-red-500">Romance</Link>
          <Link to="/kids" className="hover:text-red-500">KIDS</Link>
          <Link to="/suspense" className="hover:text-red-500">Suspense</Link>
          <Link to="/aventura" className="hover:text-red-500">Aventura</Link>
          <Link to="/terror" className="text-red-500 font-bold hover:text-red-400">Terror</Link>
        </div>
      </nav>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="mb-14 text-center text-4xl tracking-wide">
          Livros de Terror
        </h1>

        <div className="flex flex-col gap-16">
          {livrosTerror.map((livro) => (
            <div key={livro.id} className="flex flex-col items-center gap-8 md:flex-row md:items-start">

              {/* CARD DA ESQUERDA (IMAGEM + TÍTULO) */}
              <div className="w-full max-w-xs rounded-xl border border-gray-800 bg-[#17171c] p-4 text-center shadow-2xl">
                <div className="mb-2 flex justify-end">
                  <button type="button" aria-label="Opções" className="text-gray-400 hover:text-white">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                  </button>
                </div>
                <div className="mb-6 flex h-48 w-full items-center justify-center overflow-hidden rounded bg-[#2b2b36]">
                  <img src={livro.img} alt={livro.titulo} className="h-full w-full object-cover" />
                </div>
                <h3 className="mb-2 text-xl tracking-wide text-white">{livro.titulo}</h3>
              </div>

              {/* LADO DIREITO (BALÃO AZUL CLARO + BOTÃO CINZA CLARO) */}
              <div className="flex flex-1 flex-col justify-between self-stretch pt-2">
                <div className="relative rounded-sm bg-[#d0e3ff] p-6 text-black shadow-md">
                  <div className="absolute left-[-10px] top-8 hidden h-0 w-0 border-y-[8px] border-r-[10px] border-y-transparent border-r-[#d0e3ff] md:block"></div>
                  <p className="text-xs leading-relaxed text-black font-sans font-medium">
                    {livro.descricao}
                  </p>
                </div>

                <div className="mt-8 flex justify-center md:justify-end">
                  <button
                    type="button"
                    onClick={() => handleAbrirEmprestimo(livro)}
                    className="w-full rounded bg-[#e2e2e2] py-2 text-xs font-serif text-black hover:bg-white transition-colors md:w-56 shadow"
                  >
                    adicione seu livro
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </main>

      {/* JANELA DE EMPRÉSTIMO */}
      {livroSelecionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6">
          <div className="w-full max-w-md rounded-2xl border border-gray-700 bg-[#17151d] p-6 shadow-2xl">
            {!emprestimoConcluido ? (
              <>
                <h2 className="mb-2 text-center font-serif text-2xl text-white">
                  Solicitar empréstimo
                </h2>

                <p className="mb-6 text-center text-sm text-gray-400">
                  Confira o livro e escolha a data de devolução.
                </p>

                <div className="mb-5 rounded-lg bg-[#24212b] p-4">
                  <p className="text-xs text-gray-400">Livro selecionado</p>
                  <p className="mt-1 font-serif text-lg text-white">
                    {livroSelecionado.titulo}
                  </p>
                  {livroSelecionado.autor && (
                    <p className="mt-1 text-xs text-gray-400">
                      Autor: {livroSelecionado.autor}
                    </p>
                  )}
                </div>

                <form onSubmit={handleConfirmarEmprestimo}>
                  <label
                    htmlFor="dataDevolucao"
                    className="mb-2 block text-sm text-gray-300"
                  >
                    Data prevista para devolução
                  </label>

                  <input
                    id="dataDevolucao"
                    type="date"
                    min={dataMinima}
                    value={dataDevolucao}
                    onChange={(e) => setDataDevolucao(e.target.value)}
                    required
                    className="w-full rounded-lg border border-gray-600 bg-white px-3 py-3 text-sm text-black outline-none focus:ring-2 focus:ring-red-600"
                  />

                  {erroEmprestimo && (
                    <p className="mt-3 text-sm text-red-400">
                      {erroEmprestimo}
                    </p>
                  )}

                  <div className="mt-6 flex flex-col gap-3">
                    <button
                      type="submit"
                      disabled={enviandoEmprestimo}
                      className="w-full rounded-lg bg-[#a2234e] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#851b3f] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {enviandoEmprestimo ? "Enviando..." : "Confirmar empréstimo"}
                    </button>

                    <button
                      type="button"
                      onClick={handleFecharEmprestimo}
                      disabled={enviandoEmprestimo}
                      className="w-full py-2 text-sm text-gray-400 hover:text-white disabled:opacity-60"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center">
                <div className="mb-4 text-4xl text-green-500">✓</div>

                <h2 className="mb-3 font-serif text-2xl text-white">
                  Empréstimo confirmado!
                </h2>

                <p className="mb-2 text-sm text-gray-300">
                  O livro <strong>{livroSelecionado.titulo}</strong> foi
                  registrado na sua conta.
                </p>

                <p className="mb-6 text-sm text-gray-400">
                  Data prevista para devolução:{" "}
                  {new Date(`${dataDevolucao}T00:00:00`).toLocaleDateString("pt-BR")}
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/minha-conta")}
                  className="w-full rounded-lg bg-[#a2234e] py-3 text-sm font-semibold text-white hover:bg-[#851b3f]"
                >
                  Ir para Minha Conta
                </button>

                <button
                  type="button"
                  onClick={handleFecharEmprestimo}
                  className="mt-3 w-full py-2 text-sm text-gray-400 hover:text-white"
                >
                  Continuar navegando
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
