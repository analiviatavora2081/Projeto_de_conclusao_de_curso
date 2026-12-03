
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home/home.tsx"),
  route("aventura", "routes/aventura/aventura.tsx"),
  route("fantasia", "routes/fantasia/fantasia.tsx"),
  route("kids", "routes/kids/kids.tsx"),
  route("login", "routes/login/login.tsx"),
  route("romance", "routes/romance/romance.tsx"),
  route("suspense", "routes/suspense/suspense.tsx"),
  route("terror", "routes/terror/Terror.tsx"),
  route("cadastro-livros", "routes/cadastro-livros/cadastro-livros.tsx"),
  route("pesquisa", "routes/Pesquisa/pesquisa.tsx"),
  route("minha-conta", "routes/minha-conta/minha-conta.tsx"),
] satisfies RouteConfig;
