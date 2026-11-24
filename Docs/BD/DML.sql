


//1. INSERÇÃO DE ALUNOS
INSERT INTO Alunos (nome, cpf, email, senha, turma) VALUES
('Ana Silva', '111.222.333-01', 'ana.silva@email.com', 'hash_senha_123', '3º Ano A'),
('Bruno Oliveira', '222.333.444-02', 'bruno.oliveira@email.com', 'hash_senha_456', '3º Ano B'),
('Carla Souza', '333.444.555-03', 'carla.souza@email.com', 'hash_senha_789', '2º Ano A');

// 2. INSERÇÃO DE BIBLIOTECÁRIAS
INSERT INTO Bibliotecarias (nome, email, senha) VALUES
('Mariana Costa', 'mariana.biblioteca@email.com', 'hash_admin_123'),
('Fernanda Lima', 'fernanda.biblioteca@email.com', 'hash_admin_456');

// 3. INSERÇÃO DE LIVROS
INSERT INTO Livros (titulo, autor, editora, quantidade, categoria) VALUES
('Dom Casmurro', 'Machado de Assis', 'Companhia das Letras', 5, 'Literatura Brasileira'),
('O Hobbit', 'J.R.R. Tolkien', 'HarperCollins', 3, 'Fantasia'),
('Clean Code', 'Robert C. Martin', 'Alta Books', 2, 'Tecnologia'),
('1984', 'George Orwell', 'Penguin', 4, 'Ficção Científica');

// 4. INSERÇÃO DE AGENDAMENTOS
INSERT INTO Agendamentos (id_aluno, id_livro, data_agendamento, status) VALUES
(1, 2, '2026-10-01', 'Confirmado'),
(2, 3, '2026-10-05', 'Pendente'),
(3, 1, '2026-10-06', 'Pendente');

// 5. INSERÇÃO DE EMPRÉSTIMOS
INSERT INTO Emprestimos (id_aluno, id_livro, data_emprestimo, data_devolucao_prevista, data_devolucao, status) VALUES
 Empréstimo devolvido
(1, 2, '2026-09-15', '2026-09-22', '2026-09-20', 'Devolvido'),
 Empréstimo ativo dentro do prazo
(2, 1, '2026-10-01', '2026-10-08', NULL, 'Ativo'),
-- Empréstimo em atraso
(3, 4, '2026-09-20', '2026-09-27', NULL, 'Atrasado');

// 6. INSERÇÃO DE LOGS DE AUDITORIA
INSERT INTO Logs (id_aluno, acao, data_hora, descricao) VALUES
(1, 'Agendamento de livro', '2026-10-01 10:30:00', 'Agendou o livro O Hobbit'),
(NULL, 'Devolução de livro', '2026-09-20 14:15:00', 'Bibliotecária Mariana registrou a devolução do livro id_livro = 2'),
(2, 'Login no sistema', '2026-10-05 08:00:00', 'Aluno realizou login no portal');


//1. INSERÇÃO DE ALUNOS
INSERT INTO Alunos (nome, cpf, email, senha, turma) VALUES
('Ana Silva', '111.222.333-01', 'ana.silva@email.com', 'hash_senha_123', '3º Ano A'),
('Bruno Oliveira', '222.333.444-02', 'bruno.oliveira@email.com', 'hash_senha_456', '3º Ano B'),
('Carla Souza', '333.444.555-03', 'carla.souza@email.com', 'hash_senha_789', '2º Ano A');

// 2. INSERÇÃO DE BIBLIOTECÁRIAS
INSERT INTO Bibliotecarias (nome, email, senha) VALUES
('Mariana Costa', 'mariana.biblioteca@email.com', 'hash_admin_123'),
('Fernanda Lima', 'fernanda.biblioteca@email.com', 'hash_admin_456');

// 3. INSERÇÃO DE LIVROS
INSERT INTO Livros (titulo, autor, editora, quantidade, categoria) VALUES
('Dom Casmurro', 'Machado de Assis', 'Companhia das Letras', 5, 'Literatura Brasileira'),
('O Hobbit', 'J.R.R. Tolkien', 'HarperCollins', 3, 'Fantasia'),
('Clean Code', 'Robert C. Martin', 'Alta Books', 2, 'Tecnologia'),
('1984', 'George Orwell', 'Penguin', 4, 'Ficção Científica');

