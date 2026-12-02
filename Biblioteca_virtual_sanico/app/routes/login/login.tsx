
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import type { Route } from "../+types/login";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login e Cadastro - Biblioteca Virtual Sanico Teles" },
    {
      name: "description",
      content: "Acesse sua conta ou cadastre-se na Biblioteca Virtual.",
    },
  ];
}

const logoImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9WQGkk_VfPS_e3Nmeilj9g3MXf5cEIHZvCO3CPi8x7i5a674E1rj1Oxw&s=10";

const contentImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVu9IctVB20ko_5Wt7d1T4IbE0EnitIezWYPBeZHAJipKDD5ir2rIGJpxr&s=10";

type LoginResposta = {
  id: number;
  nome: string;
  email: string;
  tipoUsuario: string;
};

export default function Login() {
  const [loginUser, setLoginUser] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [cadNome, setCadNome] = useState("");
  const [cadEmail, setCadEmail] = useState("");
  const [cadPassword, setCadPassword] = useState("");
  const [cadTurma, setCadTurma] = useState("");
  const [cadMatricula, setCadMatricula] = useState("");

  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  const navigate = useNavigate();

  // LOGIN
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!loginUser.trim() || !loginPassword) {
      setMensagem("Por favor, preencha todos os campos do Login!");
      return;
    }

    try {
      setCarregando(true);
      setMensagem("");

      const resposta = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: loginUser.trim(),
          senha: loginPassword,
        }),
      });

      if (!resposta.ok) {
        throw new Error("E-mail ou senha inválidos.");
      }

      const usuario: LoginResposta = await resposta.json();

      localStorage.setItem(
        "bibliotecaUsuario",
        JSON.stringify(usuario)
      );

      navigate("/");
    } catch (erro) {
      setMensagem(
        erro instanceof Error
          ? erro.message
          : "Não foi possível realizar o login."
      );
    } finally {
      setCarregando(false);
    }
  };

  // CADASTRO DE ALUNO
  const handleCadastroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !cadNome.trim() ||
      !cadEmail.trim() ||
      !cadPassword ||
      !cadTurma.trim() ||
      !cadMatricula.trim()
    ) {
      setMensagem("Preencha todos os campos do cadastro.");
      return;
    }

    if (cadPassword.length < 8) {
      setMensagem("A senha deve ter pelo menos 8 caracteres.");
      return;
    }

    try {
      setCarregando(true);
      setMensagem("");

      const resposta = await fetch("http://localhost:8080/api/alunos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: cadNome.trim(),
          email: cadEmail.trim(),
          senha: cadPassword,
          turma: cadTurma.trim(),
          numeroDaMatricula: cadMatricula.trim(),
        }),
      });

      if (!resposta.ok) {
        const erroServidor = await resposta.text();

        throw new Error(
          erroServidor || "Não foi possível realizar o cadastro."
        );
      }

      setMensagem(
        "Cadastro realizado com sucesso! Agora você já pode entrar."
      );

      setCadNome("");
      setCadEmail("");
      setCadPassword("");
      setCadTurma("");
      setCadMatricula("");

    } catch (erro) {
      setMensagem(
        erro instanceof Error
          ? erro.message
          : "Erro ao realizar cadastro."
      );
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1c1c1c] text-white">
      {/* CABEÇALHO */}
      <header className="border-b border-gray-800 bg-[#2b2b2b] px-6 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gray-600 bg-white">
              <img
                src={logoImage}
                alt="Logo Sanico Teles"
                className="h-full w-full object-cover"
              />
            </div>

            <span className="text-sm font-semibold tracking-wide">
              Biblioteca Virtual Sanico Teles
            </span>
          </Link>

          {/* BARRA DE PESQUISA */}
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Pesquisa de livros"
              className="w-full rounded-full bg-white px-9 py-1.5 text-sm text-black placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-600"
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
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="mx-auto max-w-6xl px-6 py-10">
        {mensagem && (
          <div className="mb-6 rounded-lg bg-red-600 p-4 text-center text-sm font-medium text-white shadow-lg">
            {mensagem}
          </div>
        )}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* COLUNA DA ESQUERDA: FORMULÁRIOS */}
          <div className="flex flex-col space-y-12">

            {/* SEÇÃO ENTRAR */}
            <section className="space-y-4">
              <h2 className="font-serif text-3xl font-light tracking-wide">
                Entrar
              </h2>

              <form
                className="max-w-md space-y-4"
                onSubmit={handleLoginSubmit}
              >
                <input
                  type="email"
                  placeholder="E-mail"
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  required
                  className="w-full rounded-xl bg-[#6e6e6e] px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-red-600"
                />

                <input
                  type="password"
                  placeholder="Senha"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  className="w-full rounded-xl bg-[#6e6e6e] px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-red-600"
                />

                <div className="flex items-center justify-between text-xs text-gray-300">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-none bg-[#6e6e6e]"
                    />
                    Lembrar-me
                  </label>

                  <Link to="/esqueci-senha" className="hover:underline">
                    Esqueceu sua Senha?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={carregando}
                  className="rounded-lg bg-[#b0b0b0] px-8 py-2 text-sm font-semibold text-black transition hover:bg-white disabled:opacity-50"
                >
                  {carregando ? "Entrando..." : "Entrar"}
                </button>
              </form>
            </section>

            {/* SEÇÃO CADASTRAR */}
            <section className="space-y-4">
              <h2 className="font-serif text-3xl font-light tracking-wide">
                Cadastrar
              </h2>

              <form
                className="max-w-md space-y-4"
                onSubmit={handleCadastroSubmit}
              >
                <input
                  type="text"
                  placeholder="Nome completo"
                  value={cadNome}
                  onChange={(e) => setCadNome(e.target.value)}
                  required
                  className="w-full rounded-xl bg-[#6e6e6e] px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-red-600"
                />

                <input
                  type="email"
                  placeholder="E-mail"
                  value={cadEmail}
                  onChange={(e) => setCadEmail(e.target.value)}
                  required
                  className="w-full rounded-xl bg-[#6e6e6e] px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-red-600"
                />

                <input
                  type="password"
                  placeholder="Criar Senha (mínimo 8 caracteres)"
                  value={cadPassword}
                  onChange={(e) => setCadPassword(e.target.value)}
                  required
                  minLength={8}
                  className="w-full rounded-xl bg-[#6e6e6e] px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-red-600"
                />

                <input
                  type="text"
                  placeholder="Turma (Ex.: 3º INFO A)"
                  value={cadTurma}
                  onChange={(e) => setCadTurma(e.target.value)}
                  required
                  className="w-full rounded-xl bg-[#6e6e6e] px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-red-600"
                />

                <input
                  type="text"
                  placeholder="Número de matrícula"
                  value={cadMatricula}
                  onChange={(e) => setCadMatricula(e.target.value)}
                  required
                  className="w-full rounded-xl bg-[#6e6e6e] px-4 py-3 text-sm text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-red-600"
                />

                <button
                  type="submit"
                  disabled={carregando}
                  className="rounded-lg bg-[#b0b0b0] px-8 py-2 text-sm font-semibold text-black transition hover:bg-white disabled:opacity-50"
                >
                  {carregando ? "Cadastrando..." : "Cadastrar"}
                </button>
              </form>
            </section>
          </div>

          {/* COLUNA DA DIREITA: PAINEL DE IMAGENS */}
          <div className="flex flex-col space-y-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="h-44 flex-1 overflow-hidden rounded-3xl bg-[#dedede]">
                  <img
                    src={contentImage}
                    alt="Destaque"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="h-44 w-12 overflow-hidden rounded-3xl bg-[#dedede]">
                  <img
                    src={contentImage}
                    alt="Preview próximo"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
