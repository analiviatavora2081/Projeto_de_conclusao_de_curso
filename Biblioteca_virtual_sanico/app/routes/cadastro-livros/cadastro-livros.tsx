
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

const logoImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9WQGkk_VfPS_e3Nmeilj9g3MXf5cEIHZvCO3CPi8x7i5a674E1rj1Oxw&s=10";

type Livro = {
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

export function meta() {
  return [
    { title: "Cadastro de Livros - Biblioteca Virtual Sanico Teles" },
    { name: "description", content: "Cadastro de livros da biblioteca" },
  ];
}

export default function CadastroLivros() {
  const [livro, setLivro] = useState<Livro>({
    titulo: "",
    autor: "",
    editora: "",
    quantidade: 1,
    categoria: "",
    descricao: "",
    imagem: "",
  });

  const [mensagem, setMensagem] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  const [usuario, setUsuario] = useState<UsuarioLogado | null>(null);
  const [verificandoAcesso, setVerificandoAcesso] = useState(true);

  const navigate = useNavigate();

  // VERIFICA SE O USUÁRIO É BIBLIOTECÁRIA
  useEffect(() => {
    const usuarioSalvo = localStorage.getItem("bibliotecaUsuario");

    if (!usuarioSalvo) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      const usuarioLogado: UsuarioLogado = JSON.parse(usuarioSalvo);

      if (usuarioLogado.tipoUsuario !== "BIBLIOTECARIA") {
        navigate("/", { replace: true });
        return;
      }

      setUsuario(usuarioLogado);
      setVerificandoAcesso(false);
    } catch {
      localStorage.removeItem("bibliotecaUsuario");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  function sair() {
    localStorage.removeItem("bibliotecaUsuario");
    setUsuario(null);
    navigate("/");
  }

  function atualizarCampo(
    campo: keyof Livro,
    valor: string | number
  ) {
    setLivro((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  }

  async function cadastrarLivro(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMensagem("");
    setCarregando(true);

    try {
      const resposta = await fetch("http://localhost:8080/api/livros", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(livro),
      });

      if (!resposta.ok) {
        const erro = await resposta.text();
        throw new Error(erro || "Não foi possível cadastrar o livro.");
      }

      setMensagem("Livro cadastrado com sucesso!");
      setTipoMensagem("sucesso");

      setLivro({
        titulo: "",
        autor: "",
        editora: "",
        quantidade: 1,
        categoria: "",
        descricao: "",
        imagem: "",
      });
    } catch (erro) {
      console.error(erro);
      setMensagem(
        erro instanceof Error
          ? erro.message
          : "Erro ao cadastrar o livro."
      );
      setTipoMensagem("erro");
    } finally {
      setCarregando(false);
    }
  }

  // NÃO MOSTRA A PÁGINA ENQUANTO VERIFICA A PERMISSÃO
  if (verificandoAcesso || !usuario) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* CABEÇALHO */}
      <header className="border-b border-gray-800 bg-[#333333] px-6 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 hover:opacity-90 transition-opacity"
          >
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gray-500 bg-white">
              <img
                src={logoImage}
                alt="Logo Sanico Teles"
                className="h-full w-full object-cover"
              />
            </div>

            <span className="text-sm font-serif tracking-wide">
              Biblioteca Virtual Sanico Teles
            </span>
          </Link>

          {/* ÁREA DO USUÁRIO */}
          <div className="flex items-center gap-3 text-xs">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-600">
              <svg
                className="h-5 w-5 text-white"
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
              <p className="text-gray-300">
                Olá, {usuario.nome.split(" ")[0]}!
              </p>

              <p className="text-white">Bibliotecária</p>

              <button
                type="button"
                onClick={sair}
                className="font-bold text-red-500 hover:underline"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* NAVEGAÇÃO */}
      <nav className="border-b border-gray-900 bg-black px-6 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-sm font-serif">
          <Link to="/" className="hover:text-red-500">
            ← Voltar para a página inicial
          </Link>

          <span className="text-red-500">
            Cadastro de livros
          </span>
        </div>
      </nav>

      {/* FORMULÁRIO */}
      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-10 text-center">
          <h1 className="mb-3 font-serif text-3xl font-light tracking-wide">
            Cadastro de Livros
          </h1>

          <p className="text-sm text-gray-400">
            Adicione novos livros ao acervo da biblioteca.
          </p>
        </div>

        <form
          onSubmit={cadastrarLivro}
          className="rounded-2xl border border-gray-800 bg-[#121118] p-6 shadow-2xl md:p-10"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* TÍTULO */}
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Título do livro *
              </label>

              <input
                type="text"
                required
                value={livro.titulo}
                onChange={(e) => atualizarCampo("titulo", e.target.value)}
                placeholder="Digite o título do livro"
                className="w-full rounded-lg border border-gray-700 bg-[#222222] px-4 py-3 text-white outline-none focus:border-[#a2234e]"
              />
            </div>

            {/* AUTOR */}
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Autor *
              </label>

              <input
                type="text"
                required
                value={livro.autor}
                onChange={(e) => atualizarCampo("autor", e.target.value)}
                placeholder="Nome do autor"
                className="w-full rounded-lg border border-gray-700 bg-[#222222] px-4 py-3 text-white outline-none focus:border-[#a2234e]"
              />
            </div>

            {/* EDITORA */}
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Editora *
              </label>

              <input
                type="text"
                required
                value={livro.editora}
                onChange={(e) => atualizarCampo("editora", e.target.value)}
                placeholder="Nome da editora"
                className="w-full rounded-lg border border-gray-700 bg-[#222222] px-4 py-3 text-white outline-none focus:border-[#a2234e]"
              />
            </div>

            {/* QUANTIDADE */}
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Quantidade *
              </label>

              <input
                type="number"
                min="1"
                required
                value={livro.quantidade}
                onChange={(e) =>
                  atualizarCampo("quantidade", Number(e.target.value))
                }
                className="w-full rounded-lg border border-gray-700 bg-[#222222] px-4 py-3 text-white outline-none focus:border-[#a2234e]"
              />
            </div>

            {/* CATEGORIA */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm text-gray-300">
                Categoria *
              </label>

              <select
                required
                value={livro.categoria}
                onChange={(e) => atualizarCampo("categoria", e.target.value)}
                className="w-full rounded-lg border border-gray-700 bg-[#222222] px-4 py-3 text-white outline-none focus:border-[#a2234e]"
              >
                <option value="">Selecione uma categoria</option>
                <option value="Romance">Romance</option>
                <option value="Fantasia">Fantasia</option>
                <option value="Kids">Kids</option>
                <option value="Suspense">Suspense</option>
                <option value="Aventura">Aventura</option>
                <option value="Terror">Terror</option>
                <option value="Capa dura">Capa dura</option>
              </select>
            </div>

            {/* DESCRIÇÃO */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm text-gray-300">
                Descrição
              </label>

              <textarea
                rows={4}
                value={livro.descricao}
                onChange={(e) => atualizarCampo("descricao", e.target.value)}
                placeholder="Escreva uma breve descrição do livro"
                className="w-full resize-none rounded-lg border border-gray-700 bg-[#222222] px-4 py-3 text-white outline-none focus:border-[#a2234e]"
              />
            </div>

            {/* URL DA IMAGEM */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm text-gray-300">
                URL da imagem da capa
              </label>

              <input
                type="url"
                value={livro.imagem}
                onChange={(e) => atualizarCampo("imagem", e.target.value)}
                placeholder="https://exemplo.com/capa-do-livro.jpg"
                className="w-full rounded-lg border border-gray-700 bg-[#222222] px-4 py-3 text-white outline-none focus:border-[#a2234e]"
              />

              <p className="mt-2 text-xs text-gray-500">
                Cole o endereço de uma imagem da capa do livro.
              </p>
            </div>

            {/* PRÉ-VISUALIZAÇÃO */}
            {livro.imagem.trim() !== "" && (
              <div className="md:col-span-2">
                <p className="mb-3 text-sm text-gray-300">
                  Pré-visualização da capa:
                </p>

                <div className="flex justify-center rounded-lg bg-[#222222] p-5">
                  <img
                    src={livro.imagem}
                    alt="Pré-visualização da capa"
                    className="max-h-64 max-w-full rounded-lg object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    onLoad={(e) => {
                      e.currentTarget.style.display = "block";
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* MENSAGEM */}
          {mensagem && (
            <div
              className={`mt-6 rounded-lg p-4 text-center text-sm ${
                tipoMensagem === "sucesso"
                  ? "bg-green-900/40 text-green-300"
                  : "bg-red-900/40 text-red-300"
              }`}
            >
              {mensagem}
            </div>
          )}

          {/* BOTÃO */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              type="submit"
              disabled={carregando}
              className="flex-1 rounded-lg bg-[#a2234e] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#851b3f] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {carregando ? "Cadastrando..." : "Cadastrar livro"}
            </button>

            <Link
              to="/"
              className="rounded-lg border border-gray-600 px-6 py-3 text-center text-gray-300 transition-colors hover:bg-gray-800"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