// 4. INSERÇÃO DE AGENDAMENTOS
INSERT INTO Agendamentos (id_aluno, id_livro, data_agendamento, status) VALUES
(1, 2, '2026-10-01', 'Confirmado'),
(2, 3, '2026-10-05', 'Pendente'),
(3, 1, '2026-10-06', 'Pendente');

// 5. INSERÇÃO DE EMPRÉSTIMOS
INSERT INTO Emprestimos (id_aluno, id_livro, data_emprestimo, data_devolucao_prevista, data_devolucao, status) VALUES
 Empréstimo devolvido
(1, 2, '2026-09-15', '2026-09-22', '2026-09-20', 'Devolvido'),
 Empréstimo ativo dentro do prazo
(2, 1, '2026-10-01', '2026-10-08', NULL, 'Ativo'),
-- Empréstimo em atraso
(3, 4, '2026-09-20', '2026-09-27', NULL, 'Atrasado');

// 6. INSERÇÃO DE LOGS DE AUDITORIA
INSERT INTO Logs (id_aluno, acao, data_hora, descricao) VALUES
(1, 'Agendamento de livro', '2026-10-01 10:30:00', 'Agendou o livro O Hobbit'),
(NULL, 'Devolução de livro', '2026-09-20 14:15:00', 'Bibliotecária Mariana registrou a devolução do livro id_livro = 2'),
(2, 'Login no sistema', '2026-10-05 08:00:00', 'Aluno realizou login no portal');


//1. INSERÇÃO DE ALUNOS
INSERT INTO Alunos (nome, cpf, email, senha, turma) VALUES
('Ana Silva', '111.222.333-01', 'ana.silva@email.com', 'hash_senha_123', '3º Ano A'),
('Bruno Oliveira', '222.333.444-02', 'bruno.oliveira@email.com', 'hash_senha_456', '3º Ano B'),
('Carla Souza', '333.444.555-03', 'carla.souza@email.com', 'hash_senha_789', '2º Ano A');

// 2. INSERÇÃO DE BIBLIOTECÁRIAS
INSERT INTO Bibliotecarias (nome, email, senha) VALUES
('Mariana Costa', 'mariana.biblioteca@email.com', 'hash_admin_123'),
('Fernanda Lima', 'fernanda.biblioteca@email.com', 'hash_admin_456');

// 3. INSERÇÃO DE LIVROS
INSERT INTO Livros (titulo, autor, editora, quantidade, categoria) VALUES
('Dom Casmurro', 'Machado de Assis', 'Companhia das Letras', 5, 'Literatura Brasileira'),
('O Hobbit', 'J.R.R. Tolkien', 'HarperCollins', 3, 'Fantasia'),
('Clean Code', 'Robert C. Martin', 'Alta Books', 2, 'Tecnologia'),
('1984', 'George Orwell', 'Penguin', 4, 'Ficção Científica');

// 4. INSERÇÃO DE AGENDAMENTOS
INSERT INTO Agendamentos (id_aluno, id_livro, data_agendamento, status) VALUES
(1, 2, '2026-10-01', 'Confirmado'),
(2, 3, '2026-10-05', 'Pendente'),
(3, 1, '2026-10-06', 'Pendente');

// 5. INSERÇÃO DE EMPRÉSTIMOS
INSERT INTO Emprestimos (id_aluno, id_livro, data_emprestimo, data_devolucao_prevista, data_devolucao, status) VALUES
 Empréstimo devolvido
(1, 2, '2026-09-15', '2026-09-22', '2026-09-20', 'Devolvido'),
 Empréstimo ativo dentro do prazo
(2, 1, '2026-10-01', '2026-10-08', NULL, 'Ativo'),
-- Empréstimo em atraso
(3, 4, '2026-09-20', '2026-09-27', NULL, 'Atrasado');

// 6. INSERÇÃO DE LOGS DE AUDITORIA
INSERT INTO Logs (id_aluno, acao, data_hora, descricao) VALUES
(1, 'Agendamento de livro', '2026-10-01 10:30:00', 'Agendou o livro O Hobbit'),
(NULL, 'Devolução de livro', '2026-09-20 14:15:00', 'Bibliotecária Mariana registrou a devolução do livro id_livro = 2'),
(2, 'Login no sistema', '2026-10-05 08:00:00', 'Aluno realizou login no portal');