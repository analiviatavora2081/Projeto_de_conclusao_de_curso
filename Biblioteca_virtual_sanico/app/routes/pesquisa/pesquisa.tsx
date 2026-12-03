**Substituição do arquivo `pesquisa.tsx`**

Apague o conteúdo atual e cole o código completo abaixo:

```tsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import type { Route } from "../../+types/pesquisa";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pesquisa - Biblioteca Virtual Sanico Teles" },
    {
      name: "description",
      content: "Pesquise livros na Biblioteca Virtual Sanico Teles.",
    },
  ];
}

const logoImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9WQGkk_VfPS_e3Nmeilj9g3MXf5cEIHZvCO3CPi8x7i5a674E1rj1Oxw&s=10";

type Livro = {
  id: number;
  titulo: string;
  autor: string;
  editora: string;
  quantidade: number;
  categoria: string;
  descricao: string;
  imagem: string;
};

type UsuarioLogado = {
  id: number;
  nome: string;
  email: string;
  tipoUsuario: string;
};

export default function Pesquisa() {
  const [termo, setTermo] = useState("");
  const [focado, setFocado] = useState(false);
  const [livros, setLivros] = useState<Livro[]>([]);
  const [livroSelecionado, setLivroSelecionado] =
    useState<Livro | null>(null);
  const [usuario, setUsuario] = useState<UsuarioLogado | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const navigate = useNavigate();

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

  useEffect(() => {
    async function carregarLivros() {
      try {
        setCarregando(true);
        setErro("");

        const resposta = await fetch("http://localhost:8080/api/livros");

        if (!resposta.ok) {
          throw new Error("Não foi possível carregar os livros.");
        }

        const dados: Livro[] = await resposta.json();
        setLivros(dados);
      } catch (erro) {
        setErro(
          erro instanceof Error
            ? erro.message
            : "Erro ao carregar os livros."
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarLivros();
  }, []);

  function sair() {
    localStorage.removeItem("bibliotecaUsuario");
    setUsuario(null);
    navigate("/");
  }

  const sugestoes = livros.filter((livro) =>
    livro.titulo.toLowerCase().includes(termo.trim().toLowerCase())
  );

  function selecionarLivro(livro: Livro) {
    setLivroSelecionado(livro);
    setTermo(livro.titulo);
    setFocado(false);
  }

  return (
    <div className="min-h-screen bg-[#222222] text-white font-serif">
      {/* HEADER */}
      <header className="border-b border-gray-800 bg-[#333333] px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 hover:opacity-90 transition-opacity"
          >
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gray-500 bg-white">
              <img
                src={logoImage}
                alt="Logo"
                className="h-full w-full object-cover"
              />
            </div>

            <span className="text-lg font-serif tracking-wide text-white">
              Biblioteca Virtual Sanico Teles
            </span>
          </Link>

          {/* ÁREA DO USUÁRIO */}
          <div className="flex items-center gap-3 text-xs font-sans">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-600 text-white">
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                  clipRule="evenodd"
                />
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

                  <Link
                    to="/login"
                    className="font-bold text-white hover:underline"
                  >
                    Entre ou Cadastre-se
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ÁREA DE PESQUISA */}
      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 py-10">
        {/* BARRA DE PESQUISA */}
        <div className="relative mb-12 w-full max-w-xl">
          <div className="relative flex items-center">
            <svg
              className="absolute left-4 z-10 h-5 w-5 text-black"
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

            <input
              type="text"
              value={termo}
              onChange={(e) => {
                setTermo(e.target.value);
                setLivroSelecionado(null);
                setFocado(true);
              }}
              onFocus={() => setFocado(true)}
              placeholder="Pesquisa de livros"
              className="w-full rounded-full bg-white py-2.5 pl-12 pr-4 text-black placeholder-gray-600 outline-none shadow-md font-sans"
            />
          </div>

          {/* SUGESTÕES */}
          {focado && termo.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-0 z-20 overflow-hidden rounded-3xl bg-white pb-4 pt-12 text-black shadow-2xl">
              <div className="flex flex-col border-t border-gray-200">
                {carregando ? (
                  <p className="px-6 py-3 text-center text-sm text-gray-500">
                    Carregando livros...
                  </p>
                ) : sugestoes.length > 0 ? (
                  sugestoes.map((livro) => (
                    <button
                      key={livro.id}
                      type="button"
                      onClick={() => selecionarLivro(livro)}
                      className="px-6 py-2 text-center text-sm uppercase tracking-wider hover:bg-gray-100 font-serif"
                    >
                      {livro.titulo}
                    </button>
                  ))
                ) : (
                  <p className="px-6 py-3 text-center text-sm text-gray-500 font-sans">
                    Nenhum livro encontrado.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* MENSAGENS */}
        {erro && (
          <div className="mb-6 w-full rounded-lg bg-red-900/40 p-4 text-center text-sm text-red-300">
            {erro}
          </div>
        )}

        {/* CARREGAMENTO */}
        {carregando && (
          <p className="mt-8 text-center text-gray-400">
            Carregando livros do acervo...
          </p>
        )}

        {/* LIVRO SELECIONADO */}
        {livroSelecionado ? (
          <div className="mt-4 flex w-full flex-col items-start justify-center gap-6 md:flex-row">
            {/* CAPA */}
            <div className="flex h-80 w-full items-center justify-center overflow-hidden rounded-3xl bg-[#e2e2e2] p-4 shadow-lg md:w-80">
              {livroSelecionado.imagem ? (
                <img
                  src={livroSelecionado.imagem}
                  alt={livroSelecionado.titulo}
                  className="h-full w-full rounded-2xl object-contain"
                />
              ) : (
                <p className="text-center text-gray-600">
                  Capa não cadastrada
                </p>
              )}
            </div>

            {/* DESTAQUE */}
            <div className="hidden h-80 w-20 items-center justify-center overflow-hidden rounded-3xl bg-[#e2e2e2] shadow-lg md:flex">
              {livroSelecionado.imagem && (
                <img
                  src={livroSelecionado.imagem}
                  alt="Destaque do livro"
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {/* INFORMAÇÕES */}
            <div className="flex h-80 flex-1 flex-col justify-between py-2">
              <div className="space-y-3 font-serif text-lg">
                <p>
                  <span className="font-semibold">Autor:</span>{" "}
                  <span className="border-b border-dashed border-gray-500 pb-0.5">
                    {livroSelecionado.autor}
                  </span>
                </p>

                <p>
                  <span className="font-semibold">Livro:</span>{" "}
                  <span className="border-b border-dashed border-gray-500 pb-0.5">
                    {livroSelecionado.titulo}
                  </span>
                </p>

                <p>
                  <span className="font-semibold">Editora:</span>{" "}
                  <span className="text-gray-300">
                    {livroSelecionado.editora || "Não informada"}
                  </span>
                </p>

                <p>
                  <span className="font-semibold">Categoria:</span>{" "}
                  <span className="text-gray-300">
                    {livroSelecionado.categoria}
                  </span>
                </p>

                <p>
                  <span className="font-semibold">Quantidade:</span>{" "}
                  <span className="text-gray-300">
                    {livroSelecionado.quantidade}
                  </span>
                </p>

                <p className="leading-relaxed">
                  <span className="font-semibold">Descrição:</span>{" "}
                  <span className="text-sm font-sans text-gray-300">
                    {livroSelecionado.descricao || "Sem descrição cadastrada."}
                  </span>
                </p>
              </div>

              {/* BOTÃO DE CADASTRO */}
              {usuario?.tipoUsuario === "BIBLIOTECARIA" && (
                <div className="mt-6">
                  <Link
                    to="/cadastro-livros"
                    className="inline-block rounded bg-[#e0e0e0] px-6 py-2 text-sm font-sans text-black transition-colors hover:bg-white"
                  >
                    Adicionar livro
                  </Link>
                </div>
              )}
            </div>
          </div>
        ) : (
          !carregando && (
            <div className="mt-12 text-center font-sans text-gray-400">
              <p>
                Digite o nome de um livro na barra acima para pesquisar.
              </p>

              {!erro && livros.length === 0 && (
                <p className="mt-3 text-sm">
                  Ainda não existem livros cadastrados no acervo.
                </p>
              )}
            </div>
          )
        )}
      </main>
    </div>
  );
}
```

